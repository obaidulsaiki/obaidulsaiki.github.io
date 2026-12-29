'use client';

import { useEffect, useRef, useState } from 'react';
import { Box, Map as MapIcon, Pause, Play, RotateCcw } from 'lucide-react';
import { clamp, prefersReducedMotion, prepareCanvas, useFrameWhileVisible } from '@/lib/canvas';
import { createLandscape, GRID, sampleGrid, type Landscape } from '@/lib/landscape';
import { drawLossCurve, NetworkDiagram, paint, type NeuronId } from '@/lib/networkDiagram';
import { labShapes, makePoints, TinyNetwork, type LabPoint, type LabShape } from '@/lib/tinyNetwork';

const LEARNED_LOSS = 0.012;
const MAX_STEPS = 1800;
/** How long a solved puzzle stays before the next one starts, while nobody has touched anything. */
const NEXT_PUZZLE_MS = 5500;

const ABOVE = { yaw: 0, pitch: Math.PI / 2 };
const FRONT = { yaw: 0, pitch: 0.92 };

const speeds = [
  { label: 'Slow', steps: 0.2 },
  { label: 'Normal', steps: 1 },
  { label: 'Fast', steps: 3 },
];

const pill = 'inline-flex min-h-[2.75rem] items-center gap-2 rounded-full px-4 text-[0.9375rem] font-semibold transition-colors';
const choice = (isOn: boolean) =>
  `${pill} ${isOn ? 'bg-white text-ink-primary' : 'bg-deep-raised text-white hover:bg-deep-line'}`;

/** Used where WebGL is missing: the same answer as a flat picture. */
function drawFlat(canvas: HTMLCanvasElement, values: Float32Array, points: LabPoint[]) {
  const { context, width, height } = prepareCanvas(canvas);
  const picture = document.createElement('canvas');
  picture.width = GRID;
  picture.height = GRID;
  const small = picture.getContext('2d')!;
  const image = small.createImageData(GRID, GRID);
  values.forEach((value, index) => paint(image.data, index, value));
  small.putImageData(image, 0, 0);
  context.imageSmoothingQuality = 'high';
  context.drawImage(picture, 0, 0, width, height);
  points.forEach((point) => {
    context.fillStyle = point.label ? '#800009' : '#003049';
    context.beginPath();
    context.arc(((point.x + 1) / 2) * width, ((point.y + 1) / 2) * height, 4, 0, Math.PI * 2);
    context.fill();
  });
}

