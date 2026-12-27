'use client';

import React from 'react';
import {
  Tv,
  BookOpen,
  ScrollText,
  Film,
  Clapperboard,
  Globe,
  Flame,
  ExternalLink,
  type LucideIcon,
} from 'lucide-react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import PixelSprite from '@/components/common/PixelBunny';
import { triggerBunnyHello } from '@/components/common/BunnyPageFlip';
import { mediaHobbies, MediaCategory, MediaTopItem, animeMalStats, mangaMalStats } from '@/data/hobbies';
import PageHeader from '@/components/ui/PageHeader';
import TravelMapLoading from '@/components/hobby/TravelMapLoading';

// The map outlines are over a megabyte, so the page opens first and the map follows.
const TravelMapSection = dynamic(() => import('@/components/hobby/TravelMapSection'), {
  ssr: false,
  loading: TravelMapLoading,
});

const iconMap: Record<string, LucideIcon> = {
  Tv,
  BookOpen,
  ScrollText,
  Film,
  Clapperboard,
  Globe,
};

function PosterCard({
  poster,
  itemType,
}: {
  poster: MediaTopItem;
  itemType: 'watch' | 'read';
  isPriority?: boolean;
}) {
  const [isLoaded, setIsLoaded] = React.useState(false);
  const [isWide, setIsWide] = React.useState(false);
  const imgRef = React.useRef<HTMLImageElement>(null);

  React.useEffect(() => {
    if (imgRef.current?.complete) {
      setIsWide(imgRef.current.naturalWidth > imgRef.current.naturalHeight);
      setIsLoaded(true);
    }
  }, []);

  return (
    <div
      key={poster.rank}
      className="group relative rounded-xl overflow-hidden bg-canvas border border-[#B5CEDD]/30 hover:border-[#C1121F] transition-all shadow-soft-sm hover:shadow-[0_6px_20px_rgba(0,48,73,0.14)] flex flex-col justify-between"
    >
      {/* Aspect 2/3 Poster Container */}
      <div className="relative aspect-[2/3] w-full bg-surface-muted overflow-hidden">
        {/* Animated Anime Cartoon Loading GIF Placeholder */}
        {!isLoaded && (
          <div className="absolute inset-0 z-0 flex flex-col items-center justify-center p-2 text-center bg-gradient-to-br from-[#C1121F]/10 to-[#B5CEDD]/15 select-none pointer-events-none">
            <img
              src="/images/anime-loading.gif"
              alt="Loading animation"
              className="w-8 h-8 object-contain drop-shadow-sm"
            />
          </div>
        )}

        {/* A wide banner is shown whole, over a soft copy of itself, instead of being cut to fit */}
        {isWide && (
          <img src={poster.imageUrl} alt="" className="absolute inset-0 h-full w-full scale-125 object-cover blur-lg" />
        )}

        <img
          ref={imgRef}
          src={poster.imageUrl}
          alt={poster.title}
          loading="lazy"
          decoding="async"
          onLoad={(e) => {
            setIsWide(e.currentTarget.naturalWidth > e.currentTarget.naturalHeight);
            setIsLoaded(true);
          }}
          className={`relative z-[1] w-full h-full ${isWide ? 'object-contain' : 'object-cover'} transition duration-300 group-hover:scale-105 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
          }}
        />

        {/* Rank Number Badge pinned on top-left of photo */}
        <div className="absolute top-1.5 left-1.5 z-10">
          <span className="inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-md bg-[#C1121F] text-white text-sm font-bold">
            #{poster.rank}
          </span>
        </div>

        {/* Status badge, clear of the rank number */}
        <div className="absolute bottom-1.5 left-1.5 z-10">
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-deep/85 backdrop-blur-sm text-white border border-[#C1121F]/50 text-xs font-bold shadow-sm">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                poster.status === 'Reading' || poster.status === 'Watching'
                  ? 'bg-white'
                  : 'bg-surf'
              }`}
            />
            {poster.status || (itemType === 'watch' ? 'Watched' : 'Completed')}
          </span>
        </div>

        {/* Subtle dark gradient overlay on hover */}
        <div className="absolute inset-0 z-[2] bg-gradient-to-t from-deep/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      </div>

      {/* Name / Title */}
      <div className="p-2 sm:p-2.5 bg-canvas/95 flex-1 flex items-center">
        <p
          className="text-xs sm:text-xs font-bold text-ink-primary leading-tight line-clamp-2 group-hover:text-accent-primary transition-colors"
          title={poster.title}
        >
          {poster.title}
        </p>
      </div>
    </div>
  );
}

