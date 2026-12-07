import { useEffect, useRef } from 'preact/hooks';
import { online } from './online';
import { HOME, RATE_OF_REACTION, route } from './route';

export function App() {
  const path = route.value;
  const mainRef = useRef<HTMLElement>(null);
  const skipFocus = useRef(true);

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
    <>
      <button type="button" class="skip" onClick={() => mainRef.current?.focus()}>
        Skip to content
      </button>
      <header>
        <a class="brand" href={`#${HOME}`}>
          STEMLink
        </a>
        <nav aria-label="Primary">
          <a href={`#${HOME}`} aria-current={path === HOME ? 'page' : undefined}>
            Home
          </a>
          <a
            href={`#${RATE_OF_REACTION}`}
            aria-current={path === RATE_OF_REACTION ? 'page' : undefined}
          >
            Rate of reaction
          </a>
        </nav>
      </header>
      <main id="main" tabIndex={-1} ref={mainRef}>
        {!online.value && (
          <p class="offline" role="status">
            You are offline. Pages you have opened still work on this device.
          </p>
        )}
        {path === HOME ? <Home /> : path === RATE_OF_REACTION ? <RateOfReaction /> : <NotFound />}
      </main>
      <footer>
        <a href="https://github.com/Sashik-Thivanka/StemLink">STEMLink source code</a>
      </footer>
    </>
  );
}

function Home() {
  return (
    <>
      <h1>STEMLink</h1>
      <p>A free offline chemistry lab.</p>
      <p>
        <a href={`#${RATE_OF_REACTION}`}>Rate of reaction</a>
      </p>
    </>
  );
}

function RateOfReaction() {
  return (
    <>
      <h1>Rate of reaction</h1>
      <p>Coming soon.</p>
    </>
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
