const cell = 96;
const turn = Math.PI * 2;
const n = (value: number) => value.toFixed(1);

/** A closed outline around a centre. The radius at each angle is multiplied by `wobble`. */
const outline = (cx: number, cy: number, rx: number, ry: number, wobble: (angle: number) => number = () => 1, steps = 72) => {
  const points = Array.from({ length: steps }, (_, i) => {
    const angle = (i / steps) * turn;
    return `${n(cx + rx * wobble(angle) * Math.sin(angle))} ${n(cy - ry * wobble(angle) * Math.cos(angle))}`;
  });
  return `M${points.join('L')}Z`;
};

/** Each picture is drawn in a box of 96 by 80, starting at x. They follow the topics: brain, chest, bone, eye and cells. */
const pictures: ((x: number) => string)[] = [
  // A slice of the brain, seen from above.
  (x) =>
    [
      outline(x + 48, 40, 27, 34),
      outline(x + 48, 40, 22, 29, (a) => 1 + 0.055 * Math.sin(13 * a) + 0.03 * Math.sin(5 * a), 110),
      `M${x + 48} 12V27M${x + 48} 53V68`,
      `M${x + 46} 31q-9 -3 -8 5q1 5 6 6q-3 4 -7 9M${x + 50} 31q9 -3 8 5q-1 5 -6 6q3 4 7 9`,
      `M${x + 31} 28q5 2 7 -4M${x + 65} 28q-5 2 -7 -4M${x + 28} 45q6 -2 7 4M${x + 68} 45q-6 -2 -7 4`,
    ].join(''),
  // Lungs and ribs, as on a chest X-ray.
  (x) =>
    [
      `M${x + 44} 17C${x + 33} 13 ${x + 22} 30 ${x + 20} 62C${x + 28} 67 ${x + 39} 62 ${x + 44} 57Z`,
      `M${x + 52} 17C${x + 63} 13 ${x + 74} 30 ${x + 76} 62C${x + 68} 67 ${x + 59} 62 ${x + 55} 57C${x + 60} 50 ${x + 57} 42 ${x + 52} 39Z`,
      ...[26, 35, 44, 53].map((y) => `M${x + 43} ${y}Q${x + 31} ${y - 5} ${x + 23} ${y + 5}M${x + 53} ${y}Q${x + 65} ${y - 5} ${x + 73} ${y + 5}`),
      `M${x + 48} 8V72`,
    ].join(''),
  // A long bone with a break in the middle.
  (x) =>
    [
      `M${x + 41} 24C${x + 32} 24 ${x + 31} 10 ${x + 41} 10C${x + 45} 5 ${x + 51} 5 ${x + 55} 10C${x + 65} 10 ${x + 64} 24 ${x + 55} 24L${x + 53} 37L${x + 48} 34L${x + 45} 39L${x + 42} 36Z`,
      `M${x + 44} 42L${x + 47} 45L${x + 50} 40L${x + 55} 43L${x + 57} 56C${x + 66} 56 ${x + 67} 70 ${x + 57} 70C${x + 53} 75 ${x + 47} 75 ${x + 43} 70C${x + 33} 70 ${x + 34} 56 ${x + 43} 56Z`,
    ].join(''),
  // The back of the eye, with its vessels.
  (x) =>
    [
      outline(x + 48, 40, 31, 31),
      outline(x + 62, 39, 5.5, 6.5),
      `M${x + 61} 34C${x + 57} 21 ${x + 44} 17 ${x + 28} 24M${x + 52} 21C${x + 47} 26 ${x + 43} 28 ${x + 37} 28`,
      `M${x + 61} 45C${x + 57} 59 ${x + 44} 63 ${x + 28} 56M${x + 52} 59C${x + 47} 54 ${x + 43} 52 ${x + 37} 52`,
      `M${x + 66} 35C${x + 69} 29 ${x + 70} 25 ${x + 68} 20M${x + 66} 44C${x + 69} 50 ${x + 70} 54 ${x + 68} 60`,
      outline(x + 36, 40, 3.5, 3.5, undefined, 20),
    ].join(''),
  // Blood cells. The ring inside one of them is a parasite.
  (x) =>
    [
      outline(x + 34, 28, 17, 17, (a) => 1 + 0.03 * Math.sin(3 * a)),
      outline(x + 65, 40, 16, 16, (a) => 1 + 0.05 * Math.sin(4 * a)),
      outline(x + 38, 62, 13, 13, (a) => 1 + 0.04 * Math.sin(5 * a)),
      outline(x + 65, 40, 7, 6.5, (a) => 1 + 0.08 * Math.sin(3 * a), 36),
      outline(x + 70, 35, 1.8, 1.8, undefined, 12),
      outline(x + 34, 28, 6.5, 6.5, undefined, 28),
      outline(x + 38, 62, 4.5, 4.5, undefined, 24),
    ].join(''),
];

const loop = cell * pictures.length;
const path = [0, loop].map((start) => pictures.map((draw, i) => draw(start + i * cell)).join('')).join('');

/** Drawings of medical scans that pass through a detector. */
export default function ScanTrace() {
  return (
    <div className="cyber-trace is-scan" aria-hidden="true">
      <svg viewBox={`0 0 ${loop * 2} 80`}>
        <path className="ghost" d={path} />
        <path className="ghost-2" d={path} />
        <path d={path} />
      </svg>
      <span className="cyber-detector">
        <i />
      </span>
    </div>
  );
}
