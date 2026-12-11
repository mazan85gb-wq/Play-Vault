import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addReviewToApp,
  ALL_APPS_STORAGE_KEY,
  createStoreItemFromUpload,
  filterAndSortApps,
  formatDownloadsLabel,
  incrementAppDownloads,
  loadStoredCatalog,
  saveStoredCatalog,
  StorageLike,
  validateUploadForm,
} from './storeLogic';
import { StoreItem, UploadAppFormInput } from '../types/store';

function makeApp(overrides: Partial<StoreItem>): StoreItem {
  return {
    id: 'sample-app',
    name: 'Sample App',
    developer: 'Studio One',
    category: 'App',
    subCategory: 'Tools',
    rating: 4.5,
    ratingCount: 100,
    downloadsCount: 50_000,
    downloadsLabel: '50K+',
    fileSize: '45 MB',
    version: '1.2.0',
    updatedAt: 'Dec 1, 2026',
    releaseTimestamp: 1000,
    iconUrl: 'icon.png',
    screenshots: ['shot1.png'],
    description: 'A clean utility app for Android devices.',
    shortTagline: 'Fast utility toolkit',
    downloadUrl: 'https://example.com/app.apk',
    reviews: [],
    ...overrides,
  };
}

test('filterAndSortApps filters by nav section, sub-category, and search query', () => {
  const catalog: StoreItem[] = [
    makeApp({
      id: 'g1',
      name: 'Apex Vanguard',
      developer: 'IronForge',
      category: 'Game',
      subCategory: 'Action',
      rating: 4.9,
      downloadsCount: 12_000_000,
      releaseTimestamp: 2000,
    }),
    makeApp({
      id: 'g2',
      name: 'Velocity GT',
      developer: 'ShiftWorks',
      category: 'Game',
      subCategory: 'Racing',
      rating: 4.7,
      downloadsCount: 8_000_000,
      releaseTimestamp: 5000,
    }),
    makeApp({
      id: 'a1',
      name: 'Lumina Studio Pro',
      developer: 'OpticLab',
      category: 'App',
      subCategory: 'Editing',
      rating: 4.8,
      downloadsCount: 5_000_000,
      releaseTimestamp: 3000,
    }),
  ];

  const gamesOnly = filterAndSortApps(catalog, {
    navSection: 'Games',
    searchQuery: '',
    subCategory: null,
  });
  assert.equal(gamesOnly.length, 2);

  const racingOnly = filterAndSortApps(catalog, {
    navSection: 'All',
    searchQuery: '',
    subCategory: 'Racing',
  });
  assert.equal(racingOnly.length, 1);
  assert.equal(racingOnly[0]?.id, 'g2');

  const searchResult = filterAndSortApps(catalog, {
    navSection: 'All',
    searchQuery: 'lumina',
    subCategory: null,
  });
  assert.equal(searchResult.length, 1);
  assert.equal(searchResult[0]?.id, 'a1');

  const newReleases = filterAndSortApps(catalog, {
    navSection: 'New Releases',
    searchQuery: '',
    subCategory: null,
  });
  assert.equal(newReleases[0]?.id, 'g2');

  const topCharts = filterAndSortApps(catalog, {
    navSection: 'Top Charts',
    searchQuery: '',
    subCategory: null,
  });
  assert.equal(topCharts[0]?.id, 'g1');
});

test('validateUploadForm rejects invalid inputs and accepts complete inputs', () => {
  const emptyForm: UploadAppFormInput = {
    name: '',
    developer: '',
    category: 'Game',
    subCategory: 'Action',
    iconUrl: '',
    screenshots: [],
    fileSize: '',
    version: '',
    description: 'Too short',
    downloadUrl: '',
  };

  const invalid = validateUploadForm(emptyForm);
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.developer);
  assert.ok(invalid.errors.fileSize);
  assert.ok(invalid.errors.version);
  assert.ok(invalid.errors.description);
  assert.ok(invalid.errors.downloadUrl);

  const validForm: UploadAppFormInput = {
    name: 'Hyper Drift Arena',
    developer: 'Nitro Labs',
    category: 'Game',
    subCategory: 'Racing',
    iconUrl: 'https://example.com/icon.png',
    screenshots: ['https://example.com/s1.png'],
    fileSize: '1.3 GB',
    version: '3.1.0',
    description: 'High-octane street racing experience built for 120Hz mobile displays.',
    downloadUrl: 'https://example.com/hyper-drift.apk',
  };

  const valid = validateUploadForm(validForm);
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('createStoreItemFromUpload creates valid item and persists to storage', () => {
  const memoryMap = new Map<string, string>();
  const mockStorage: StorageLike = {
    getItem: (k) => memoryMap.get(k) ?? null,
    setItem: (k, v) => {
      memoryMap.set(k, v);
    },
  };

  const item = createStoreItemFromUpload(
    {
      name: 'Pulse Notes',
      developer: 'ClearMind',
      category: 'App',
      subCategory: 'Productivity',
      iconUrl: '',
      screenshots: [],
      fileSize: '32 MB',
      version: '2.0.1',
      description: 'Offline-first markdown workspace with fast cloud backup.',
      downloadUrl: '',
      apkFileName: 'pulse-notes-2.0.1.apk',
    },
    1_750_000_000_000
  );

  assert.equal(item.name, 'Pulse Notes');
  assert.equal(item.isUserUploaded, true);
  assert.ok(item.iconUrl.startsWith('data:image/svg+xml'));
  assert.equal(item.screenshots.length, 1);

  saveStoredCatalog([item], mockStorage);
  assert.ok(memoryMap.has(ALL_APPS_STORAGE_KEY));

  const loaded = loadStoredCatalog([], mockStorage);
  assert.equal(loaded.length, 1);
  assert.equal(loaded[0]?.name, 'Pulse Notes');
});

test('addReviewToApp recalculates rating and incrementAppDownloads updates count', () => {
  const base = makeApp({ id: 'test-1', rating: 4.0, ratingCount: 1, downloadsCount: 999, downloadsLabel: '999' });
  const withReview = addReviewToApp(base, {
    author: 'Maya',
    rating: 5,
    comment: 'Super smooth performance!',
  });

  assert.equal(withReview.ratingCount, 2);
  assert.equal(withReview.rating, 4.5);
  assert.equal(withReview.reviews[0]?.author, 'Maya');

  const updated = incrementAppDownloads([withReview], 'test-1');
  assert.equal(updated[0]?.downloadsCount, 1000);
  assert.equal(updated[0]?.downloadsLabel, '1K+');
  assert.equal(formatDownloadsLabel(54_200_000), '54M+');
});
