import type { Snapshot } from '../snapshots';
import products from '../../data/products.json';
import { categoryByPath, newCategoryByPath } from '../../data/seo/categories';
import { shopRoot, shopPageDescription } from '../../data/seo/shop';
import { META_OVERRIDES } from '../../data/seo/meta-overrides';
import { PRODUCT_EXTRAS, RESOURCE_LINKS_BY_CATEGORY } from '../../data/seo/product-extras';
import { PAGE_INTROS } from '../../data/seo/page-intros';
import { PAGE_FAQS } from '../../data/seo/page-faqs';
import { PAGE_APPENDS } from '../../data/seo/page-appends';
import { PRODUCT_SECTIONS } from '../../data/seo/product-search-sections';
import { LOCATIONS } from '../../data/seo/locations';
import { usSpellingHtml, usSpellingText } from './us-spelling';
import { moqHtml, moqJsonLd, moqText } from './moq-wording';
import { extractProductFaqs } from './extract';
import { upgradeImages, webpFor } from './images';
import { repairContent, rewordText } from './repairs';
import { RETIRED_PRODUCTS } from './retired';
import { NEW_PRODUCTS, newProductByPath } from '../../data/seo/new-products';
import { quoteForm, cta, linkRow, productCards } from './blocks';
import { configurator } from './configurator';
import searchIndex from '../../../public/product-search.json';
import { breadcrumbHtml, breadcrumbJsonLd, faqHtml, faqJsonLd, esc, abs, withExtraFaqs, extraFaqsFor } from './util';
import type { Crumb } from './util';
import { ORGANIZATION, hasOrganization } from './organization';

const HOME: Crumb = { name: 'Home', path: '/' };
const SHOP: Crumb = { name: 'All cardboard boxes', path: '/products/' };

interface ProductRecord { id: number; title: string; path: string; categories: { name: string; slug: string }[] }
const productByPath = new Map((products as unknown as ProductRecord[]).map((product) => [product.path, product]));

interface SearchRecord { id: number; title: string; path: string; image: string; imageAlt: string }
const searchByPath = new Map((searchIndex as SearchRecord[]).map((record) => [record.path, record]));
const thumb = (url: string): string => url.replace(/(\.[a-z]+)$/i, '-300x300$1');

/** Product cards built from the real catalog image, for the related-boxes row. */
function cardsFor(paths: string[]) {
  return paths
    .filter((path) => !RETIRED_PRODUCTS.has(path))
    .map((path) => searchByPath.get(path))
    .filter((record): record is SearchRecord => Boolean(record))
    .map((record) => ({
      path: record.path,
      title: record.title,
      image: thumb(record.image),
      alt: record.imageAlt || `${record.title} shown as a product photograph`,
    }));
}

/** Other products in the same collection, used when a page has no hand-picked set. */
function siblingPaths(categorySlug: string, selfPath: string, limit = 4): string[] {
  return (products as unknown as ProductRecord[])
    .filter((product) => product.path !== selfPath && !RETIRED_PRODUCTS.has(product.path) && product.categories.some((category) => category.slug === categorySlug))
    .slice(0, limit)
    .map((product) => product.path);
}

/**
 * Location pages recommend specific products, but no product linked back, so most of the
 * 40 location pages sat as "Discovered - currently not indexed" with three to six
 * inlinks each. Each product now links the location guides that feature it.
 */
const locationsByProduct = new Map<string, { path: string; label: string }[]>();
for (const location of LOCATIONS) {
  for (const link of location.shop) {
    if (!link.path.startsWith('/product/')) continue;
    const list = locationsByProduct.get(link.path) ?? [];
    list.push({ path: `/locations/${location.slug}/`, label: `Cardboard boxes in ${location.name}` });
    locationsByProduct.set(link.path, list);
  }
}

const cache = new Map<string, Snapshot>();

/** Category archive pages, including their /page/N/ continuations. */
const categoryPageMatch = /^(\/product-category\/[^/]+\/)(?:page\/(\d+)\/)?$/;
/** The shop root is paginated the same way and gets the same treatment. */
const shopPageMatch = /^\/products\/(?:page\/(\d+)\/)?$/;

