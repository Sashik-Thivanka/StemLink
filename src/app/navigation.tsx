import { t } from '../core/i18n';
import { HOME, METAL_REACTIVITY, RATE_OF_REACTION, route, type AppPath } from '../route';
import { IconBook, IconHome, IconScience, IconSettings } from '../ui/icons';

type NavItem = {
  path: AppPath;
  key: 'nav.home' | 'nav.practicals' | 'nav.read' | 'nav.you';
  icon: typeof IconHome;
  homeAnchor?: string;
};

const items: NavItem[] = [
  { path: HOME, key: 'nav.home', icon: IconHome },
  { path: RATE_OF_REACTION, key: 'nav.practicals', icon: IconScience },
  { path: HOME, key: 'nav.read', icon: IconBook, homeAnchor: 'home-read' },
  { path: HOME, key: 'nav.you', icon: IconSettings, homeAnchor: 'home-settings' },
];

function scrollHomeSection(anchorId: string): void {
  document.getElementById(anchorId)?.scrollIntoView({ block: 'start', behavior: 'smooth' });
}

function onNavClick(event: MouseEvent, item: NavItem): void {
  if (!item.homeAnchor) return;
  if (route.value === HOME) {
    event.preventDefault();
    scrollHomeSection(item.homeAnchor);
    return;
  }
  queueMicrotask(() => {
    requestAnimationFrame(() => scrollHomeSection(item.homeAnchor!));
  });
}

function isActive(path: AppPath, key: NavItem['key']): boolean {
  if (key === 'nav.home') return path === HOME;
  if (key === 'nav.practicals') return path === RATE_OF_REACTION || path === METAL_REACTIVITY;
  return false;
}

function renderNav(className: string) {
  const path = route.value;
  return (
    <nav class={className} aria-label={t('nav.home')}>
      {items.map((item) => {
        const Icon = item.icon;
        const active = isActive(path, item.key);
        return (
          <a
            key={item.key}
            class={['m3-nav-item', active ? 'm3-nav-item--active' : ''].join(' ')}
            href={item.homeAnchor ? `#${HOME}` : `#${item.path}`}
            aria-current={active ? 'page' : undefined}
            onClick={(e) => onNavClick(e as unknown as MouseEvent, item)}
          >
            <span class="m3-nav-item__icon">
              <Icon />
            </span>
            <span class="m3-nav-item__label">{t(item.key)}</span>
          </a>
        );
      })}
    </nav>
  );
}

export function NavigationBar() {
  return renderNav('m3-nav-bar');
}

export function NavigationRail() {
  return renderNav('m3-nav-rail');
}