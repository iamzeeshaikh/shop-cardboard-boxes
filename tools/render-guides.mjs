/**
 * Save the HTML of every /resources/ page from the built server.
 *
 * The guides are rendered on request, so a build leaves no HTML file to inspect.
 * This starts the local build (node adapter) on a spare port, requests the hub and
 * each guide listed in the built sitemap, and writes the responses to
 * site/dist/rendered/resources/<slug>/index.html. It is a local QA step only: it is
 * not part of `npm run build` and nothing here is deployed.
 *
 *   cd site && npm run build && node ../tools/render-guides.mjs
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import http from 'node:http';
import net from 'node:net';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const entry = resolve(site, 'dist/server/entry.mjs');
const sitemap = resolve(site, 'dist/client/sitemap.xml');
const outDir = resolve(site, 'dist/rendered');
if (!existsSync(entry) || !existsSync(sitemap)) {
  console.error('render-guides: no local build found, run `npm run build` in site/ first');
  process.exit(1);
}

const paths = [...readFileSync(sitemap, 'utf8').matchAll(/<loc>https:\/\/shopcardboardboxes\.com(\/resources\/[^<]*)<\/loc>/g)].map((match) => match[1]);

const freePort = () => new Promise((done, fail) => {
  const probe = net.createServer();
  probe.on('error', fail);
  probe.listen(0, '127.0.0.1', () => { const { port } = probe.address(); probe.close(() => done(port)); });
});

// BaseLayout serves noindex on any host but the production one, and fetch() refuses
// to set Host, so the request goes through node:http (same as qa-regression.mjs).
const get = (port, path) => new Promise((done, fail) => {
  const request = http.request({ host: '127.0.0.1', port, path, method: 'GET', headers: { Host: 'shopcardboardboxes.com' } }, (response) => {
    let body = '';
    response.setEncoding('utf8');
    response.on('data', (chunk) => { body += chunk; });
    response.on('end', () => done({ status: response.statusCode, body }));
  });
  request.on('error', fail);
  request.setTimeout(30000, () => request.destroy(new Error('timeout')));
  request.end();
});

const port = await freePort();
const server = spawn(process.execPath, [entry], { cwd: site, env: { ...process.env, HOST: '127.0.0.1', PORT: String(port) }, stdio: 'ignore' });
let failed = 0;
try {
  let up = false;
  for (let attempt = 0; attempt < 60 && !up; attempt++) {
    await new Promise((wait) => setTimeout(wait, 250));
    try { up = (await get(port, '/resources/')).status === 200; } catch {}
  }
  if (!up) throw new Error('the built server did not answer on /resources/');
  rmSync(outDir, { recursive: true, force: true });
  for (const path of paths) {
    const { status, body } = await get(port, path);
    if (status !== 200) { failed++; console.error(`render-guides: ${path} answered ${status}`); continue; }
    const file = resolve(outDir, `.${path}`, 'index.html');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, body);
  }
} finally {
  server.kill();
}
console.log(`render-guides: ${paths.length - failed} of ${paths.length} pages written to dist/rendered`);
process.exit(failed ? 1 : 0);
