import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Star, Check } from 'lucide-react';
import { StoreItem } from '../types/store';
import { SafeImage } from './SafeImage';

interface HeroCarouselProps {
  featuredApps: StoreItem[];
  downloadedIds: Set<string>;
  onDownload: (app: StoreItem) => void;
  onSelectApp: (app: StoreItem) => void;
}

export function HeroCarousel({
  featuredApps,
  downloadedIds,
  onDownload,
  onSelectApp,
}: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const count = featuredApps.length;

  useEffect(() => {
    if (count <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [count, isPaused]);

  if (count === 0) return null;

  const safeIndex = activeIndex % count;
  const activeItem = featuredApps[safeIndex];
  const isDownloaded = downloadedIds.has(activeItem.id);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % count);
  };

  return (
    <section
      aria-label="Featured apps and games"
      className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 shadow-sm"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative h-[360px] sm:h-[410px] lg:h-[440px] w-full">
        {featuredApps.map((item, idx) => {
          const isCurrent = idx === safeIndex;
          return (
            <div
              key={item.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                isCurrent ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
              }`}
            >
              <SafeImage
                src={item.heroBannerUrl || item.screenshots[0] || item.iconUrl}
                alt={`${item.name} promotional banner`}
                fallbackTitle={item.name}
                className="w-full h-full object-cover object-center"
              />
              {/* Measured Contrast Scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-slate-950/20"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/40 to-transparent"
              />
            </div>
          );
        })}

        {/* Slide Content */}
        <div className="relative z-10 h-full flex flex-col justify-end p-5 sm:p-8 lg:p-10 max-w-3xl">
          <div className="flex items-center gap-3.5 mb-3">
            <SafeImage
              src={activeItem.iconUrl}
              alt={`${activeItem.name} icon`}
              fallbackTitle={activeItem.name}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover border border-white/15 shadow-lg shrink-0"
            />
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-medium text-emerald-300 truncate">
                Featured {activeItem.category} · {activeItem.subCategory}
              </p>
              <h1 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight text-balance leading-tight">
                {activeItem.name}
              </h1>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-200 max-w-2xl line-clamp-2 mb-4">
            {activeItem.shortTagline} — by {activeItem.developer}
          </p>

          {/* Metrics & Actions */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-200 tabular-nums">
              <span className="inline-flex items-center gap-1 font-semibold text-white">
                {activeItem.rating.toFixed(1)}
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              </span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span>{activeItem.downloadsLabel} downloads</span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span className="font-mono text-xs sm:text-sm">{activeItem.fileSize}</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onDownload(activeItem)}
                className="inline-flex items-center gap-2 h-10 px-4 sm:px-5 rounded-xl text-sm font-semibold text-white bg-[#01875F] hover:bg-[#017351] dark:bg-emerald-600 dark:hover:bg-emerald-500 transition-colors duration-150 whitespace-nowrap shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                {isDownloaded ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Install / Download</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onSelectApp(activeItem)}
                className="inline-flex items-center h-10 px-4 rounded-xl text-sm font-medium text-white bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/20 transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                View Details
              </button>
            </div>
          </div>
        </div>

        {/* Carousel Navigation Arrows */}
        {count > 1 && (
          <div className="absolute right-4 top-4 sm:top-auto sm:right-8 sm:bottom-8 z-20 flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous featured item"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 text-white border border-white/15 backdrop-blur-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next featured item"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 text-white border border-white/15 backdrop-blur-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Slide Dots Indicator Bar */}
      {count > 1 && (
        <div className="flex items-center justify-center gap-2 py-2.5 bg-slate-950 border-t border-white/10">
          {featuredApps.map((item, idx) => {
            const active = idx === safeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show featured slide ${idx + 1}: ${item.name}`}
                aria-current={active ? 'true' : undefined}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  active ? 'w-7 bg-emerald-400' : 'w-2 bg-slate-600 hover:bg-slate-400'
                }`}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
