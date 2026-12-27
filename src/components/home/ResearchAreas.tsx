import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import BanglaReviews from '@/components/home/BanglaReviews';
import CtSlice from '@/components/home/CtSlice';
import EcgMonitor from '@/components/home/EcgMonitor';
import { countPapers } from '@/data/researchAreas';
import { heartbeatPath } from '@/lib/ecg';

const ECG_WIDTH = 480;
const ecg = heartbeatPath(3, ECG_WIDTH, 112, 84);
// The QRS complex of each beat, where the trace is highlighted.
const qrs = [0, 1, 2].map((beat) => ((beat + 0.392) * ECG_WIDTH) / 3);

function EcgFigure() {
  return (
    <svg viewBox={`0 0 ${ECG_WIDTH} 160`} role="img" aria-label="Drawing of an ECG with the sharp peaks highlighted" className="block w-full">
      <g stroke="#0B4263" strokeWidth="1">
        {Array.from({ length: 23 }, (_, i) => (
          <path key={`v${i}`} d={`M${(i + 1) * 20} 0V160`} />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <path key={`h${i}`} d={`M0 ${(i + 1) * 20}H${ECG_WIDTH}`} />
        ))}
      </g>
      {qrs.map((x) => (
        <rect key={x} x={(x - 15).toFixed(1)} y="14" width="30" height="132" rx="6" fill="#C1121F" opacity="0.6" />
      ))}
      <path d={ecg} fill="none" stroke="#FDF0D5" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

function AreaLink({ area, count, deep }: { area: string; count: number; deep?: boolean }) {
  return (
    <Link
      href={`/research/?area=${area}`}
      className={`${deep ? 'link-deep' : 'link'} mt-4 inline-flex items-center gap-1.5 py-1`}
    >
      {count} papers <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

export default function ResearchAreas() {
  return (
    <section className="wrap py-16 sm:py-24">
      <h2 className="title-xl max-w-[16ch]">
        {'Three kinds of data, one question: can we trust the model?'.split(' ').map((word, index) => (
          <span key={index} className="lit-word" style={{ '--word': index } as React.CSSProperties}>
            {word}{' '}
          </span>
        ))}
      </h2>
      <p className="mt-5 max-w-[62ch] text-lg text-ink-muted">
        Most of my work is in health and language, where a wrong answer matters. So I pair accuracy with
        explanations of what the model looked at.
      </p>

      <div className="mt-12 grid gap-3 sm:gap-4 lg:grid-cols-12">
        <article className="on-deep flex flex-col rise gap-7 rounded-3xl bg-deep p-5 text-deep-text sm:p-7 lg:col-span-7">
          <CtSlice />
          <div>
            <h3 className="title-md text-white">Medical imaging</h3>
            <p className="mt-2 max-w-[58ch]">
              CT reconstruction, brain MRI, chest X-rays, retina and blood-cell images. Drag the handle to see the
              problem low-dose CT sets: less radiation, more noise.
            </p>
            <AreaLink area="vision" count={countPapers('Computer Vision & Medical Imaging')} deep />
          </div>
        </article>

        <div className="grid gap-3 sm:gap-4 lg:col-span-5">
          <article className="rise on-deep flex flex-col rounded-3xl bg-deep text-deep-text">
            <div className="overflow-hidden rounded-t-3xl">
              <EcgMonitor>
                <EcgFigure />
              </EcgMonitor>
            </div>
            <div className="p-5 sm:p-7">
              <h3 className="title-md text-white">Biomedical signals</h3>
              <p className="mt-2">ECG arrhythmia detection and signal clean-up that shows which part of the beat mattered.</p>
              <AreaLink area="signals" count={countPapers('Biomedical Signal Processing')} deep />
            </div>
          </article>

          <article className="flex flex-col rise justify-between rounded-3xl bg-surface p-5 sm:p-7">
            <BanglaReviews />
            <div className="mt-7">
              <h3 className="title-md">Bangla language and speech</h3>
              <p className="mt-2 text-ink-muted">Sentiment, emotion, spam, summaries and speech, mostly with BanglaBERT and T5.</p>
              <AreaLink area="nlp" count={countPapers('NLP & Speech Processing')} />
            </div>
          </article>
        </div>
      </div>
      <p className="mt-4 text-sm text-ink-subtle">The figures are drawings that explain each problem, not study data.</p>
    </section>
  );
}
