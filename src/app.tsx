import { useEffect, useRef } from 'preact/hooks';
import { online } from './online';
import { HomeScreen } from './app/HomeScreen';
import { NavigationBar, NavigationRail } from './app/navigation';
import { t } from './core/i18n';
import { RateOfReactionLesson } from './experiments/rate-of-reaction/RateOfReactionLesson';
import { LabAsset } from './experiments/rate-of-reaction/LabAsset';
import { HOME, METAL_REACTIVITY, RATE_OF_REACTION, route } from './route';
import { IconBell, IconMenu, IconMore, IconSearch } from './ui/icons';
import { IconButton } from './ui/primitives';

export function App() {
  const path = route.value;
  const mainRef = useRef<HTMLElement>(null);
  const skipFocus = useRef(true);
  const inLesson = path === RATE_OF_REACTION;

  useEffect(() => {
    if (skipFocus.current) {
      skipFocus.current = false;
      return;
    }
    const heading = mainRef.current?.querySelector('h1');
    if (!(heading instanceof HTMLElement)) return;
    heading.tabIndex = -1;
    heading.focus();
  }, [path]);

  return (
    <div class="app-shell">
      <button type="button" class="skip" onClick={() => mainRef.current?.focus()}>
        Skip to content
      </button>
      {!inLesson && (
        <header class="top-app-bar">
          <IconButton label="Menu">
            <IconMenu />
          </IconButton>
          <a class="brand" href={`#${HOME}`}>
            {t('app.name')}
          </a>
          <div class="top-app-bar__actions">
            <IconButton label="Search">
              <IconSearch />
            </IconButton>
            <IconButton label="Notifications">
              <IconBell />
            </IconButton>
            <IconButton label="More">
              <IconMore />
            </IconButton>
          </div>
        </header>
      )}
      <div class="shell-body">
        {!inLesson && <NavigationRail />}
        <main
          id="main"
          tabIndex={-1}
          ref={mainRef}
          class={['shell-main', inLesson ? 'shell-main--lesson' : 'shell-main--with-chrome'].join(' ')}
        >
          {!online.value && (
            <p class="offline" role="status">
              You are offline. Pages you have opened still work on this device.
            </p>
          )}
          {path === HOME && <HomeScreen />}
          {path === RATE_OF_REACTION && <RateOfReactionLesson />}
          {path === METAL_REACTIVITY && <MetalStub />}
          {path === '/404' && <NotFound />}
        </main>
      </div>
      {!inLesson && <NavigationBar />}
      {!inLesson && (
        <footer class="shell-footer">
          <a href="https://github.com/Sashik-Thivanka/StemLink">STEMLink source code</a>
        </footer>
      )}
    </div>
  );
}

function MetalStub() {
  return (
    <section class="lesson-panel">
      <h1 class="title-large">{t('metal.title')}</h1>
      <p class="body-large">{t('metal.stub')}</p>
      <LabAsset equipmentId="metal-strips" class="lesson-art" />
      <p>
        <a href={`#${HOME}`}>{t('nav.home')}</a>
      </p>
    </section>
  );
}

function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <p>
        <a href={`#${HOME}`}>Home</a>
      </p>
    </>
  );
}
