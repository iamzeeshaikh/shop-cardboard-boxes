/**
 * The site's own Organization node.
 *
 * The recovered homepage schema named the publisher "Premium Mylar Bags" (a leftover
 * from the WordPress theme setup), so Google was told the wrong brand on the page that
 * owns the site name. Snapshots are fixed at load time, and product pages, which
 * carried no Organization at all, get the same node so the brand is stated once and
 * consistently. No street address is published here on purpose.
 */
export const ORG_ID = 'https://shopcardboardboxes.com#Organization';

export const ORGANIZATION: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Shop Cardboard Boxes',
  url: 'https://shopcardboardboxes.com/',
  logo: 'https://shopcardboardboxes.com/wp-content/uploads/2024/09/Cardboard-Boxes-1.png',
  email: 'info@shopcardboardboxes.com',
  telephone: '+1-503-461-4788',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    telephone: '+1-503-461-4788',
    email: 'info@shopcardboardboxes.com',
    areaServed: 'US',
    availableLanguage: 'English',
  },
};

const isOrganization = (node: Record<string, unknown>): boolean => {
  const t = node['@type'];
  return Array.isArray(t) ? t.includes('Organization') : t === 'Organization';
};

function walk(node: unknown): boolean {
  let found = false;
  if (Array.isArray(node)) {
    for (const child of node) found = walk(child) || found;
    return found;
  }
  if (!node || typeof node !== 'object') return false;
  const record = node as Record<string, unknown>;
  if (isOrganization(record) && (record['@id'] === ORG_ID || record.name === 'Premium Mylar Bags')) {
    const context = record['@context'];
    for (const key of Object.keys(record)) delete record[key];
    Object.assign(record, ORGANIZATION, context ? { '@context': context } : {});
    if (!context) delete record['@context'];
    return true;
  }
  for (const value of Object.values(record)) found = walk(value) || found;
  return found;
}

/** Replace the mis-named captured Organization with the real one. */
export function fixOrganization(blocks: string[]): string[] {
  return blocks.map((block) => {
    let parsed: unknown;
    try {
      parsed = JSON.parse(block);
    } catch {
      return block;
    }
    return walk(parsed) ? JSON.stringify(parsed) : block;
  });
}

/** True when any block already declares an Organization. */
export function hasOrganization(blocks: string[]): boolean {
  return blocks.some((block) => /"@type":\s*"Organization"/.test(block) && block.includes(ORG_ID));
}
