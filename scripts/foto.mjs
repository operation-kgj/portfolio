// Takes the card screenshot of a Power BI report published to the web.
// Usage: npm run foto -- <slug>
// Needs Microsoft Edge (or Chrome) and ffmpeg on PATH. Look at the result before committing:
// the report loads by itself and a slow visual can still be drawing.
import { chromium } from 'playwright-core';
import { readFile, mkdir, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join, resolve } from 'node:path';

const raiz = resolve(import.meta.dirname, '..');
const slug = process.argv[2];
if (!slug) throw new Error('Usage: npm run foto -- <slug>');
const md = await readFile(join(raiz, `src/content/projetos/${slug}.md`), 'utf8');
const campo = (nome) => md.match(new RegExp(`^${nome}:\\s*(\\S+)\\s*$`, 'm'))?.[1];
const foto = campo('foto');

// SAIDA lets you check a new photo before it replaces the current one.
const pasta = resolve(process.env.SAIDA || join(raiz, 'public/fotos'));
await mkdir(pasta, { recursive: true });
const png = join(pasta, `${foto}.png`);
const navegador = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge' });
// 1136 = a 16:9 report at 1920 wide plus the Power BI bar at the bottom.
const aba = await navegador.newPage({ viewport: { width: 1920, height: 1136 }, locale: 'pt-BR' });
await aba.goto(campo('link'), { waitUntil: 'domcontentloaded' });
await aba.waitForTimeout(25000);
await aba.screenshot({ path: png });
await navegador.close();

for (const [largura, sufixo] of [[1440, ''], [840, '-840']]) {
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-vf', `crop=1914:1076:3:0,scale=${largura}:-2`,
    '-c:v', 'libwebp', '-quality', '82', join(pasta, `${foto}${sufixo}.webp`)]);
}
await rm(png);
console.log(`${join(pasta, foto)}.webp and -840.webp`);