function categoryFor(path: string): { content: ReturnType<typeof categoryByPath.get>; page: number } | undefined {
  const shop = shopPageMatch.exec(path);
  if (shop) return { content: shopRoot, page: shop[1] ? Number(shop[1]) : 1 };
  const match = categoryPageMatch.exec(path);
  if (!match) return undefined;
  const content = categoryByPath.get(match[1].toLowerCase());
  if (!content) return undefined;
  return { content, page: match[2] ? Number(match[2]) : 1 };
}

function enhanceCategory(snapshot: Snapshot): Snapshot {
  const found = categoryFor(snapshot.path);
  if (!found || !found.content) return snapshot;
  const { content, page } = found;
  const crumbs: Crumb[] = page > 1
    ? [...content.crumbs, { name: `Page ${page}`, path: snapshot.path }]
    : content.crumbs;

  let html = repairContent(snapshot.path, snapshot.contentHtml);

  // Breadcrumbs sit above the archive title so the visible hierarchy matches the schema.
  if (!/rishi-breadcrumbs/.test(html)) {
    const titleAnchor = html.indexOf('<div class="archive-title-wrapper');
    const crumbBlock = `<div class="scb-wrap scb-crumbwrap">${breadcrumbHtml(crumbs)}</div>`;
    html = titleAnchor >= 0
      ? html.slice(0, titleAnchor) + crumbBlock + html.slice(titleAnchor)
      : crumbBlock + html;
  }

  // Page 1 carries the commercial copy. Continuation pages get orientation only, so
  // the same 1,500 words are not repeated across four indexable URLs.
  if (page === 1) {
    const introBlock = `<div class="scb-intro scb-prepend"><div class="scb-intro-inner"><div>${content.intro}</div><div>${quoteForm(content.quote)}</div></div></div>`;
    // The archive renders a title block, then a container holding the grid. The intro
    // goes between them, which needs no tags opened or closed.
    const contentWrapper = html.indexOf('main-content-wrapper');
    const containerStart = contentWrapper >= 0 ? html.lastIndexOf('<div class="rishi-container"', contentWrapper) : -1;
    html = containerStart >= 0
      ? html.slice(0, containerStart) + introBlock + html.slice(containerStart)
      : introBlock + html;
    const additions = NEW_PRODUCTS.filter((product) => content.path === '/products/' || `/product-category/${product.category.slug}/` === content.path);
    if (additions.length) {
      html += `<div class="scb-append"><section class="scb-section"><h2>${content.path === '/products/' ? 'Newly added box styles' : 'New in this collection'}</h2><p class="scb-lede">Recently added styles, each made to order in your size starting from $0.20 per box with a minimum order (MOQ) of 100 boxes.</p>${productCards(cardsFor(additions.map((product) => product.path)), 4)}</section></div>`;
    }
    html += `<div class="scb-append">${content.sections}${faqHtml(withExtraFaqs(content.path, content.faqs), content.faqHeading, content.faqIntro)}${cta(
      content.ctaHeading,
      esc(content.ctaBody),
      [{ path: '/contact-us/', label: 'Request a quote' }, { path: '/design-your-box/', label: 'Design your box', kind: 'ghost' }],
    )}</div>`;
  } else {
    html += `<div class="scb-append"><section class="scb-section"><h2>More from this collection</h2><p>You are on page ${page} of the ${esc(content.crumbs[content.crumbs.length - 1].name.toLowerCase())} collection. The full buying guidance, specifications and questions are on <a href="${esc(content.path)}">page one of this collection</a>.</p>${linkRow([
      { path: content.path, label: 'Back to page one' },
      { path: '/products/', label: 'Browse every box' },
      { path: '/design-your-box/', label: 'Design your box' },
    ])}</section></div>`;
  }

  const jsonLd = [...snapshot.jsonLd, breadcrumbJsonLd(crumbs)];
  if (page === 1) {
    jsonLd.push(faqJsonLd(withExtraFaqs(content.path, content.faqs), content.path));
    jsonLd.push(JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${abs(content.path)}#collection`,
      url: abs(content.path),
      name: content.crumbs[content.crumbs.length - 1].name,
      description: content.description,
      isPartOf: { '@type': 'WebSite', name: 'Shop Cardboard Boxes', url: abs('/') },
    }));
  }

  return {
    ...snapshot,
    title: page > 1
      ? (content.path === '/products/'
        ? `All Cardboard Boxes — Page ${page} of 12 | Shop Cardboard Boxes`
        : `${content.title} — Page ${page}`)
      : content.title,
    description: page > 1
      ? (content.path === '/products/' ? shopPageDescription(page, 12) : `${content.description} Page ${page}.`)
      : content.description,
    contentHtml: upgradeImages(html),
    jsonLd,
  };
}

