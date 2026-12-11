export type AppCategory = 'Game' | 'App';

export type GameSubCategory =
  | 'Action'
  | 'Racing'
  | 'Battle Royale'
  | 'Puzzle'
  | 'Sports'
  | 'Strategy';

export type AppSubCategory =
  | 'Social'
  | 'Productivity'
  | 'Editing'
  | 'Entertainment'
  | 'Tools'
  | 'Finance';

export type SubCategory = GameSubCategory | AppSubCategory;

export type TopNavSection = 'All' | 'Games' | 'Apps' | 'Top Charts' | 'New Releases';

export interface AppReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
}

export interface StoreItem {
  id: string;
  name: string;
  developer: string;
  category: AppCategory;
  subCategory: SubCategory;
  rating: number;
  ratingCount: number;
  downloadsCount: number;
  downloadsLabel: string;
  fileSize: string;
  version: string;
  updatedAt: string;
  releaseTimestamp: number;
  iconUrl: string;
  heroBannerUrl?: string;
  screenshots: string[];
  description: string;
  shortTagline: string;
  downloadUrl: string;
  apkFileName?: string;
  featuredInHero?: boolean;
  isUserUploaded?: boolean;
  reviews: AppReview[];
}

export interface UploadAppFormInput {
  name: string;
  developer: string;
  category: AppCategory;
  subCategory: SubCategory;
  iconUrl: string;
  screenshots: string[];
  fileSize: string;
  version: string;
  description: string;
  downloadUrl: string;
  apkFileName?: string;
}

export const GAME_SUB_CATEGORIES: GameSubCategory[] = [
  'Action',
  'Racing',
  'Battle Royale',
  'Puzzle',
  'Sports',
  'Strategy',
];

export const APP_SUB_CATEGORIES: AppSubCategory[] = [
  'Social',
  'Productivity',
  'Editing',
  'Entertainment',
  'Tools',
  'Finance',
];
