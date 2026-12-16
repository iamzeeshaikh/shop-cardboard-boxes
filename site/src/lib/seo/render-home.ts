import searchIndex from '../../../public/product-search.json';
import { getSnapshot } from '../snapshots';
import type { Snapshot } from '../snapshots';
import { enhance } from './enhance';
import { productCards, linkRow, specTable } from './blocks';
import { upgradeImages, webpFor } from './images';
import { esc } from './util';
import { CATEGORY_NAV } from '../../data/seo/categories';
import { configurator } from './configurator';

interface SearchRecord { id: number; title: string; path: string; image: string; imageAlt: string }
const bySlug = new Map((searchIndex as SearchRecord[]).map((record) => [record.path, record]));
const thumb = (url: string): string => url.replace(/(\.[a-z]+)$/i, '-300x300$1');

/**
 * The homepage used to render one flat grid of 100 products — 185 KB of markup and
 * 100 images that gave a visitor no route into the catalog and gave a crawler no
 * hierarchy. It is replaced by six curated shelves that each point at the collection
 * behind them. Every product dropped from the homepage is still reachable through its
 * category, the full catalog, related products and the sitemap.
 */
const SHELVES: { title: string; blurb: string; category: { path: string; label: string }; paths: string[] }[] = [
  {
    title: 'Most requested this year',
    blurb: 'The boxes customers ask us to quote most often, across every collection.',
    category: { path: '/products/', label: 'Browse all 186 box styles' },
    paths: [
      '/product/round-cardboard-boxes/',
      '/product/cardboard-shoe-boxes/',
      '/product/corrugated-cardboard-boxes/',
      '/product/single-cardboard-boxes/',
      '/product/cardboard-box-inserts/',
      '/product/pink-cardboard-boxes/',
    ],
  },
  {
    title: 'Shipping and packing',
    blurb: 'Transit packaging chosen for the journey — parcel mailers, postal cartons and palletized outers in board grades matched to the weight.',
    category: { path: '/product-category/cardboard-shipping-boxes/', label: 'All shipping and mailing boxes' },
    paths: [
      '/product/custom-cardboard-shipping-boxes/',
      '/product/cardboard-mailing-boxes/',
      '/product/cardboard-postal-boxes/',
      '/product/large-cardboard-boxes/',
      '/product/double-wall-cardboard-boxes/',
      '/product/medium-cardboard-boxes/',
    ],
  },
  {
    title: 'Food packaging',
    blurb: 'Food-grade board with the coating, ventilation and temperature range matched to what goes inside.',
    category: { path: '/product-category/food-related-cardboard-boxes/', label: 'All food packaging boxes' },
    paths: [
      '/product/cardboard-pizza-boxes/',
      '/product/cardboard-bakery-boxes/',
      '/product/cardboard-burger-boxes/',
      '/product/cardboard-takeout-box/',
      '/product/lunch-cardboard-boxes/',
      '/product/cardboard-vegetable-packaging-boxes/',
    ],
  },
  {
    title: 'Gift, cosmetic and retail',
    blurb: 'Packaging that is part of the product — rigid boxes, magnetic closures, printed cartons and shelf-ready display.',
    category: { path: '/product-category/cosmetic-and-gift-cardboard-boxes/', label: 'All cosmetic and gift boxes' },
    paths: [
      '/product/cardboard-gift-boxes/',
      '/product/cardboard-luxury-magnet-boxes/',
      '/product/cardboard-gift-hamper-boxes/',
      '/product/cardboard-cosmetic-packaging/',
      '/product/cardboard-counter-display-units/',
      '/product/cardboard-boxes-with-window/',
    ],
  },
  {
    title: 'Boxes by shape',
    blurb: 'Round, hexagonal, cube and cylindrical formats, for products a square box does not flatter.',
    category: { path: '/product-category/cardboard-boxes-by-size-and-shape/', label: 'All sizes and shapes' },
    paths: [
      '/product/round-cardboard-boxes/',
      '/product/hexagon-cardboard-boxes/',
      '/product/cube-cardboard-boxes/',
      '/product/rectangle-cardboard-boxes/',
      '/product/cardboard-cylindrical-boxes/',
      '/product/cardboard-heart-shaped-boxes/',
    ],
  },
  {
    title: 'Heavy duty and specialist',
    blurb: 'Where the load, the temperature or the contents rule out a standard carton.',
    category: { path: '/product-category/cardboard-boxes-by-material-strength/', label: 'All board strengths' },
    paths: [
      '/product/triple-wall-corrugated-cardboard-boxes/',
      '/product/cardboard-corrugated-pallet-boxes/',
      '/product/cardboard-heavy-duty-shipping-crates/',
      '/product/cardboard-insulated-cold-boxes/',
      '/product/cardboard-industrial-parts-packaging/',
      '/product/cardboard-chemical-safe-cardboard-packaging/',
    ],
  },
];

