// Puts the menu of menu/menu.mjs into the pages written by hand, which have the old one:
// node menu/apply.mjs. The generators take it themselves.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

import { menu } from './menu.mjs';

const root = new URL('../', import.meta.url);
for (const file of readdirSync(root, { recursive: true })) {
  if (!file.endsWith('index.html') || /(?:^|\/)(?:node_modules|\.)/.test(file)) continue;
  const html = readFileSync(new URL(file, root), 'utf8');
  const address = `/${file.replace(/index\.html$/, '')}`;
  const [, elsewhere] = html.match(/<a class="menu-lang" href="([^"]+)"/);
  const own = /      <nav class="menu frame">[\s\S]*?<\/nav>\n(?:      <nav class="way frame"[\s\S]*?<\/nav>\n)?/;
  writeFileSync(new URL(file, root), html.replace(own, () => menu(address, elsewhere)));
}

// The page of a missing address has no other language of its own: it is in both, and leads to both homes.
const missing = new URL('404.html', root);
const page = readFileSync(missing, 'utf8');
writeFileSync(missing, page.replace(/      <nav class="menu frame">[\s\S]*?<\/nav>\n(?:      <nav class="way frame"[\s\S]*?<\/nav>\n)?/, () => menu('/404/', '/ru/')));
