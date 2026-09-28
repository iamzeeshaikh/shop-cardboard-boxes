/**
 * Products taken off the site. Each one 301s to its replacement (see
 * data/seo/redirects.ts); this removes every card, link and list entry that still
 * points at it, so no page advertises a URL that only redirects.
 *
 * /product/cardboard-liquor-gift-boxes/ — removed 2026-09-28 at the owner's request:
 * the site does not mention alcohol anywhere.
 */
export const RETIRED_PRODUCTS = new Map<string, string>([
  ['/product/cardboard-liquor-gift-boxes/', '/product/cardboard-boxes-for-bottles/'],
]);

/** Remove every <li> that links to a retired product (catalog cards, related products). */
export function stripRetiredCards(html: string): string {
  let result = html;
  for (const path of RETIRED_PRODUCTS.keys()) {
    const needle = `href="${path}"`;
    let at = result.indexOf(needle);
    while (at >= 0) {
      const open = result.lastIndexOf('<li', at);
      if (open < 0) break;
      // Walk forward to the </li> that closes this <li>, counting nested list items.
      const tag = /<(\/?)li\b[^>]*>/gi;
      tag.lastIndex = open;
      let depth = 0;
      let close = -1;
      let match: RegExpExecArray | null;
      while ((match = tag.exec(result))) {
        depth += match[1] ? -1 : 1;
        if (depth === 0) { close = match.index + match[0].length; break; }
      }
      if (close < 0 || close < at) break;
      result = result.slice(0, open) + result.slice(close);
      at = result.indexOf(needle);
    }
  }
  return result;
}

const mentionsRetired = (node: unknown): boolean => {
  const text = JSON.stringify(node);
  for (const path of RETIRED_PRODUCTS.keys()) if (text.includes(path)) return true;
  return false;
};

/** Drop list entries for retired products from JSON-LD and renumber what remains. */
function pruneLists(node: unknown): boolean {
  if (!node || typeof node !== 'object') return false;
  let changed = false;
  if (Array.isArray(node)) {
    for (const child of node) changed = pruneLists(child) || changed;
    return changed;
  }
  const record = node as Record<string, unknown>;
  const items = record.itemListElement;
  if (Array.isArray(items) && items.some(mentionsRetired)) {
    const kept = items.filter((item) => !mentionsRetired(item));
    kept.forEach((item, index) => {
      if (item && typeof item === 'object' && 'position' in (item as object)) (item as Record<string, unknown>).position = index + 1;
    });
    record.itemListElement = kept;
    if (typeof record.numberOfItems === 'number') record.numberOfItems = kept.length;
    changed = true;
  }
  for (const value of Object.values(record)) changed = pruneLists(value) || changed;
  return changed;
}

/**
 * Listing pages captured a Product or ListItem for every product they showed. Blocks
 * that do not mention a retired product are returned byte-for-byte unchanged.
 */
export function stripRetiredFromJsonLd(blocks: string[]): string[] {
  return blocks.map((block) => {
    if (![...RETIRED_PRODUCTS.keys()].some((path) => block.includes(path))) return block;
    try {
      const data = JSON.parse(block);
      return pruneLists(data) ? JSON.stringify(data) : block;
    } catch {
      return block;
    }
  });
}
