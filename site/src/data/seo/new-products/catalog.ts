/**
 * Products added on 2026-10-01 from the owner's other packaging sites (approved list).
 * Each renders through the same product template and SEO layer as the recovered
 * WordPress products. Price is the owner's $0.20 starting price. Peptide boxes are on the
 * site but deliberately kept out of the Merchant Center feed (owner's instruction).
 * Images come from the owner's own sites. `published: false` products have no
 * photograph yet and are not rendered, listed or linked.
 */
export interface NewProductBase {
  id: number;
  slug: string;
  title: string;
  category: { slug: string; name: string };
  price: string;
  merchant: boolean;
  published: boolean;
  images: { src: string; alt: string }[];
}

export const NEW_PRODUCT_BASE: NewProductBase[] = [
  { id: 4001, slug: 'cardboard-advent-calendar-boxes', title: 'Cardboard Advent Calendar Boxes', category: { slug: 'cosmetic-and-gift-cardboard-boxes', name: 'Cosmetic and Gift Cardboard Boxes' }, price: '0.20', merchant: true, published: false, images: [] },
  { id: 4002, slug: 'cardboard-cereal-boxes', title: 'Cardboard Cereal Boxes', category: { slug: 'food-related-cardboard-boxes', name: 'Food-Related Cardboard Boxes' }, price: '0.20', merchant: true, published: false, images: [] },
  { id: 4003, slug: 'cardboard-blind-boxes', title: 'Cardboard Blind Boxes', category: { slug: 'cardboard-boxes-by-functionality', name: 'Cardboard Boxes By Functionality' }, price: '0.20', merchant: true, published: false, images: [] },
  { id: 4004, slug: 'cardboard-press-on-nail-boxes', title: 'Cardboard Press-On Nail Boxes', category: { slug: 'cosmetic-and-gift-cardboard-boxes', name: 'Cosmetic and Gift Cardboard Boxes' }, price: '0.20', merchant: true, published: false, images: [] },
  { id: 4005, slug: 'cardboard-cowboy-hat-boxes', title: 'Cardboard Cowboy Hat Boxes', category: { slug: 'cardboard-boxes-for-specific-uses', name: 'Cardboard Boxes For Specific Uses' }, price: '0.20', merchant: true, published: false, images: [] },
  { id: 4006, slug: 'cardboard-board-game-boxes', title: 'Cardboard Board Game Boxes', category: { slug: 'cardboard-boxes-by-functionality', name: 'Cardboard Boxes By Functionality' }, price: '0.20', merchant: true, published: true, images: [{ src: '/wp-content/uploads/2026/10/board-game-boxes-1.jpg', alt: 'Cardboard Board Game Boxes' }, { src: '/wp-content/uploads/2026/10/board-game-boxes-2.jpg', alt: 'Cardboard Board Game Boxes (view 2)' }, { src: '/wp-content/uploads/2026/10/board-game-boxes-3.jpg', alt: 'Cardboard Board Game Boxes (view 3)' }] },
  { id: 4007, slug: 'cardboard-spice-gift-boxes', title: 'Cardboard Spice Gift Boxes', category: { slug: 'food-related-cardboard-boxes', name: 'Food-Related Cardboard Boxes' }, price: '0.20', merchant: true, published: false, images: [] },
  { id: 4008, slug: 'cardboard-scarf-boxes', title: 'Cardboard Scarf Boxes', category: { slug: 'cosmetic-and-gift-cardboard-boxes', name: 'Cosmetic and Gift Cardboard Boxes' }, price: '0.20', merchant: true, published: false, images: [] },
  { id: 4009, slug: 'cardboard-action-figure-packaging', title: 'Cardboard Action Figure Packaging', category: { slug: 'cardboard-boxes-by-functionality', name: 'Cardboard Boxes By Functionality' }, price: '0.20', merchant: true, published: true, images: [{ src: '/wp-content/uploads/2026/10/action-figure-packaging-2.jpg', alt: 'Cardboard Action Figure Packaging' }] },
  { id: 4010, slug: 'cardboard-match-boxes', title: 'Cardboard Match Boxes', category: { slug: 'cardboard-boxes-by-functionality', name: 'Cardboard Boxes By Functionality' }, price: '0.20', merchant: true, published: false, images: [] },
  { id: 4011, slug: 'cardboard-tissue-boxes', title: 'Cardboard Tissue Boxes', category: { slug: 'cardboard-boxes-for-specific-uses', name: 'Cardboard Boxes For Specific Uses' }, price: '0.20', merchant: true, published: false, images: [] },
  { id: 4012, slug: 'cardboard-belly-band-packaging', title: 'Cardboard Belly Band Packaging', category: { slug: 'cardboard-boxes-by-functionality', name: 'Cardboard Boxes By Functionality' }, price: '0.20', merchant: true, published: false, images: [] },
  { id: 4013, slug: 'cardboard-underwear-packaging', title: 'Cardboard Underwear Packaging', category: { slug: 'cardboard-boxes-for-specific-uses', name: 'Cardboard Boxes For Specific Uses' }, price: '0.20', merchant: true, published: true, images: [{ src: '/wp-content/uploads/2026/10/underwear-packaging-1.jpg', alt: 'Cardboard Underwear Packaging' }, { src: '/wp-content/uploads/2026/10/underwear-packaging-2.jpg', alt: 'Cardboard Underwear Packaging (view 2)' }, { src: '/wp-content/uploads/2026/10/underwear-packaging-3.jpg', alt: 'Cardboard Underwear Packaging (view 3)' }] },
  { id: 4014, slug: 'cardboard-eyelash-boxes', title: 'Cardboard Eyelash Boxes', category: { slug: 'cosmetic-and-gift-cardboard-boxes', name: 'Cosmetic and Gift Cardboard Boxes' }, price: '0.20', merchant: true, published: false, images: [] },
  { id: 4015, slug: 'cardboard-sock-packaging', title: 'Cardboard Sock Packaging', category: { slug: 'cardboard-boxes-for-specific-uses', name: 'Cardboard Boxes For Specific Uses' }, price: '0.20', merchant: true, published: false, images: [] },
  { id: 4016, slug: 'cardboard-scrunchie-packaging', title: 'Cardboard Scrunchie Packaging', category: { slug: 'cosmetic-and-gift-cardboard-boxes', name: 'Cosmetic and Gift Cardboard Boxes' }, price: '0.20', merchant: true, published: false, images: [] },
  { id: 4017, slug: 'cardboard-doll-boxes', title: 'Cardboard Doll Boxes', category: { slug: 'cardboard-boxes-by-functionality', name: 'Cardboard Boxes By Functionality' }, price: '0.20', merchant: true, published: true, images: [{ src: '/wp-content/uploads/2026/10/doll-boxes-1.jpg', alt: 'Cardboard Doll Boxes' }, { src: '/wp-content/uploads/2026/10/doll-boxes-2.jpg', alt: 'Cardboard Doll Boxes (view 2)' }] },
  { id: 4018, slug: 'cardboard-hot-dog-boxes', title: 'Cardboard Hot Dog Boxes', category: { slug: 'food-related-cardboard-boxes', name: 'Food-Related Cardboard Boxes' }, price: '0.20', merchant: true, published: true, images: [{ src: '/wp-content/uploads/2026/10/hot-dog-boxes-2.jpg', alt: 'Cardboard Hot Dog Boxes' }, { src: '/wp-content/uploads/2026/10/hot-dog-boxes-3.jpg', alt: 'Cardboard Hot Dog Boxes (view 2)' }, { src: '/wp-content/uploads/2026/10/hot-dog-boxes-4.jpg', alt: 'Cardboard Hot Dog Boxes (view 3)' }] },
  { id: 4019, slug: 'cardboard-shirt-boxes', title: 'Cardboard Shirt Boxes', category: { slug: 'cardboard-boxes-for-specific-uses', name: 'Cardboard Boxes For Specific Uses' }, price: '0.20', merchant: true, published: false, images: [] },
  { id: 4020, slug: 'cardboard-cake-boxes', title: 'Cardboard Cake Boxes', category: { slug: 'food-related-cardboard-boxes', name: 'Food-Related Cardboard Boxes' }, price: '0.20', merchant: true, published: false, images: [] },
  { id: 4021, slug: 'cardboard-ice-cream-boxes', title: 'Cardboard Ice Cream Boxes', category: { slug: 'food-related-cardboard-boxes', name: 'Food-Related Cardboard Boxes' }, price: '0.20', merchant: true, published: true, images: [{ src: '/wp-content/uploads/2026/10/ice-cream-boxes-2.jpg', alt: 'Cardboard Ice Cream Boxes' }, { src: '/wp-content/uploads/2026/10/ice-cream-boxes-3.jpg', alt: 'Cardboard Ice Cream Boxes (view 2)' }, { src: '/wp-content/uploads/2026/10/ice-cream-boxes-4.jpg', alt: 'Cardboard Ice Cream Boxes (view 3)' }] },
  { id: 4022, slug: 'cardboard-bath-bomb-boxes', title: 'Cardboard Bath Bomb Boxes', category: { slug: 'cosmetic-and-gift-cardboard-boxes', name: 'Cosmetic and Gift Cardboard Boxes' }, price: '0.20', merchant: true, published: true, images: [{ src: '/wp-content/uploads/2026/10/bath-bomb-boxes-2.jpg', alt: 'Cardboard Bath Bomb Boxes' }] },
  { id: 4023, slug: 'cardboard-mug-boxes', title: 'Cardboard Mug Boxes', category: { slug: 'cosmetic-and-gift-cardboard-boxes', name: 'Cosmetic and Gift Cardboard Boxes' }, price: '0.20', merchant: true, published: false, images: [] },
  { id: 4024, slug: 'cardboard-peptide-boxes', title: 'Cardboard Peptide Boxes', category: { slug: 'cardboard-boxes-by-functionality', name: 'Cardboard Boxes By Functionality' }, price: '0.20', merchant: false, published: false, images: [] },
];
