/**
 * Centralized asset path helpers.
 * Keep image URLs out of templates and feature code.
 */
const IMAGES_ROOT = 'assets/images';

export const ASSET_PATHS = {
  images: {
    root: IMAGES_ROOT,
    businesses: `${IMAGES_ROOT}/businesses`,
    backgrounds: `${IMAGES_ROOT}/backgrounds`,
    events: `${IMAGES_ROOT}/events`,
    achievements: `${IMAGES_ROOT}/achievements`,
    ui: `${IMAGES_ROOT}/ui`,
  },
  icon: {
    favicon: 'assets/icon/favicon.png',
  },
} as const;

export function businessImagePath(businessFolder: string, fileName: string): string {
  return `${ASSET_PATHS.images.businesses}/${businessFolder}/${fileName}`;
}
