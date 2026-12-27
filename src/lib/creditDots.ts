import { courseCategories, type CourseItem } from '@/data/education';

/** Shown in this order, best first. */
export const gradeOrder = ['A+', 'A', 'A-', 'B+'] as const;
export type Grade = (typeof gradeOrder)[number];

export const gradeColours: Record<Grade, string> = { 'A+': '#EF4050', A: '#7DB4D6', 'A-': '#C9DEEA', 'B+': '#FDF0D5' };

/** Short names for the subject groups in data/education.ts, in the same order. */
export const subjectLabels = ['Algorithms', 'Software', 'Systems', 'Maths and science', 'Thesis and practicum', 'Communication'];

/** One dot stands for one credit. */
export interface CreditDot {
  course: CourseItem;
  subject: number;
  grade: Grade;
}

/** A course with a lab has two grades, such as "B+ / A+". It is counted under the first, the course itself. */
export const mainGrade = (course: CourseItem) => course.grade.split(' / ')[0];

export const creditDots: CreditDot[] = courseCategories.flatMap((category, subject) =>
  category.courses.flatMap((course) =>
    Array.from({ length: course.credits }, () => ({ course, subject, grade: mainGrade(course) as Grade }))
  )
);

export const creditsWith = (grade: Grade) => creditDots.filter((dot) => dot.grade === grade).length;
export const allCourses = courseCategories.flatMap((category, subject) => category.courses.map((course) => ({ course, subject })));

/** Used in links, so "CSC 383 & 384" becomes "csc-383-384". */
export const courseSlug = (course: CourseItem) => course.code.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export type Arrangement = 'cgpa' | 'subject' | 'grade';

export interface Cluster {
  label: string;
  x: number;
  y: number;
  radius: number;
}

export interface Layout {
  spots: { x: number; y: number }[];
  dotRadius: number;
  clusters: Cluster[];
}

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

/** Threads the dots along large, thin lettering, evenly spaced like beads. */
function spellOut(text: string, count: number, width: number, height: number, fontFamily: string): Layout {
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(width);
  canvas.height = Math.round(height);
  const context = canvas.getContext('2d', { willReadFrequently: true })!;
  const fit = (size: number) => `100 ${size}px ${fontFamily}`;
  context.font = fit(100);
  const size = Math.min((100 * width * 0.86) / context.measureText(text).width, height * 0.8);
  context.font = fit(size);
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(text, width / 2, height / 2 + size * 0.06);
  const { data } = context.getImageData(0, 0, canvas.width, canvas.height);

  const inside: { x: number; y: number; gap: number }[] = [];
  const step = 2;
  for (let y = 0; y < canvas.height; y += step)
    for (let x = 0; x < canvas.width; x += step)
      if (data[(y * canvas.width + x) * 4 + 3] > 110) inside.push({ x, y, gap: Infinity });

  // Each new dot goes to the emptiest place left.
  const spots: { x: number; y: number }[] = [];
  let next = inside[0];
  let closest = Infinity;
  for (let i = 0; i < count && next; i++) {
    spots.push({ x: next.x, y: next.y });
    if (i) closest = Math.min(closest, next.gap);
    const last = next;
    next = inside[0];
    for (const place of inside) {
      place.gap = Math.min(place.gap, Math.hypot(place.x - last.x, place.y - last.y));
      if (place.gap > next.gap) next = place;
    }
  }
  spots.sort((a, b) => a.x - b.x);
  return { spots, dotRadius: closest * 0.56, clusters: [] };
}

/** Gathers dots into round groups, laid out in rows. */
function gather(groupOf: (dot: CreditDot) => number, labels: string[], rows: number[][], width: number, height: number): Layout {
  const members = labels.map((_, group) => creditDots.flatMap((dot, i) => (groupOf(dot) === group ? [i] : [])));
  const spanOf = (group: number) => Math.sqrt(members[group].length);
  const labelSpace = 44;
  const gap = 18;
  // The largest dot spacing at which every row fits across and all rows fit down.
  const spacing = Math.min(
    ...rows.map((row) => (width - gap * (row.length + 1)) / (2 * row.reduce((sum, group) => sum + spanOf(group), 0))),
    (height - rows.length * (labelSpace + gap)) / (2 * rows.reduce((sum, row) => sum + Math.max(...row.map(spanOf)), 0)),
    15
  );
  const spots: { x: number; y: number }[] = Array(creditDots.length);
  const clusters: Cluster[] = Array(labels.length);
  const rowHeights = rows.map((row) => 2 * spacing * Math.max(...row.map(spanOf)) + labelSpace);
  let top = (height - rowHeights.reduce((sum, rowHeight) => sum + rowHeight, 0)) / (rows.length + 1);
  const rowGap = top;
  rows.forEach((row, r) => {
    const used = row.reduce((sum, group) => sum + 2 * spacing * spanOf(group), 0);
    const between = (width - used) / (row.length + 1);
    let left = between;
    row.forEach((group) => {
      const radius = spacing * spanOf(group);
      const x = left + radius;
      const y = top + (rowHeights[r] - labelSpace) / 2;
      members[group].forEach((dot, i) => {
        const distance = spacing * Math.sqrt(i + 0.5);
        spots[dot] = { x: x + Math.cos(i * GOLDEN_ANGLE) * distance, y: y + Math.sin(i * GOLDEN_ANGLE) * distance };
      });
      clusters[group] = { label: labels[group], x, y, radius };
      left += radius * 2 + between;
    });
    top += rowHeights[r] + rowGap;
  });
  return { spots, dotRadius: spacing * 0.78, clusters };
}

export function arrange(arrangement: Arrangement, width: number, height: number, cgpa: string, fontFamily: string): Layout {
  const isNarrow = width < 520;
  if (arrangement === 'cgpa') return spellOut(cgpa, creditDots.length, width, height, fontFamily);
  if (arrangement === 'subject')
    return gather((dot) => dot.subject, subjectLabels, isNarrow ? [[0, 1], [2, 3], [4, 5]] : [[0, 1, 2], [3, 4, 5]], width, height);
  return gather((dot) => gradeOrder.indexOf(dot.grade), [...gradeOrder], isNarrow ? [[0], [1, 2, 3]] : [[0, 1], [2, 3]], width, height);
}
