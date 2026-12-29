'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { courseCategories, type CourseItem } from '@/data/education';
import { profileData } from '@/data/profile';
import { prefersReducedMotion, prepareCanvas, useFrameWhileVisible } from '@/lib/canvas';
import {
  allCourses,
  arrange,
  courseSlug,
  creditDots,
  creditsWith,
  gradeColours,
  gradeOrder,
  mainGrade,
  type Arrangement,
  type Grade,
  type Layout,
} from '@/lib/creditDots';

const CGPA = profileData.cgpa.split(' ')[0];
const TOUR: Arrangement[] = ['cgpa', 'subject', 'grade'];
const TOUR_MS = 5200;

const arrangements: { id: Arrangement; label: string }[] = [
  { id: 'cgpa', label: `CGPA ${CGPA}` },
  { id: 'subject', label: 'By subject' },
  { id: 'grade', label: 'By grade' },
];

interface MovingDot {
  x: number;
  y: number;
  speedX: number;
  speedY: number;
  /** How quickly it answers, so the dots travel as a loose flock. */
  pull: number;
}

const choice = (isOn: boolean) =>
  `inline-flex min-h-[2.75rem] items-center rounded-full px-4 text-[0.9375rem] font-semibold transition-colors ${
    isOn ? 'bg-white text-ink-primary' : 'bg-deep-raised text-white hover:bg-deep-line'
  }`;

