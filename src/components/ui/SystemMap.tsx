'use client';

import { useEffect, useRef, useState } from 'react';
import { systemMaps, type SystemNode } from '@/data/systemMaps';

const STEP_MS = 1900;
const WIDTH = 372;
const HEIGHT = 262;
const NODE = { width: 104, height: 50 };

const centre = (node: SystemNode) => ({ x: 56 + node.column * 130, y: 31 + node.row * 100 });

/** A diagram of how a project works. A pulse follows one request through the system, step by step. */
export default function SystemMap({ projectId }: { projectId: string }) {
  const { nodes, links, flows } = systemMaps[projectId];
  const boxRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [flowIndex, setFlowIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);

  const { steps } = flows[flowIndex];
  const step = steps[stepIndex];
  const isLastStep = stepIndex === steps.length - 1;
  const places = new Map(nodes.map((node) => [node.id, centre(node)]));
  const pulse = places.get(step.at)!;
  const cameFrom = stepIndex > 0 ? steps[stepIndex - 1].at : null;
  const visited = new Set(steps.slice(0, stepIndex + 1).map(({ at }) => at));

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(boxRef.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    // The end of the story stays a little longer, then it starts again.
    const timer = setTimeout(() => setStepIndex(isLastStep ? 0 : stepIndex + 1), isLastStep ? STEP_MS * 1.8 : STEP_MS);
    return () => clearTimeout(timer);
  }, [isVisible, stepIndex, isLastStep, flowIndex]);

  return (
    <div ref={boxRef} className="system-map rounded-2xl bg-white p-3 text-ink-primary sm:p-5">
      {flows.length > 1 && (
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Choose what to follow">
        {flows.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={index === flowIndex}
            onClick={() => {
              setFlowIndex(index);
              setStepIndex(0);
            }}
            className={`min-h-[2.5rem] rounded-full px-3.5 text-sm font-semibold transition-colors ${
              index === flowIndex ? 'bg-ink-primary text-white' : 'bg-surface hover:bg-surface-hover'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      )}

      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={`Diagram: ${nodes.map((node) => node.label).join(', ')}`} className={`system-map-drawing w-full ${flows.length > 1 ? 'mt-4' : ''}`}>
        {links.map(([from, to]) => {
          const a = places.get(from)!;
          const b = places.get(to)!;
          const isInUse = (from === cameFrom && to === step.at) || (to === cameFrom && from === step.at);
          return (
            <path
              key={`${from}-${to}`}
              d={`M${a.x} ${a.y}L${b.x} ${b.y}`}
              className={`transition-[stroke] duration-500 ${isInUse ? 'stroke-accent-primary' : 'stroke-surface-border'}`}
              strokeWidth={isInUse ? 3 : 2}
            />
          );
        })}
        <g
          className="transition-transform duration-700 ease-in-out"
          style={{ transform: `translate(${pulse.x}px, ${pulse.y}px)` }}
        >
          <rect
            x={-NODE.width / 2 - 5}
            y={-NODE.height / 2 - 5}
            width={NODE.width + 10}
            height={NODE.height + 10}
            rx="19"
            className="fill-accent-primary/25"
          />
        </g>
        {nodes.map((node) => {
          const { x, y } = places.get(node.id)!;
          const isActive = node.id === step.at;
          return (
            <g key={node.id} textAnchor="middle">
              <rect
                x={x - NODE.width / 2}
                y={y - NODE.height / 2}
                width={NODE.width}
                height={NODE.height}
                rx="14"
                strokeWidth="1.5"
                className={`transition-[fill,stroke] delay-200 duration-500 ${
                  isActive
                    ? 'fill-accent-primary stroke-accent-primary'
                    : visited.has(node.id)
                      ? 'fill-surface stroke-accent-primary/50'
                      : 'fill-canvas stroke-surface-border'
                }`}
              />
              <text x={x} y={y - 2} fontSize="14.5" fontWeight="700" className={`transition-[fill] delay-200 duration-500 ${isActive ? 'fill-white' : 'fill-ink-primary'}`}>
                {node.label}
              </text>
              <text x={x} y={y + 14} fontSize="11.5" className={`transition-[fill] delay-200 duration-500 ${isActive ? 'fill-white' : 'fill-ink-muted'}`}>
                {node.note}
              </text>
            </g>
          );
        })}
      </svg>

      <p className="system-map-drawing mt-3 min-h-[3.25rem] text-[0.9375rem] leading-snug">
        <span className="shrink-0 rounded-full bg-surface px-2.5 py-0.5 text-sm font-semibold tabular-nums">
          {stepIndex + 1}/{steps.length}
        </span>
        {step.text}
      </p>

      {/* Where there is no room for the drawing, the same story as a list. */}
      <ol className={`system-map-list space-y-1 ${flows.length > 1 ? 'mt-4' : ''}`}>
        {steps.map(({ at, text }, index) => (
          <li
            key={index}
            className={`rounded-xl px-3 py-2 text-sm leading-snug transition-colors duration-500 ${
              index === stepIndex ? 'bg-accent-primary text-white' : 'bg-canvas'
            }`}
          >
            <strong className="block">{nodes.find((node) => node.id === at)!.label}</strong>
            {text}
          </li>
        ))}
      </ol>
    </div>
  );
}
