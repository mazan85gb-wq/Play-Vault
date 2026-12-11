import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { FileArchive, ImagePlus, Plus, Trash2, Upload, X } from 'lucide-react';
import {
  APP_SUB_CATEGORIES,
  AppCategory,
  GAME_SUB_CATEGORIES,
  SubCategory,
  UploadAppFormInput,
} from '../types/store';
import { validateUploadForm } from '../utils/storeLogic';
import { SafeImage } from './SafeImage';

interface UploadAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPublish: (input: UploadAppFormInput) => void;
}

const INITIAL_FORM: UploadAppFormInput = {
  name: '',
  developer: '',
  category: 'Game',
  subCategory: 'Action',
  iconUrl: '',
  screenshots: [],
  fileSize: '',
  version: '',
  description: '',
  downloadUrl: '',
  apkFileName: '',
};

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

export function UploadAppModal({ isOpen, onClose, onPublish }: UploadAppModalProps) {
  const [form, setForm] = useState<UploadAppFormInput>(INITIAL_FORM);
  const [screenshotUrlDraft, setScreenshotUrlDraft] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subCategories: SubCategory[] =
    form.category === 'Game' ? GAME_SUB_CATEGORIES : APP_SUB_CATEGORIES;

  const handleCategoryChange = (nextCategory: AppCategory) => {
    const nextSubs = nextCategory === 'Game' ? GAME_SUB_CATEGORIES : APP_SUB_CATEGORIES;
    setForm((prev) => ({
      ...prev,
      category: nextCategory,
      subCategory: nextSubs[0],
    }));
  };

  const handleIconFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setForm((prev) => ({ ...prev, iconUrl: dataUrl }));
    } catch {
      // Ignore unreadable file
    }
  };

  const handleScreenshotsUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    try {
      const uploaded = await Promise.all(Array.from(files).map(readFileAsDataUrl));
      setForm((prev) => ({
        ...prev,
        screenshots: [...prev.screenshots, ...uploaded.filter(Boolean)],
      }));
    } catch {
      // Ignore unreadable files
    }
  };

  const handleAddScreenshotUrl = () => {
    const clean = screenshotUrlDraft.trim();
    if (!clean) return;
    setForm((prev) => ({
      ...prev,
      screenshots: [...prev.screenshots, clean],
    }));
    setScreenshotUrlDraft('');
  };

  const handleApkFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeInMb = file.size / (1024 * 1024);
    const formattedSize =
      sizeInMb >= 1024
        ? `${(sizeInMb / 1024).toFixed(1)} GB`
        : `${Math.max(0.1, sizeInMb).toFixed(1)} MB`;

    setForm((prev) => ({
      ...prev,
      apkFileName: file.name,
      fileSize: prev.fileSize || formattedSize,
      downloadUrl:
        prev.downloadUrl ||
        `data:application/vnd.android.package-archive;charset=utf-8,${encodeURIComponent(
          `APK File: ${file.name}\nSize: ${file.size} bytes`
        )}`,
    }));
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy.downloadUrl;
      return copy;
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const pendingScreenshots = screenshotUrlDraft.trim()
      ? [...form.screenshots, screenshotUrlDraft.trim()]
      : form.screenshots;

    const submission: UploadAppFormInput = {
      ...form,
      screenshots: pendingScreenshots,
    };

    const validation = validateUploadForm(submission);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    onPublish(submission);
    setForm(INITIAL_FORM);
    setScreenshotUrlDraft('');
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#131A26] border border-slate-200 dark:border-slate-800 shadow-2xl text-slate-900 dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-white/95 dark:bg-[#131A26]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2
              id="upload-modal-title"
              className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white"
            >
              Publish App or Game
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Saved directly in your browser catalog
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close upload modal"
            className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5" noValidate>
          {/* App Name & Developer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="upload-app-name"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                App Name *
              </label>
              <input
                id="upload-app-name"
                type="text"
                value={form.name}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, name: e.target.value }));
                  setErrors((prev) => ({ ...prev, name: '' }));
                }}
                placeholder="e.g., Nova Horizon RPG"
                className="w-full h-10 px-3 rounded-xl text-sm bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-600"
              />
              {errors.name && (
                <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="upload-developer"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Developer Name *
              </label>
              <input
                id="upload-developer"
                type="text"
                value={form.developer}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, developer: e.target.value }));
                  setErrors((prev) => ({ ...prev, developer: '' }));
                }}
                placeholder="e.g., Horizon Interactive"
                className="w-full h-10 px-3 rounded-xl text-sm bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-600"
              />
              {errors.developer && (
                <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.developer}
                </p>
              )}
            </div>
          </div>

          {/* Category + Sub-category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Category *
              </span>
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-800">
                {(['Game', 'App'] as AppCategory[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`h-8 rounded-lg text-xs font-semibold transition-colors ${
                      form.category === cat
                        ? 'bg-white dark:bg-[#1E293B] text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="upload-subcategory"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Sub-category *
              </label>
              <select
                id="upload-subcategory"
                value={form.subCategory}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    subCategory: e.target.value as SubCategory,
                  }))
                }
                className="w-full h-10 px-3 rounded-xl text-sm bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-600"
              >
                {subCategories.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* File Size & Version */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="upload-filesize"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                File Size *
              </label>
              <input
                id="upload-filesize"
                type="text"
                value={form.fileSize}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, fileSize: e.target.value }));
                  setErrors((prev) => ({ ...prev, fileSize: '' }));
                }}
                placeholder="e.g., 1.2 GB or 84 MB"
                className="w-full h-10 px-3 rounded-xl text-sm font-mono bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-600"
              />
              {errors.fileSize && (
                <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.fileSize}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="upload-version"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Version *
              </label>
              <input
                id="upload-version"
                type="text"
                value={form.version}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, version: e.target.value }));
                  setErrors((prev) => ({ ...prev, version: '' }));
                }}
                placeholder="e.g., 1.0.0"
                className="w-full h-10 px-3 rounded-xl text-sm font-mono bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-600"
              />
              {errors.version && (
                <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.version}
                </p>
              )}
            </div>
          </div>

          {/* App Icon URL or Upload */}
          <div>
            <label
              htmlFor="upload-icon-url"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              App Icon (URL or Image Upload)
            </label>
            <div className="flex items-center gap-3">
              {form.iconUrl ? (
                <SafeImage
                  src={form.iconUrl}
                  alt="App icon preview"
                  className="w-10 h-10 rounded-xl object-cover shrink-0 border border-slate-200 dark:border-slate-700"
                />
              ) : null}
              <input
                id="upload-icon-url"
                type="url"
                value={form.iconUrl.startsWith('data:') ? '' : form.iconUrl}
                onChange={(e) => setForm((prev) => ({ ...prev, iconUrl: e.target.value }))}
                placeholder="https://example.com/icon.png (or upload image)"
                className="flex-1 h-10 px-3 rounded-xl text-sm bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-600"
              />
              <label className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl text-xs font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 cursor-pointer shrink-0 transition-colors">
                <ImagePlus className="w-4 h-4" aria-hidden="true" />
                <span>Upload</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleIconFileUpload}
                  className="sr-only"
                />
              </label>
            </div>
          </div>

          {/* Screenshots URL or Upload */}
          <div className="space-y-2">
            <label
              htmlFor="upload-screenshot-url"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Screenshots (URLs or Image Files)
            </label>
            <div className="flex items-center gap-2">
              <input
                id="upload-screenshot-url"
                type="url"
                value={screenshotUrlDraft}
                onChange={(e) => setScreenshotUrlDraft(e.target.value)}
                placeholder="https://example.com/screenshot-1.jpg"
                className="flex-1 h-10 px-3 rounded-xl text-sm bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-600"
              />
              <button
                type="button"
                onClick={handleAddScreenshotUrl}
                className="inline-flex items-center gap-1 h-10 px-3 rounded-xl text-xs font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 shrink-0 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add URL</span>
              </button>
              <label className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl text-xs font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 cursor-pointer shrink-0 transition-colors">
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Files</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleScreenshotsUpload}
                  className="sr-only"
                />
              </label>
            </div>

            {form.screenshots.length > 0 && (
              <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pt-1">
                {form.screenshots.map((shot, idx) => (
                  <div
                    key={`upload-shot-${idx}`}
                    className="relative w-24 aspect-video rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 shrink-0"
                  >
                    <SafeImage
                      src={shot}
                      alt={`Screenshot preview ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          screenshots: prev.screenshots.filter((_, i) => i !== idx),
                        }))
                      }
                      aria-label={`Remove screenshot ${idx + 1}`}
                      className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-rose-600"
                    >
                      <Trash2 className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Download Link / APK File */}
          <div>
            <label
              htmlFor="upload-download-url"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Download Link or APK File *
            </label>
            <div className="flex items-center gap-2">
              <input
                id="upload-download-url"
                type="url"
                value={form.downloadUrl.startsWith('data:') ? '' : form.downloadUrl}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, downloadUrl: e.target.value }));
                  setErrors((prev) => ({ ...prev, downloadUrl: '' }));
                }}
                placeholder="https://example.com/release.apk"
                className="flex-1 h-10 px-3 rounded-xl text-sm bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-600"
              />
              <label className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl text-xs font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 cursor-pointer shrink-0 transition-colors">
                <FileArchive className="w-4 h-4" aria-hidden="true" />
                <span>Attach APK</span>
                <input
                  type="file"
                  accept=".apk,application/vnd.android.package-archive"
                  onChange={handleApkFileChange}
                  className="sr-only"
                />
              </label>
            </div>
            {form.apkFileName && (
              <p className="mt-1.5 text-xs font-mono text-emerald-700 dark:text-emerald-400">
                Attached: {form.apkFileName}
              </p>
            )}
            {errors.downloadUrl && (
              <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                {errors.downloadUrl}
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="upload-description"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
            >
              Description *
            </label>
            <textarea
              id="upload-description"
              rows={3}
              value={form.description}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, description: e.target.value }));
                setErrors((prev) => ({ ...prev, description: '' }));
              }}
              placeholder="Describe gameplay features, Android optimizations, and release highlights..."
              className="w-full p-3 rounded-xl text-sm bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-600 resize-y"
            />
            {errors.description && (
              <p role="alert" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                {errors.description}
              </p>
            )}
          </div>

          {/* Form Footer */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="h-10 px-4 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-10 px-5 rounded-xl text-sm font-semibold text-white bg-[#01875F] hover:bg-[#017351] dark:bg-emerald-600 dark:hover:bg-emerald-500 transition-colors shadow-sm"
            >
              Publish to Store
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
