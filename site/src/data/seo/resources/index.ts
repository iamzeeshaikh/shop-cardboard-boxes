import type { Resource } from './types';
import { boxSizes, howToMeasure, fluteTypes, strengthGuide, styles } from './specification';
import { wallComparison, chooseShippingBox, heavyProducts, fragileProducts, reduceCosts } from './shipping';
import { materials, printing, inserts, lids } from './design';
import { ecommerce, foodGuide, retail, recyclable } from './industry';

/**
 * Dated posts: one file per post in ./posts/, each default-exporting a Resource.
 * They are picked up here, so the hub, the sitemap and the /resources/<slug>/ route
 * all include a new post without any list being edited by hand.
 */
const POSTS: Resource[] = Object.values(import.meta.glob<{ default: Resource }>('./posts/*.ts', { eager: true }))
  .map((module) => module.default)
  .sort((a, b) => (b.published || b.updated).localeCompare(a.published || a.updated));

export const RESOURCES: Resource[] = [
  boxSizes,
  howToMeasure,
  strengthGuide,
  fluteTypes,
  wallComparison,
  styles,
  materials,
  chooseShippingBox,
  reduceCosts,
  inserts,
  fragileProducts,
  heavyProducts,
  printing,
  lids,
  ecommerce,
  foodGuide,
  retail,
  recyclable,
  ...POSTS,
];

export const resourceBySlug = new Map(RESOURCES.map((resource) => [resource.slug, resource]));

export const RESOURCE_TOPICS = [
  'Specification',
  'Materials',
  'Shipping',
  'Design and print',
  'By industry',
  'Sustainability',
] as const;

export type { Resource };
