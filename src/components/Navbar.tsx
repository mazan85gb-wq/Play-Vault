import { Moon, Plus, Search, Sun, X } from 'lucide-react';
import { TopNavSection } from '../types/store';

interface NavbarProps {
  activeSection: TopNavSection;
  onSelectSection: (section: TopNavSection) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenUpload: () => void;
}

const NAV_ITEMS: TopNavSection[] = ['Games', 'Apps', 'Top Charts', 'New Releases'];

export function Navbar({
  activeSection,
  onSelectSection,
  searchQuery,
  onSearchChange,
  isDark,
  onToggleTheme,
  onOpenUpload,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 dark:border-slate-800/80 bg-white/92 dark:bg-[#0B0F17]/92 backdrop-blur-md transition-colors duration-150">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4 md:gap-6 h-14 sm:h-16">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => onSelectSection('All')}
            className="flex items-center gap-2 sm:gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-lg py-1"
            aria-label="PlayVault Home"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0 sm:w-[30px] sm:h-[30px]"
            >
              <rect width="32" height="32" rx="8" fill="#01875F" />
              <path
                d="M11 8.5L23.5 16L11 23.5V8.5Z"
                fill="#FFFFFF"
                stroke="#FFFFFF"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path
                d="M11 8.5L17.5 16L11 23.5"
                fill="#34D399"
                fillOpacity="0.45"
              />
            </svg>
            <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              PlayVault
            </span>
          </button>

          {/* Desktop Category Switcher */}
          <nav
            aria-label="Primary store categories"
            className="hidden lg:flex items-center gap-5 shrink-0"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => onSelectSection(isActive ? 'All' : item)}
                  className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded ${
                    isActive
                      ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-emerald-600 dark:bg-emerald-400"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Live Search Bar */}
          <div className="flex-1 max-w-md min-w-0 overflow-hidden p-0.5">
            <label htmlFor="store-live-search" className="sr-only">
              Search apps and games
            </label>
            <div className="relative flex items-center min-w-0">
              <Search
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 dark:text-slate-500 absolute left-2.5 sm:left-3 pointer-events-none shrink-0"
                aria-hidden="true"
              />
              <input
                id="store-live-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search..."
                className="w-full min-w-0 h-9 sm:h-10 pl-8 sm:pl-9 pr-7 sm:pr-8 rounded-xl text-xs sm:text-sm bg-slate-100 dark:bg-[#131A26] text-slate-900 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400 border border-slate-200/80 dark:border-slate-800 focus:bg-white dark:focus:bg-[#161F2E] focus:border-emerald-600 dark:focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 transition-colors duration-150"
              />
              {searchQuery.length > 0 && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2 p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Right Controls: Theme Toggle + Upload App */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131A26] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 shrink-0"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenUpload}
              className="inline-flex items-center gap-1.5 h-9 sm:h-10 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#01875F] hover:bg-[#017351] dark:bg-emerald-600 dark:hover:bg-emerald-500 shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0F17]"
            >
              <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Upload App</span>
              <span className="sm:hidden">Upload</span>
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Horizontal Category Strip */}
        <nav
          aria-label="Mobile store categories"
          className="flex lg:hidden items-center gap-2 pb-2.5 overflow-x-auto no-scrollbar"
        >
          <button
            type="button"
            onClick={() => onSelectSection('All')}
            className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              activeSection === 'All'
                ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            All Store
          </button>
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => onSelectSection(isActive ? 'All' : item)}
                className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {item}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
