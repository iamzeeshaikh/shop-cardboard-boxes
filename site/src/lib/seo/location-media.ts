import searchIndex from '../../../public/product-search.json';
import catalog from '../../data/products.json';
import { webpFor } from './images';

interface SearchRecord { title: string; path: string; image: string; imageAlt: string }
const searchByPath = new Map((searchIndex as SearchRecord[]).map((record) => [record.path, record]));
const thumb = (url: string): string => url.replace(/(\.[a-z]+)$/i, '-300x300$1');

/** The catalog photo for a product, at card size where a rendition exists. */
export const photoFor = (productPath: string) => {
  const record = searchByPath.get(productPath);
  if (!record) return undefined;
  const small = thumb(record.image);
  return { title: record.title, image: webpFor(small) ? small : record.image, alt: record.imageAlt || `${record.title} product photo` };
};

// Collections authored for this site have no products tagged in the recovered catalog,
// so each is shown with the product that best stands for it.
const COLLECTION_PHOTO: Record<string, string> = {
  '/product-category/cardboard-shipping-boxes/': '/product/cardboard-mailing-boxes/',
  '/product-category/wholesale-cardboard-boxes/': '/product/corrugated-cardboard-boxes/',
  '/product-category/retail-and-display-packaging/': '/product/cardboard-counter-display-units/',
};

/** A representative product photo for a category card. */
export const categoryPhoto = (categoryPath: string) => {
  if (COLLECTION_PHOTO[categoryPath]) return photoFor(COLLECTION_PHOTO[categoryPath]);
  const slug = categoryPath.split('/').filter(Boolean).pop();
  const first = (catalog as { path: string; categories: { slug: string }[] }[]).find((product) => product.categories.some((category) => category.slug === slug));
  return first ? photoFor(first.path) : undefined;
};

/**
 * The site's most-clicked small boxes in Search Console. Small formats sell in the
 * largest quantities, so every location page carries them alongside its own picks.
 */
export const TOP_SMALL_BOXES: { path: string; blurb: string }[] = [
  { path: '/product/single-cardboard-boxes/', blurb: 'Single shipping boxes for one product per order.' },
  { path: '/product/round-cardboard-boxes/', blurb: 'Round boxes with lids for gifts, candles and hats.' },
  { path: '/product/cardboard-shoe-boxes/', blurb: 'Lidded shoe boxes that stack on a shelf.' },
  { path: '/product/cardboard-boxes-for-bottles/', blurb: 'Bottle boxes with cells that keep glass apart.' },
  { path: '/product/pink-cardboard-boxes/', blurb: 'Pink mailers and gift boxes for brands that want color.' },
  { path: '/product/cardboard-bakery-boxes/', blurb: 'Food-grade bakery boxes for cakes and pastries.' },
  { path: '/product/4x4-cardboard-boxes/', blurb: '4 x 4 inch boxes for small items and samples.' },
  { path: '/product/tiny-cardboard-boxes/', blurb: 'Tiny boxes for jewelry, samples and accessories.' },
];

export const topSmallBoxCards = () => TOP_SMALL_BOXES.flatMap((item) => {
  const photo = photoFor(item.path);
  return photo ? [{ path: item.path, title: photo.title, image: photo.image, alt: photo.alt, blurb: item.blurb, meta: 'Most popular' }] : [];
});
