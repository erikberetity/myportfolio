#!/usr/bin/env node
/**
 * Runs react-scripts with the portfolio mode resolved from PORTFOLIO_MODE.
 *
 *   PORTFOLIO_MODE=freelance (default since go-live — also used when the variable is missing or invalid)
 *   PORTFOLIO_MODE=original  (the pre-redesign portfolio)
 *
 * Usage: node scripts/portfolio-mode.js <start|build>
 *
 * CRA only exposes REACT_APP_* variables to the app, so this script translates
 * PORTFOLIO_MODE into REACT_APP_PORTFOLIO_MODE (read in src/index.tsx) and injects the
 * mode's <head> markup (src/modes/<mode>/head.html) into public/index.html.
 */
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const MODES = ['original', 'freelance'];
const DEFAULT_MODE = 'freelance';
const SITE_URL = 'https://www.beretityerik.com';

const command = process.argv[2];
if (!['start', 'build'].includes(command)) {
  console.error('Usage: node scripts/portfolio-mode.js <start|build>');
  process.exit(1);
}

const requested = (process.env.PORTFOLIO_MODE || '').trim().toLowerCase();
let mode = DEFAULT_MODE;
if (MODES.includes(requested)) {
  mode = requested;
} else if (requested) {
  console.warn(`[portfolio] Unknown PORTFOLIO_MODE "${process.env.PORTFOLIO_MODE}" — falling back to "${DEFAULT_MODE}".`);
}
console.log(`[portfolio] Mode: ${mode}`);

const root = path.resolve(__dirname, '..');
const publicUrl = (process.env.PUBLIC_URL || '').replace(/\/$/, '');
// CRA replaces %PUBLIC_URL% before our variable is inserted, so resolve it here.
// "$" would be treated as a regex replacement pattern by CRA's HTML interpolation.
const head = fs
  .readFileSync(path.join(root, 'src', 'modes', mode, 'head.html'), 'utf8')
  .replace(/%PUBLIC_URL%/g, publicUrl)
  .replace(/\$/g, '$$$$')
  .trimEnd();

const env = {
  ...process.env,
  REACT_APP_PORTFOLIO_MODE: mode,
  REACT_APP_PORTFOLIO_HEAD: head,
};

const reactScripts = require.resolve('react-scripts/bin/react-scripts.js');
const result = spawnSync(process.execPath, [reactScripts, command], { stdio: 'inherit', env });
if (result.status !== 0) process.exit(result.status ?? 1);

if (command === 'build' && mode === 'freelance') {
  // The original mode keeps the robots.txt from /public untouched.
  const buildDir = path.join(root, 'build');
  fs.writeFileSync(
    path.join(buildDir, 'robots.txt'),
    `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
  );
  fs.writeFileSync(
    path.join(buildDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${SITE_URL}/</loc></url>\n</urlset>\n`
  );
  console.log('[portfolio] Wrote robots.txt and sitemap.xml for freelance mode.');
}
