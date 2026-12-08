import { render } from 'preact';
import { App } from './app';
import { registerServiceWorker } from './register-sw';
import './styles.css';

const root = document.querySelector('#app');
if (!root) {
  throw new Error('Missing #app');
}

render(<App />, root);
registerServiceWorker();