function enhanceProduct(snapshot: Snapshot): Snapshot {
  const product = productByPath.get(snapshot.path);
  if (!product) return snapshot;
  const category = product.categories[0];
  const crumbs: Crumb[] = [
    HOME,
    SHOP,
    ...(category ? [{ name: category.name, path: `/product-category/${category.slug}/` }] : []),
    { name: product.title, path: snapshot.path },
  ];

  // FAQ schema must say what the visible FAQ says, so it gets the same rewording.
  const faqs = extractProductFaqs(snapshot.contentHtml).map((faq) => ({ ...faq, q: rewordText(snapshot.path, faq.q), a: rewordText(snapshot.path, faq.a) }));
  const newProduct = newProductByPath.get(snapshot.path);
  const extras = PRODUCT_EXTRAS[snapshot.path] ?? (newProduct
    ? { related: newProduct.related.map((path) => ({ path, label: searchByPath.get(path)?.title ?? path })) }
    : undefined);
  const resourceLinks = extras?.resources ?? RESOURCE_LINKS_BY_CATEGORY[category?.slug ?? ''] ?? [];

  let html = repairContent(snapshot.path, snapshot.contentHtml);

  // The recovered theme already renders a breadcrumb on every product page. Adding a
  // second visible trail duplicated it, so only the markup is contributed here.
  const hasThemeCrumbs = /rishi-breadcrumbs/.test(html);
  if (!hasThemeCrumbs) html = `<div class="scb-wrap scb-crumbwrap">${breadcrumbHtml(crumbs)}</div>${html}`;

  // Related boxes: hand-picked where the page earns it, otherwise the rest of its
  // collection. Either way every product page gets a real card row with photography.
  const relatedProductPaths = (extras?.related ?? [])
    .map((link) => link.path)
    .filter((path) => path.startsWith('/product/'));
  const cards = cardsFor(relatedProductPaths.length ? relatedProductPaths : siblingPaths(category?.slug ?? '', snapshot.path));

  const collectionLinks = [
    ...(category ? [{ path: `/product-category/${category.slug}/`, label: `All ${category.name.toLowerCase()}` }] : []),
    ...(extras?.related ?? []).filter((link) => !link.path.startsWith('/product/')),
    { path: '/products/', label: 'Every box we make' },
  ];

  const guideCards = resourceLinks.length
    ? `<h3>Guides that help you specify this</h3><ul class="scb-cards scb-cards-guides">${resourceLinks
        .map((link) => `<li class="scb-card"><span class="scb-card-meta">Packaging guide</span><h4><a href="${esc(link.path)}">${esc(link.label)}</a></h4></li>`)
        .join('')}</ul>`
    : '';

  // The configurator belongs immediately after the description, specification and
  // FAQ tabs — that is where a reader has finished reading and starts specifying.
  const cfgBlock = `<section class="scb-section scb-cfg-section">
    <span class="scb-eyebrow scb-eyebrow-dark">Build it your way</span>
    <h2>Design this box to your own specification</h2>
    <p class="scb-lede">Four short steps — structure and size, board, printing, and where to send the quote. It produces a brief precise enough to price ${esc(product.title.toLowerCase())} or anything close to it.</p>
    ${configurator({ productName: product.title, productUrl: snapshot.path, prefix: 'pcfg', compact: true })}
  </section>`;

  const tabsAnchor = html.indexOf('woocommerce-tabs');
  if (tabsAnchor >= 0) {
    const openTag = html.lastIndexOf('<div', tabsAnchor);
    let depth = 0;
    let closeAt = -1;
    const tag = /<(\/?)div\b/g;
    tag.lastIndex = openTag;
    let match: RegExpExecArray | null;
    while ((match = tag.exec(html))) {
      depth += match[1] ? -1 : 1;
      if (depth === 0) { closeAt = html.indexOf('>', match.index) + 1; break; }
    }
    // A section in the words people search with, where the recovered copy never uses them.
    const extra = PRODUCT_SECTIONS[snapshot.path];
    const searchSection = extra ? `<section class="scb-section scb-product-extra"><h2>${esc(extra.h2)}</h2>${extra.html}</section>` : '';
    // Questions added after the recovered FAQ tab, so the page reaches ten.
    const moreFaqs = extraFaqsFor(snapshot.path).filter((faq) => !faqs.some((f) => f.q.trim().toLowerCase() === faq.q.trim().toLowerCase()));
    const moreFaqBlock = moreFaqs.length ? faqHtml(moreFaqs, `More questions about ${product.title.toLowerCase()}`) : '';
    if (closeAt > 0) html = html.slice(0, closeAt) + moreFaqBlock + searchSection + cfgBlock + html.slice(closeAt);
  }

  const locationLinks = (locationsByProduct.get(snapshot.path) ?? []).slice(0, 6);
  const locationRow = locationLinks.length
    ? `<h3>Location guides that feature this box</h3><p>We ship ${esc(product.title.toLowerCase())} free anywhere in the US. These guides cover the local industries and shipping conditions where it is specified most.</p>${linkRow(locationLinks)}`
    : '';

  html += `<div class="scb-append"><section class="scb-section scb-tinted scb-related">
    <h2>Related boxes</h2>
    <p class="scb-lede">${extras?.note ? extras.note : `${esc(product.title)} sits in our ${esc(category?.name ?? 'cardboard box')} collection. If this is not quite the right structure, these are the closest places to look next.`}</p>
    ${cards.length ? productCards(cards, 4) : ''}
    ${collectionLinks.length ? linkRow(collectionLinks) : ''}
    ${guideCards}
    ${locationRow}
  </section></div>`;

  const jsonLd = [...snapshot.jsonLd, breadcrumbJsonLd(crumbs)];
  const allFaqs = withExtraFaqs(snapshot.path, faqs);
  if (allFaqs.length) jsonLd.push(faqJsonLd(allFaqs, snapshot.path));
  if (!hasOrganization(jsonLd)) jsonLd.push(JSON.stringify(ORGANIZATION));

  const override = META_OVERRIDES[snapshot.path];
  // The first product photo is the largest contentful paint on these pages.
  // It is the gallery's wp-post-image; the first <img> in the markup is the payment badge.
  const galleryTag = /<img\b[^>]*\bclass="[^"]*\bwp-post-image\b[^"]*"[^>]*>/.exec(snapshot.contentHtml)?.[0];
  const heroMatch = (galleryTag ? /\ssrc="(\/wp-content\/uploads\/[^"]+)"/.exec(galleryTag) : null)
    ?? /<img\b[^>]*\ssrc="(\/wp-content\/uploads\/[^"]+)"/.exec(snapshot.contentHtml);

  // Preload whichever file the <picture> will actually resolve to.
  const hero = heroMatch?.[1];
  return {
    ...snapshot,
    title: override?.title ?? snapshot.title,
    description: override?.description ?? snapshot.description,
    contentHtml: upgradeImages(html, { lcpSrc: hero }),
    lcpImage: galleryTag ? undefined : (hero ? (webpFor(hero) ?? hero) : undefined),
    jsonLd,
  };
}

