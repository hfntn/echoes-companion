import { catalogAssetMap } from './imageManifest';

export const OFFLINE_CACHE_NAME = 'catalog-images';

const EXTRA_OFFLINE_IMAGES = [
  './images/bottles/fairy-bottle.png',
  './images/map/hyrule-map-color.jpg',
  './images/map/waypoint.png',
  './images/map/great-fairy.png',
  './images/map/smoothie-shop.png',
  './images/map/lueburry-house.png',
  './images/map/dampe-studio.png',
  './images/map/heart-piece.png',
  './images/map/heart-piece-map.png',
  './images/map/might-crystal.png',
  './images/map/might-crystal-map.png'
];

export const OFFLINE_IMAGE_PATHS: string[] = Array.from(
  new Set([...Object.values(catalogAssetMap), ...EXTRA_OFFLINE_IMAGES])
);

export const TOTAL_OFFLINE_IMAGES = OFFLINE_IMAGE_PATHS.length;

export type OfflineCacheStatus = {
  supported: boolean;
  cached: number;
  total: number;
};

export function resolveImageUrl(relPath: string): string {
  return new URL(relPath, document.baseURI).href;
}

export async function getOfflineCacheStatus(): Promise<OfflineCacheStatus> {
  if (typeof window === 'undefined' || !('caches' in window)) {
    return { supported: false, cached: 0, total: TOTAL_OFFLINE_IMAGES };
  }

  try {
    const cache = await window.caches.open(OFFLINE_CACHE_NAME);
    const urls = OFFLINE_IMAGE_PATHS.map(resolveImageUrl);
    let cached = 0;
    const batchSize = 32;

    for (let i = 0; i < urls.length; i += batchSize) {
      const slice = urls.slice(i, i + batchSize);
      const matches = await Promise.all(slice.map(url => cache.match(url)));
      for (const match of matches) {
        if (match) cached += 1;
      }
    }

    return { supported: true, cached, total: TOTAL_OFFLINE_IMAGES };
  } catch {
    return { supported: false, cached: 0, total: TOTAL_OFFLINE_IMAGES };
  }
}

export async function preloadAllOfflineImages(options: {
  onProgress: (done: number, total: number) => void;
  signal?: AbortSignal;
}): Promise<{ cached: number; total: number; failed: number }> {
  const { onProgress, signal } = options;
  const total = TOTAL_OFFLINE_IMAGES;
  const urls = OFFLINE_IMAGE_PATHS.map(resolveImageUrl);
  const canUseCache = typeof window !== 'undefined' && 'caches' in window;
  const cache = canUseCache ? await window.caches.open(OFFLINE_CACHE_NAME) : null;

  let index = 0;
  let done = 0;
  let failed = 0;

  const workerCount = Math.min(8, urls.length);

  async function runWorker() {
    while (index < urls.length) {
      if (signal?.aborted) return;
      const currentUrl = urls[index];
      index += 1;

      try {
        if (cache) {
          const existing = await cache.match(currentUrl);
          if (existing) {
            done += 1;
            onProgress(done, total);
            continue;
          }
        }

        const response = await fetch(currentUrl, { credentials: 'same-origin', signal });
        if (!response.ok) {
          failed += 1;
          continue;
        }

        if (cache) {
          const alreadyStored = await cache.match(currentUrl);
          if (!alreadyStored) {
            await cache.put(currentUrl, response.clone());
          }
        }
        done += 1;
        onProgress(done, total);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        failed += 1;
      }
    }
  }

  await Promise.all(Array.from({ length: workerCount }, () => runWorker()));
  const finalStatus = await getOfflineCacheStatus();
  return {
    cached: finalStatus.supported ? finalStatus.cached : done,
    total,
    failed
  };
}
