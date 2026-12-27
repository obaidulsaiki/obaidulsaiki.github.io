import type { LabPoint } from '@/lib/tinyNetwork';
import { makeProgram } from '@/lib/webgl';

/** The network's answer is worked out on this many spots along each side. */
export const GRID = 49;
const MESH = 132;
const DISTANCE = 4.7;
const ZOOM = 3.2;
const RELIEF = 0.62;

export interface Camera {
  /** Turn around the vertical axis, in radians. */
  yaw: number;
  /** Tilt: 0 looks from the side, a quarter turn looks straight down. */
  pitch: number;
}

/** Height in the drawing for an answer from 0 to 1. The landscape flattens when seen from above. */
const reliefFor = (camera: Camera) => RELIEF * (1 - 0.92 * Math.max(0, (camera.pitch - 1.15) / (Math.PI / 2 - 1.15)));

/** Reads a value between the grid spots. x and y go from -1 to 1. */
export function sampleGrid(values: Float32Array, x: number, y: number) {
  const column = Math.min(GRID - 1.001, Math.max(0, ((x + 1) / 2) * (GRID - 1)));
  const row = Math.min(GRID - 1.001, Math.max(0, ((y + 1) / 2) * (GRID - 1)));
  const c = Math.floor(column);
  const r = Math.floor(row);
  const fx = column - c;
  const fy = row - r;
  const at = r * GRID + c;
  return (
    (values[at] * (1 - fx) + values[at + 1] * fx) * (1 - fy) + (values[at + GRID] * (1 - fx) + values[at + GRID + 1] * fx) * fy
  );
}

const SHARED = `
uniform sampler2D grid;
uniform vec4 turn; // sine and cosine of yaw, then of pitch
uniform vec2 zoom;
uniform float relief;

// Smooth reading between grid spots (cubic, from four samples).
float valueAt(vec2 uv) {
  float n = ${GRID}.0;
  vec2 st = uv * (n - 1.0) + 0.5;
  vec2 i = floor(st - 0.5) + 0.5, f = st - i;
  vec2 g = 1.0 - f;
  vec2 w0 = g * g * g / 6.0;
  vec2 w1 = 2.0 / 3.0 - 0.5 * f * f * (2.0 - f);
  vec2 w2 = 2.0 / 3.0 - 0.5 * g * g * (2.0 - g);
  vec2 w3 = f * f * f / 6.0;
  vec2 a = w0 + w1, b = w2 + w3;
  vec2 p0 = (i - 1.0 + w1 / a) / n, p1 = (i + 1.0 + w3 / b) / n;
  return a.y * (a.x * texture(grid, p0).r + b.x * texture(grid, vec2(p1.x, p0.y)).r)
       + b.y * (a.x * texture(grid, vec2(p0.x, p1.y)).r + b.x * texture(grid, p1).r);
}

vec4 project(vec3 p) {
  p.xz = vec2(p.x * turn.y + p.z * turn.x, -p.x * turn.x + p.z * turn.y);
  p.yz = vec2(p.y * turn.w - p.z * turn.z, p.y * turn.z + p.z * turn.w);
  float depth = ${DISTANCE.toFixed(1)} - p.z;
  return vec4(p.xy * zoom, (depth - 3.0) / 4.0 * depth, depth);
}`;

const LAND_VERTEX = `${SHARED}
in vec2 spot;
out vec2 uv;
void main() {
  uv = spot;
  gl_Position = project(vec3(spot.x * 2.0 - 1.0, (valueAt(spot) - 0.5) * relief, spot.y * 2.0 - 1.0));
}`;