/**
 * Buying guide for the buyer terms the homepage is shown for but rarely clicked:
 * "boxes", "boxes for sale", "cheap shipping boxes", "how much are cardboard boxes".
 * Small boxes lead, because they are what customers order most. The one link in the
 * section points "corrugated boxes" at its product page, which the homepage had been
 * outranking. Price and minimum are the ones every product page already states.
 */
const BUY_ROWS: [string, string, string, string][] = [
  ['Cheap shipping boxes', 'Single cardboard boxes', 'Single wall', 'One product per order'],
  ['Small parcels', '4 x 4 and small cardboard boxes', 'E or B flute', 'Samples, accessories and small items'],
  ['Gifts and retail', 'Round boxes with lids', 'Paperboard or rigid board', 'Candles, hats and gift sets'],
  ['Shoes and apparel', 'Shoe boxes', 'Paperboard or E flute', 'Footwear that stacks on a shelf'],
  ['Bottles and jars', 'Bottle boxes with cells', 'Corrugated with dividers', 'Glass bottles and jars'],
  ['Bakery and food', 'Bakery boxes', 'Food-grade paperboard', 'Cakes, pastries and cookies'],
  ['Heavy or bulky goods', 'Corrugated boxes', 'Double or triple wall', 'Parts, tools and bulk shipments'],
];

/** Where people buy boxes, for "where to buy cardboard boxes" and "buy cardboard boxes". */
const WHERE_ROWS: [string, string, string][] = [
  ['Office or moving store', 'A few boxes needed today', 'Stock sizes only, no printing, the highest price per box'],
  ['Online marketplace bulk pack', 'Plain shipping cartons in common sizes', 'Fixed sizes, and the board grade is often not stated'],
  ['Direct from a box maker like us', '100 boxes or more, a custom size or your logo', 'Made to your size starting from $0.20 per box, free US shipping, 7–10 business days'],
];

function buyingGuideHtml(): string {
  return `<section class="scb-section scb-home-buy">
      <h2>Which box to order for the job</h2>
      <p class="scb-lede">Every box is made to order in the size you need. Prices start from $0.20 per box. The minimum order is 100 boxes, and shipping inside the US is free.</p>
      ${specTable('Box, board and typical use for each job', ['What you need', 'Box to order', 'Board', 'Typical use'], BUY_ROWS.map((row) => row.map(esc)))}
      <p>Small boxes are what most customers order, because they ship cheaply and sell in large quantities. For heavier loads, <a href="/product/corrugated-cardboard-boxes/">corrugated boxes in double or triple wall</a> carry the weight without a bigger footprint.</p>
    </section>
    <section class="scb-section scb-tinted">
      <h2>How much are cardboard boxes?</h2>
      <p><a href="/product/blank-cardboard-boxes/">Plain unprinted boxes in bulk</a> start from $0.20 per box, and the price per box falls as the order grows. Four things set the final price:</p>
      <ul>
        <li><strong>Size.</strong> A bigger box uses more board.</li>
        <li><strong>Board grade.</strong> Double and triple wall cost more than single wall.</li>
        <li><strong>Printing.</strong> Plain boxes cost least. Digital print suits runs under about 500 boxes. Offset and flexo pay off above that.</li>
        <li><strong>Quantity.</strong> Setup is spread across the whole run, so 1,000 boxes cost less each than 100.</li>
      </ul>
      <p>Send us the size and quantity and we will price it exactly. No card is needed.</p>
    </section>
    <section class="scb-section">
      <h2>How to order boxes in four steps</h2>
      <ol>
        <li>Pick a box style from the table above or from the full catalog.</li>
        <li>Send the inside length, width and height in inches, plus the quantity.</li>
        <li>Get a quote with board options and a lead time, usually within one business day.</li>
        <li>Approve the proof. Boxes ship free inside the US in 7–10 business days.</li>
      </ol>
    </section>
    <section class="scb-section scb-tinted scb-home-where">
      <h2>Where to buy cardboard boxes for your business</h2>
      <p>Most people look in three places when they need boxes. Office and moving stores sell a handful of stock sizes by the bundle. Online marketplaces sell bulk packs from many sellers, and the board grade is often left out of the listing. A box maker cuts each order to your own size, which starts to pay once you need 100 boxes or more or want your logo printed on them.</p>
      ${specTable('Where to buy cardboard boxes, compared', ['Where you buy', 'Best for', 'What to expect'], WHERE_ROWS.map((row) => row.map(esc)))}
      <p>When you buy cardboard boxes from us, you order straight from the people who make them. You pick the size in inches, the board and the print, and nothing is charged until you approve the quote. Not sure of your measurements yet? Our <a href="/resources/cardboard-box-sizes-guide/">guide to measuring cardboard box sizes</a> shows how to take inside dimensions so the box fits the first time.</p>
    </section>`;
}

