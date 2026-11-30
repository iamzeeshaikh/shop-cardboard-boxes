import { getSnapshot } from '../snapshots';
import type { Snapshot } from '../snapshots';
import { refreshOffers } from '../offer';
import type { NewProduct } from '../../data/seo/new-products';
import { esc, abs } from './util';
import { bundleChromeCss, hoistChromeCss } from './chrome';

/**
 * Products added after the WordPress recovery have no snapshot. They are rendered from a
 * recovered product page used as a template, so they share its theme, layout, gallery,
 * buy button, tabs and stylesheet bundle exactly, and then go through the same SEO layer
 * (enhanceProduct) as every other product. Only product-specific parts are replaced:
 * breadcrumb, title, gallery, short description, the three tabs, the buy button id,
 * meta tags and JSON-LD. The template's own related-products widget is dropped; the SEO
 * layer adds a related row chosen for the new product.
 */
const TEMPLATE_PATH = '/product/cardboard-pillow-packaging-boxes/';
const TEMPLATE_ID = '3124';
const TEMPLATE_TITLE = 'Cardboard Pillow Packaging Boxes';

/** [start, end) of the element whose opening tag contains `marker`, counting nested <div>s. */
function elementSpan(html: string, marker: string, from = 0): [number, number] | undefined {
  const at = html.indexOf(marker, from);
  if (at < 0) return undefined;
  const open = html.lastIndexOf('<div', at);
  const tag = /<(\/?)div\b[^>]*>/gi;
  tag.lastIndex = open;
  let depth = 0;
  let match: RegExpExecArray | null;
  while ((match = tag.exec(html))) {
    depth += match[1] ? -1 : 1;
    if (depth === 0) return [open, match.index + match[0].length];
  }
  return undefined;
}

/** Replace what sits between the opening and closing tag of the element holding `marker`. */
function replaceInner(html: string, marker: string, inner: string): string {
  const span = elementSpan(html, marker);
  if (!span) throw new Error(`Template marker not found: ${marker}`);
  const openEnd = html.indexOf('>', span[0]) + 1;
  const closeStart = html.lastIndexOf('</div>', span[1]);
  return html.slice(0, openEnd) + inner + html.slice(closeStart);
}

/** Remove the whole element holding `marker`. */
function removeElement(html: string, marker: string): string {
  const span = elementSpan(html, marker);
  return span ? html.slice(0, span[0]) + html.slice(span[1]) : html;
}

const size = (src: string, suffix: string) => src.replace(/(\.\w+)$/, `${suffix}$1`);

function galleryHtml(product: NewProduct): string {
  return product.images.map((image, index) => {
    const full = image.src;
    const medium = size(full, '-600x600');
    const thumb = size(full, '-100x100');
    const small = size(full, '-300x300');
    const srcset = `${medium} 600w, ${small} 300w, ${size(full, '-768x768')} 768w, ${full} 1080w`;
    return `<div data-thumb="${thumb}" data-thumb-alt="${esc(image.alt)}" data-thumb-srcset="${thumb} 100w, ${small} 300w, ${full} 1080w" data-thumb-sizes="(max-width: 100px) 100vw, 100px" class="woocommerce-product-gallery__image"><a href="${full}"><img ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} width="600" height="600" src="${medium}" class="${index === 0 ? 'wp-post-image' : ''}" alt="${esc(image.alt)}" data-caption="" data-src="${full}" data-large_image="${full}" data-large_image_width="1080" data-large_image_height="1080" decoding="async" srcset="${srcset}" sizes="(max-width: 600px) 100vw, 600px" /></a></div>`;
  }).join('');
}

function specTableHtml(product: NewProduct): string {
  return `<h2>Specifications</h2><table><thead><tr><th><strong>Feature</strong></th><th><strong>Details</strong></th></tr></thead><tbody>${product.specs
    .map(([label, value]) => `<tr><td><strong>${esc(label)}</strong></td><td>${esc(value)}</td></tr>`).join('')}</tbody></table>`;
}

function faqPanelHtml(product: NewProduct): string {
  return product.faqs.map((faq, index) => `<h3>${index + 1}. ${esc(faq.q)}</h3><p>${esc(faq.a)}</p>`).join('');
}

