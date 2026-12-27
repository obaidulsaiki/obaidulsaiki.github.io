/** Each wave of one heartbeat: [height, centre, width], in units of one beat. */
const WAVES = [
  [0.11, 0.2, 0.026], // P
  [-0.1, 0.365, 0.009], // Q
  [1, 0.392, 0.0105], // R
  [-0.24, 0.42, 0.01], // S
  [0.25, 0.62, 0.042], // T
] as const;

/** Voltage at `phase` (0 to 1) of a stylised heartbeat. */
export function heartbeat(phase: number): number {
  return WAVES.reduce(
    (sum, [height, centre, width]) => sum + height * Math.exp(-((phase - centre) ** 2) / (2 * width ** 2)),
    0
  );
}

/** SVG path data for `beats` heartbeats across `width`, peaking `amplitude` above `baseline`. */
export function heartbeatPath(beats: number, width: number, baseline: number, amplitude: number): string {
  const steps = beats * 150;
  let path = '';
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * width;
    const y = baseline - amplitude * heartbeat(((i / steps) * beats) % 1);
    path += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return path;
}
