import {
  APP_SUB_CATEGORIES,
  GAME_SUB_CATEGORIES,
  SubCategory,
  TopNavSection,
} from '../types/store';

interface CategoryFilterBarProps {
  activeNavSection: TopNavSection;
  selectedSubCategory: SubCategory | null;
  onSelectSubCategory: (sub: SubCategory | null) => void;
  totalCount: number;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

export function CategoryFilterBar({
  activeNavSection,
  selectedSubCategory,
  onSelectSubCategory,
  totalCount,
  hasActiveFilters,
  onResetFilters,
}: CategoryFilterBarProps) {
  const showGames = activeNavSection !== 'Apps';
  const showApps = activeNavSection !== 'Games';

  return (
    <section aria-label="Browse categories" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
            Browse Categories
          </h2>
          <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 tabular-nums">
            · {totalCount} {totalCount === 1 ? 'release' : 'releases'}
          </span>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="text-xs sm:text-sm font-medium text-emerald-700 dark:text-emerald-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded px-1.5 py-0.5"
          >
            Reset filters
          </button>
        )}
      </div>

      <div className="space-y-2.5">
        {showGames && (
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0 w-24">
              Gaming
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectSubCategory(null)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 border ${
                  selectedSubCategory === null
                    ? 'bg-slate-900 text-white border-slate-900 dark:bg-emerald-600 dark:text-white dark:border-emerald-600'
                    : 'bg-white dark:bg-[#131A26] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                All
              </button>
              {GAME_SUB_CATEGORIES.map((cat) => {
                const isSelected = selectedSubCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onSelectSubCategory(isSelected ? null : cat)}
                    aria-pressed={isSelected}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 border ${
                      isSelected
                        ? 'bg-[#01875F] text-white border-[#01875F] dark:bg-emerald-600 dark:border-emerald-600'
                        : 'bg-white dark:bg-[#131A26] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {showApps && (
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0 w-24">
              Mobile Apps
            </span>
            <div className="flex items-center gap-2">
              {!showGames && (
                <button
                  type="button"
                  onClick={() => onSelectSubCategory(null)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 border ${
                    selectedSubCategory === null
                      ? 'bg-slate-900 text-white border-slate-900 dark:bg-emerald-600 dark:text-white dark:border-emerald-600'
                      : 'bg-white dark:bg-[#131A26] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  All
                </button>
              )}
              {APP_SUB_CATEGORIES.map((cat) => {
                const isSelected = selectedSubCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onSelectSubCategory(isSelected ? null : cat)}
                    aria-pressed={isSelected}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 border ${
                      isSelected
                        ? 'bg-[#01875F] text-white border-[#01875F] dark:bg-emerald-600 dark:border-emerald-600'
                        : 'bg-white dark:bg-[#131A26] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
