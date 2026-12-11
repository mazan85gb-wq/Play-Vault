import {
  APP_SUB_CATEGORIES,
  AppCategory,
  AppReview,
  GAME_SUB_CATEGORIES,
  StoreItem,
  SubCategory,
  TopNavSection,
  UploadAppFormInput,
} from '../types/store';

export const STORE_STORAGE_KEY = 'playvault_custom_apps_v1';
export const ALL_APPS_STORAGE_KEY = 'playvault_catalog_v1';
export const THEME_STORAGE_KEY = 'playvault_theme';

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export interface FilterCriteria {
  navSection: TopNavSection;
  searchQuery: string;
  subCategory: SubCategory | null;
  categoryGroup?: AppCategory | null;
}

export function formatDownloadsLabel(count: number): string {
  if (count >= 100_000_000) {
    return `${Math.floor(count / 1_000_000)}M+`;
  }
  if (count >= 1_000_000) {
    const millions = count / 1_000_000;
    return `${millions >= 10 ? Math.floor(millions) : millions.toFixed(1).replace(/\.0$/, '')}M+`;
  }
  if (count >= 1_000) {
    return `${Math.floor(count / 1_000)}K+`;
  }
  return `${Math.max(1, count)}`;
}

export function filterAndSortApps(apps: StoreItem[], criteria: FilterCriteria): StoreItem[] {
  const query = criteria.searchQuery.trim().toLowerCase();

  let result = apps.filter((item) => {
    if (criteria.navSection === 'Games' && item.category !== 'Game') {
      return false;
    }
    if (criteria.navSection === 'Apps' && item.category !== 'App') {
      return false;
    }
    if (criteria.categoryGroup && item.category !== criteria.categoryGroup) {
      return false;
    }
    if (criteria.subCategory && item.subCategory !== criteria.subCategory) {
      return false;
    }
    if (query.length > 0) {
      const haystack = `${item.name} ${item.developer} ${item.subCategory} ${item.category} ${item.shortTagline}`.toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });

  if (criteria.navSection === 'Top Charts') {
    result = [...result].sort((a, b) => {
      const scoreA = a.rating * 10 + Math.log10(Math.max(10, a.downloadsCount));
      const scoreB = b.rating * 10 + Math.log10(Math.max(10, b.downloadsCount));
      return scoreB - scoreA;
    });
  } else if (criteria.navSection === 'New Releases') {
    result = [...result].sort((a, b) => b.releaseTimestamp - a.releaseTimestamp);
  }

  return result;
}

export function getSubCategoriesForCategory(category: AppCategory): SubCategory[] {
  return category === 'Game' ? [...GAME_SUB_CATEGORIES] : [...APP_SUB_CATEGORIES];
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validateUploadForm(input: UploadAppFormInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.name.trim()) {
    errors.name = 'App name is required.';
  } else if (input.name.trim().length < 2) {
    errors.name = 'App name must be at least 2 characters.';
  }

  if (!input.developer.trim()) {
    errors.developer = 'Developer name is required.';
  }

  const validSubCats = getSubCategoriesForCategory(input.category);
  if (!validSubCats.includes(input.subCategory)) {
    errors.subCategory = `Select a valid ${input.category.toLowerCase()} sub-category.`;
  }

  if (!input.fileSize.trim()) {
    errors.fileSize = 'File size is required (e.g., 145 MB or 1.4 GB).';
  }

  if (!input.version.trim()) {
    errors.version = 'Version number is required (e.g., 1.0.0).';
  }

  if (!input.description.trim() || input.description.trim().length < 15) {
    errors.description = 'Provide a description of at least 15 characters.';
  }

  if (!input.downloadUrl.trim() && !input.apkFileName?.trim()) {
    errors.downloadUrl = 'Provide a download URL or attach an APK file.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createStoreItemFromUpload(
  input: UploadAppFormInput,
  nowTimestamp: number = Date.now()
): StoreItem {
  const cleanName = input.name.trim();
  const slug = cleanName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  const fallbackIcon = createFallbackIconSvgDataUri(cleanName, input.category);
  const cleanScreenshots = input.screenshots
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  const defaultScreenshot = createFallbackScreenshotSvgDataUri(
    cleanName,
    input.developer.trim(),
    input.subCategory
  );

  const formattedDate = new Date(nowTimestamp).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const cleanDownloadUrl = input.downloadUrl.trim();
  const safeDownloadUrl =
    cleanDownloadUrl ||
    `data:application/vnd.android.package-archive;charset=utf-8,${encodeURIComponent(
      `PlayVault Package Manifest\nApp: ${cleanName}\nVersion: ${input.version.trim()}\nDeveloper: ${input.developer.trim()}\n`
    )}`;

  return {
    id: `${slug || 'app'}-${nowTimestamp}`,
    name: cleanName,
    developer: input.developer.trim(),
    category: input.category,
    subCategory: input.subCategory,
    rating: 5.0,
    ratingCount: 1,
    downloadsCount: 1,
    downloadsLabel: '1+',
    fileSize: input.fileSize.trim(),
    version: input.version.trim(),
    updatedAt: formattedDate,
    releaseTimestamp: nowTimestamp,
    iconUrl: input.iconUrl.trim() || fallbackIcon,
    screenshots: cleanScreenshots.length > 0 ? cleanScreenshots : [defaultScreenshot],
    description: input.description.trim(),
    shortTagline: `${input.subCategory} · v${input.version.trim()}`,
    downloadUrl: safeDownloadUrl,
    apkFileName: input.apkFileName?.trim() || `${slug || 'package'}-v${input.version.trim()}.apk`,
    isUserUploaded: true,
    reviews: [
      {
        id: `rev-${nowTimestamp}`,
        author: 'Store Publisher',
        rating: 5,
        date: formattedDate,
        comment: `Official ${input.version.trim()} release uploaded to PlayVault.`,
      },
    ],
  };
}

export function addReviewToApp(
  app: StoreItem,
  review: { author: string; rating: number; comment: string },
  nowTimestamp: number = Date.now()
): StoreItem {
  const clampedRating = Math.min(5, Math.max(1, Math.round(review.rating)));
  const formattedDate = new Date(nowTimestamp).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const newReview: AppReview = {
    id: `rev-${nowTimestamp}`,
    author: review.author.trim() || 'Verified User',
    rating: clampedRating,
    date: formattedDate,
    comment: review.comment.trim(),
  };

  const totalScore = app.rating * app.ratingCount + clampedRating;
  const nextCount = app.ratingCount + 1;
  const nextRating = Math.round((totalScore / nextCount) * 10) / 10;

  return {
    ...app,
    rating: nextRating,
    ratingCount: nextCount,
    reviews: [newReview, ...app.reviews],
  };
}

export function incrementAppDownloads(apps: StoreItem[], appId: string): StoreItem[] {
  return apps.map((item) => {
    if (item.id !== appId) {
      return item;
    }
    const nextDownloads = item.downloadsCount + 1;
    return {
      ...item,
      downloadsCount: nextDownloads,
      downloadsLabel: formatDownloadsLabel(nextDownloads),
    };
  });
}

export function loadStoredCatalog(seedApps: StoreItem[], storage?: StorageLike | null): StoreItem[] {
  if (!storage) {
    return seedApps;
  }
  try {
    const raw = storage.getItem(ALL_APPS_STORAGE_KEY);
    if (!raw) {
      return seedApps;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return seedApps;
    }
    return parsed as StoreItem[];
  } catch {
    return seedApps;
  }
}

export function saveStoredCatalog(apps: StoreItem[], storage?: StorageLike | null): void {
  if (!storage) {
    return;
  }
  try {
    storage.setItem(ALL_APPS_STORAGE_KEY, JSON.stringify(apps));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function createFallbackIconSvgDataUri(title: string, category: AppCategory): string {
  const initials = title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || 'PV';
  const bgStart = category === 'Game' ? '#0F172A' : '#064E3B';
  const bgEnd = category === 'Game' ? '#1E293B' : '#047857';
  const accent = category === 'Game' ? '#10B981' : '#34D399';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgStart}"/>
        <stop offset="100%" stop-color="${bgEnd}"/>
      </linearGradient>
    </defs>
    <rect width="120" height="120" rx="26" fill="url(#g)"/>
    <circle cx="60" cy="60" r="38" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="2"/>
    <text x="60" y="69" text-anchor="middle" font-family="system-ui, sans-serif" font-size="36" font-weight="700" fill="#F8FAFC">${escapeXml(initials)}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function createFallbackScreenshotSvgDataUri(
  title: string,
  developer: string,
  subCategory: string
): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0F172A"/>
        <stop offset="100%" stop-color="#1E293B"/>
      </linearGradient>
    </defs>
    <rect width="800" height="450" fill="url(#bg)"/>
    <rect x="44" y="44" width="712" height="362" rx="20" fill="#0B1120" stroke="#334155" stroke-width="2"/>
    <rect x="76" y="82" width="160" height="12" rx="6" fill="#10B981"/>
    <text x="76" y="156" font-family="system-ui, sans-serif" font-size="38" font-weight="700" fill="#F8FAFC">${escapeXml(title)}</text>
    <text x="76" y="198" font-family="system-ui, sans-serif" font-size="20" fill="#94A3B8">${escapeXml(developer)} · ${escapeXml(subCategory)}</text>
    <rect x="76" y="246" width="200" height="112" rx="14" fill="#131F35" stroke="#1E293B"/>
    <rect x="296" y="246" width="200" height="112" rx="14" fill="#131F35" stroke="#1E293B"/>
    <rect x="516" y="246" width="208" height="112" rx="14" fill="#131F35" stroke="#1E293B"/>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
