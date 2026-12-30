'use client';

import { useEffect, useState } from 'react';

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** Months since year 0, or null for a date without a month, such as "2025". */
const monthNumber = (date: string) => {
  const [month, year] = date.split(' ');
  return months.includes(month) ? Number(year) * 12 + months.indexOf(month) : null;
};

/** Counts the first and the last month: March to August is 6 months. */
const lengthOf = (from: number, to: number) => {
  const total = to - from + 1;
  const years = Math.floor(total / 12);
  const rest = total % 12;
  return [years && `${years} ${years === 1 ? 'year' : 'years'}`, rest && `${rest} ${rest === 1 ? 'month' : 'months'}`]
    .filter(Boolean)
    .join(' ');
};

interface Props {
  /** "May 2026 – Present", "March 2026 – August 2026", "October 2025", "2025" or "Present". */
  period: string;
  /** Said in place of the length, for a single date. */
  note?: string;
  /** Always a strip along the top, for cards that sit side by side. */
  strip?: boolean;
}

/** The dates of a card: a panel on its left, or a strip along the top on small screens. */
export default function DatePanel({ period, note, strip = false }: Props) {
  const [start, end] = period.split(' – ');
  const isOngoing = (end ?? start) === 'Present';

  // The site is built once, so the visitor's own clock says how long ongoing work has lasted.
  const [thisMonth, setThisMonth] = useState<number | null>(null);
  useEffect(() => {
    const now = new Date();
    setThisMonth(now.getFullYear() * 12 + now.getMonth());
  }, []);

  const from = monthNumber(start);
  const to = end && isOngoing ? thisMonth : end ? monthNumber(end) : null;
  // One bar for a single month. A date without a month, such as "2025", has none.
  const total = from === null ? 0 : to !== null ? to - from + 1 : end ? 0 : 1;
  const length = from !== null && to !== null ? `${lengthOf(from, to)}${isOngoing ? ' so far' : ''}` : note;

  const dateOf = (date: string) =>
    date === 'Present' ? (
      <span className="cyber-now inline-flex items-center gap-2">
        <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
          <span className="absolute inset-0 rounded-full bg-current opacity-60 motion-safe:animate-ping" />
          <span className="relative h-2.5 w-2.5 rounded-full bg-current" />
        </span>
        Present
      </span>
    ) : (
      date
    );

  return (
    <div className={`cyber-dates border-b ${strip ? '' : 'md:border-b-0 md:border-r'}`}>
      {/* On a tall card, the dates stay in view while its text scrolls past. */}
      <div
        className={`flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3 sm:px-6 ${
          strip ? '' : 'md:sticky md:top-20 md:flex-col md:flex-nowrap md:items-start md:gap-y-0 md:px-5 md:py-6'
        }`}
      >
        <p className="cyber-date">{dateOf(start)}</p>
        {end && (
          <>
            <span className={`text-sm font-semibold ${strip ? '' : 'md:my-1'}`}>to</span>
            <p className="cyber-date">{dateOf(end)}</p>
          </>
        )}
        {(end || note) && (
          <div className={`flex w-full flex-wrap items-center gap-x-3 gap-y-1.5 sm:ml-auto sm:w-auto ${strip ? '' : 'md:ml-0 md:mt-5 md:block md:w-full'}`}>
            {total > 0 && (
              <span className={`cyber-months ${isOngoing ? 'is-ongoing' : ''}`} aria-hidden="true">
                {Array.from({ length: total }, (_, month) => (
                  <i key={month} />
                ))}
              </span>
            )}
            <p className={`min-h-[1.25rem] text-sm font-semibold ${total > 0 && !strip ? 'md:mt-2' : ''}`}>{length}</p>
          </div>
        )}
      </div>
    </div>
  );
}
