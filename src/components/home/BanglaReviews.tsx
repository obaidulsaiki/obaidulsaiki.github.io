'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface Phrase {
  bangla: string;
  english: string;
  /** What the phrase is about. Joining words have none. */
  aspect?: string;
  isPositive?: boolean;
}

/** Labelled by hand, to show what aspect-based sentiment models learn to pick out. */
const reviews: Phrase[][] = [
  [
    { bangla: 'সেবা ভালো', english: 'the service is good', aspect: 'Service', isPositive: true },
    { bangla: 'কিন্তু', english: 'but' },
    { bangla: 'ডেলিভারি অনেক দেরিতে', english: 'the delivery is very late', aspect: 'Delivery', isPositive: false },
  ],
  [
    { bangla: 'খাবার দারুণ ছিল', english: 'the food was great', aspect: 'Food', isPositive: true },
    { bangla: 'তবে', english: 'however' },
    { bangla: 'দাম একটু বেশি', english: 'the price is a bit high', aspect: 'Price', isPositive: false },
  ],
  [
    { bangla: 'অ্যাপটি ব্যবহার করা সহজ', english: 'the app is easy to use', aspect: 'App', isPositive: true },
    { bangla: 'আর', english: 'and' },
    { bangla: 'সাপোর্ট দ্রুত উত্তর দেয়', english: 'support replies quickly', aspect: 'Support', isPositive: true },
  ],
];

export default function BanglaReviews() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const review = reviews[index];

  return (
    <div>
      <div
        role="group"
        aria-label={index === 0 ? 'A Bangla review. Service is linked to good, and delivery is linked to late.' : 'A Bangla review'}
        lang="bn"
        className="font-bangla flex min-h-[7rem] flex-wrap content-start items-end gap-x-4 gap-y-3 text-2xl font-semibold sm:text-[1.75rem]"
      >
        {review.map((phrase, position) =>
          phrase.aspect ? (
            <button
              key={phrase.bangla}
              type="button"
              onClick={() => setPicked(picked === position ? null : position)}
              onMouseEnter={() => setPicked(position)}
              onMouseLeave={() => setPicked(null)}
              className={`border-b-4 pb-1 text-left transition-colors ${
                phrase.isPositive ? 'border-surf hover:bg-surf/20' : 'border-accent-primary hover:bg-accent-primary/10'
              }`}
            >
              {phrase.bangla}
            </button>
          ) : (
            <span key={phrase.bangla} className="pb-2 text-ink-subtle">
              {phrase.bangla}
            </span>
          )
        )}
      </div>
      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
        {review.map(
          (phrase) =>
            phrase.aspect && (
              <span key={phrase.aspect}>
                {phrase.aspect}:{' '}
                <strong className={`font-semibold ${phrase.isPositive ? 'text-ink-primary' : 'text-accent-primary'}`}>
                  {phrase.isPositive ? 'positive' : 'negative'}
                </strong>
              </span>
            )
        )}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="min-w-0 flex-1 text-[0.9375rem] text-ink-muted" aria-live="polite">
          “{picked === null ? review.map((phrase) => phrase.english).join(', ').replace(/, (but|however|and), /, ', $1 ') : review[picked].english}”
        </p>
        <button
          type="button"
          onClick={() => {
            setIndex((index + 1) % reviews.length);
            setPicked(null);
          }}
          className="inline-flex min-h-[2.75rem] shrink-0 items-center gap-2 rounded-full bg-white px-4 text-[0.9375rem] font-semibold transition-colors hover:bg-ink-primary hover:text-white"
        >
          Next review <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
