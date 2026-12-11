import { Check, Download, Star } from 'lucide-react';
import { StoreItem } from '../types/store';
import { SafeImage } from './SafeImage';

interface AppCardProps {
  app: StoreItem;
  isDownloaded: boolean;
  onSelect: (app: StoreItem) => void;
  onDownload: (app: StoreItem) => void;
}

export function AppCard({ app, isDownloaded, onSelect, onDownload }: AppCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl bg-white dark:bg-[#131A26] border border-slate-200/90 dark:border-slate-800 p-4 transition-all duration-150 hover:-translate-y-0.5 hover:border-emerald-600/40 dark:hover:border-emerald-500/40 hover:shadow-lg hover:shadow-slate-900/5 dark:hover:shadow-black/30">
      {/* Clickable Info Area */}
      <button
        type="button"
        onClick={() => onSelect(app)}
        aria-label={`View details for ${app.name}`}
        className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-xl"
      >
        <div className="flex items-start gap-3.5">
          <SafeImage
            src={app.iconUrl}
            alt={`${app.name} icon`}
            fallbackTitle={app.name}
            className="w-16 h-16 rounded-2xl object-cover shrink-0 border border-slate-200/70 dark:border-slate-700/70 shadow-xs"
          />
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100 truncate group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
              {app.name}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 truncate mt-0.5">
              {app.developer}
            </p>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-2 tabular-nums">
              <span className="inline-flex items-center gap-0.5 font-semibold text-slate-800 dark:text-slate-200">
                {app.rating.toFixed(1)}
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" aria-hidden="true" />
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{app.fileSize}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{app.subCategory}</span>
            </div>
          </div>
        </div>

        <p className="mt-3 text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
          {app.shortTagline}
        </p>
      </button>

      {/* Action Footer */}
      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-3">
        <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums truncate">
          {app.downloadsLabel} downloads · v{app.version}
        </span>

        <button
          type="button"
          onClick={() => onDownload(app)}
          aria-label={`Download ${app.name}`}
          className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
            isDownloaded
              ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/70'
              : 'bg-slate-900 hover:bg-[#01875F] text-white dark:bg-emerald-600 dark:hover:bg-emerald-500'
          }`}
        >
          {isDownloaded ? (
            <>
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Downloaded</span>
            </>
          ) : (
            <>
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
