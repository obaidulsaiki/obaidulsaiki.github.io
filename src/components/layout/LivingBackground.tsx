'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/lib/canvas';
import { makeProgram } from '@/lib/webgl';

/** Screen pixels for one unit of the landscape. */
const UNIT = 260;
/** How much of the page scroll the landscape follows. Less than 1 makes it feel further away. */
const PARALLAX = 0.35;
const WALKERS = 7;
const FRAME_MS = 1000 / 32;

const THEMES = {
  light: { line: [0.4, 0.608, 0.737], accent: [0.757, 0.071, 0.122], strength: 0.34, wash: 0.2 },
  dark: { line: [0.38, 0.65, 0.82], accent: [1, 0.44, 0.47], strength: 0.3, wash: 0.26 },
};

/** The height of the landscape. The same formula is in the shader below, so keep the two in step. */
function height(x: number, y: number, t: number) {
  return (
    Math.sin(x * 1.1 + 0.9 * Math.sin(y * 0.9 + t * 0.11) + t * 0.05) * 0.5 +
    Math.sin(y * 1.4 + 1.1 * Math.sin(x * 0.7 - t * 0.07)) * 0.4 +
    Math.sin((x + y) * 0.8 + 0.8 * Math.sin(y * 1.7 - x * 0.6 + t * 0.06)) * 0.35
  );
}

const VERTEX = `
in vec2 corner;
void main() { gl_Position = vec4(corner, 0.0, 1.0); }`;

const FRAGMENT = `
uniform vec2 size;
uniform float ratio, time, shift, strength, wash;
uniform vec3 pointer; // x, y, and how present it is
uniform vec3 line, accent;
uniform vec4 walkers[${WALKERS}]; // where each one is, and where it just was
uniform float walkerAlpha[${WALKERS}];
out vec4 colour;

float land(vec2 p, float t) {
  return sin(p.x * 1.1 + 0.9 * sin(p.y * 0.9 + t * 0.11) + t * 0.05) * 0.5
       + sin(p.y * 1.4 + 1.1 * sin(p.x * 0.7 - t * 0.07)) * 0.4
       + sin((p.x + p.y) * 0.8 + 0.8 * sin(p.y * 1.7 - p.x * 0.6 + t * 0.06)) * 0.35;
}

float ring(float value) {
  float width = fwidth(value);
  return 1.0 - smoothstep(0.35 * width, 1.5 * width, abs(fract(value - 0.5) - 0.5));
}

void main() {
  vec2 place = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) / ratio;
  vec2 p = (place + vec2(0.0, shift)) / ${UNIT}.0;
  float away = distance(place, pointer.xy) / 210.0;
  float near = exp(-away * away) * pointer.z;
  float ground = land(p, time);
  float h = ground + near * 0.55;

  float lines = max(ring(h * 6.5) * 0.62, ring(h * 1.625));
  float alpha = min(0.48, lines * strength * (1.0 + near * 0.8)); // Faint enough to read over.
  vec3 tint = mix(line, accent, clamp(near * 1.25, 0.0, 1.0));

  // Soft colour in the valleys and on the peaks.
  float valley = smoothstep(0.0, -1.1, ground) * wash;
  float peak = smoothstep(0.55, 1.25, ground) * wash * 0.4;
  vec3 base = line * valley + accent * peak;
  float baseAlpha = valley + peak;

  for (int i = 0; i < ${WALKERS}; i++) {
    vec2 head = walkers[i].xy, path = walkers[i].zw - head;
    float along = clamp(dot(place - head, path) / max(dot(path, path), 0.01), 0.0, 1.0);
    float gap = distance(place, head + path * along);
    float trail = smoothstep(1.7, 0.3, gap) * (1.0 - along) * 0.75;
    float dot_ = smoothstep(4.2, 2.8, distance(place, head)) + exp(-pow(distance(place, head) / 11.0, 2.0)) * 0.3;
    float mark = clamp(max(trail, dot_), 0.0, 1.0) * walkerAlpha[i];
    tint = mix(tint, accent, mark);
    alpha = max(alpha, mark * 0.85);
  }
  colour = vec4(tint * alpha + base * (1.0 - alpha), alpha + baseAlpha * (1.0 - alpha));
}`;

interface Walker {
  x: number;
  y: number;
  trail: [number, number][];
  age: number;
}

/**
 * The page background: a contour map of a landscape like the ones networks are trained on.
 * Dots roll downhill, as training does, and the ground rises under the pointer.
 */
