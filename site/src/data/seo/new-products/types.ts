import type { Faq } from '../../../lib/seo/util';

/** Written content for one new product. Every field is required. */
export interface NewProductContent {
  /** <title>, max 60 characters. */
  metaTitle: string;
  /** Meta description, 120–160 characters. */
  metaDescription: string;
  /** One or two sentences shown beside the price, under the H1. */
  excerpt: string;
  /** Six short selling points shown as a bullet list beside the price. */
  highlights: string[];
  /** The Description tab: H2 sections, 900+ words, a table, an <ol> and a <ul>, one internal link per section. */
  descriptionHtml: string;
  /** The Specification tab rows: [label, value]. */
  specs: [string, string][];
  /** Eight questions and answers for the FAQ tab (plain text, no links). */
  faqs: Faq[];
  /** Four existing shopcardboardboxes product paths to show as related boxes. */
  related: string[];
}

export type { Faq };