// The flat grid occupies one Elementor container. Its markers are stable, so the
// replacement is anchored to them rather than to a byte offset.
const GRID_START = '<div class="elementor-element elementor-element-0e7dbd7';
const GRID_AFTER = '<div class="elementor-element elementor-element-f893008';

function shelfHtml(): string {
  const shelves = SHELVES.map((shelf) => {
    const products = shelf.paths
      .map((path) => bySlug.get(path))
      .filter((record): record is SearchRecord => Boolean(record))
      .map((record) => {
        const thumbUrl = thumb(record.image);
        return {
          path: record.path,
          title: record.title,
          image: webpFor(thumbUrl) ? thumbUrl : record.image,
          alt: record.imageAlt || `${record.title} shown as a product photograph`,
        };
      });
    return `<section class="scb-section">
      <h2>${esc(shelf.title)}</h2>
      <p class="scb-lede">${esc(shelf.blurb)}</p>
      ${productCards(products, 6)}
      <p><a class="scb-btn scb-btn-solid" href="${esc(shelf.category.path)}">${esc(shelf.category.label)}</a></p>
    </section>`;
  }).join('');

  return `<div class="scb-home-shelves">
    ${buyingGuideHtml()}
    <section class="scb-section scb-tinted">
      <h2>Shop by collection</h2>
      <p class="scb-lede">Ten collections covering every box we make. Each one opens with buying guidance for that kind of packaging, not just a grid.</p>
      ${linkRow(CATEGORY_NAV)}
    </section>
    ${shelves}
    <section class="scb-section scb-home-cfg">
      <h2>Design your box</h2>
      <p class="scb-lede">Four steps to a specification we can price: pick the style and size, choose the board, say how you want it printed, and tell us where to send the quote. Nothing here is billed and no card is needed.</p>
      ${configurator({ prefix: 'hcfg', compact: true })}
      <p class="scb-home-cfg-more">Need to specify closures, inserts, finishes and artwork in full? The <a href="/design-your-box/">complete box builder</a> walks through all eleven steps.</p>
    </section>
    <section class="scb-section scb-tinted">
      <h2>Work out the specification first</h2>
      <p>Most packaging problems are settled before anyone looks at a product page — the right size, the right board and the right closure. These guides cover the decisions that come up most.</p>
      ${linkRow([
        { path: '/resources/', label: 'All packaging guides' },
        { path: '/resources/cardboard-box-sizes-guide/', label: 'Cardboard box sizes' },
        { path: '/resources/how-to-choose-a-shipping-box/', label: 'Choosing a shipping box' },
        { path: '/resources/corrugated-box-strength-guide/', label: 'Board strength explained' },
        { path: '/design-your-box/', label: 'Design your box' },
        { path: '/locations/', label: 'Where we ship' },
      ])}
    </section>
  </div>`;
}

/**
 * Small printed cartons lead the page (owner, 30 Nov 2026): three months of enquiries
 * were mostly oversize shipping cartons, and the orders the team wins are small
 * folding cartons. The block sits between the feature strip and the recovered
 * category grid, so it is the first set of products a visitor meets.
 */
const CARTON_PATHS = [
  '/product/cardboard-tuck-end-boxes/',
  '/product/auto-lock-bottom-cardboard-boxes/',
  '/product/two-piece-cardboard-boxes/',
  '/product/cardboard-window-cartons/',
  '/product/tuck-top-cardboard-mailer-boxes/',
  '/product/snap-lock-bottom-cardboard-boxes/',
  '/product/roll-end-tuck-top-cardboard-boxes/',
  '/product/mini-cardboard-boxes-with-lids/',
];
const CARTONS_BEFORE = '<div class="elementor-element elementor-element-55df741 ';

