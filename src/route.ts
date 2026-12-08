import { effect, signal } from '@preact/signals';

export const HOME = '/';
export const RATE_OF_REACTION = '/rate-of-reaction';

export const route = signal(readRoute());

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

export function pageTitle(path: string): string {
  if (path === HOME) return 'STEMLink';
  if (path === RATE_OF_REACTION) return 'Rate of reaction · STEMLink';
  return 'Page not found · STEMLink';
}

function readRoute(): string {
  if (typeof location === 'undefined') return HOME;
  const raw = location.hash.replace(/^#/, '').trim();
  if (raw === '' || raw === '/') return HOME;
  const withSlash = raw.startsWith('/') ? raw : `/${raw}`;
  const [path = HOME] = withSlash.split('?');
  return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
}
