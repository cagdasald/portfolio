import type { AstroIntegration } from 'astro';
import { readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Two jobs that can only happen after the build has written its files.
 *
 * 1. Measure the real weight of the homepage and stamp it into the footer.
 *    The claim on the page is then a measurement, not a boast — if the site
 *    gets fat, the number on it gets fat too.
 *
 * 2. Emit a service worker so the site opens without a connection. Its cache
 *    name carries the build time, so a new deploy replaces the old cache
 *    instead of serving yesterday's HTML forever.
 */

const WEIGHT_TOKEN = '__PAGE_WEIGHT__';
const JS_TOKEN = '__JS_WEIGHT__';

async function walk(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((entry) => {
      const full = join(dir, entry.name);
      return entry.isDirectory() ? walk(full) : Promise.resolve([full]);
    }),
  );
  return files.flat();
}

async function sizeOf(path: string): Promise<number> {
  try {
    return (await stat(path)).size;
  } catch {
    return 0;
  }
}

/**
 * What the browser actually downloads for the homepage: the HTML itself plus
 * every same-origin stylesheet and script it links to. Google Fonts is not
 * counted — it is a third party, and saying otherwise would be the kind of
 * flattering measurement this badge exists to avoid.
 */
async function homepageWeight(
  outDir: string,
): Promise<{ total: number; js: number }> {
  const html = await readFile(join(outDir, 'index.html'), 'utf8');

  // Inline <script> bodies count as JavaScript too, even though they arrive
  // inside the HTML. What matters to the browser is bytes it has to parse.
  const inlineJs = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)]
    .reduce((sum, [, body]) => sum + Buffer.byteLength(body, 'utf8'), 0);

  let total = Buffer.byteLength(html, 'utf8');
  let js = inlineJs;

  const linked = html.matchAll(/(?:href|src)="(\/[^"]+\.(?:css|js))"/g);
  const seen = new Set<string>();

  for (const [, href] of linked) {
    if (seen.has(href)) continue;
    seen.add(href);
    const bytes = await sizeOf(join(outDir, href));
    total += bytes;
    if (href.endsWith('.js')) js += bytes;
  }

  return { total, js };
}

function serviceWorker(version: string): string {
  return `// generated at build time — do not edit
const CACHE = 'cagdasaldogan-${version}';
const PRECACHE = ['/', '/writing/', '/404.html'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

// Stale while revalidate: answer from cache immediately, refresh in the
// background. First paint is instant offline, and the next visit is current.
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  if (new URL(request.url).origin !== self.location.origin) return;

  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(request);
      const fresh = fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            cache.put(request, response.clone());
          }
          return response;
        })
        .catch(() => cached);
      return cached || fresh;
    }),
  );
});
`;
}

export default function siteBuild(): AstroIntegration {
  return {
    name: 'site-build',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const outDir = fileURLToPath(dir);

        // 1 — measure, then stamp the numbers into every page
        const { total, js } = await homepageWeight(outDir);
        const kb = Math.round(total / 1024);
        const jsKb = Math.round(js / 1024);

        const files = await walk(outDir);
        const pages = files.filter((f) => extname(f) === '.html');

        let stamped = 0;
        for (const page of pages) {
          const html = await readFile(page, 'utf8');
          if (!html.includes(WEIGHT_TOKEN)) continue;
          await writeFile(
            page,
            html
              .replaceAll(WEIGHT_TOKEN, `${kb} KB`)
              .replaceAll(JS_TOKEN, `${jsKb} KB`),
          );
          stamped++;
        }

        // 2 — emit the service worker
        const version = new Date().toISOString().replace(/[^0-9]/g, '').slice(0, 14);
        await writeFile(join(outDir, 'sw.js'), serviceWorker(version));

        logger.info(
          `homepage weighs ${kb} KB (${jsKb} KB of it JavaScript), stamped into ${stamped} page(s)`,
        );
        logger.info(`service worker emitted, cache version ${version}`);
      },
    },
  };
}