/** Served exactly as recovered — no repairs, no image transform, no additions. */
const PROTECTED_PATHS = new Set(['/refund_returns/', '/terms-conditions/', '/privacy-policy/']);

function enhanceGeneric(snapshot: Snapshot): Snapshot {
  if (PROTECTED_PATHS.has(snapshot.path)) return snapshot;
  const override = META_OVERRIDES[snapshot.path];
  const intro = PAGE_INTROS[snapshot.path];
  let html = repairContent(snapshot.path, snapshot.contentHtml);
  const jsonLd = [...snapshot.jsonLd, ...(override?.extraJsonLd?.() ?? [])];

  if (intro) {
    const trail = /rishi-breadcrumbs/.test(html) ? '' : breadcrumbHtml(intro.crumbs);
    const header = `<div class="scb-intro scb-prepend"><div class="scb-intro-inner"><div>${trail}${
      intro.eyebrow ? `<span class="scb-eyebrow">${esc(intro.eyebrow)}</span>` : ''
    }${intro.h1 ? `<h1>${esc(intro.h1)}</h1>` : ''}${intro.lede ?? ''}</div><div></div></div></div>`;
    html = header + html + (intro.after ? `<div class="scb-append">${intro.after}</div>` : '');
    jsonLd.push(breadcrumbJsonLd(intro.crumbs));
  }

  // A visible FAQ section and its FAQPage schema, built from the same list so the two
  // cannot disagree.
  const pageFaqs = PAGE_FAQS[snapshot.path];
  const extraHtml = `${PAGE_APPENDS[snapshot.path] ?? ''}${pageFaqs ? faqHtml(withExtraFaqs(snapshot.path, pageFaqs.faqs), pageFaqs.heading) : ''}`;
  if (extraHtml) {
    // On a blog post, keep the additions inside the article, ahead of the post
    // navigation, related posts and comment form. Other pages take them at the end.
    const block = `<div class="scb-append">${extraHtml}</div>`;
    const articleEnd = html.indexOf('</article><!-- #post-## -->');
    html = articleEnd >= 0 ? html.slice(0, articleEnd) + block + html.slice(articleEnd) : html + block;
  }
  if (pageFaqs) jsonLd.push(faqJsonLd(withExtraFaqs(snapshot.path, pageFaqs.faqs), snapshot.path));

  return {
    ...snapshot,
    title: override?.title ?? snapshot.title,
    description: override?.description ?? snapshot.description,
    robots: override?.robots ?? snapshot.robots,
    contentHtml: upgradeImages(html),
    jsonLd,
  };
}