function ConsumingCardThumbnail({
  imageUrl,
  title,
}: {
  imageUrl?: string;
  title: string;
  isPriority?: boolean;
}) {
  const [isLoaded, setIsLoaded] = React.useState(false);
  const imgRef = React.useRef<HTMLImageElement>(null);

  React.useEffect(() => {
    if (imgRef.current?.complete) {
      setIsLoaded(true);
    }
  }, []);

  if (!imageUrl) return null;

  return (
    <div className="relative w-20 sm:w-24 aspect-[2/3] rounded-xl overflow-hidden shadow-md shrink-0 border border-[#B5CEDD]/40 bg-surface-muted">
      {!isLoaded && (
        <div className="absolute inset-0 z-0 flex flex-col items-center justify-center p-1 bg-gradient-to-br from-[#C1121F]/10 to-[#B5CEDD]/15 select-none pointer-events-none">
          <img
            src="/images/anime-loading.gif"
            alt="Loading animation"
            className="w-7 h-7 object-contain"
          />
        </div>
      )}
      <img
        ref={imgRef}
        src={imageUrl}
        alt={title}
        loading="lazy"
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        className={`w-full h-full object-cover transition-opacity duration-300 group-hover:scale-105 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

export default function HobbyPage() {
  return (
    <>
      <PageHeader
        title="My Hobbies"
        intro="Not important at all, but fun: where I have travelled, and what I watch and read."
        sections={[['Travel map', 'travel'], ...mediaHobbies.map((item): [string, string] => [item.name, item.id])]}
      />
      <div className="wrap space-y-16 pb-20 pt-4">
      {/* Traveling Showcase: Interactive World-to-Bangladesh Zoom Map */}
      <div id="travel">
        <TravelMapSection />
      </div>

      {/* 5 Media Categories: 1 Row, 2 Columns per Category or Full-Width Grid */}
      <div className="space-y-8">
        {mediaHobbies.map((item: MediaCategory, idx: number) => {
          const Icon = iconMap[item.iconName] || Tv;
          const isFirstCategory = idx === 0;

          return (
            <section key={item.id} id={item.id} className="space-y-3">
              {/* Category Header */}
              <div className="flex items-center justify-between gap-2 border-b border-surface-border/60 pb-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#C1121F] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <h2 className="title-lg">
                    {item.name}
                  </h2>
                </div>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-surface border border-[#B5CEDD] text-ink-primary">
                  {item.badge}
                </span>
              </div>

              {/* Wide Card: 1 Row, Full-Width (Option B) or 2 Columns */}
              <div className="p-5 sm:p-6 rounded-3xl bg-surface/20 border border-[#B5CEDD]/40 hover:border-[#C1121F] transition-all shadow-soft-sm hover:shadow-[0_8px_30px_rgba(0,48,73,0.14)] space-y-4">
                {item.currentlyConsuming ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                    {/* Left Column: Top 10 Posters (Photo + Number + Name) */}
                    <div className="lg:col-span-8 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold  text-ink-primary flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C1121F]"></span>
                          <span>Top 10 {item.name} (Ranked)</span>
                        </span>
                        <span className="text-xs text-ink-muted">10 Favorites</span>
                      </div>

                      {/* 5-Column Poster Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
                        {item.topTen.map((poster: MediaTopItem) => (
                          <PosterCard
                            key={poster.rank}
                            poster={poster}
                            itemType={item.type}
                            isPriority={isFirstCategory}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Right Column: Currently Watching / Reading */}
                    <div className="lg:col-span-4 flex flex-col">
                      <div className="p-4 sm:p-5 rounded-2xl bg-canvas/95 border border-[#B5CEDD]/50 flex flex-col justify-between space-y-4 h-full shadow-soft-sm relative overflow-hidden group">
                        {/* Top Accent Gradient Bar */}
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C1121F] via-[#C1121F] to-[#B5CEDD]"></div>

                        <div className="space-y-3 pt-1">
                          <div className="flex items-center justify-between gap-1 flex-wrap">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#C1121F]/10 border border-[#C1121F]/40 text-xs font-bold text-ink-primary">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#C1121F]"></span>
                              {item.currentlyConsuming.status}
                            </span>
                            <Flame className="w-3.5 h-3.5 text-accent-primary" />
                          </div>

                          {/* Media Thumbnail + Title Info */}
                          <div className="flex items-start gap-3.5">
                            <ConsumingCardThumbnail
                              imageUrl={item.currentlyConsuming.imageUrl}
                              title={item.currentlyConsuming.title}
                              isPriority={isFirstCategory}
                            />

                            <div className="space-y-1 min-w-0 flex-1">
                              <span className="text-xs font-semibold text-ink-subtle">
                                {item.type === 'watch' ? 'Current Watchlist' : 'Current Read'}
                              </span>
                              <h3 className="text-base sm:text-lg font-extrabold text-ink-primary group-hover:text-accent-primary transition-colors leading-snug">
                                {item.currentlyConsuming.title}
                              </h3>
                              <p className="text-xs font-semibold text-accent-primary">
                                {item.currentlyConsuming.genre}
                              </p>
                              {item.currentlyConsuming.note && (
                                <p className="text-xs text-ink-muted leading-relaxed pt-1">
                                  {item.currentlyConsuming.note}
                                </p>
                              )}
                            </div>
                          </div>

                          {item.id === 'anime' && (
                            <div className="pt-3 border-t border-[#B5CEDD]/30 space-y-2.5">
                              {/* MAL Header: Title + Profile Link */}
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-extrabold text-accent-primary">
                                  Anime Stats
                                </span>
                                <a
                                  href="https://myanimelist.net/profile/obaidulsaiki"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs text-ink-subtle hover:text-accent-primary transition-colors inline-flex items-center gap-1"
                                >
                                  <span>All Anime Stats</span>
                                  <ExternalLink className="w-2.5 h-2.5" />
                                </a>
                              </div>

                              {/* Days & Mean Score Header */}
                              <div className="flex items-baseline justify-between text-xs px-0.5">
                                <div className="flex items-baseline gap-1">
                                  <span className="text-ink-subtle text-xs">Days:</span>
                                  <span className="text-sm font-extrabold text-ink-primary">{animeMalStats.days}</span>
                                </div>
                                <div className="flex items-baseline gap-1">
                                  <span className="text-ink-subtle text-xs">Mean Score:</span>
                                  <span className="text-sm font-extrabold text-ink-primary">{animeMalStats.meanScore}</span>
                                </div>
                              </div>

                              {/* Multi-segment Progress Bar matching MAL */}
                              <div className="w-full h-2 rounded-full overflow-hidden flex bg-surface-border/50">
                                <div
                                  className="bg-[#669BBC] h-full"
                                  style={{ width: `${(animeMalStats.watching / animeMalStats.totalEntries) * 100}%` }}
                                  title={`Watching: ${animeMalStats.watching}`}
                                />
                                <div
                                  className="bg-ink-primary h-full"
                                  style={{ width: `${(animeMalStats.completed / animeMalStats.totalEntries) * 100}%` }}
                                  title={`Completed: ${animeMalStats.completed}`}
                                />
                                <div
                                  className="bg-[#F2D8AE] h-full"
                                  style={{ width: `${(animeMalStats.onHold / animeMalStats.totalEntries) * 100}%` }}
                                  title={`On-Hold: ${animeMalStats.onHold}`}
                                />
                                <div
                                  className="bg-[#C1121F] h-full"
                                  style={{ width: `${(animeMalStats.dropped / animeMalStats.totalEntries) * 100}%` }}
                                  title={`Dropped: ${animeMalStats.dropped}`}
                                />
                                <div
                                  className="bg-[#CBD5DB] h-full"
                                  style={{ width: `${(animeMalStats.planToWatch / animeMalStats.totalEntries) * 100}%` }}
                                  title={`Plan to Watch: ${animeMalStats.planToWatch}`}
                                />
                              </div>

                              {/* 2-Column Stats Breakdown with exact links */}
                              <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs pt-1">
                                <div className="space-y-1">
                                  <div className="flex items-center justify-between">
                                    <a
                                      href="https://myanimelist.net/animelist/obaidulsaiki?status=1"
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center gap-1.5 text-ink-secondary hover:text-ink-primary transition-colors"
                                    >
                                      <span className="w-2 h-2 rounded-full bg-[#669BBC] shrink-0" />
                                      <span>Watching</span>
                                    </a>
                                    <span className="font-extrabold text-ink-primary">{animeMalStats.watching}</span>
                                  </div>

                                  <div className="flex items-center justify-between">
                                    <a
                                      href="https://myanimelist.net/animelist/obaidulsaiki?status=2"
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center gap-1.5 text-ink-secondary hover:text-ink-primary transition-colors"
                                    >
                                      <span className="w-2 h-2 rounded-full bg-ink-primary shrink-0" />
                                      <span>Completed</span>
                                    </a>
                                    <span className="font-extrabold text-ink-primary">{animeMalStats.completed}</span>
                                  </div>

                                  <div className="flex items-center justify-between">
                                    <a
                                      href="https://myanimelist.net/animelist/obaidulsaiki?status=3"
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center gap-1.5 text-ink-secondary hover:text-ink-primary transition-colors"
                                    >
                                      <span className="w-2 h-2 rounded-full bg-[#F2D8AE] shrink-0" />
                                      <span>On-Hold</span>
                                    </a>
                                    <span className="font-extrabold text-ink-primary">{animeMalStats.onHold}</span>
                                  </div>

                                  <div className="flex items-center justify-between">
                                    <a
                                      href="https://myanimelist.net/animelist/obaidulsaiki?status=4"
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center gap-1.5 text-ink-secondary hover:text-accent-primary transition-colors"
                                    >
                                      <span className="w-2 h-2 rounded-full bg-[#C1121F] shrink-0" />
                                      <span>Dropped</span>
                                    </a>
                                    <span className="font-extrabold text-ink-primary">{animeMalStats.dropped}</span>
                                  </div>

                                  <div className="flex items-center justify-between">
                                    <a
                                      href="https://myanimelist.net/animelist/obaidulsaiki?status=6"
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center gap-1.5 text-ink-secondary hover:text-ink-primary transition-colors"
                                    >
                                      <span className="w-2 h-2 rounded-full bg-[#CBD5DB] shrink-0" />
                                      <span>Plan to Watch</span>
                                    </a>
                                    <span className="font-extrabold text-ink-primary">{animeMalStats.planToWatch.toLocaleString()}</span>
                                  </div>
                                </div>

                                <div className="space-y-1">
                                  <div className="flex items-center justify-between">
                                    <span className="text-ink-subtle">Total Entries</span>
                                    <span className="font-extrabold text-ink-primary">{animeMalStats.totalEntries.toLocaleString()}</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-ink-subtle">Rewatched</span>
                                    <span className="font-extrabold text-ink-primary">{animeMalStats.rewatched}</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-ink-subtle">Episodes</span>
                                    <span className="font-extrabold text-ink-primary">{animeMalStats.episodes.toLocaleString()}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}

                          {item.id === 'manga' && (
                            <div className="pt-3 border-t border-[#B5CEDD]/30 space-y-2.5">
                              {/* MAL Header: Title + Profile Link */}
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-extrabold text-accent-primary">
                                  Manga Stats
                                </span>
                                <a
                                  href="https://myanimelist.net/mangalist/obaidulsaiki"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs text-ink-subtle hover:text-accent-primary transition-colors inline-flex items-center gap-1"
                                >
                                  <span>All Manga Stats</span>
                                  <ExternalLink className="w-2.5 h-2.5" />
                                </a>
                              </div>

                              {/* Days & Mean Score Header */}
                              <div className="flex items-baseline justify-between text-xs px-0.5">
                                <div className="flex items-baseline gap-1">
                                  <span className="text-ink-subtle text-xs">Days:</span>
                                  <span className="text-sm font-extrabold text-ink-primary">{mangaMalStats.days}</span>
                                </div>
                                <div className="flex items-baseline gap-1">
                                  <span className="text-ink-subtle text-xs">Mean Score:</span>
                                  <span className="text-sm font-extrabold text-ink-primary">{mangaMalStats.meanScore}</span>
                                </div>
                              </div>

                              {/* Multi-segment Progress Bar matching MAL */}
                              <div className="w-full h-2 rounded-full overflow-hidden flex bg-surface-border/50">
                                <div
                                  className="bg-[#669BBC] h-full"
                                  style={{ width: `${(mangaMalStats.reading / mangaMalStats.totalEntries) * 100}%` }}
                                  title={`Reading: ${mangaMalStats.reading}`}
                                />
                                <div
                                  className="bg-ink-primary h-full"
                                  style={{ width: `${(mangaMalStats.completed / mangaMalStats.totalEntries) * 100}%` }}
                                  title={`Completed: ${mangaMalStats.completed}`}
                                />
                                <div
                                  className="bg-[#F2D8AE] h-full"
                                  style={{ width: `${(mangaMalStats.onHold / mangaMalStats.totalEntries) * 100}%` }}
                                  title={`On-Hold: ${mangaMalStats.onHold}`}
                                />
                                <div
                                  className="bg-[#C1121F] h-full"
                                  style={{ width: `${(mangaMalStats.dropped / mangaMalStats.totalEntries) * 100}%` }}
                                  title={`Dropped: ${mangaMalStats.dropped}`}
                                />
                                <div
                                  className="bg-[#CBD5DB] h-full"
                                  style={{ width: `${(mangaMalStats.planToRead / mangaMalStats.totalEntries) * 100}%` }}
                                  title={`Plan to Read: ${mangaMalStats.planToRead}`}
                                />
                              </div>

                              {/* 2-Column Stats Breakdown with exact links */}
                              <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs pt-1">
                                <div className="space-y-1">
                                  <div className="flex items-center justify-between">
                                    <a
                                      href="https://myanimelist.net/mangalist/obaidulsaiki?status=1"
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center gap-1.5 text-ink-secondary hover:text-ink-primary transition-colors"
                                    >
                                      <span className="w-2 h-2 rounded-full bg-[#669BBC] shrink-0" />
                                      <span>Reading</span>
                                    </a>
                                    <span className="font-extrabold text-ink-primary">{mangaMalStats.reading}</span>
                                  </div>

                                  <div className="flex items-center justify-between">
                                    <a
                                      href="https://myanimelist.net/mangalist/obaidulsaiki?status=2"
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center gap-1.5 text-ink-secondary hover:text-ink-primary transition-colors"
                                    >
                                      <span className="w-2 h-2 rounded-full bg-ink-primary shrink-0" />
                                      <span>Completed</span>
                                    </a>
                                    <span className="font-extrabold text-ink-primary">{mangaMalStats.completed}</span>
                                  </div>

                                  <div className="flex items-center justify-between">
                                    <a
                                      href="https://myanimelist.net/mangalist/obaidulsaiki?status=3"
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center gap-1.5 text-ink-secondary hover:text-ink-primary transition-colors"
                                    >
                                      <span className="w-2 h-2 rounded-full bg-[#F2D8AE] shrink-0" />
                                      <span>On-Hold</span>
                                    </a>
                                    <span className="font-extrabold text-ink-primary">{mangaMalStats.onHold}</span>
                                  </div>

                                  <div className="flex items-center justify-between">
                                    <a
                                      href="https://myanimelist.net/mangalist/obaidulsaiki?status=4"
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center gap-1.5 text-ink-secondary hover:text-accent-primary transition-colors"
                                    >
                                      <span className="w-2 h-2 rounded-full bg-[#C1121F] shrink-0" />
                                      <span>Dropped</span>
                                    </a>
                                    <span className="font-extrabold text-ink-primary">{mangaMalStats.dropped}</span>
                                  </div>

                                  <div className="flex items-center justify-between">
                                    <a
                                      href="https://myanimelist.net/mangalist/obaidulsaiki?status=6"
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center gap-1.5 text-ink-secondary hover:text-ink-primary transition-colors"
                                    >
                                      <span className="w-2 h-2 rounded-full bg-[#CBD5DB] shrink-0" />
                                      <span>Plan to Read</span>
                                    </a>
                                    <span className="font-extrabold text-ink-primary">{mangaMalStats.planToRead.toLocaleString()}</span>
                                  </div>
                                </div>

                                <div className="space-y-1">
                                  <div className="flex items-center justify-between">
                                    <span className="text-ink-subtle">Total Entries</span>
                                    <span className="font-extrabold text-ink-primary">{mangaMalStats.totalEntries.toLocaleString()}</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-ink-subtle">Reread</span>
                                    <span className="font-extrabold text-ink-primary">{mangaMalStats.reread}</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-ink-subtle">Chapters</span>
                                    <span className="font-extrabold text-ink-primary">{mangaMalStats.chapters.toLocaleString()}</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-ink-subtle">Volumes</span>
                                    <span className="font-extrabold text-ink-primary">{mangaMalStats.volumes.toLocaleString()}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="pt-2.5 border-t border-surface-border/60 flex items-center justify-between text-xs text-ink-subtle">
                          <span className="text-ink-muted">
                            {item.id === 'anime' || item.id === 'manga' ? 'MyAnimeList Tracker' : `${item.name} Spotlight`}
                          </span>
                          <span className="text-accent-primary font-bold">Category #{idx + 1}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Full-Width Grid (Option B for Hollywood Movies and Non-English Movies) */
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold  text-ink-primary flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C1121F]"></span>
                        <span>Top 10 {item.name} (Ranked)</span>
                      </span>
                      <span className="text-xs text-ink-muted">10 All-Time Masterpieces</span>
                    </div>

                    {/* 5-Column Grid across full container width (2 rows of 5) */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
                      {item.topTen.map((poster: MediaTopItem) => (
                        <PosterCard
                          key={poster.rank}
                          poster={poster}
                          itemType={item.type}
                          isPriority={isFirstCategory}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <div className="rounded-2xl bg-surface p-8 text-center sm:p-12">
        <PixelSprite action="wave" scale={3} frameMs={160} className="mx-auto mb-5" />
        <p className="font-semibold text-ink-primary">Ready to Connect?</p>
        <h2 className="title-lg mt-1">Contact &amp; Social Hub</h2>
        <p className="mt-2 text-lg text-ink-muted">Tell me what I should watch, read or visit next.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={triggerBunnyHello} className="btn btn-primary">
            Say Hello
          </button>
          <Link href="/contact/" className="btn btn-outline">
            Get In Touch
          </Link>
        </div>
      </div>
      </div>
    </>
  );
}
