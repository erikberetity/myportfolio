import React from 'react';
import ReactDOM from 'react-dom/client';

// The active site is chosen at build time from PORTFOLIO_MODE (see scripts/portfolio-mode.js).
// The condition must stay inline: webpack evaluates it as a constant and drops the
// inactive branch, so the other mode's code, CSS and fonts are never bundled.
const Site: React.ComponentType =
  process.env.REACT_APP_PORTFOLIO_MODE === 'freelance'
    ? require('./modes/freelance').default
    : require('./modes/original').default;

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <React.StrictMode>
    <Site />
  </React.StrictMode>
);
