import { effect, signal } from '@preact/signals';

export const HOME = '/';
export const RATE_OF_REACTION = '/rate-of-reaction';
export const METAL_REACTIVITY = '/metal-reactivity';

export type AppPath = typeof HOME | typeof RATE_OF_REACTION | typeof METAL_REACTIVITY | '/404';

export const route = signal<AppPath>(readRoute());

if (typeof window !== 'undefined') {
  window.addEventListener('hashchange', () => {
    route.value = readRoute();
  });
}

if (typeof document !== 'undefined') {
  effect(() => {
    document.title = pageTitle(route.value);
  });
}

export function pageTitle(path: AppPath): string {
  if (path === HOME) return 'STEMLink';
  if (path === RATE_OF_REACTION) return 'Rate of reaction · STEMLink';
  if (path === METAL_REACTIVITY) return 'Metal reactivity · STEMLink';
  return 'Page not found · STEMLink';
}

function readRoute(): AppPath {
  if (typeof location === 'undefined') return HOME;
  const raw = location.hash.replace(/^#/, '').trim();
  if (raw === '' || raw === '/') return HOME;
  const withSlash = raw.startsWith('/') ? raw : `/${raw}`;
  const [path = HOME] = withSlash.split('?');
  const normalized = path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
  if (normalized === RATE_OF_REACTION) return RATE_OF_REACTION;
  if (normalized === METAL_REACTIVITY) return METAL_REACTIVITY;
  if (normalized === HOME) return HOME;
  return '/404';
}

export function navigate(path: AppPath): void {
  location.hash = path;
}