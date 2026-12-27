export interface LabPoint {
  /** Both from -1 to 1. */
  x: number;
  y: number;
  /** 0 is blue, 1 is red. */
  label: 0 | 1;
}

export const HIDDEN = 16;
const SIZES = [2, HIDDEN, HIDDEN, 1];
const LEARNING_RATE = 0.012;

/** A small neural network (two hidden layers of 16), trained with Adam. No library, no server. */
export class TinyNetwork {
  steps = 0;
  /** Output of every neuron from the latest predict() call, one array per layer. */
  readonly values = SIZES.map((size) => new Float64Array(size));
  private readonly errors = SIZES.map((size) => new Float64Array(size));
  /** For each layer, the bias and incoming weights of each neuron in turn. */
  private readonly weights: Float64Array[];
  private readonly gradients: Float64Array[];
  private readonly mean: Float64Array[];
  private readonly variance: Float64Array[];

  constructor(random: () => number = Math.random) {
    const shape = SIZES.slice(1).map((size, layer) => size * (SIZES[layer] + 1));
    this.weights = shape.map((length, layer) => {
      const range = Math.sqrt(6 / (SIZES[layer] + SIZES[layer + 1])) * (layer === 0 ? 2.5 : 1);
      return Float64Array.from({ length }, () => (random() * 2 - 1) * range);
    });
    this.gradients = shape.map((length) => new Float64Array(length));
    this.mean = shape.map((length) => new Float64Array(length));
    this.variance = shape.map((length) => new Float64Array(length));
  }

  /** Strength of the link into neuron `to` of a layer from neuron `from` of the layer before. Layers count from 1. */
  weight(layer: number, to: number, from: number) {
    return this.weights[layer - 1][to * (SIZES[layer - 1] + 1) + 1 + from];
  }

  /** How sure the network is that this spot is red, from 0 to 1. */
  predict(x: number, y: number): number {
    const { values, weights } = this;
    values[0][0] = x;
    values[0][1] = y;
    for (let layer = 0; layer < weights.length; layer++) {
      const input = values[layer];
      const output = values[layer + 1];
      const isLast = layer === weights.length - 1;
      let w = 0;
      for (let j = 0; j < output.length; j++) {
        let sum = weights[layer][w++];
        for (let i = 0; i < input.length; i++) sum += weights[layer][w++] * input[i];
        output[j] = isLast ? 1 / (1 + Math.exp(-sum)) : Math.tanh(sum);
      }
    }
    return values[values.length - 1][0];
  }

  /** One pass over every point. Returns the average loss and the share of points it gets right. */
  train(points: LabPoint[]): { loss: number; accuracy: number } {
    const { values, errors, weights, gradients } = this;
    gradients.forEach((gradient) => gradient.fill(0));
    let loss = 0;
    let correct = 0;

    for (const point of points) {
      const p = this.predict(point.x, point.y);
      loss -= Math.log(Math.max(1e-9, point.label ? p : 1 - p));
      if (p > 0.5 === (point.label === 1)) correct++;

      errors[errors.length - 1][0] = p - point.label;
      for (let layer = weights.length - 1; layer >= 0; layer--) {
        const input = values[layer];
        const inputError = errors[layer];
        inputError.fill(0);
        let w = 0;
        for (let j = 0; j < values[layer + 1].length; j++) {
          const error = errors[layer + 1][j];
          gradients[layer][w++] += error;
          for (let i = 0; i < input.length; i++, w++) {
            gradients[layer][w] += error * input[i];
            inputError[i] += error * weights[layer][w];
          }
        }
        for (let i = 0; i < input.length; i++) inputError[i] *= 1 - input[i] * input[i];
      }
    }

    this.steps++;
    const meanScale = 1 - 0.9 ** this.steps;
    const varianceScale = 1 - 0.999 ** this.steps;
    weights.forEach((weight, layer) => {
      const mean = this.mean[layer];
      const variance = this.variance[layer];
      for (let w = 0; w < weight.length; w++) {
        const gradient = gradients[layer][w] / points.length + weight[w] * 1e-4;
        mean[w] = 0.9 * mean[w] + 0.1 * gradient;
        variance[w] = 0.999 * variance[w] + 0.001 * gradient * gradient;
        weight[w] -= (LEARNING_RATE * (mean[w] / meanScale)) / (Math.sqrt(variance[w] / varianceScale) + 1e-8);
      }
    });
    return { loss: loss / points.length, accuracy: correct / points.length };
  }
}

export const labShapes = [
  { id: 'initials', label: 'My initials' },
  { id: 'rings', label: 'Rings' },
  { id: 'moons', label: 'Moons' },
  { id: 'spiral', label: 'Spiral' },
] as const;

export type LabShape = (typeof labShapes)[number]['id'];

/** True inside the letters O and H, each drawn a little fatter by `grow`. */
function isInInitials(x: number, y: number, grow: number) {
  const inOval = (rx: number, ry: number) => ((x + 0.44) / rx) ** 2 + (y / ry) ** 2 < 1;
  const isO = inOval(0.38 + grow, 0.66 + grow) && !inOval(0.18 - grow, 0.42 - grow);
  const isInHeight = Math.abs(y) < 0.66 + grow;
  const isPost = isInHeight && (Math.abs(x - 0.22) < 0.1 + grow || Math.abs(x - 0.72) < 0.1 + grow);
  const isBar = Math.abs(y) < 0.11 + grow && x > 0.22 && x < 0.72;
  return isO || isPost || isBar;
}

/** Points spread over the whole map, red inside my initials. None sit right on an edge. */
function makeInitials(random: () => number): LabPoint[] {
  const points: LabPoint[] = [];
  const count = [0, 0];
  while (points.length < 520) {
    const x = random() * 1.94 - 0.97;
    const y = random() * 1.94 - 0.97;
    const label = isInInitials(x, y, 0) ? 1 : 0;
    if (count[label] >= 260 || isInInitials(x, y, 0.025) !== isInInitials(x, y, -0.025)) continue;
    count[label]++;
    points.push({ x, y, label });
  }
  return points;
}

/** A fresh, slightly messy set of points in the given shape. */
export function makePoints(shape: LabShape, random: () => number = Math.random): LabPoint[] {
  if (shape === 'initials') return makeInitials(random);
  const perClass = shape === 'spiral' ? 90 : 60;
  const jitter = (size: number) => (random() + random() - 1) * size;
  return Array.from({ length: perClass * 2 }, (_, index) => {
    const label = (index % 2) as 0 | 1;
    const t = Math.floor(index / 2) / perClass;
    if (shape === 'rings') {
      const angle = random() * Math.PI * 2;
      const radius = label ? 0.3 * Math.sqrt(random()) : 0.72 + jitter(0.12);
      return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, label };
    }
    if (shape === 'moons') {
      const angle = t * Math.PI;
      const x = label ? 0.3 - Math.cos(angle) * 0.55 : -0.3 + Math.cos(angle) * 0.55;
      const y = label ? 0.2 - Math.sin(angle) * 0.62 : -0.2 + Math.sin(angle) * 0.62;
      return { x: x + jitter(0.09), y: y + jitter(0.09), label };
    }
    const angle = t * Math.PI * 2.6 + label * Math.PI;
    const radius = 0.08 + t * 0.78;
    return { x: Math.cos(angle) * radius + jitter(0.03), y: Math.sin(angle) * radius + jitter(0.03), label };
  });
}
