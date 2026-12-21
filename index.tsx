import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import routes from './content/routes.json';

// Old links used hash routing (e.g. /#/project/travel-app). Hashes never reach
// the server, so map them to the new clean URLs before the app renders.
const legacyHash = window.location.hash;
if (legacyHash.startsWith('#/')) {
  const oldPath = legacyHash.slice(1).split('?')[0].replace(/\/$/, '') || '/';
  const legacy = routes.legacy as Record<string, string>;
  const target = legacy[oldPath] ?? (routes.routes.some((r) => r.path === oldPath) ? oldPath : '/');
  window.history.replaceState(null, '', target);
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Could not find root element to mount to');
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
