import puppeteer from 'puppeteer';
import { mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

// Uso: node screenshot.mjs <url> [label] [ancho]
//   node screenshot.mjs http://localhost:3000
//   node screenshot.mjs http://localhost:3000 movil 390
const url = process.argv[2] || 'http://localhost:3000';
const label = process.argv[3] || '';
const width = parseInt(process.argv[4] || '1440', 10);

const OUT_DIR = join(process.cwd(), 'temporary screenshots');
mkdirSync(OUT_DIR, { recursive: true });

// autoincrementa: screenshot-N[-label].png
function nextName() {
  let max = 0;
  for (const f of readdirSync(OUT_DIR)) {
    const m = f.match(/^screenshot-(\d+)/);
    if (m) max = Math.max(max, parseInt(m[1], 10));
  }
  const n = max + 1;
  return `screenshot-${n}${label ? '-' + label : ''}.png`;
}

const browser = await puppeteer.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width, height: 900, deviceScaleFactor: 2 });
  // Captura estática para verificar el DISEÑO completo: emula prefers-reduced-motion
  // para que GSAP no deje las secciones en opacity:0 esperando el scroll.
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 1200));
  const name = nextName();
  const path = join(OUT_DIR, name);
  await page.screenshot({ path, fullPage: true });
  console.log('Guardado:', join('temporary screenshots', name), `(${width}px)`);
} catch (err) {
  console.error('Error:', err.message);
  process.exitCode = 1;
} finally {
  await browser.close();
}
