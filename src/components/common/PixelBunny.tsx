import { bunnyFrames, bunnyPalette, type BunnyAction } from '@/data/pixelBunny';

/** One SVG path per colour, with each run of equal pixels drawn as a single bar. */
function toPaths(frames: string[][]): [colour: string, path: string][] {
  const width = frames[0][0].length;
  const paths: Record<string, string> = {};
  frames.forEach((rows, frame) =>
    rows.forEach((row, y) => {
      for (const run of Array.from(row.matchAll(/([^.])\1*/g))) {
        const x = frame * width + (run.index ?? 0);
        paths[run[1]] = `${paths[run[1]] ?? ''}M${x} ${y}h${run[0].length}v1h-${run[0].length}z`;
      }
    })
  );
  return Object.entries(paths).map(([key, path]) => [bunnyPalette[key], path]);
}

const sprites = Object.fromEntries(
  Object.entries(bunnyFrames).map(([action, frames]) => [
    action,
    { count: frames.length, width: frames[0][0].length, height: frames[0].length, paths: toPaths(frames) },
  ])
) as Record<BunnyAction, { count: number; width: number; height: number; paths: [string, string][] }>;

interface PixelSpriteProps {
  action: BunnyAction;
  /** Screen pixels per drawn pixel. Whole numbers keep the edges sharp. */
  scale?: number;
  /** Milliseconds each frame stays on screen. */
  frameMs?: number;
  className?: string;
}

/**
 * Plays a pixel-art animation. All frames sit side by side in one strip, and CSS
 * jumps from frame to frame, so it stays smooth while a page is loading.
 */
export default function PixelSprite({ action, scale = 4, frameMs = 130, className = '' }: PixelSpriteProps) {
  const { count, width, height, paths } = sprites[action];
  return (
    <span
      aria-hidden="true"
      className={`block overflow-hidden ${className}`}
      style={{ width: width * scale, height: height * scale }}
    >
      <svg
        viewBox={`0 0 ${width * count} ${height}`}
        width={width * count * scale}
        height={height * scale}
        shapeRendering="crispEdges"
        className="block max-w-none"
        style={count > 1 ? { animation: `pixel-frames ${count * frameMs}ms steps(${count}) infinite` } : undefined}
      >
        {paths.map(([colour, path]) => (
          <path key={colour} d={path} fill={colour} />
        ))}
      </svg>
    </span>
  );
}