/**
 * Apply the SEO layer to a replayed WordPress page. Results are memoised per path
 * because the underlying snapshot never changes between requests.
 */
export function enhance(snapshot: Snapshot): Snapshot {
  const cached = cache.get(snapshot.path);
  if (cached) return cached;
  let result: Snapshot;
  // Categories authored in this pass arrive fully rendered; enhancing them again
  // would inject a second intro, quote form and FAQ block.
  if (newCategoryByPath.has(snapshot.path)) result = snapshot;
  else if (snapshot.path.startsWith('/product/')) result = enhanceProduct(snapshot);
  else if (snapshot.path.startsWith('/product-category/') || snapshot.path.startsWith('/products/') || snapshot.path === '/products/') result = enhanceCategory(snapshot);
  else result = enhanceGeneric(snapshot);
  // The recovered WordPress copy is British-spelled on a US site. Visible text, title and
  // description are converted; the protected policy pages and JSON-LD are left as they are.
  // MOQ / Starting-from wording (owner 2026-11-08) is applied the same way, plus FAQPage text.
  if (!PROTECTED_PATHS.has(snapshot.path)) {
    result = {
      ...result,
      title: moqText(usSpellingText(result.title)),
      description: moqText(usSpellingText(result.description)),
      contentHtml: moqHtml(usSpellingHtml(result.contentHtml)),
      jsonLd: moqJsonLd(result.jsonLd),
    };
  }
  cache.set(snapshot.path, result);
  return result;
}
