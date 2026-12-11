import { FormEvent, useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  FileArchive,
  Star,
  X,
} from 'lucide-react';
import { StoreItem } from '../types/store';
import { SafeImage } from './SafeImage';

interface AppDetailsModalProps {
  app: StoreItem | null;
  isDownloaded: boolean;
  onClose: () => void;
  onDownload: (app: StoreItem) => void;
  onAddReview: (
    appId: string,
    review: { author: string; rating: number; comment: string }
  ) => void;
}

export function AppDetailsModal({
  app,
  isDownloaded,
  onClose,
  onDownload,
  onAddReview,
}: AppDetailsModalProps) {
  const [activeShot, setActiveShot] = useState(0);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewError, setReviewError] = useState('');

  useEffect(() => {
    setActiveShot(0);
    setReviewError('');
  }, [app?.id]);

  useEffect(() => {
    if (!app) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [app, onClose]);

  if (!app) return null;

  const screenshots = app.screenshots.length > 0 ? app.screenshots : [app.iconUrl];
  const safeShotIndex = activeShot % screenshots.length;

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (reviewComment.trim().length < 4) {
      setReviewError('Please write a brief review (at least 4 characters).');
      return;
    }
    onAddReview(app.id, {
      author: reviewerName.trim() || 'PlayVault User',
      rating: reviewRating,
      comment: reviewComment.trim(),
    });
    setReviewerName('');
    setReviewRating(5);
    setReviewComment('');
    setReviewError('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="app-detail-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#131A26] border border-slate-200 dark:border-slate-800 shadow-2xl text-slate-900 dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-white/95 dark:bg-[#131A26]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3.5 min-w-0">
            <SafeImage
              src={app.iconUrl}
              alt={`${app.name} icon`}
              fallbackTitle={app.name}
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl object-cover shrink-0 border border-slate-200 dark:border-slate-700"
            />
            <div className="min-w-0">
              <h2
                id="app-detail-title"
                className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white truncate"
              >
                {app.name}
              </h2>
              <p className="text-xs sm:text-sm text-emerald-700 dark:text-emerald-400 font-medium truncate">
                {app.developer} · {app.category} / {app.subCategory}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onDownload(app)}
              className="inline-flex items-center gap-2 h-10 px-4 sm:px-5 rounded-xl text-sm font-semibold text-white bg-[#01875F] hover:bg-[#017351] dark:bg-emerald-600 dark:hover:bg-emerald-500 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              {isDownloaded ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Download Again</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download APK</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close app details"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-7 space-y-8">
          {/* Technical Specs Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-slate-200 dark:border-slate-800 tabular-nums">
            <div>
              <div className="flex items-center gap-1 text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                <span>{app.rating.toFixed(1)}</span>
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" aria-hidden="true" />
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {app.ratingCount.toLocaleString()} reviews
              </p>
            </div>
            <div>
              <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                {app.downloadsLabel}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Downloads</p>
            </div>
            <div>
              <p className="text-base sm:text-lg font-bold font-mono text-slate-900 dark:text-white">
                {app.fileSize}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Package size</p>
            </div>
            <div>
              <p className="text-base sm:text-lg font-bold font-mono text-slate-900 dark:text-white">
                v{app.version}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Updated {app.updatedAt}
              </p>
            </div>
          </div>

          {/* Screenshots Gallery */}
          <section aria-label="Screenshots gallery" className="space-y-3">
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              Screenshots
            </h3>

            <div className="relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800 aspect-video">
              <SafeImage
                src={screenshots[safeShotIndex]}
                alt={`${app.name} screenshot ${safeShotIndex + 1}`}
                fallbackTitle={app.name}
                className="w-full h-full object-cover"
              />

              {screenshots.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveShot((prev) => (prev - 1 + screenshots.length) % screenshots.length)
                    }
                    aria-label="Previous screenshot"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center border border-white/15 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveShot((prev) => (prev + 1) % screenshots.length)}
                    aria-label="Next screenshot"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center border border-white/15 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {screenshots.length > 1 && (
              <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pt-1">
                {screenshots.map((shot, idx) => (
                  <button
                    key={`${app.id}-shot-${idx}`}
                    type="button"
                    onClick={() => setActiveShot(idx)}
                    aria-label={`View screenshot ${idx + 1}`}
                    className={`relative w-28 sm:w-36 aspect-video rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                      idx === safeShotIndex
                        ? 'border-emerald-600 dark:border-emerald-400'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={shot}
                      alt={`${app.name} thumbnail ${idx + 1}`}
                      fallbackTitle={app.name}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* Description & Package Info */}
          <section aria-label="About this app" className="space-y-3">
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              About this {app.category.toLowerCase()}
            </h3>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
              {app.description}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 font-mono">
              <span className="inline-flex items-center gap-1.5">
                <FileArchive className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                {app.apkFileName || `${app.id}-v${app.version}.apk`}
              </span>
              <span aria-hidden="true">·</span>
              <span>Android 10.0+</span>
            </div>
          </section>

          {/* User Reviews & Add Review Form */}
          <section
            aria-label="Ratings and reviews"
            className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Ratings & Reviews ({app.reviews.length})
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Average {app.rating.toFixed(1)} out of 5.0
              </span>
            </div>

            {/* Write a Review */}
            <form
              onSubmit={handleReviewSubmit}
              className="rounded-xl bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-800 p-4 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label
                  htmlFor="review-author"
                  className="text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Write a review
                </label>

                <div className="flex items-center gap-1" role="group" aria-label="Select star rating">
                  {[1, 2, 3, 4, 5].map((starValue) => (
                    <button
                      key={starValue}
                      type="button"
                      onClick={() => setReviewRating(starValue)}
                      aria-label={`Rate ${starValue} star${starValue > 1 ? 's' : ''}`}
                      className="p-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          starValue <= reviewRating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-300 dark:text-slate-600'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  id="review-author"
                  type="text"
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="Your name (optional)"
                  className="h-10 px-3 rounded-lg text-sm bg-white dark:bg-[#131A26] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600"
                />
                <input
                  type="text"
                  aria-label="Review comment"
                  value={reviewComment}
                  onChange={(e) => {
                    setReviewComment(e.target.value);
                    if (reviewError) setReviewError('');
                  }}
                  placeholder="Share your experience with this release..."
                  className="sm:col-span-2 h-10 px-3 rounded-lg text-sm bg-white dark:bg-[#131A26] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600"
                />
              </div>

              {reviewError && (
                <p role="alert" className="text-xs text-rose-600 dark:text-rose-400">
                  {reviewError}
                </p>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="h-9 px-4 rounded-lg text-xs font-semibold text-white bg-slate-900 hover:bg-[#01875F] dark:bg-emerald-600 dark:hover:bg-emerald-500 transition-colors"
                >
                  Post Review
                </button>
              </div>
            </form>

            {/* Reviews List */}
            <div className="space-y-4">
              {app.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="pb-4 border-b border-slate-100 dark:border-slate-800/80 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">
                      {rev.author}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {rev.date}
                    </span>
                  </div>
                  <div className="flex items-center gap-0.5 mb-1.5" aria-label={`${rev.rating} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-3.5 h-3.5 ${
                          s <= rev.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-300 dark:text-slate-700'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