const LAND_FRAGMENT = `${SHARED}
in vec2 uv;
out vec4 colour;
void main() {
  float value = valueAt(uv), e = 0.012;
  float dx = valueAt(uv + vec2(e, 0.0)) - valueAt(uv - vec2(e, 0.0));
  float dy = valueAt(uv + vec2(0.0, e)) - valueAt(uv - vec2(0.0, e));
  vec3 normal = normalize(vec3(-dx * relief / (4.0 * e), 1.0, -dy * relief / (4.0 * e)));
  float light = 0.62 + 0.5 * max(0.0, dot(normal, normalize(vec3(-0.45, 0.8, 0.5))));

  vec3 blue = vec3(0.19, 0.53, 0.74), pale = vec3(0.99, 0.94, 0.84), red = vec3(0.86, 0.13, 0.2);
  float side = abs(value - 0.5) * 2.0;
  vec3 paint = mix(pale, value < 0.5 ? blue : red, smoothstep(0.0, 0.85, side)) * light;

  float rings = value * 10.0;
  float ring = 1.0 - smoothstep(0.0, 1.4, abs(fract(rings - 0.5) - 0.5) / fwidth(rings));
  paint = mix(paint, paint * 0.72, ring * 0.55 * smoothstep(0.02, 0.12, fwidth(rings) * 4.0));
  // The border where the network changes its mind.
  float border = 1.0 - smoothstep(0.6, 2.4, abs(value - 0.5) / fwidth(value));
  paint = mix(paint, vec3(1.0), border * smoothstep(0.0, 0.004, fwidth(value)));
  vec2 edge = smoothstep(vec2(0.0), fwidth(uv) * 1.5, uv) * smoothstep(vec2(0.0), fwidth(uv) * 1.5, 1.0 - uv);
  float alpha = edge.x * edge.y;
  colour = vec4(paint * alpha, alpha);
}`;

const POINT_VERTEX = `${SHARED}
in vec4 point; // x, y, colour, answer at this spot
uniform float dotSize;
uniform float showMistakes;
out float isRed;
out float isWrong;
void main() {
  isRed = point.z;
  isWrong = showMistakes * step(0.5, abs(point.z - step(0.5, point.w)));
  gl_Position = project(vec3(point.x, (point.w - 0.5) * relief + 0.022, point.y));
  gl_PointSize = dotSize * (1.0 + isWrong * 0.35) * ${DISTANCE.toFixed(1)} / gl_Position.w;
}`;

const POINT_FRAGMENT = `
in float isRed;
in float isWrong;
out vec4 colour;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  // Red points are diamonds and blue ones circles, so colour is not the only clue.
  float d = mix(length(p), (abs(p.x) + abs(p.y)) * 0.95, isRed);
  float soft = fwidth(d);
  float shape = 1.0 - smoothstep(1.0 - soft, 1.0, d);
  vec3 fill = mix(vec3(0.0, 0.19, 0.29), vec3(0.5, 0.0, 0.05), isRed);
  vec3 edge = mix(vec3(1.0), vec3(1.0, 0.82, 0.25), isWrong);
  vec3 paint = mix(fill, edge, smoothstep(0.58 - soft, 0.58 + soft, d));
  colour = vec4(paint * shape, shape);
}`;

export interface Landscape {
  /** With `showMistakes`, points on the wrong side get a yellow ring. */
  draw(values: Float32Array, points: LabPoint[], camera: Camera, showMistakes: boolean): void;
  /** The spot under a place on the canvas, from -1 to 1 each way, or null when it is off the landscape. */
  pick(x: number, y: number, values: Float32Array, camera: Camera): { x: number; y: number } | null;
}