function productJsonLd(product: NewProduct): string {
  const url = abs(product.path);
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${url}#product`,
    name: product.title,
    url,
    description: product.metaDescription,
    sku: String(product.id),
    image: product.images.map((image) => abs(image.src)),
    category: product.category.name,
    brand: { '@type': 'Brand', name: 'Shop Cardboard Boxes' },
    offers: {
      '@type': 'Offer',
      url,
      price: product.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      priceValidUntil: '2000-01-01',
      seller: { '@type': 'Organization', name: 'Shop Cardboard Boxes' },
    },
  });
}

function metaTagsFor(template: string, product: NewProduct): string {
  const keep = template.split('\n').filter((line) => /google-site-verification|og:locale|og:site_name|twitter:card/.test(line));
  const image = abs(product.images[0].src);
  return [
    ...keep,
    '<meta property="og:type" content="product" />',
    `<meta property="og:title" content="${esc(product.metaTitle)}" />`,
    `<meta property="og:description" content="${esc(product.metaDescription)}" />`,
    `<meta property="og:url" content="${abs(product.path)}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:width" content="1080" />',
    '<meta property="og:image:height" content="1080" />',
    '<meta property="og:image:type" content="image/jpeg" />',
  ].join('\n');
}

let template: Snapshot | undefined;
const rendered = new Map<string, Snapshot>();

export function renderNewProduct(product: NewProduct): Snapshot {
  const cached = rendered.get(product.path);
  if (cached) return cached;
  template ??= getSnapshot(TEMPLATE_PATH);
  if (!template) throw new Error('Template product snapshot is missing');

  let html = template.contentHtml;

  // Breadcrumb: category and current item.
  html = html.replace(/<a href="\/product-category\/[^"]+\/" ><span >[^<]+<\/span><\/a>/, `<a href="/product-category/${product.category.slug}/" ><span >${esc(product.category.name)}</span></a>`);
  html = html.split(`href="${TEMPLATE_PATH}"`).join(`href="${product.path}"`);
  html = html.split(`<span >${TEMPLATE_TITLE}</span>`).join(`<span >${esc(product.title)}</span>`);

  // Title, gallery, short description, tabs.
  html = html.replace(`>${TEMPLATE_TITLE}</h1>`, `>${esc(product.title)}</h1>`);
  html = replaceInner(html, 'class="woocommerce-product-gallery__wrapper"', galleryHtml(product));
  html = replaceInner(
    html,
    'data-widget_type="woocommerce-product-short-description.default"',
    `<div class="elementor-widget-container"><div class="woocommerce-product-details__short-description"><p>${esc(product.excerpt)}</p><ul class="scb-highlights">${product.highlights.map((item) => `<li>${esc(item)}</li>`).join('')}</ul></div></div>`,
  );
  html = replaceInner(html, 'id="tab-description"', `<h2>Description</h2>${product.descriptionHtml}`);
  html = replaceInner(html, 'id="tab-specifications_tab"', specTableHtml(product));
  html = replaceInner(html, 'id="tab-faqs_tab"', faqPanelHtml(product));
  html = removeElement(html, 'data-widget_type="woocommerce-product-related.default"');

  // The buy button and post classes carry the WordPress product id.
  html = html.split(`add-to-cart=${TEMPLATE_ID}`).join(`add-to-cart=${product.id}`).split(`post-${TEMPLATE_ID}`).join(`post-${product.id}`);

  const leftover = html.indexOf(TEMPLATE_TITLE.replace('Cardboard ', ''));
  if (leftover >= 0) throw new Error(`Template text left in ${product.path} at ${leftover}`);

  const snapshot: Snapshot = {
    ...template,
    path: product.path,
    title: product.metaTitle,
    description: product.metaDescription,
    canonical: abs(product.path),
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    bodyClass: template.bodyClass.split(`postid-${TEMPLATE_ID}`).join(`postid-${product.id}`),
    // CSS bundles are keyed by path; a new product has the template's layout, so it takes the template's bundle.
    stylesHtml: bundleChromeCss(hoistChromeCss(template.stylesHtml), TEMPLATE_PATH),
    metaTags: metaTagsFor(template.metaTags, product),
    jsonLd: refreshOffers([productJsonLd(product)], product.path),
    contentHtml: html,
  };
  rendered.set(product.path, snapshot);
  return snapshot;
}
