import type { Faq } from '../../lib/seo/util';

/**
 * Visible FAQ sections, with matching FAQPage schema, for recovered WordPress pages that
 * had none. Every answer restates something the page or the site already says. The
 * protected policy pages are never listed here.
 */
export const PAGE_FAQS: Record<string, { heading: string; faqs: Faq[] }> = {
  '/from-round-to-decorative-your-complete-guide-to-cardboard-box-options/': {
    heading: 'Questions about box options',
    faqs: [
      { q: 'What are round cardboard boxes used for?', a: 'Hat storage, gift packaging, craft supplies, keepsakes, food such as cakes and cookies, and wedding or event favors. The round shape spreads weight evenly and has no corners to crush.' },
      { q: 'How are round boxes measured?', a: 'By diameter and height. Measure the widest point of the item and its height, then allow a little clearance so it lifts out easily.' },
      { q: 'What is the difference between cardboard and chipboard?', a: 'Corrugated cardboard has a fluted layer between two liners, which makes it strong for its weight. Chipboard is a dense, flat recycled board used for lightweight cartons and the frame of rigid boxes.' },
      { q: 'Which boxes are best for moving?', a: 'Corrugated boxes in a few sizes: small ones for heavy items such as books, medium ones for kitchenware, and large ones for light, bulky items.' },
      { q: 'Should I buy boxes in bulk or one at a time?', a: 'Bulk is cheaper per box because setup costs are spread over the run. Our minimum order is 100 boxes, with prices starting from $0.20 per box.' },
      { q: 'How should I store boxes I am not using?', a: 'Flat, off the floor and somewhere dry. Damp is what weakens cardboard, so a garage floor or an outside wall is the worst place for spares.' },
    ],
  },
  '/key-features-of-using-corrugated-cardboard-in-modern-packaging-design/': {
    heading: 'Corrugated cardboard questions',
    faqs: [
      { q: 'What is corrugated cardboard?', a: 'Board made from a wavy fluted layer glued between flat liners. The flutes work like a row of arches, so it is strong and light at the same time.' },
      { q: 'What products are packed in corrugated boxes?', a: 'Food, electronics and household appliances, clothing and accessories, auto parts, construction products, and household chemicals and cosmetics.' },
      { q: 'Is corrugated cardboard eco-friendly?', a: 'It is widely recyclable and often made with recycled fiber. Keeping the box free of plastic windows and laminations makes it easier to recycle.' },
      { q: 'Can corrugated boxes be printed with a brand design?', a: 'Yes. They can be printed with logos and full artwork, and the shape, size and board thickness can all be customized.' },
      { q: 'Is corrugated strong enough for heavy items?', a: 'Yes, with the right grade. Double wall and triple wall corrugated are used for heavier and bulkier loads.' },
    ],
  },
  '/why-small-cardboard-boxes-are-essential-for-e-commerce-success/': {
    heading: 'Small box questions',
    faqs: [
      { q: 'What is dimensional weight?', a: 'A pricing method carriers use: length x width x height divided by a carrier factor. If that figure is higher than the actual weight, you pay for the dimensional weight.' },
      { q: 'How do small boxes lower shipping costs?', a: 'A box sized to the product has less empty space, so its dimensional weight is lower and the carrier charges less. It also needs less void fill.' },
      { q: 'Which products suit small boxes?', a: 'Jewelry and accessories, cosmetics and beauty products, electronics and tech accessories, and food and confectionery.' },
      { q: 'Do small boxes improve the unboxing experience?', a: 'Yes. A snug, printed small box feels deliberate and premium, which encourages repeat orders and reviews.' },
      { q: 'What is the smallest box you make?', a: 'Tiny cardboard boxes under 4 x 4 x 2 inches, for samples, jewelry and single cosmetics. Every size is made to order.' },
      { q: 'What is the minimum order for small boxes?', a: '100 boxes, with prices starting from $0.20 per box. The price per box falls as the quantity rises.' },
    ],
  },
  '/category/information/': {
    heading: 'About these articles',
    faqs: [
      { q: 'What do these articles cover?', a: 'Practical packaging topics: choosing box shapes and materials, how corrugated board works, and how small boxes cut ecommerce shipping costs.' },
      { q: 'Where can I find more detailed guides?', a: 'The packaging guides section covers box sizes, board strength, flute types, printing and shipping costs in more depth.' },
      { q: 'Can you help me choose the right box?', a: 'Yes. Send the product, the size and the quantity, and we reply with a recommendation and a quote, usually within one business day.' },
      { q: 'Do you sell the boxes described here?', a: 'Yes. Every box style in these articles is made to order in your size, starting from $0.20 per box with a minimum order (MOQ) of 100 boxes.' },
    ],
  },
  '/contact-us/': {
    heading: 'Before you get in touch',
    faqs: [
      { q: 'How quickly will I get a reply?', a: 'Quotes usually go out within one business day. Emails and form messages are answered as soon as possible during business hours.' },
      { q: 'What should I include in a quote request?', a: 'The box style, the inside dimensions, the quantity, any printing, and the delivery address. A photo or a link to a similar box helps too.' },
      { q: 'Is the consultation free?', a: 'Yes. Advice on size, board and printing is free, and there is no obligation to order.' },
      { q: 'What is the minimum order?', a: '100 boxes, with prices starting from $0.20 per box. The final price depends on size, board, printing and quantity.' },
      { q: 'How long does an order take?', a: 'Production takes 7 to 10 business days after you approve the proof, and shipping is free anywhere in the US.' },
      { q: 'Can I get help with the design?', a: 'Yes. Free design support is included with every order.' },
    ],
  },
  '/about-us/': {
    heading: 'About Shop Cardboard Boxes',
    faqs: [
      { q: 'What does Shop Cardboard Boxes make?', a: 'Custom cardboard boxes for shipping, storage, retail, food and gifting, made to order in the size you need.' },
      { q: 'Who do you work with?', a: 'Businesses of all sizes, from new startups to established companies, as well as individuals who need a custom box.' },
      { q: 'Do you offer eco-friendly packaging?', a: 'Yes. Recyclable board, recycled content and compostable options are available across the range.' },
      { q: 'Can boxes be made to a custom size?', a: 'Yes. Every box is cut to your dimensions, so a custom size costs the same to produce as a standard one.' },
      { q: 'Where do you ship?', a: 'Anywhere in the United States, with shipping included in the price.' },
      { q: 'What is the minimum order?', a: '100 boxes, with prices starting from $0.20 per box.' },
    ],
  },
};
