import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

const siteDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(siteDir, '../..');

function syncDocAssets() {
  const games = ['endfield', 'wuwa'];
  const targetRoot = path.join(siteDir, 'public', 'docs-assets');
  fs.rmSync(targetRoot, { recursive: true, force: true });
  for (const game of games) {
    const srcDir = path.join(repoRoot, 'docs', game, 'assets');
    if (!fs.existsSync(srcDir)) continue;
    const destDir = path.join(targetRoot, game);
    fs.mkdirSync(destDir, { recursive: true });
    for (const entry of fs.readdirSync(srcDir)) {
      if (entry.endsWith('.svg')) {
        fs.copyFileSync(path.join(srcDir, entry), path.join(destDir, entry));
      }
    }
  }
}

const rawBase = process.env.BASE_PATH ?? '/gacha-lens';
const normalizedBase = rawBase.endsWith('/') ? rawBase.slice(0, -1) : rawBase;

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://kuki-shinobu.github.io',
  base: normalizedBase || '/',
  output: 'static',
  build: {
    assets: 'assets',
  },
  integrations: [
    {
      name: 'sync-docs-assets',
      hooks: {
        'astro:config:setup': () => {
          syncDocAssets();
        },
      },
    },
  ],
});