const MATERIALS: [string, string][] = [
  ['Cardboard', 'Smooth, solid paperboard about as thick as a cereal box. It folds into tuck end cartons and takes sharp print.'],
  ['Kraft', 'The same kind of board left brown and uncoated. It gives a natural look, and ink colors print darker on it.'],
  ['Corrugated', 'A wavy layer glued between flat liners. It is the thick board used for mailers and shipping boxes.'],
];

function cartonsHtml(): string {
  const products = CARTON_PATHS
    .map((path) => bySlug.get(path))
    .filter((record): record is SearchRecord => Boolean(record))
    .map((record) => {
      const thumbUrl = thumb(record.image);
      return {
        path: record.path,
        title: record.title,
        image: webpFor(thumbUrl) ? thumbUrl : record.image,
        alt: record.imageAlt || `${record.title} shown as a product photograph`,
      };
    });
  return `<div class="scb-home-shelves scb-home-cartons">
    <section class="scb-section">
      <h2>Small printed cartons</h2>
      <p class="scb-lede">Folding cartons for the product itself: the box a serum, a candle, a supplement bottle or a bar of soap sits in on the shelf.</p>
      <p>Each one is cut to the size of your product and printed with your artwork, with a minimum order of 100 boxes. Send the inside length, width and height with the quantity, and we reply with a custom quote. If you are not sure which board suits your product, start with our <a href="/resources/cardboard-vs-kraft-vs-corrugated/">cardboard, kraft and corrugated comparison</a>.</p>
      ${productCards(products, 4)}
    </section>
    <section class="scb-section scb-tinted scb-home-materials">
      <h2>Cardboard, kraft or corrugated?</h2>
      <dl class="scb-materials">${MATERIALS.map(([name, line]) => `<div><dt>${esc(name)}</dt><dd>${esc(line)}</dd></div>`).join('')}</dl>
      <p>Not sure which one your product needs? The guide shows <a href="/resources/cardboard-vs-kraft-vs-corrugated/">how to tell the three boards apart</a> in four steps.</p>
    </section>
  </div>`;
}

let cached: Snapshot | undefined;

export function renderHome(): Snapshot {
  if (cached) return cached;
  const base = getSnapshot('/');
  if (!base) throw new Error('Homepage snapshot is missing');
  const enhanced = enhance(base);

  const start = enhanced.contentHtml.indexOf(GRID_START);
  const end = enhanced.contentHtml.indexOf(GRID_AFTER);
  const withShelves = start >= 0 && end > start
    ? enhanced.contentHtml.slice(0, start) + shelfHtml() + enhanced.contentHtml.slice(end)
    : enhanced.contentHtml + shelfHtml();
  // The recovered H1 named no search term. It now says what the page sells, without
  // repeating a sales phrase (the owner found "for sale" spammy). Title and meta unchanged.
  let html = withShelves.replace(
    '>Strong, Sustainable Cardboard Boxes for Every Need</h1>',
    '>Custom Cardboard Boxes, Made to Your Size</h1>',
  );
  // The line under the H1 named no kind of box. It now says the range runs from
  // printed retail cartons to shipping boxes; its two claims are kept as they were.
  html = html.replace(
    'High-quality, sustainable boxes designed to meet your packaging needs.',
    'High-quality, sustainable boxes, from printed tuck end cartons to shipping boxes, made to your size.',
  );
  const cartonsAt = html.indexOf(CARTONS_BEFORE);
  html = cartonsAt >= 0 ? html.slice(0, cartonsAt) + cartonsHtml() + html.slice(cartonsAt) : cartonsHtml() + html;
  // The recovered feature strip repeats "Custom Design, Sizes & Style" on its second
  // tile. The second one now names the 100-box minimum, which every page already states.
  const dupHeading = /(<h3 class="elementor-icon-box-title">\s*<span\s*>\s*)Custom Design, Sizes &amp; Style(\s*<\/span>)/g;
  let seen = 0;
  html = html.replace(dupHeading, (whole, open, close) => (++seen === 2 ? `${open}MOQ 100 Boxes${close}` : whole));

  // The hero image is the largest contentful paint on the homepage.
  const hero = /<img\b[^>]*\ssrc="(\/wp-content\/uploads\/[^"]+)"/.exec(html);
  const heroSrc = hero?.[1];
  cached = {
    ...enhanced,
    contentHtml: upgradeImages(html, { lcpSrc: heroSrc }),
    lcpImage: heroSrc ? (webpFor(heroSrc) ?? heroSrc) : undefined,
  };
  return cached;
}
