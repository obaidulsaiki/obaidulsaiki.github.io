import { clamp, prepareCanvas } from '@/lib/canvas';
import { GRID } from '@/lib/landscape';
import { HIDDEN, type TinyNetwork } from '@/lib/tinyNetwork';

/** One hidden neuron: layer 1 or 2, and its place in the layer. */
export interface NeuronId {
  layer: 1 | 2;
  index: number;
}

/** Each neuron's picture uses every third spot of the grid. */
const STRIDE = 3;
export const THUMB = (GRID - 1) / STRIDE + 1;
const PULSES = 30;

const BLUE = [72, 148, 194];
const PALE = [253, 240, 213];
const RED = [214, 40, 54];

/** From blue (0) through cream (0.5, unsure) to red (1). */
export function paint(pixels: Uint8ClampedArray, index: number, value: number) {
  const end = value < 0.5 ? BLUE : RED;
  const strength = Math.min(1, Math.abs(value - 0.5) * 2.2);
  for (let c = 0; c < 3; c++) pixels[index * 4 + c] = PALE[c] + (end[c] - PALE[c]) * strength;
  pixels[index * 4 + 3] = 255;
}

interface Thumb {
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D;
  image: ImageData;
}

function makeThumb(): Thumb {
  const canvas = document.createElement('canvas');
  canvas.width = THUMB;
  canvas.height = THUMB;
  const context = canvas.getContext('2d')!;
  return { canvas, context, image: context.createImageData(THUMB, THUMB) };
}

const newPulse = (progress: number) => ({
  progress,
  speed: 0.006 + Math.random() * 0.006,
  stops: [Math.floor(Math.random() * 2), Math.floor(Math.random() * HIDDEN), Math.floor(Math.random() * HIDDEN), 0],
});

/** The network drawn as it is: every neuron, every link, and signals travelling through. */
export class NetworkDiagram {
  /** Pictures of what each neuron responds to: layer 1, then layer 2, then the final answer. */
  private readonly thumbs = Array.from({ length: HIDDEN * 2 + 1 }, makeThumb);
  private readonly pulses = Array.from({ length: PULSES }, () => newPulse(Math.random() * 3));
  private size = { width: 1, height: 1, tile: 1 };

  /** Records what every neuron says at one grid spot. Call right after network.predict(). */
  record(network: TinyNetwork, column: number, row: number) {
    if (column % STRIDE || row % STRIDE) return;
    const at = (row / STRIDE) * THUMB + column / STRIDE;
    for (let n = 0; n < HIDDEN; n++) {
      paint(this.thumbs[n].image.data, at, (network.values[1][n] + 1) / 2);
      paint(this.thumbs[HIDDEN + n].image.data, at, (network.values[2][n] + 1) / 2);
    }
    paint(this.thumbs[HIDDEN * 2].image.data, at, network.values[3][0]);
  }

  finishRecording() {
    this.thumbs.forEach(({ context, image }) => context.putImageData(image, 0, 0));
  }

  private place(layer: number, index: number) {
    const { width, height, tile } = this.size;
    const x = [14, width * 0.32, width * 0.66, width - tile * 0.95][layer];
    if (layer === 0) return { x, y: height * (index ? 0.66 : 0.34) };
    if (layer === 3) return { x, y: height / 2 };
    return { x, y: ((index + 0.5) / HIDDEN) * height };
  }

  neuronAt(x: number, y: number): NeuronId | null {
    for (const layer of [1, 2] as const) {
      if (Math.abs(this.place(layer, 0).x - x) > this.size.tile) continue;
      return { layer, index: clamp(Math.floor((y / this.size.height) * HIDDEN), 0, HIDDEN - 1) };
    }
    return null;
  }

