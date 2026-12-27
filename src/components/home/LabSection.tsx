'use client';

import dynamic from 'next/dynamic';

const NetworkLab = dynamic(() => import('@/components/home/NetworkLab'), {
  ssr: false,
  loading: () => <div className="h-[1520px] rounded-3xl bg-deep sm:h-[1570px] lg:h-[930px]" aria-busy="true" />,
});

export default function LabSection() {
  return (
    <section id="lab" className="wrap pb-20 sm:pb-28">
      <h2 className="title-lg max-w-[20ch]">Watch a neural network learn, right here</h2>
      <p className="mb-9 mt-4 max-w-[62ch] text-lg text-ink-muted">
        This one is real. It starts knowing nothing and trains in your browser, working out which areas are red and which
        are blue. Where the map turns pale, it is not sure.
      </p>
      <NetworkLab />
    </section>
  );
}
