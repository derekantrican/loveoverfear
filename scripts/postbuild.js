// GitHub Pages has no SPA fallback, so give each client-side route its own
// index.html. Visiting /philosophy then serves the app with a 200 instead of a 404.
const fs = require('fs');
const path = require('path');

const routes = ['philosophy'];
const buildDir = path.join(__dirname, '..', 'build');
const indexHtml = path.join(buildDir, 'index.html');

for (const route of routes) {
  const dir = path.join(buildDir, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(indexHtml, path.join(dir, 'index.html'));
}
