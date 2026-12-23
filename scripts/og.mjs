// Link preview images (public/og-pt.png, og-en.png) and the phone icon, taken from the built site.
// Usage: npm run build && npm run og && npm run build
import { chromium } from 'playwright-core';
import { preview } from 'astro';
import { readFile } from 'node:fs/promises';

const servidor = await preview({ root: '.', server: { port: 4399 }, logLevel: 'error' });
const navegador = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge' });
const aba = await navegador.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
for (const [lang, caminho] of [['pt', ''], ['en', 'en/']]) {
  await aba.goto(`http://localhost:4399/${caminho}`, { waitUntil: 'networkidle' });
  await aba.evaluate(() => {
    for (const [seletor, estilo] of [
      ['.hero', { minHeight: '0', height: '630px', paddingBottom: '0' }],
      ['.hero nav, .hero .lead, .hero .botoes', { display: 'none' }],
      ['.hero .nome', { fontSize: '30px' }],
    ]) document.querySelectorAll(seletor).forEach((el) => Object.assign(el.style, estilo));
  });
  await aba.waitForTimeout(500);
  await aba.screenshot({ path: `public/og-${lang}.png` });
}
await aba.setViewportSize({ width: 180, height: 180 });
await aba.goto('about:blank');
await aba.setContent(`<style>body{margin:0}svg{display:block;width:180px;height:180px}</style>${await readFile('public/favicon.svg', 'utf8')}`);
await aba.screenshot({ path: 'public/apple-touch-icon.png' });
await navegador.close();
await servidor.stop();
