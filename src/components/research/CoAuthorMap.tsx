'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { ResearchPublication } from '@/data/research';
import { clamp, prefersReducedMotion, prepareCanvas, useFrameWhileVisible } from '@/lib/canvas';

interface Person {
  name: string;
  papers: number;
  x: number;
  y: number;
  /** Papers written together, by the other person's index. */
  links: Map<number, number>;
}

const ME = 0;
const BLOOM_MS = 1600;

/** Places everyone so that people who write together sit close to each other. The first person is me. */
function layOut(papers: ResearchPublication[]): Person[] {
  const people: Person[] = [];
  const indexOf = new Map<string, number>();
  const find = (name: string) => {
    if (!indexOf.has(name)) {
      const angle = people.length * 2.4;
      const distance = people.length ? 90 + people.length * 5 : 0;
      indexOf.set(name, people.length);
      people.push({ name, papers: 0, x: Math.cos(angle) * distance, y: Math.sin(angle) * distance, links: new Map() });
    }
    return indexOf.get(name)!;
  };
  find('Obaidul Haque');
  papers.forEach((paper) => {
    const team = paper.authorList.map((name) => find(name.trim()));
    team.forEach((a) => {
      people[a].papers++;
      team.forEach((b) => a !== b && people[a].links.set(b, (people[a].links.get(b) ?? 0) + 1));
    });
  });

  for (let round = 0; round < 420; round++) {
    const cooling = 1 - round / 420;
    const moves = people.map(() => ({ x: 0, y: 0 }));
    for (let a = 0; a < people.length; a++) {
      for (let b = a + 1; b < people.length; b++) {
        const dx = people[a].x - people[b].x;
        const dy = people[a].y - people[b].y;
        const distance = Math.max(1, Math.hypot(dx, dy));
        const isMine = a === ME;
        const shared = people[a].links.get(b) ?? 0;
        // Frequent co-authors are drawn larger, so they need more room.
        const push = (5200 * (1 + (Math.min(people[a].papers, 14) + people[b].papers) / 5)) / distance ** 2;
        const pull = shared ? (distance - (isMine ? 230 - people[b].papers * 6 : 95)) * (isMine ? 0.03 : 0.02) : 0;
        const force = (push - pull) / distance;
        moves[a].x += dx * force;
        moves[a].y += dy * force;
        moves[b].x -= dx * force;
        moves[b].y -= dy * force;
      }
    }
    people.forEach((person, index) => {
      if (index === ME) return;
      person.x += clamp(moves[index].x, -16, 16) * cooling;
      person.y += clamp(moves[index].y, -16, 16) * cooling;
    });
  }
  return people;
}

interface Props {
  papers: ResearchPublication[];
  selectedAuthor: string | null;
  onSelectAuthor: (author: string | null) => void;
}

