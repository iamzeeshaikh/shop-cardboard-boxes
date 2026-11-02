/**
 * Keeps the Offer nodes in the frozen WordPress snapshots valid.
 *
 * The snapshots were captured once, so every `priceValidUntil` in them is a
 * literal date frozen at capture time — and **Google drops an Offer whose
 * priceValidUntil has passed.** Nothing warns you: the page still validates,
 * the Rich Results Test still shows a green Product, and the merchant listing
 * simply stops. Several of these were days from lapsing (2026-10-02/03) and a
 * sibling site was found carrying dates that had been dead since 2024.
 *
 * So the date is recomputed here rather than stored. Every other field is left
 * exactly as captured — in particular `price`, `aggregateRating` and `review`,
 * which are the site's own and must not be touched.
 */

/** A year out from now, recomputed on every boot rather than written down. */
export function priceValidUntil(): string {
  const d = new Date();
  d.setFullYear(d.getFullYear() + 1);
  return d.toISOString().slice(0, 10);
}

const isProduct = (node: unknown): node is Record<string, unknown> => {
  if (!node || typeof node !== 'object') return false;
  const t = (node as Record<string, unknown>)['@type'];
  return Array.isArray(t) ? t.includes('Product') : t === 'Product';
};

/**
 * Free standard US delivery (4-6 business days production, 3-4 in transit) and the
 * 10-day return window, both exactly as /shipping-policy/ and /refund_returns/ state
 * them. Search Console flagged every merchant listing for missing both fields.
 */
const SHIPPING_DETAILS = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: 0, currency: 'USD' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 4, maxValue: 6, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 3, maxValue: 4, unitCode: 'DAY' },
  },
};
const RETURN_POLICY = {
  '@type': 'MerchantReturnPolicy',
  applicableCountry: 'US',
  returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
  merchantReturnDays: 10,
  returnMethod: 'https://schema.org/ReturnByMail',
  returnFees: 'https://schema.org/FreeReturn',
  merchantReturnLink: 'https://shopcardboardboxes.com/refund_returns/',
};

function fixOffer(offer: unknown, until: string): void {
  if (!offer || typeof offer !== 'object') return;
  const o = offer as Record<string, unknown>;
  // An AggregateOffer has no single active price and is not merchant-eligible;
  // these snapshots carry plain Offers, so leave anything else alone.
  if (o['@type'] !== 'Offer') return;
  o.priceValidUntil = until;
  // Missing on every captured offer, and recommended for a merchant listing.
  if (!o.itemCondition) o.itemCondition = 'https://schema.org/NewCondition';
  if (!o.shippingDetails) o.shippingDetails = SHIPPING_DETAILS;
  if (!o.hasMerchantReturnPolicy) o.hasMerchantReturnPolicy = RETURN_POLICY;
}

function walk(node: unknown, until: string, listing: boolean): void {
  if (Array.isArray(node)) {
    for (const child of node) walk(child, until, listing);
    return;
  }
  if (!node || typeof node !== 'object') return;
  if (isProduct(node)) {
    const product = node as Record<string, unknown>;
    if (listing) {
      /*
       * A captured category page lists ~10 products as full Product nodes, each
       * with a priced Offer — but the listing never shows those prices. Google
       * wants merchant-listing markup on the page where that one product is
       * sold, and a priced node for a figure the page never displays is the
       * Misrepresentation shape. Every one of these products already carries a
       * valid, visible Offer on its own /product/ page, so the listing's copy is
       * a duplicate. Drop only the offer: the name, image, url and — above all —
       * the aggregateRating and review stay exactly as captured.
       */
      delete product.offers;
    } else {
      const offers = product.offers;
      if (Array.isArray(offers)) for (const o of offers) fixOffer(o, until);
      else fixOffer(offers, until);
    }
  }
  for (const value of Object.values(node as Record<string, unknown>)) walk(value, until, listing);
}

/**
 * Rewrites the offer dates in a snapshot's raw JSON-LD strings.
 *
 * A block that does not parse is returned untouched rather than dropped — a
 * malformed graph is Google's problem to ignore, but losing it here would also
 * lose the ratings and reviews sitting in the same block.
 */
export function refreshOffers(blocks: string[], pathname = ''): string[] {
  const until = priceValidUntil();
  // Category archives (and their /page/N/ pagination) list many products; a
  // single /product/ page is where each one's own offer belongs.
  const listing = pathname.startsWith('/product-category/');
  return blocks.map((block) => {
    let parsed: unknown;
    try {
      parsed = JSON.parse(block);
    } catch {
      return block;
    }
    walk(parsed, until, listing);
    return JSON.stringify(parsed);
  });
}
