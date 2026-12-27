/** Seconds between beats at rest, about 72 beats a minute. */
const RESTING_GAP = 0.83;
export const SAMPLE_RATE = 200;
/** A beat counts as early when it arrives in less than this share of the usual gap. */
const EARLY_SHARE = 0.8;

/** Waves around the sharp R peak: [height, seconds from the peak, width]. */
const NORMAL = [
  [0.11, -0.16, 0.022],
  [-0.1, -0.023, 0.008],
  [1, 0, 0.0095],
  [-0.24, 0.024, 0.009],
  [0.25, 0.19, 0.035],
] as const;
/** An early beat from the lower chambers is wide, has no P wave, and its T wave points down. */
const EARLY = [
  [1.12, 0, 0.032],
  [-0.38, 0.085, 0.034],
  [-0.24, 0.25, 0.05],
] as const;

export interface DetectedBeat {
  time: number;
  isEarly: boolean;
}

/** Makes a simulated heartbeat, one sample at a time. */
export class HeartSimulator {
  time = 0;
  private beats: { time: number; isEarly: boolean }[] = [{ time: 0.4, isEarly: false }];
  private wantsEarly = false;

  constructor(private readonly random: () => number = Math.random) {}

  addEarlyBeat() {
    this.wantsEarly = true;
  }

  next(): number {
    this.time += 1 / SAMPLE_RATE;
    const last = this.beats[this.beats.length - 1];
    if (this.time > last.time + 0.3) {
      const isEarly = this.wantsEarly && !last.isEarly;
      if (isEarly) this.wantsEarly = false;
      // The heart pauses after an early beat, then carries on as before.
      const gap = isEarly ? 0.58 : last.isEarly ? 1.4 : 1 + (this.random() - 0.5) * 0.07;
      this.beats.push({ time: last.time + RESTING_GAP * gap, isEarly });
      if (this.beats.length > 5) this.beats.shift();
    }
    const wander = Math.sin(this.time * 1.7) * 0.025 + (this.random() - 0.5) * 0.03;
    return this.beats.reduce(
      (sum, beat) =>
        (beat.isEarly ? EARLY : NORMAL).reduce(
          (total, [height, offset, width]) =>
            total + height * Math.exp(-((this.time - beat.time - offset) ** 2) / (2 * width ** 2)),
          sum
        ),
      wander
    );
  }
}

/**
 * Finds beats in the signal alone, without knowing what the simulator did: a peak above
 * half height is a beat, and one that comes well before the usual gap is early.
 */
export class BeatDetector {
  private before = 0;
  private previous = 0;
  private lastBeat: number | null = null;
  private gaps: number[] = [];

  /** The usual time between beats: the median of the recent regular gaps. */
  get usualGap(): number | null {
    if (this.gaps.length < 2) return null;
    return [...this.gaps].sort((a, b) => a - b)[Math.floor(this.gaps.length / 2)];
  }

  read(value: number, time: number): DetectedBeat | null {
    const isPeak = this.previous > 0.55 && this.previous >= this.before && this.previous > value;
    const peakTime = time - 1 / SAMPLE_RATE;
    this.before = this.previous;
    this.previous = value;
    if (!isPeak || (this.lastBeat !== null && peakTime - this.lastBeat < 0.25)) return null;

    const gap = this.lastBeat === null ? null : peakTime - this.lastBeat;
    this.lastBeat = peakTime;
    const usual = this.usualGap;
    const isEarly = gap !== null && usual !== null && gap < usual * EARLY_SHARE;
    const isRegular = gap !== null && (usual === null || Math.abs(gap - usual) < usual * (1 - EARLY_SHARE));
    if (isRegular) this.gaps = [...this.gaps.slice(-7), gap];
    return { time: peakTime, isEarly };
  }
}
