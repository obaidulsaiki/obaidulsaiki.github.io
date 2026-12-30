export type SignalKind = 'eeg' | 'ecg' | 'sleep' | 'voice';

const width = 480;
const turn = Math.PI * 2;
const bump = (x: number, at: number, size: number) => Math.exp(-(((x - at) / size) ** 2));

/** The height of each signal at x, from 0 to 1. Each one ends where it starts, so it can run in a loop. */
const shapes: Record<SignalKind, (x: number) => number> = {
  // Quiet brain waves, then the large sharp waves of a seizure.
  eeg: (x) => {
    const quiet = 0.16 * Math.sin(turn * 11 * x) + 0.1 * Math.sin(turn * 23 * x + 1) + 0.07 * Math.sin(turn * 37 * x);
    const spike = 2 * Math.abs(((x * 17) % 1) - 0.5) * 2 - 1;
    return quiet + 0.9 * bump(x, 0.6, 0.17) * spike;
  },
  // Four heartbeats.
  ecg: (x) => {
    const t = (x * 4) % 1;
    return 0.16 * bump(t, 0.22, 0.04) - 0.16 * bump(t, 0.36, 0.014) + bump(t, 0.4, 0.016) - 0.3 * bump(t, 0.445, 0.016) + 0.26 * bump(t, 0.66, 0.06);
  },
  // The slow waves of deep sleep, with one short burst.
  sleep: (x) => 0.62 * Math.sin(turn * 5 * x) + 0.16 * Math.sin(turn * 9 * x) + 0.3 * bump(x, 0.42, 0.06) * Math.sin(turn * 60 * x),
  // Three spoken words.
  voice: (x) => {
    const loud = bump(x, 0.2, 0.08) + 0.75 * bump(x, 0.48, 0.1) + 0.9 * bump(x, 0.8, 0.07);
    return loud * Math.sin(turn * 64 * x) * (0.7 + 0.3 * Math.sin(turn * 13 * x));
  },
};

const pathOf = (kind: SignalKind) => {
  const points: string[] = [];
  for (let x = 0; x <= width * 2; x += 2) {
    points.push(`${x} ${(26 - shapes[kind]((x % width) / width) * 21).toFixed(1)}`);
  }
  return `M${points.join('L')}`;
};

/** A drawing of a signal, not a recording. */
export default function SignalTrace({ kind }: { kind: SignalKind }) {
  const path = pathOf(kind);
  return (
    <div className="cyber-trace" aria-hidden="true">
      <svg viewBox={`0 0 ${width * 2} 52`} preserveAspectRatio="none">
        <path className="ghost" d={path} />
        <path className="ghost-2" d={path} />
        <path d={path} />
      </svg>
    </div>
  );
}