/** Every credit of the degree as one dot, next to the list of courses they came from. */
export default function CreditField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const dots = useRef<MovingDot[]>([]);
  const layout = useRef<{ key: string; value: Layout } | null>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const isStill = useRef(false);
  const fontFamily = useRef('sans-serif');

  const [arrangement, setArrangement] = useState<Arrangement>('cgpa');
  const [isTouched, setIsTouched] = useState(false);
  const [isOnScreen, setIsOnScreen] = useState(false);
  const [subject, setSubject] = useState(0);
  const [openCourse, setOpenCourse] = useState<string | null>(null);
  const [hovered, setHovered] = useState<CourseItem | null>(null);

  useEffect(() => {
    isStill.current = prefersReducedMotion();
    const canvas = canvasRef.current!;
    // Canvas text cannot use CSS variables, so read the real name of the font.
    fontFamily.current = getComputedStyle(canvas).fontFamily;
    document.fonts.ready.then(() => {
      layout.current = null;
    });
    const observer = new IntersectionObserver(([entry]) => setIsOnScreen(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(canvas);

    // Search results link to /education/?course=csc-391#credits
    const wanted = new URLSearchParams(window.location.search).get('course');
    const match = allCourses.find(({ course }) => courseSlug(course) === wanted);
    if (match) showCourse(match.subject, match.course.code);
    if (match) setArrangement('subject');
    return () => observer.disconnect();
  }, []);

  // Until a visitor joins in, show each arrangement in turn.
  useEffect(() => {
    if (!isOnScreen || isTouched || isStill.current) return;
    const timer = setTimeout(() => setArrangement(TOUR[(TOUR.indexOf(arrangement) + 1) % TOUR.length]), TOUR_MS);
    return () => clearTimeout(timer);
  }, [arrangement, isOnScreen, isTouched]);

  const lit = hovered?.code ?? openCourse;

  useFrameWhileVisible(canvasRef, (time) => {
    const { context, width, height } = prepareCanvas(canvasRef.current!);
    const key = `${arrangement} ${width} ${height}`;
    if (layout.current?.key !== key) {
      layout.current = { key, value: arrange(arrangement, width, height, CGPA, fontFamily.current) };
    }
    const { spots, dotRadius, clusters } = layout.current.value;
    if (dots.current.length === 0) {
      dots.current = creditDots.map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        speedX: 0,
        speedY: 0,
        pull: 0.012 + Math.random() * 0.02,
      }));
    }

    dots.current.forEach((dot, i) => {
      const spot = spots[i];
      if (isStill.current) {
        dot.x = spot.x;
        dot.y = spot.y;
        return;
      }
      dot.speedX = (dot.speedX + (spot.x - dot.x) * dot.pull) * 0.86;
      dot.speedY = (dot.speedY + (spot.y - dot.y) * dot.pull) * 0.86;
      if (pointer.current) {
        const dx = dot.x - pointer.current.x;
        const dy = dot.y - pointer.current.y;
        const distance = Math.max(1, Math.hypot(dx, dy));
        const push = Math.max(0, 1 - distance / 62) ** 2 * 0.8;
        dot.speedX += (dx / distance) * push;
        dot.speedY += (dy / distance) * push;
      }
      dot.x += dot.speedX;
      dot.y += dot.speedY;
    });

    const isSubjectView = arrangement === 'subject';
    context.textAlign = 'center';
    clusters.forEach((cluster, index) => {
      if (isSubjectView && isTouched && index === subject) {
        context.fillStyle = 'rgba(181, 206, 221, 0.12)';
        context.beginPath();
        context.arc(cluster.x, cluster.y, cluster.radius + 10, 0, Math.PI * 2);
        context.fill();
      }
      const credits = creditDots.filter((dot) => (isSubjectView ? dot.subject === index : dot.grade === cluster.label)).length;
      context.fillStyle = '#FFFFFF';
      context.font = `700 ${width < 520 ? 14 : 16}px ${fontFamily.current}`;
      context.fillText(cluster.label, cluster.x, cluster.y + cluster.radius + 24);
      context.fillStyle = '#B5CEDD';
      context.font = `500 13px ${fontFamily.current}`;
      context.fillText(`${credits} credits`, cluster.x, cluster.y + cluster.radius + 41);
    });

    dots.current.forEach((dot, i) => {
      const credit = creditDots[i];
      const isLit = lit === credit.course.code;
      const breathe = isStill.current ? 1 : 1 + Math.sin(time / 900 + i * 1.3) * 0.05;
      context.globalAlpha = lit && !isLit ? 0.28 : 1;
      context.fillStyle = gradeColours[credit.grade];
      context.beginPath();
      context.arc(dot.x, dot.y, dotRadius * breathe * (isLit ? 1.18 : 1), 0, Math.PI * 2);
      context.fill();
      if (isLit) {
        context.lineWidth = 2;
        context.strokeStyle = '#FFFFFF';
        context.stroke();
      }
    });
    context.globalAlpha = 1;
  });

  const findDot = (event: React.PointerEvent | React.MouseEvent) => {
    const box = canvasRef.current!.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    let best: number | null = null;
    let bestDistance = (layout.current?.value.dotRadius ?? 6) + 7;
    dots.current.forEach((dot, i) => {
      const distance = Math.hypot(dot.x - x, dot.y - y);
      if (distance < bestDistance) {
        best = i;
        bestDistance = distance;
      }
    });
    return best === null ? null : creditDots[best];
  };

  function showCourse(nextSubject: number, code: string | null) {
    setIsTouched(true);
    setSubject(nextSubject);
    setOpenCourse(code);
    // Only the list scrolls, never the page.
    requestAnimationFrame(() => {
      const list = listRef.current;
      const row = code && list?.querySelector<HTMLElement>(`[data-code="${code}"]`);
      list?.scrollTo({ top: row ? row.offsetTop - 12 : 0, behavior: 'smooth' });
    });
  }

  const category = courseCategories[subject];
  const subjectCredits = category.courses.reduce((sum, course) => sum + course.credits, 0);

  return (
    <section id="credits" className="wrap pb-8 pt-6 sm:pt-10">
      <h2 className="title-lg max-w-[22ch]">
        {creditDots.length} credits, {creditDots.length} dots
      </h2>
      <p className="mb-9 mt-4 max-w-[62ch] text-lg text-ink-muted">
        Each dot is one credit of my degree, coloured by grade. {creditsWith('A+')} of them are A+. Point at a dot to see
        the course behind it.
      </p>

      <div className="on-deep overflow-hidden rounded-3xl bg-deep text-deep-text">
        <div className="grid lg:h-[42.5rem] lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <div className="flex min-h-0 flex-col">
            <div className="flex flex-wrap gap-2 p-4 sm:p-6 sm:pb-3" role="group" aria-label="Arrange the dots">
              {arrangements.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={arrangement === id}
                  onClick={() => {
                    setIsTouched(true);
                    setArrangement(id);
                  }}
                  className={choice(arrangement === id)}
                >
                  {label}
                </button>
              ))}
            </div>
            <canvas
              ref={canvasRef}
              role="img"
              aria-label={`${creditDots.length} dots, one for each credit. The same courses are in the list.`}
              onPointerMove={(event) => {
                if (event.pointerType !== 'mouse') return;
                const box = event.currentTarget.getBoundingClientRect();
                pointer.current = { x: event.clientX - box.left, y: event.clientY - box.top };
                const found = findDot(event)?.course ?? null;
                if (found?.code !== hovered?.code) setHovered(found);
              }}
              onPointerLeave={() => {
                pointer.current = null;
                setHovered(null);
              }}
              onClick={(event) => {
                // The dots shy away from the mouse, so a click also counts for the course already pointed at.
                const code = findDot(event)?.course.code ?? hovered?.code;
                const found = allCourses.find(({ course }) => course.code === code);
                if (found) showCourse(found.subject, found.course.code);
              }}
              className={`h-[27.5rem] w-full font-display sm:h-[32.5rem] lg:h-auto lg:min-h-0 lg:flex-1 ${hovered ? 'cursor-pointer' : ''}`}
            />
            <div className="flex min-h-[4.5rem] flex-wrap items-center gap-x-6 gap-y-2 border-t border-deep-line px-4 py-3 sm:px-6">
              {hovered ? (
                <p>
                  <strong className="text-white">{hovered.name}</strong>, {hovered.credits} credits, grade {hovered.grade}
                </p>
              ) : (
                <ul className="flex flex-wrap gap-x-5 gap-y-1.5" aria-label="What the colours mean">
                  {gradeOrder.map((grade) => (
                    <li key={grade} className="flex items-center gap-2 text-[0.9375rem]">
                      <span className="h-3 w-3 rounded-full" style={{ backgroundColor: gradeColours[grade] }} aria-hidden="true" />
                      <strong className="text-white">{grade}</strong> {creditsWith(grade)} credits
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="flex min-h-0 flex-col border-t border-deep-line lg:border-l lg:border-t-0">
            <div className="p-4 pb-3 sm:p-6 sm:pb-4">
              <label className="block text-sm" htmlFor="course-subject">
                Courses in
              </label>
              <div className="relative mt-1">
                <select
                  id="course-subject"
                  value={subject}
                  onChange={(event) => {
                    showCourse(Number(event.target.value), null);
                    setArrangement('subject');
                  }}
                  className="min-h-[3rem] w-full cursor-pointer appearance-none truncate rounded-xl bg-deep-raised pl-4 pr-11 text-base font-semibold text-white"
                >
                  {courseCategories.map((item, index) => (
                    <option key={item.category} value={index} className="bg-deep text-white">
                      {item.category}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-accent-soft"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-2 text-[0.9375rem]">
                {category.courses.length} courses, {subjectCredits} credits
              </p>
            </div>
            <ul ref={listRef} className="relative min-h-0 flex-1 divide-y divide-deep-line overflow-y-auto border-t border-deep-line">
              {category.courses.map((course) => {
                const isOpen = openCourse === course.code;
                return (
                  <li
                    key={course.code}
                    data-code={course.code}
                    onPointerEnter={(event) => event.pointerType === 'mouse' && setHovered(course)}
                    onPointerLeave={() => setHovered(null)}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => {
                        setIsTouched(true);
                        setOpenCourse(isOpen ? null : course.code);
                      }}
                      className={`flex w-full items-center gap-4 px-4 py-3 text-left transition-colors hover:bg-deep-raised sm:px-6 ${
                        isOpen ? 'bg-deep-raised' : ''
                      }`}
                    >
                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{ backgroundColor: gradeColours[mainGrade(course) as Grade] ?? '#2B5B78' }}
                        aria-hidden="true"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold leading-snug text-white">{course.name}</span>
                        <span className="block text-sm">
                          {course.code}
                          {course.credits > 0 && `, ${course.credits} ${course.credits === 1 ? 'credit' : 'credits'}`}
                        </span>
                      </span>
                      <span className="shrink-0 font-display text-lg font-bold text-white">{course.grade}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-accent-soft transition-transform ${isOpen ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="bg-deep-raised px-4 pb-4 pl-11 text-[0.9375rem] leading-relaxed sm:px-6 sm:pl-[3.25rem]">
                        {course.description}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm text-ink-subtle">A course with a lab shows both grades, and its dots use the first one.</p>
    </section>
  );
}
