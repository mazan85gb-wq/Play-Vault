import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, SearchX } from 'lucide-react';
import { AppCard } from './components/AppCard';
import { AppDetailsModal } from './components/AppDetailsModal';
import { CategoryFilterBar } from './components/CategoryFilterBar';
import { HeroCarousel } from './components/HeroCarousel';
import { Navbar } from './components/Navbar';
import { UploadAppModal } from './components/UploadAppModal';
import { SEED_APPS } from './data/seedApps';
import { StoreItem, SubCategory, TopNavSection, UploadAppFormInput } from './types/store';
import {
  addReviewToApp,
  createStoreItemFromUpload,
  filterAndSortApps,
  incrementAppDownloads,
  loadStoredCatalog,
  saveStoredCatalog,
  THEME_STORAGE_KEY,
} from './utils/storeLogic';

export default function App() {
  const [catalog, setCatalog] = useState<StoreItem[]>(() =>
    loadStoredCatalog(SEED_APPS, typeof window !== 'undefined' ? window.localStorage : null)
  );
  const [activeSection, setActiveSection] = useState<TopNavSection>('All');
  const [selectedSubCategory, setSelectedSubCategory] = useState<SubCategory | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [downloadedIds, setDownloadedIds] = useState<Set<string>>(() => new Set());
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage error
    }
  }, [isDark]);

  useEffect(() => {
    saveStoredCatalog(catalog, typeof window !== 'undefined' ? window.localStorage : null);
  }, [catalog]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const featuredApps = useMemo(() => {
    const featured = catalog.filter((item) => item.featuredInHero);
    return featured.length > 0 ? featured : catalog.slice(0, 3);
  }, [catalog]);

  const filteredApps = useMemo(
    () =>
      filterAndSortApps(catalog, {
        navSection: activeSection,
        searchQuery,
        subCategory: selectedSubCategory,
      }),
    [catalog, activeSection, searchQuery, selectedSubCategory]
  );

  const selectedApp = useMemo(
    () => catalog.find((item) => item.id === selectedAppId) ?? null,
    [catalog, selectedAppId]
  );

  const hasActiveFilters =
    activeSection !== 'All' || selectedSubCategory !== null || searchQuery.trim().length > 0;

  const handleSelectSection = (section: TopNavSection) => {
    setActiveSection(section);
    setSelectedSubCategory(null);
  };

  const handleResetFilters = () => {
    setActiveSection('All');
    setSelectedSubCategory(null);
    setSearchQuery('');
  };

  const handleDownload = (app: StoreItem) => {
    setCatalog((prev) => incrementAppDownloads(prev, app.id));
    setDownloadedIds((prev) => {
      const next = new Set(prev);
      next.add(app.id);
      return next;
    });
    setToastMessage(`Downloading ${app.name} (${app.fileSize})`);

    // Trigger clean client-side download when data URI or same-origin/APK file is provided
    try {
      const link = document.createElement('a');
      link.href = app.downloadUrl;
      if (app.downloadUrl.startsWith('data:') || app.downloadUrl.startsWith('blob:')) {
        link.download = app.apkFileName || `${app.id}.apk`;
      } else {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      // Fallback handled by toast confirmation
    }
  };

  const handleAddReview = (
    appId: string,
    review: { author: string; rating: number; comment: string }
  ) => {
    setCatalog((prev) =>
      prev.map((item) => (item.id === appId ? addReviewToApp(item, review) : item))
    );
    setToastMessage('Review published');
  };

  const handlePublishApp = (input: UploadAppFormInput) => {
    const newItem = createStoreItemFromUpload(input);
    setCatalog((prev) => [newItem, ...prev]);
    setActiveSection('All');
    setSelectedSubCategory(null);
    setSearchQuery('');
    setToastMessage(`${newItem.name} published to PlayVault`);
  };

  const gridHeading = useMemo(() => {
    if (searchQuery.trim()) {
      return `Search results for "${searchQuery.trim()}"`;
    }
    if (selectedSubCategory) {
      return `${selectedSubCategory} Releases`;
    }
    switch (activeSection) {
      case 'Games':
        return 'All Android Games';
      case 'Apps':
        return 'All Mobile Apps';
      case 'Top Charts':
        return 'Top Charts';
      case 'New Releases':
        return 'New Releases';
      default:
        return 'Recommended Apps & Games';
    }
  }, [activeSection, searchQuery, selectedSubCategory]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0B0F17] text-slate-900 dark:text-slate-100 transition-colors duration-150">
      <Navbar
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenUpload={() => setIsUploadOpen(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* Show Hero Carousel on main view when not actively searching */}
        {!searchQuery.trim() && activeSection === 'All' && !selectedSubCategory && (
          <HeroCarousel
            featuredApps={featuredApps}
            downloadedIds={downloadedIds}
            onDownload={handleDownload}
            onSelectApp={(app) => setSelectedAppId(app.id)}
          />
        )}

        {/* Categories Filter Pills */}
        <CategoryFilterBar
          activeNavSection={activeSection}
          selectedSubCategory={selectedSubCategory}
          onSelectSubCategory={setSelectedSubCategory}
          totalCount={filteredApps.length}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={handleResetFilters}
        />

        {/* App & Game Cards Grid */}
        <section aria-label={gridHeading} className="space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {gridHeading}
            </h2>
          </div>

          {filteredApps.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131A26] py-16 px-6 text-center">
              <SearchX
                className="w-10 h-10 text-slate-400 dark:text-slate-500 mx-auto mb-3"
                aria-hidden="true"
              />
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                No matching apps or games found
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-md mx-auto">
                Try clearing your search query or switching to another category filter.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 inline-flex items-center h-10 px-5 rounded-xl text-sm font-semibold text-white bg-[#01875F] hover:bg-[#017351] dark:bg-emerald-600 dark:hover:bg-emerald-500 transition-colors"
              >
                Show All Releases
              </button>
            </div>
          ) : (
            <div
              data-testid="apps-grid"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
            >
              {filteredApps.map((app) => (
                <AppCard
                  key={app.id}
                  app={app}
                  isDownloaded={downloadedIds.has(app.id)}
                  onSelect={(item) => setSelectedAppId(item.id)}
                  onDownload={handleDownload}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0B0F17] py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <p className="font-medium text-slate-700 dark:text-slate-300">
            PlayVault Android Storefront & Gaming Hub
          </p>
          <p>Curated mobile apps & games · Browser-persisted catalog</p>
        </div>
      </footer>

      {/* App Details Modal */}
      <AppDetailsModal
        app={selectedApp}
        isDownloaded={selectedApp ? downloadedIds.has(selectedApp.id) : false}
        onClose={() => setSelectedAppId(null)}
        onDownload={handleDownload}
        onAddReview={handleAddReview}
      />

      {/* Admin Upload Modal */}
      <UploadAppModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onPublish={handlePublishApp}
      />

      {/* Live Action Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-slate-900 dark:bg-emerald-600 text-white text-sm font-medium shadow-xl border border-white/10"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-white shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
