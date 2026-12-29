/** Stands in for the travel map, at the same size, while its large map data downloads. */
export default function TravelMapLoading() {
  return (
    <div className="w-full space-y-4" aria-busy="true">
      <div className="space-y-4 rounded-2xl bg-surface p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-ink-muted sm:text-sm">Bangladesh Travel Map</p>
            <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-4xl">I Travelled</h2>
          </div>
          <p className="shrink-0">
            <span className="text-3xl font-black tracking-tight text-accent-primary sm:text-5xl">34</span>
            <span className="ml-1 text-base font-bold text-ink-subtle sm:text-xl">/ 64</span>
          </p>
        </div>
        <div className="flex aspect-[16/9] max-h-[37.5rem] w-full items-center justify-center rounded-2xl bg-[rgb(var(--map-water))]">
          <p className="font-semibold text-ink-muted">Loading the map…</p>
        </div>
        <div className="h-[4.625rem]" />
      </div>
      <div className="h-[17.75rem] rounded-2xl border border-surface-border bg-white sm:h-[9.125rem] xl:h-[7.25rem]" />
    </div>
  );
}
