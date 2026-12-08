import { t } from '../core/i18n';
import { HOME, METAL_REACTIVITY, RATE_OF_REACTION, route, type AppPath } from '../route';
import { IconBook, IconHome, IconPerson, IconScience } from '../ui/icons';

const items: { path: AppPath; key: 'nav.home' | 'nav.practicals' | 'nav.read' | 'nav.you'; icon: typeof IconHome }[] = [
  { path: HOME, key: 'nav.home', icon: IconHome },
  { path: RATE_OF_REACTION, key: 'nav.practicals', icon: IconScience },
  { path: HOME, key: 'nav.read', icon: IconBook },
  { path: HOME, key: 'nav.you', icon: IconPerson },
];

export function NavigationBar() {
  const path = route.value;
  return (
    <nav class="m3-nav-bar" aria-label={t('nav.home')}>
      {items.map((item, i) => {
        const Icon = item.icon;
        const active =
          item.key === 'nav.home'
            ? path === HOME
            : item.key === 'nav.practicals' && (path === RATE_OF_REACTION || path === METAL_REACTIVITY);
        return (
          <a
            key={item.key + i}
            class={['m3-nav-item', active ? 'm3-nav-item--active' : ''].join(' ')}
            href={`#${item.path}`}
            aria-current={active ? 'page' : undefined}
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

export function NavigationRail() {
  const path = route.value;
  return (
    <nav class="m3-nav-rail" aria-label={t('nav.home')}>
      {items.map((item, i) => {
        const Icon = item.icon;
        const active =
          item.key === 'nav.home'
            ? path === HOME
            : item.key === 'nav.practicals' && (path === RATE_OF_REACTION || path === METAL_REACTIVITY);
        return (
          <a
            key={item.key + i}
            class={['m3-nav-item', active ? 'm3-nav-item--active' : ''].join(' ')}
            href={`#${item.path}`}
            aria-current={active ? 'page' : undefined}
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