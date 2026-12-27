'use client';

import { useState } from 'react';

/** A drawn axial chest slice: body wall, lungs, heart, aorta, spine and ribs. */
function Slice() {
  return (
    <>
      <rect y="-34" width="480" height="430" fill="#020338" />
      <ellipse cx="240" cy="184" rx="206" ry="146" fill="#0B4F94" />
      <ellipse cx="240" cy="182" rx="190" ry="131" fill="#4FA9CF" />
      <path d="M210 82c-62-12-128 22-138 92-7 54 22 96 66 100 38 3 66-18 74-58 6-34 14-108-2-134Z" fill="#03045E" />
      <path d="M276 82c60-12 124 22 134 92 6 54-22 96-64 100-34 3-52-16-58-50-4-26-6-34-20-48-10-36-10-76 8-94Z" fill="#03045E" />
      <path d="M222 130c30-22 78-10 92 26 12 32-6 62-40 64-34 2-60-16-64-44-2-18 2-36 12-46Z" fill="#90E0EF" />
      <path d="M240 146c18-10 46-4 54 18 6 18-6 34-24 34-20 0-36-10-38-26 0-12 2-20 8-26Z" fill="#CAF0F8" />
      <circle cx="268" cy="244" r="15" fill="#CAF0F8" />
      <path d="M214 262c0-14 12-22 26-22s26 8 26 22c0 10-6 18-14 20l4 26h-32l4-26c-8-2-14-10-14-20Z" fill="#FFFFFF" />
      <circle cx="240" cy="288" r="6" fill="#0077B6" />
      <path d="M214 276l-30 14M266 276l30 14" stroke="#E6F7FB" strokeWidth="9" strokeLinecap="round" />
      <g fill="none" stroke="#E6F7FB" strokeWidth="8" strokeLinecap="round">
        <path d="M61 150c4-16 12-32 24-45M58 214c4 18 12 34 24 46M116 82c12-8 26-14 42-18M112 284c12 8 26 14 42 18" />
        <path d="M419 150c-4-16-12-32-24-45M422 214c-4 18-12 34-24 46M364 82c-12-8-26-14-42-18M368 284c-12 8-26 14-42 18" />
        <path d="M226 62h28" strokeWidth="11" />
      </g>
      <g fill="none" stroke="#0077B6" strokeWidth="3" strokeLinecap="round">
        <path d="M196 170c-26-6-46-24-60-46M194 186c-28 4-50 18-66 40M198 200c-12 18-26 34-42 46M318 178c20-10 36-28 46-50M316 200c20 8 36 22 50 40" />
      </g>
    </>
  );
}

export default function CtSlice() {
  const [split, setSplit] = useState(52);

  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#020338]">
      <svg viewBox="0 -34 480 430" className="block w-full" role="img" aria-label="Drawing of a chest CT slice, noisy on the left and clean on the right">
        <defs>
          <filter id="ct-noise" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="7" result="grain" />
            <feColorMatrix
              in="grain"
              result="grey"
              values="1.6 0.6 0 0 -0.6  1.6 0.6 0 0 -0.6  1.6 0.6 0 0 -0.6  0 0 0 0 1"
            />
            <feComposite in="SourceGraphic" in2="grey" operator="arithmetic" k1="0.5" k2="0.55" k3="0.75" k4="-0.3" />
          </filter>
        </defs>
        <Slice />
      </svg>
      <svg
        viewBox="0 -34 480 430"
        aria-hidden="true"
        className="absolute inset-0 block h-full w-full"
        style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
      >
        <g filter="url(#ct-noise)">
          <Slice />
        </g>
      </svg>
      <div aria-hidden="true" className="absolute inset-y-0 w-[3px] -translate-x-1/2 bg-canvas" style={{ left: `${split}%` }} />
      <span className="absolute left-3 top-3 rounded bg-deep/85 px-2 py-1 text-sm font-medium text-white">Low dose</span>
      <span className="absolute right-3 top-3 rounded bg-deep/85 px-2 py-1 text-sm font-medium text-white">Reconstructed</span>
      {/* The input is wider than the image by one thumb, so the thumb centre lines up with the split. */}
      <input
        type="range"
        min={0}
        max={100}
        value={split}
        onChange={(event) => setSplit(Number(event.target.value))}
        aria-label="Compare the noisy and reconstructed scan"
        className="ct-range absolute -inset-x-[22px] inset-y-0 h-full w-[calc(100%+44px)]"
      />
    </div>
  );
}
