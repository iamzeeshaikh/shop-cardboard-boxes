import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import routeIndex from '../data/route-index.json';
import { NEW_CATEGORIES } from '../data/seo/categories';
import { RESOURCES } from '../data/seo/resources';
import { LOCATIONS } from '../data/seo/locations';
import { NEW_PRODUCTS } from '../data/seo/new-products';
import { SEO_REDIRECTS } from '../data/seo/redirects';
import lastmod from '../data/lastmod.json';

export const prerender = true;

/**
 * Paginated listing pages are self-canonical and reachable from the listing they
 * belong to, so a crawler finds them without being pointed at them. Listing them
 * here spends crawl budget on twelve pages of the same grid.
 */
const isListingPagination = (path: string) => /\/page\/\d+\/$/.test(path);

const excludedUtilityPaths = new Set([
  '/cart/',
  '/checkout/',
  '/my-account/',
  '/my-account/lost-password/',
  '/thank-you/',
  // An author archive of a single account adds nothing a reader would search for.
  '/author/shanimazhar82gmail-com/',
]);

const escapeXml = (value: string) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&apos;');

export const GET: APIRoute = () => {
  const fromSnapshots = routeIndex.flatMap((route) => {
    if (excludedUtilityPaths.has(route.path)) return [];
    if (isListingPagination(route.path)) return [];
    // Anything that now redirects must not be advertised as a canonical URL.
    if (SEO_REDIRECTS.has(route.path)) return [];
    const snapshot = JSON.parse(readFileSync(resolve(process.cwd(), 'src/data/snapshots', route.file), 'utf8')) as {
      canonical?: string;
      robots?: string;
    };
    if (String(snapshot.robots || '').toLowerCase().includes('noindex')) return [];
    const canonical = snapshot.canonical || `https://shopcardboardboxes.com${route.path}`;
    try {
      const parsed = new URL(canonical);
      if (!/^(?:www\.)?shopcardboardboxes\.com$/i.test(parsed.hostname)) return [];
      return [parsed.href];
    } catch {
      return [];
    }
  });

  const authored = [
    ...NEW_CATEGORIES.map((category) => category.path),
    '/resources/',
    ...RESOURCES.map((resource) => `/resources/${resource.slug}/`),
    '/locations/',
    ...LOCATIONS.map((location) => `/locations/${location.slug}/`),
    ...NEW_PRODUCTS.map((product) => product.path),
    '/design-your-box/',
    '/shipping-policy/',
  ].map((path) => `https://shopcardboardboxes.com${path}`);

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...[...new Set([...fromSnapshots, ...authored])].sort().map((url) => {
      const path = url.replace('https://shopcardboardboxes.com', '');
      const date = (lastmod as Record<string, string>)[path];
      // Omitted rather than guessed: a date we cannot source is worse than none.
      return `  <url><loc>${escapeXml(url)}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`;
    }),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=UTF-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600',
    },
  });
};