/** Draws what the network has learned as a landscape: high and red where it says red, low and blue where it says blue. */
export function createLandscape(canvas: HTMLCanvasElement): Landscape | null {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!gl) return null;
  const land = makeProgram(gl, LAND_VERTEX, LAND_FRAGMENT);
  const dots = makeProgram(gl, POINT_VERTEX, POINT_FRAGMENT);
  if (!land || !dots) return null;

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [name, value] of [
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
  ])
    gl.texParameteri(gl.TEXTURE_2D, name, value);

  const spots = new Float32Array((MESH + 1) ** 2 * 2);
  for (let i = 0; i < (MESH + 1) ** 2; i++) spots.set([(i % (MESH + 1)) / MESH, Math.floor(i / (MESH + 1)) / MESH], i * 2);
  const triangles = new Uint16Array(MESH * MESH * 6);
  for (let row = 0, k = 0; row < MESH; row++) {
    for (let column = 0; column < MESH; column++, k += 6) {
      const a = row * (MESH + 1) + column;
      triangles.set([a, a + 1, a + MESH + 1, a + 1, a + MESH + 2, a + MESH + 1], k);
    }
  }
  const landShape = gl.createVertexArray();
  gl.bindVertexArray(landShape);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, spots, gl.STATIC_DRAW);
  const spot = gl.getAttribLocation(land, 'spot');
  gl.enableVertexAttribArray(spot);
  gl.vertexAttribPointer(spot, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, triangles, gl.STATIC_DRAW);

  const dotShape = gl.createVertexArray();
  const dotBuffer = gl.createBuffer();
  gl.bindVertexArray(dotShape);
  gl.bindBuffer(gl.ARRAY_BUFFER, dotBuffer);
  const point = gl.getAttribLocation(dots, 'point');
  gl.enableVertexAttribArray(point);
  gl.vertexAttribPointer(point, 4, gl.FLOAT, false, 0, 0);

  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const zoomFor = () => {
    const aspect = canvas.clientWidth / Math.max(1, canvas.clientHeight);
    return aspect > 1 ? [ZOOM / aspect, ZOOM] : [ZOOM * 0.86, ZOOM * 0.86 * aspect];
  };

  return {
    draw(values, points, camera, showMistakes) {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.round(canvas.clientWidth * ratio);
      const height = Math.round(canvas.clientHeight * ratio);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, GRID, GRID, 0, gl.RED, gl.FLOAT, values);

      const [zoomX, zoomY] = zoomFor();
      const relief = reliefFor(camera);
      for (const program of [land, dots]) {
        gl.useProgram(program);
        gl.uniform4f(
          gl.getUniformLocation(program, 'turn'),
          Math.sin(camera.yaw),
          Math.cos(camera.yaw),
          Math.sin(camera.pitch),
          Math.cos(camera.pitch)
        );
        gl.uniform2f(gl.getUniformLocation(program, 'zoom'), zoomX, zoomY);
        gl.uniform1f(gl.getUniformLocation(program, 'relief'), relief);
      }

      gl.useProgram(land);
      gl.bindVertexArray(landShape);
      gl.drawElements(gl.TRIANGLES, triangles.length, gl.UNSIGNED_SHORT, 0);

      const data = new Float32Array(points.length * 4);
      points.forEach((p, i) => data.set([p.x, p.y, p.label, sampleGrid(values, p.x, p.y)], i * 4));
      gl.useProgram(dots);
      const dotSize = Math.min(15, Math.max(8, canvas.clientWidth / 52)) * (points.length > 300 ? 0.72 : 1);
      gl.uniform1f(gl.getUniformLocation(dots, 'dotSize'), dotSize * ratio);
      gl.uniform1f(gl.getUniformLocation(dots, 'showMistakes'), showMistakes ? 1 : 0);
      gl.bindVertexArray(dotShape);
      gl.bindBuffer(gl.ARRAY_BUFFER, dotBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
      gl.drawArrays(gl.POINTS, 0, points.length);
    },

    pick(x, y, values, camera) {
      const [zoomX, zoomY] = zoomFor();
      const sinYaw = Math.sin(camera.yaw);
      const cosYaw = Math.cos(camera.yaw);
      const sinPitch = Math.sin(camera.pitch);
      const cosPitch = Math.cos(camera.pitch);
      // Undo the tilt and the turn, to follow a ray from the eye into the landscape.
      const toWorld = (vx: number, vy: number, vz: number) => {
        const wy = vy * cosPitch + vz * sinPitch;
        const wz = -vy * sinPitch + vz * cosPitch;
        return { x: vx * cosYaw - wz * sinYaw, y: wy, z: vx * sinYaw + wz * cosYaw };
      };
      const eye = toWorld(0, 0, DISTANCE);
      const ray = toWorld(((x / canvas.clientWidth) * 2 - 1) / zoomX, (1 - (y / canvas.clientHeight) * 2) / zoomY, -1);
      if (ray.y > -0.02) return null;
      const relief = reliefFor(camera);
      let level = 0;
      let spotX = 0;
      let spotY = 0;
      for (let round = 0; round < 5; round++) {
        const distance = (level - eye.y) / ray.y;
        spotX = eye.x + ray.x * distance;
        spotY = eye.z + ray.z * distance;
        level += ((sampleGrid(values, spotX, spotY) - 0.5) * relief - level) * 0.7;
      }
      return Math.abs(spotX) <= 1 && Math.abs(spotY) <= 1 ? { x: spotX, y: spotY } : null;
    },
  };
}