  draw(canvas: HTMLCanvasElement, network: TinyNetwork, focus: NeuronId | null, isMoving: boolean) {
    const { context, width, height } = prepareCanvas(canvas);
    const tile = Math.min(height / HIDDEN - 4, 28);
    this.size = { width, height, tile };

    const link = (layer: 1 | 2 | 3, from: number, to: number) => {
      const weight = network.weight(layer, to, from);
      const isFocused =
        focus && ((focus.layer === layer && focus.index === to) || (focus.layer === layer - 1 && focus.index === from));
      let alpha = Math.min(0.75, Math.abs(weight) * (layer === 2 ? 0.26 : 0.2));
      if (focus) alpha = isFocused ? Math.min(1, alpha * 2.4 + 0.12) : alpha * 0.16;
      if (alpha < 0.03) return;
      const a = this.place(layer - 1, from);
      const b = this.place(layer, to);
      const bend = (b.x - a.x) * 0.45;
      context.globalAlpha = alpha;
      context.strokeStyle = weight > 0 ? '#FF8087' : '#7CC0E8';
      context.lineWidth = Math.min(3, 0.6 + Math.abs(weight) * 0.55);
      context.beginPath();
      context.moveTo(a.x, a.y);
      context.bezierCurveTo(a.x + bend, a.y, b.x - bend, b.y, b.x, b.y);
      context.stroke();
    };
    for (let to = 0; to < HIDDEN; to++) {
      link(1, 0, to);
      link(1, 1, to);
      for (let from = 0; from < HIDDEN; from++) link(2, from, to);
      link(3, to, 0);
    }

    context.fillStyle = '#FFFFFF';
    this.pulses.forEach((pulse, i) => {
      if (isMoving) pulse.progress += pulse.speed * 2.2;
      if (pulse.progress >= 3) this.pulses[i] = newPulse(0);
      if (focus || !isMoving) return;
      const layer = Math.min(2, Math.floor(pulse.progress));
      const t = pulse.progress - layer;
      const a = this.place(layer, pulse.stops[layer]);
      const b = this.place(layer + 1, pulse.stops[layer + 1]);
      const ease = t * t * (3 - 2 * t);
      const x = a.x + (b.x - a.x) * t;
      const y = a.y + (b.y - a.y) * ease;
      context.globalAlpha = 0.22;
      context.beginPath();
      context.arc(x, y, 5, 0, Math.PI * 2);
      context.fill();
      context.globalAlpha = 1;
      context.beginPath();
      context.arc(x, y, 1.8, 0, Math.PI * 2);
      context.fill();
    });
    context.globalAlpha = 1;

    const picture = (thumb: Thumb, x: number, y: number, size: number, isOn: boolean, isDim: boolean) => {
      context.save();
      context.globalAlpha = isDim ? 0.45 : 1;
      context.beginPath();
      context.roundRect(x - size / 2, y - size / 2, size, size, size * 0.24);
      context.fillStyle = '#003049';
      context.fill();
      context.clip();
      context.imageSmoothingQuality = 'high';
      context.drawImage(thumb.canvas, x - size / 2, y - size / 2, size, size);
      context.restore();
      if (!isOn) return;
      context.strokeStyle = '#FFFFFF';
      context.lineWidth = 2.5;
      context.beginPath();
      context.roundRect(x - size / 2 - 2, y - size / 2 - 2, size + 4, size + 4, size * 0.3);
      context.stroke();
    };
    for (const layer of [1, 2] as const) {
      for (let n = 0; n < HIDDEN; n++) {
        const { x, y } = this.place(layer, n);
        const isOn = focus?.layer === layer && focus.index === n;
        picture(this.thumbs[(layer - 1) * HIDDEN + n], x, y, isOn ? tile * 1.25 : tile, isOn, Boolean(focus) && !isOn);
      }
    }
    const answer = this.place(3, 0);
    picture(this.thumbs[HIDDEN * 2], answer.x, answer.y, tile * 1.8, false, Boolean(focus));

    context.fillStyle = '#FFFFFF';
    context.font = `600 13px ${getComputedStyle(canvas).fontFamily}`;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    ['x', 'y'].forEach((name, index) => {
      const { x, y } = this.place(0, index);
      context.fillStyle = '#0B4263';
      context.beginPath();
      context.arc(x, y, 13, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = '#FFFFFF';
      context.fillText(name, x, y);
    });
  }
}

/** The error so far, as a falling line. */
export function drawLossCurve(canvas: HTMLCanvasElement, history: number[]) {
  const { context, width, height } = prepareCanvas(canvas);
  context.strokeStyle = '#2B5B78';
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(0, height - 0.5);
  context.lineTo(width, height - 0.5);
  context.stroke();
  if (history.length < 2) return;
  const top = Math.max(0.7, history[0]);
  const spots = Math.min(history.length, Math.floor(width / 2));
  const toY = (loss: number) => 3 + (1 - Math.min(1, loss / top)) * (height - 6);
  context.beginPath();
  for (let i = 0; i < spots; i++) {
    const loss = history[Math.round((i / (spots - 1)) * (history.length - 1))];
    context.lineTo((i / (spots - 1)) * (width - 6), toY(loss));
  }
  context.strokeStyle = '#FF8087';
  context.lineWidth = 2;
  context.lineJoin = 'round';
  context.stroke();
  context.fillStyle = '#FFFFFF';
  context.beginPath();
  context.arc(width - 6, toY(history[history.length - 1]), 3.5, 0, Math.PI * 2);
  context.fill();
}