/** Everyone I have written a paper with. Lines join people who share a paper; bigger means more papers. */
export default function CoAuthorMap({ papers, selectedAuthor, onSelectAuthor }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const people = useMemo(() => layOut(papers), [papers]);
  const named = useMemo(
    () =>
      people
        .map((_, index) => index)
        .slice(1)
        .sort((a, b) => people[b].papers - people[a].papers)
        .slice(0, 8),
    [people]
  );
  const bloomStart = useRef<number | null>(null);
  /** Where each person was last drawn, for finding who is under the pointer. */
  const drawn = useRef<{ x: number; y: number; radius: number }[]>([]);
  const isStill = useRef(false);
  const fontFamily = useRef('sans-serif');

  useEffect(() => {
    isStill.current = prefersReducedMotion();
    fontFamily.current = getComputedStyle(canvasRef.current!).fontFamily;
  }, []);

  const selected = selectedAuthor ? people.findIndex((person) => person.name === selectedAuthor) : -1;
  const focus = hovered ?? (selected > 0 ? selected : null);

  useFrameWhileVisible(canvasRef, (time) => {
    const { context, width, height } = prepareCanvas(canvasRef.current!);
    bloomStart.current ??= time;
    const bloom = isStill.current ? 1 : 1 - (1 - clamp((time - bloomStart.current) / BLOOM_MS)) ** 4;
    const reachX = Math.max(...people.map((person) => Math.abs(person.x)));
    const reachY = Math.max(...people.map((person) => Math.abs(person.y)));
    const isSmall = width < 600;
    const scaleX = (width / 2 - (isSmall ? 26 : 90)) / reachX;
    const scaleY = (height / 2 - 40) / reachY;

    drawn.current = people.map((person, index) => {
      const drift = isStill.current || index === ME ? 0 : 3;
      return {
        x: width / 2 + person.x * scaleX * bloom + Math.sin(time / 1900 + index * 1.7) * drift,
        y: height / 2 + person.y * scaleY * bloom + Math.cos(time / 2300 + index * 2.3) * drift,
        radius: (index === ME ? 24 : 4 + Math.sqrt(person.papers) * 4) * (isSmall ? 0.72 : 1),
      };
    });

    const isLit = (index: number) => focus === null || index === focus || people[focus].links.has(index);
    people.forEach((person, a) => {
      person.links.forEach((shared, b) => {
        if (b < a) return;
        const isFocused = focus !== null && (a === focus || b === focus);
        const strength = a === ME ? 0.1 : 0.16 + shared * 0.05;
        context.globalAlpha = bloom * (isFocused ? 0.85 : focus === null ? strength : strength * 0.25);
        context.strokeStyle = isFocused ? '#FDF0D5' : '#B5CEDD';
        context.lineWidth = isFocused ? 1 + shared * 0.35 : 1;
        context.beginPath();
        context.moveTo(drawn.current[a].x, drawn.current[a].y);
        context.lineTo(drawn.current[b].x, drawn.current[b].y);
        context.stroke();
      });
    });

    drawn.current.forEach(({ x, y, radius }, index) => {
      context.globalAlpha = isLit(index) ? 1 : 0.22;
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fillStyle = index === ME ? '#C1121F' : index === focus ? '#FDF0D5' : '#8DB4CD';
      context.fill();
      if (index === ME || index === selected) {
        context.lineWidth = 3;
        context.strokeStyle = '#FFFFFF';
        context.stroke();
      }
    });

    context.textAlign = 'center';
    context.lineJoin = 'round';
    context.font = `600 ${isSmall ? 13 : 15}px ${fontFamily.current}`;
    context.lineWidth = 4;
    context.strokeStyle = '#003049';
    context.fillStyle = '#FFFFFF';
    context.globalAlpha = bloom;
    const wanted = focus !== null && focus !== ME ? [focus, ME] : [ME, ...(isSmall ? named.slice(0, 3) : named)];
    // My own dot counts as taken, so no name is written across it.
    const me = drawn.current[ME];
    const placed = [-8, 8].map((offset) => ({ x: me.x, y: me.y + offset, half: me.radius }));
    wanted.forEach((index) => {
      const { x, y, radius } = drawn.current[index];
      const half = context.measureText(people[index].name).width / 2 + 6;
      const labelX = clamp(x, half, width - half);
      // Below the dot, or above it if that spot is taken. With no free spot the name is left out.
      const labelY = [y + radius + 18, y - radius - 9].find(
        (spot) =>
          spot > 18 &&
          spot < height - 6 &&
          placed.every((other) => Math.abs(other.y - spot) > 19 || Math.abs(other.x - labelX) > other.half + half)
      );
      if (labelY === undefined) return;
      placed.push({ x: labelX, y: labelY, half });
      context.strokeText(people[index].name, labelX, labelY);
      context.fillText(people[index].name, labelX, labelY);
    });
    context.globalAlpha = 1;
  });

  const findPerson = (event: React.MouseEvent) => {
    const box = canvasRef.current!.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    let best: number | null = null;
    let bestDistance = Infinity;
    drawn.current.forEach((spot, index) => {
      const distance = Math.hypot(spot.x - x, spot.y - y) - spot.radius;
      if (distance < 12 && distance < bestDistance) {
        best = index;
        bestDistance = distance;
      }
    });
    return best;
  };

  const person = focus === null ? null : people[focus];
  return (
    <div className="on-deep overflow-hidden rounded-3xl bg-deep text-deep-text">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={`Map of the ${people.length - 1} people I have written papers with. The same people are listed below.`}
        onPointerMove={(event) => event.pointerType === 'mouse' && setHovered(findPerson(event))}
        onPointerLeave={(event) => event.pointerType === 'mouse' && setHovered(null)}
        onClick={(event) => {
          const index = findPerson(event);
          if (index === null || index === ME) onSelectAuthor(null);
          else onSelectAuthor(people[index].name === selectedAuthor ? null : people[index].name);
        }}
        className={`h-[26.25rem] w-full sm:h-[35rem] ${hovered ? 'cursor-pointer' : ''}`}
      />
      <p className="min-h-[4.5rem] border-t border-deep-line px-5 py-4 sm:px-8">
        {!person ? (
          `${people.length - 1} co-authors on ${papers.length} papers. Lines join people who share a paper. Point at or tap someone to see who they write with.`
        ) : focus === ME ? (
          <>
            <strong className="text-white">That is me</strong>, in the middle of {people.length - 1} co-authors.
          </>
        ) : (
          <>
            <strong className="text-white">{person.name}</strong>: {person.papers} {person.papers === 1 ? 'paper' : 'papers'} with me,
            alongside {person.links.size - 1} other co-authors.{' '}
            {selected === focus ? 'The papers above are filtered to these.' : 'Click to see the papers.'}
          </>
        )}
      </p>
    </div>
  );
}