/** A real neural network that learns in the visitor's browser while they watch. */
export default function NetworkLab() {
  const boxRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLCanvasElement>(null);
  const diagramRef = useRef<HTMLCanvasElement>(null);
  const lossRef = useRef<HTMLCanvasElement>(null);

  const network = useRef<TinyNetwork>();
  const points = useRef<LabPoint[]>([]);
  const landscape = useRef<Landscape | null>(null);
  const diagram = useRef<NetworkDiagram>();
  const history = useRef<number[]>([]);
  /** What the grid should show, and what it shows now: it glides from one to the other. */
  const target = useRef(new Float32Array(GRID * GRID).fill(0.5));
  const shown = useRef(new Float32Array(GRID * GRID).fill(0.5));
  const camera = useRef({ ...FRONT });
  const goal = useRef({ ...FRONT });
  const drag = useRef<{ x: number; y: number; hasMoved: boolean } | null>(null);
  const owedSteps = useRef(0);
  const frames = useRef(0);
  const isStill = useRef(false);

  const [shape, setShape] = useState<LabShape>('initials');
  const [brush, setBrush] = useState<0 | 1>(1);
  const [speed, setSpeed] = useState(1);
  const [isTraining, setIsTraining] = useState(false);
  const [isAbove, setIsAbove] = useState(false);
  const [isTouched, setIsTouched] = useState(false);
  const [isTurned, setIsTurned] = useState(false);
  const [neuron, setNeuron] = useState<NeuronId | null>(null);
  const [progress, setProgress] = useState({ steps: 0, accuracy: 0, isLearned: false });
  const [guess, setGuess] = useState<number | null>(null);

  const restart = (nextShape: LabShape) => {
    network.current = new TinyNetwork();
    points.current = makePoints(nextShape);
    history.current = [];
    owedSteps.current = 0;
    setShape(nextShape);
    setProgress({ steps: 0, accuracy: 0, isLearned: false });
    setGuess(null);
  };

  useEffect(() => {
    isStill.current = prefersReducedMotion();
    diagram.current = new NetworkDiagram();
    landscape.current = createLandscape(stageRef.current!);
    if (!landscape.current) setIsAbove(true);
    restart('initials');
    setIsTraining(!isStill.current);
  }, []);

  // Until a visitor joins in, move on to the next puzzle by itself.
  useEffect(() => {
    if (!progress.isLearned || isTouched || isStill.current) return;
    const timer = setTimeout(() => {
      const next = labShapes[(labShapes.findIndex(({ id }) => id === shape) + 1) % labShapes.length].id;
      restart(next);
      setIsTraining(true);
    }, NEXT_PUZZLE_MS);
    return () => clearTimeout(timer);
  }, [progress.isLearned, isTouched, shape]);

  useFrameWhileVisible(boxRef, (time) => {
    const net = network.current;
    const map = diagram.current;
    const stage = stageRef.current;
    if (!net || !map || !stage) return;
    frames.current++;

    if (isTraining) {
      owedSteps.current += speed;
      let result: { loss: number; accuracy: number } | null = null;
      for (; owedSteps.current >= 1; owedSteps.current--) {
        result = net.train(points.current);
        history.current.push(result.loss);
      }
      if (result) {
        const isLearned = result.loss < LEARNED_LOSS || (result.accuracy === 1 && result.loss < 0.03);
        const isDone = isLearned || net.steps >= MAX_STEPS;
        if (frames.current % 6 === 0 || isDone) setProgress({ steps: net.steps, accuracy: result.accuracy, isLearned });
        if (isDone) setIsTraining(false);
      }
    }

    // Reading the whole grid is the heaviest part, so small screens do it less often.
    if (frames.current % (stage.clientWidth < 500 ? 3 : 2) === 1) {
      for (let row = 0; row < GRID; row++) {
        for (let column = 0; column < GRID; column++) {
          const answer = net.predict((column / (GRID - 1)) * 2 - 1, (row / (GRID - 1)) * 2 - 1);
          target.current[row * GRID + column] = neuron ? (net.values[neuron.layer][neuron.index] + 1) / 2 : answer;
          map.record(net, column, row);
        }
      }
      map.finishRecording();
    }
    const glide = isStill.current ? 1 : 0.22;
    for (let i = 0; i < shown.current.length; i++) shown.current[i] += (target.current[i] - shown.current[i]) * glide;

    if (isAbove) goal.current = { ...ABOVE };
    else if (!isTurned) goal.current = { yaw: isStill.current ? 0.35 : Math.sin(time / 3400) * 0.55, pitch: FRONT.pitch };
    const turn = isStill.current ? 1 : 0.09;
    camera.current.yaw += (goal.current.yaw - camera.current.yaw) * turn;
    camera.current.pitch += (goal.current.pitch - camera.current.pitch) * turn;

    if (landscape.current) landscape.current.draw(shown.current, points.current, camera.current, neuron === null);
    else drawFlat(stage, shown.current, points.current);
    map.draw(diagramRef.current!, net, neuron, !isStill.current);
    drawLossCurve(lossRef.current!, history.current);
  });

  const locate = (event: React.PointerEvent) => {
    const box = stageRef.current!.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    if (landscape.current) return landscape.current.pick(x, y, shown.current, camera.current);
    return { x: (x / box.width) * 2 - 1, y: (y / box.height) * 2 - 1 };
  };

  const addPoint = (event: React.PointerEvent) => {
    const spot = locate(event);
    if (!spot || !network.current) return;
    points.current.push({ ...spot, label: brush });
    // Give it a fair chance to fit the new point, even if it had already finished.
    network.current.steps = Math.min(network.current.steps, MAX_STEPS - 700);
    setProgress((last) => ({ ...last, isLearned: false }));
    setIsTraining(true);
  };

  const onStageDown = (event: React.PointerEvent) => {
    setIsTouched(true);
    drag.current = { x: event.clientX, y: event.clientY, hasMoved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onStageMove = (event: React.PointerEvent) => {
    const spot = locate(event);
    setGuess(spot ? sampleGrid(shown.current, spot.x, spot.y) : null);
    const start = drag.current;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (!start.hasMoved && Math.hypot(dx, dy) < 6) return;
    if (isAbove) {
      // From above, dragging paints a trail of points.
      if (Math.hypot(dx, dy) < 14 && start.hasMoved) return;
      addPoint(event);
    } else {
      setIsTurned(true);
      goal.current = {
        yaw: goal.current.yaw + dx * 0.009,
        pitch: clamp(goal.current.pitch + (event.pointerType === 'mouse' ? dy * 0.006 : 0), 0.3, 1.45),
      };
    }
    drag.current = { x: event.clientX, y: event.clientY, hasMoved: true };
  };

  const onStageUp = (event: React.PointerEvent) => {
    if (drag.current && !drag.current.hasMoved) addPoint(event);
    drag.current = null;
  };

  const findNeuron = (event: React.PointerEvent) => {
    const box = diagramRef.current!.getBoundingClientRect();
    return diagram.current?.neuronAt(event.clientX - box.left, event.clientY - box.top) ?? null;
  };
  const isSameNeuron = (a: NeuronId | null, b: NeuronId | null) => a?.layer === b?.layer && a?.index === b?.index;

  const status = isTraining ? 'Learning…' : progress.isLearned ? 'Learned it' : progress.steps === 0 ? 'Ready' : 'Paused';

  return (
    <div ref={boxRef} className="on-deep overflow-hidden rounded-3xl bg-deep text-deep-text">
      <div className="grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-auto lg:min-h-[41.25rem]">
          <canvas
            ref={stageRef}
            role="img"
            aria-label={`Landscape of what the network has learned. It sorts ${Math.round(progress.accuracy * 100)} percent of the points correctly.`}
            onPointerDown={onStageDown}
            onPointerMove={onStageMove}
            onPointerUp={onStageUp}
            onPointerCancel={() => {
              drag.current = null;
            }}
            onPointerLeave={() => setGuess(null)}
            className={`absolute inset-0 h-full w-full touch-pan-y ${isAbove ? 'cursor-crosshair' : 'cursor-grab active:cursor-grabbing'}`}
          />
          <div className="absolute left-4 top-4 flex gap-2 sm:left-6 sm:top-6">
            {[
              { label: '3D', icon: Box, isOn: !isAbove, above: false },
              { label: 'From above', icon: MapIcon, isOn: isAbove, above: true },
            ].map(({ label, icon: Icon, isOn, above }) => (
              <button
                key={label}
                type="button"
                aria-pressed={isOn}
                disabled={!above && landscape.current === null && isAbove}
                onClick={() => {
                  setIsAbove(above);
                  setIsTurned(false);
                  setIsTouched(true);
                }}
                className={choice(isOn)}
              >
                <Icon className="h-4 w-4" aria-hidden="true" /> {label}
              </button>
            ))}
          </div>
          <p className="pointer-events-none absolute inset-x-4 bottom-4 text-[0.9375rem] sm:inset-x-6 sm:bottom-6">
            <span className="inline-block rounded-2xl bg-deep/80 px-4 py-2 backdrop-blur-sm">
              {neuron ? (
                <>
                  This is <strong className="text-white">neuron {neuron.index + 1}</strong> of layer {neuron.layer}, and what it responds to.
                </>
              ) : guess === null ? (
                isAbove ? 'Click or drag to paint points. Point at the map to see how sure the network is.' : 'Drag to turn it. Hills are red, valleys are blue, and yellow rings are mistakes.'
              ) : (
                <>
                  Here it says <strong className="text-white">{guess > 0.5 ? 'red' : 'blue'}</strong>, and it is{' '}
                  <strong className="tabular-nums text-white">{Math.round(Math.max(guess, 1 - guess) * 100)}% sure</strong>.
                </>
              )}
            </span>
          </p>
        </div>

        <div className="flex flex-col gap-5 border-deep-line p-4 sm:p-7 lg:border-l">
          <div className="grid grid-cols-3 gap-3">
            {[
              ['Correct', `${Math.round(progress.accuracy * 100)}%`],
              ['Steps', progress.steps.toLocaleString('en')],
              ['Status', status],
            ].map(([label, value], index) => (
              <p key={label}>
                <span className="block text-sm">{label}</span>
                <span
                  className={`block font-display font-bold tabular-nums leading-tight text-white ${
                    index === 2 ? 'pt-1 text-xl sm:text-2xl' : 'text-3xl sm:text-4xl'
                  }`}
                >
                  {value}
                </span>
              </p>
            ))}
          </div>
          <div>
            <p className="text-sm">How wrong it still is</p>
            <canvas ref={lossRef} aria-hidden="true" className="mt-1.5 h-12 w-full" />
          </div>
          <div className="flex flex-1 flex-col">
            <p className="font-semibold text-white">What its 32 neurons see</p>
            <p className="text-[0.9375rem]">
              Each one learns a simple pattern. Together they solve the puzzle. Point at one to see it in the landscape.
            </p>
            <canvas
              ref={diagramRef}
              role="img"
              aria-label="The network: two inputs, two layers of 16 neurons and one answer, with a picture of what each neuron responds to"
              onPointerMove={(event) => {
                if (event.pointerType !== 'mouse') return;
                const found = findNeuron(event);
                if (!isSameNeuron(found, neuron)) setNeuron(found);
              }}
              onPointerLeave={(event) => event.pointerType === 'mouse' && setNeuron(null)}
              onPointerDown={(event) => {
                setIsTouched(true);
                if (event.pointerType === 'mouse') return;
                const found = findNeuron(event);
                setNeuron(isSameNeuron(found, neuron) ? null : found);
              }}
              className="mt-3 h-[26.25rem] w-full cursor-pointer touch-manipulation lg:h-auto lg:min-h-[20.625rem] lg:flex-1"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-x-10 gap-y-5 border-t border-deep-line p-4 sm:p-7">
        <div>
          <p className="mb-2 font-semibold text-white">Pick a puzzle</p>
          <div className="flex flex-wrap gap-2">
            {labShapes.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={shape === id}
                onClick={() => {
                  setIsTouched(true);
                  restart(id);
                  setIsTraining(true);
                }}
                className={choice(shape === id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 font-semibold text-white">Click the map to add your own points</p>
          <div className="flex flex-wrap gap-2">
            {([1, 0] as const).map((label) => (
              <button
                key={label}
                type="button"
                aria-pressed={brush === label}
                onClick={() => {
                  setIsTouched(true);
                  setBrush(label);
                }}
                className={choice(brush === label)}
              >
                <span
                  aria-hidden="true"
                  className={`h-3 w-3 border border-white ${label ? 'rotate-45 bg-accent-primary' : 'rounded-full bg-[#669BBC]'}`}
                />
                {label ? 'Red' : 'Blue'}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 font-semibold text-white">Speed</p>
          <div className="flex flex-wrap gap-2">
            {speeds.map(({ label, steps }) => (
              <button key={label} type="button" aria-pressed={speed === steps} onClick={() => setSpeed(steps)} className={choice(speed === steps)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-end gap-2 xl:ml-auto">
          <button
            type="button"
            onClick={() => {
              setIsTouched(true);
              setIsTraining(!isTraining);
            }}
            className="btn btn-primary"
          >
            {isTraining ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
            {isTraining ? 'Pause' : 'Train'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsTouched(true);
              restart(shape);
              setIsTraining(true);
            }}
            className="btn bg-deep-raised text-white hover:bg-deep-line"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> Start over
          </button>
        </div>
      </div>
    </div>
  );
}
