import { NEW_PRODUCT_BASE } from './catalog';
import type { NewProductBase } from './catalog';
import type { NewProductContent } from './types';
import { CONTENT_A } from './content-a';
import { CONTENT_B } from './content-b';
import { CONTENT_C } from './content-c';
import { CONTENT_D } from './content-d';
import { CONTENT_E } from './content-e';
import { CONTENT_F } from './content-f';

export type NewProduct = NewProductBase & NewProductContent & { path: string };

const CONTENT: Record<string, NewProductContent> = { ...CONTENT_A, ...CONTENT_B, ...CONTENT_C, ...CONTENT_D, ...CONTENT_E, ...CONTENT_F };

/** Products that are live: they have a photograph and written content. */
export const NEW_PRODUCTS: NewProduct[] = NEW_PRODUCT_BASE
  .filter((base) => base.published && CONTENT[base.slug])
  .map((base) => ({ ...base, ...CONTENT[base.slug], path: `/product/${base.slug}/` }));

export const newProductByPath = new Map(NEW_PRODUCTS.map((product) => [product.path, product]));