export default function LivingBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'low-power' });
    const program = gl && makeProgram(gl, VERTEX, FRAGMENT);
    if (!gl || !program) return;

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, 'corner');
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    const at = (name: string) => gl.getUniformLocation(program, name);
    const uniforms = {
      size: at('size'),
      ratio: at('ratio'),
      time: at('time'),
      shift: at('shift'),
      strength: at('strength'),
      wash: at('wash'),
      pointer: at('pointer'),
      line: at('line'),
      accent: at('accent'),
      walkers: at('walkers'),
      walkerAlpha: at('walkerAlpha'),
    };

    const isStill = prefersReducedMotion();
    const pointer = { x: -999, y: -999, targetX: -999, targetY: -999, presence: 0, isHere: false };
    const walkers: Walker[] = [];
    const places = new Float32Array(WALKERS * 4);
    const alphas = new Float32Array(WALKERS);
    let frame = 0;
    let lastDraw = 0;
    let shift = window.scrollY * PARALLAX;

    const drop = (): Walker => {
      const x = (Math.random() * window.innerWidth) / UNIT;
      const y = (Math.random() * window.innerHeight + shift) / UNIT;
      return { x, y, trail: [], age: 0 };
    };

    const draw = (now: number) => {
      const width = window.innerWidth;
      const tall = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.25 : 1.5);
      if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(tall * ratio)) {
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(tall * ratio);
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
      const seconds = isStill ? 12 : now / 1000;
      const step = Math.min(0.08, (now - lastDraw) / 1000);
      lastDraw = now;
      shift = window.scrollY * PARALLAX;

      pointer.x += (pointer.targetX - pointer.x) * 0.16;
      pointer.y += (pointer.targetY - pointer.y) * 0.16;
      pointer.presence += ((pointer.isHere ? 1 : 0) - pointer.presence) * 0.07;

      if (!isStill) {
        for (let i = 0; i < WALKERS; i++) {
          const walker = (walkers[i] ??= { ...drop(), age: -Math.random() * 5 });
          walker.age += step;
          const e = 0.01;
          const slopeX = (height(walker.x + e, walker.y, seconds) - height(walker.x - e, walker.y, seconds)) / (2 * e);
          const slopeY = (height(walker.x, walker.y + e, seconds) - height(walker.x, walker.y - e, seconds)) / (2 * e);
          walker.trail.push([walker.x, walker.y]);
          if (walker.trail.length > 14) walker.trail.shift();
          if (walker.age > 0) {
            walker.x -= slopeX * step * 0.24;
            walker.y -= slopeY * step * 0.24;
          }
          const screenY = walker.y * UNIT - shift;
          const isLost = screenY < -80 || screenY > tall + 80;
          // At the bottom of a valley there is nothing left to learn: fade out and start somewhere new.
          if (isLost || walker.age > 11) walkers[i] = drop();
          const [tailX, tailY] = walker.trail[0];
          places.set([walker.x * UNIT, screenY, tailX * UNIT, tailY * UNIT - shift], i * 4);
          alphas[i] = Math.max(0, Math.min(1, walker.age / 1.2, (11 - walker.age) / 1.8));
        }
      }

      const theme = THEMES[document.documentElement.classList.contains('dark') ? 'dark' : 'light'];
      gl.uniform2f(uniforms.size, canvas.width, canvas.height);
      gl.uniform1f(uniforms.ratio, ratio);
      gl.uniform1f(uniforms.time, seconds);
      gl.uniform1f(uniforms.shift, shift);
      gl.uniform1f(uniforms.strength, theme.strength);
      gl.uniform1f(uniforms.wash, theme.wash);
      gl.uniform3f(uniforms.pointer, pointer.x, pointer.y, pointer.presence);
      gl.uniform3fv(uniforms.line, theme.line);
      gl.uniform3fv(uniforms.accent, theme.accent);
      gl.uniform4fv(uniforms.walkers, places);
      gl.uniform1fv(uniforms.walkerAlpha, alphas);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      if (now - lastDraw >= FRAME_MS - 2) draw(now);
      frame = requestAnimationFrame(loop);
    };
    const redraw = () => draw(performance.now());
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;
      if (!pointer.isHere && pointer.presence < 0.02) {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
      }
      pointer.isHere = true;
    };
    const onLeave = () => {
      pointer.isHere = false;
    };

    // Change colour together with the page when the theme is switched.
    const themeWatcher = new MutationObserver(redraw);
    themeWatcher.observe(document.documentElement, { attributeFilter: ['class'] });
    if (isStill) {
      redraw();
      window.addEventListener('resize', redraw);
      window.addEventListener('scroll', redraw, { passive: true });
    } else {
      frame = requestAnimationFrame(loop);
      window.addEventListener('pointermove', onMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onLeave);
    }
    return () => {
      cancelAnimationFrame(frame);
      themeWatcher.disconnect();
      window.removeEventListener('resize', redraw);
      window.removeEventListener('scroll', redraw);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full print:hidden" />;
}
