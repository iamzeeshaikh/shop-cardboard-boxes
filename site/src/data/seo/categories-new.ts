import type { CategoryContent } from './types';
import { specTable, linkRow, linkCards } from '../../lib/seo/blocks';

const HOME = { name: 'Home', path: '/' };
const SHOP = { name: 'All cardboard boxes', path: '/products/' };

/**
 * Three collections that did not exist on the WordPress site. Each was added because
 * Search Console showed real demand with no page holding it, and because a set of
 * products already in the catalog answers that demand. Color, corrugated, lidded
 * and size-specific collections were considered and rejected: an established product
 * page already ranks for each of those, and a new archive would have competed with it.
 */

export const shipping: CategoryContent = {
  path: '/product-category/cardboard-shipping-boxes/',
  title: 'Cardboard Shipping & Mailing Boxes | Bulk, Single or Custom',
  description: 'Cardboard shipping boxes, mailers and postal cartons for parcel and pallet freight. Single wall to triple wall, sold in bulk or as single boxes. Custom sizes.',
  crumbs: [HOME, SHOP, { name: 'Shipping and mailing boxes', path: '/product-category/cardboard-shipping-boxes/' }],
  authored: {
    h1: 'Cardboard Shipping and Mailing Boxes',
    eyebrow: 'Transit packaging',
    lede: 'Boxes chosen for the journey rather than the shelf — parcel mailers, postal cartons, palletized outers and heavy-duty crates, in board grades matched to the weight going inside.',
    facts: [
      { label: 'From', value: '$0.30 / piece' },
      { label: 'Minimum order', value: '100 boxes' },
      { label: 'Production', value: '7–10 business days' },
      { label: 'Shipping', value: 'Free across the US' },
    ],
    productIds: [2996, 2997, 2255, 2226, 2227, 2228, 3179, 2217, 2218, 2219, 2245, 3206, 3207, 3210, 3186, 3185, 2985, 3205, 3211, 2998],
  },
  intro: `<p class="scb-lede">A shipping box has one job and a short list of enemies: compression on a pallet, impact at a sorting hub, and a carrier's dimensional weight formula. Everything in this collection is specified against those three.</p>
<p>The range spans single boxes for occasional senders through to pallet boxes and heavy-duty crates. Board grade is chosen from the weight and the stack height, not from the price list.</p>`,
  quote: {
    heading: 'Get shipping box pricing',
    note: 'Give us the product weight, the box size and roughly how many you send a month. We will price the board grade that actually suits the route.',
    boxTypes: ['Parcel / ecommerce box', 'Mailer or postal box', 'Single shipping box', 'Palletized outer', 'Heavy-duty crate', 'Poster or tube'],
    buttonLabel: 'Request shipping box pricing',
  },
  sections: `
<section class="scb-section">
  <h2>Which shipping format fits your operation</h2>
  ${linkCards([
    { path: '/product/custom-cardboard-shipping-boxes/', title: 'Custom shipping boxes', blurb: 'Regular slotted cartons cut to your internal dimensions. The default for ecommerce fulfillment where box size drives freight cost.' },
    { path: '/product/cardboard-mailing-boxes/', title: 'Mailing boxes', blurb: 'Crash-lock and self-sealing formats that pack in one motion. Faster on a packing bench than a taped carton, and no tape cost.' },
    { path: '/product/single-cardboard-boxes/', title: 'Single boxes', blurb: 'Individual boxes for occasional senders and one-off shipments, rather than a pallet of one size you will never finish.' },
    { path: '/product/cardboard-postal-boxes/', title: 'Postal boxes', blurb: 'Sized against postal service dimension bands so a parcel stays in the cheaper rate rather than tipping into the next one.' },
    { path: '/product/cardboard-corrugated-pallet-boxes/', title: 'Pallet boxes', blurb: 'Large double and triple wall containers that sit on a standard pallet footprint for bulk and industrial freight.' },
    { path: '/product/cardboard-poster-shipping-tubes/', title: 'Poster tubes', blurb: 'Rigid tubes with end caps for rolled prints, plans and artwork, where a flat box would crease the contents.' },
  ])}
</section>

<section class="scb-section scb-tinted">
  <h2>Dimensional weight — the reason box size matters more than box price</h2>
  <p>Most carriers bill on whichever is greater: actual weight, or a volume figure derived from the box dimensions. A lightweight product in an oversized box is billed as though it were heavy. This is why trimming an inch off each dimension often saves more per year than negotiating the board price.</p>
  ${specTable('How box size affects a parcel rate', ['Box size', 'Volume', 'Billable weight at 139 divisor', 'Practical effect'], [
    ['12 × 10 × 8 in', '960 in³', '~6.9 lb', 'Billed as 7 lb even if it holds 2 lb of product'],
    ['10 × 8 × 6 in', '480 in³', '~3.5 lb', 'Halves the billable weight for the same contents'],
    ['8 × 6 × 4 in', '192 in³', '~1.4 lb', 'Actual weight usually wins — you pay for what you ship'],
  ])}
  <p>The lesson is not to use the smallest possible box; it is to use a box that fits. Our <a href="/resources/how-to-choose-a-shipping-box/">shipping box selection guide</a> works through fit, board grade and carrier bands together, and <a href="/resources/reduce-packaging-and-shipping-costs/">the cost reduction guide</a> covers where the remaining savings usually hide.</p>
</section>

<section class="scb-section">
  <h2>Board grade by weight</h2>
  <p>Two thirds of shipping enquiries arrive asking for "strong boxes". This is the shorter version of that conversation.</p>
  <ul>
    <li><strong>Under 20 lb, parcel network.</strong> 32 ECT <a href="/product/single-wall-cardboard-boxes/">single wall</a> is enough, and anything heavier is money spent on freight weight you do not need.</li>
    <li><strong>20–65 lb, or palletized.</strong> 48 ECT <a href="/product/double-wall-cardboard-boxes/">double wall</a>. Stacking is what breaks boxes on a pallet, and this is where the extra layer earns its cost.</li>
    <li><strong>Above 65 lb, or industrial.</strong> <a href="/product/triple-wall-corrugated-cardboard-boxes/">Triple wall</a> or a <a href="/product/cardboard-heavy-duty-shipping-crates/">heavy-duty crate</a>. At this weight the alternative is a timber crate, and corrugated is lighter and cheaper to dispose of.</li>
    <li><strong>Temperature controlled.</strong> <a href="/product/cardboard-insulated-cold-boxes/">Insulated cold boxes</a>, sized around the coolant as well as the product.</li>
  </ul>
  ${linkRow([
    { path: '/product-category/cardboard-boxes-by-material-strength/', label: 'All board strengths' },
    { path: '/product-category/wholesale-cardboard-boxes/', label: 'Bulk and wholesale ordering' },
    { path: '/resources/corrugated-box-strength-guide/', label: 'ECT and Mullen explained' },
    { path: '/resources/packaging-fragile-products/', label: 'Packaging fragile products' },
    { path: '/design-your-box/', label: 'Design your box' },
  ])}
</section>`,
  faqHeading: 'Shipping box questions',
  ctaHeading: 'Price a shipping box that fits',
  ctaBody: 'Send the product weight, the box size and roughly how many you send a month. We will price the board grade the route actually needs.',
  faqs: [
    { q: 'Can I buy shipping boxes as singles rather than in bulk?', a: 'Yes. Single boxes are available for one-off shipments and occasional senders. The per-unit price is higher than a bulk run, which is the trade-off for not holding stock you will not use.' },
    { q: 'What is the cheapest way to ship a light but bulky product?', a: 'Reduce the box, not the board. Because carriers bill on dimensional weight, shaving an inch off each dimension usually saves more than dropping a board grade — and dropping the grade risks damage costs that dwarf the saving.' },
    { q: 'Do you make boxes sized to a specific carrier rate band?', a: 'Yes. Tell us the carrier and the band you are aiming for and we will build the dieline so the external dimensions sit inside it, allowing for board thickness and any tape overlap.' },
    { q: 'Should shipping boxes be printed?', a: 'For most operations, no. A printed transit box costs more and is recycled within minutes of arrival. A plain box with a printed label or a branded tape gives most of the brand effect for a fraction of the cost. Retail-facing boxes are a different question.' },
    { q: 'What is the difference between an RSC and a mailer box?', a: 'A regular slotted carton has flaps that meet in the middle and needs tape. A mailer has a hinged lid and a tuck or crash-lock closure and needs none. Mailers pack faster and look better on arrival; RSCs are cheaper per unit and stronger for heavy loads.' },
    { q: 'Can boxes be delivered directly to a third-party fulfillment center?', a: 'Yes. Give us the receiving address, any booking reference and the pallet or carton labeling the site requires, and the shipment goes straight there.' },
    { q: 'How many boxes fit on a pallet?', a: 'Flat-packed, several hundred to a few thousand depending on size and board. We confirm the pallet count and shipment dimensions on every quote so you can plan receiving and storage before you order.' },
    { q: 'Do you supply void fill or tape as well?', a: 'Our range is the boxes themselves. Where a box is tight enough to need no void fill we will say so, because a fitted box plus an insert is usually cheaper than a loose box plus filler.' },
    { q: 'What lead time applies to shipping boxes?', a: 'Production and delivery run 7–10 business days. Plain unprinted stock in common sizes is the fastest; custom dielines and printed boxes sit at the longer end.' },
  ],
};

export const retailDisplay: CategoryContent = {
  path: '/product-category/retail-and-display-packaging/',
  title: 'Retail & Display Cardboard Packaging | Shelf Ready, Counter',
  description: 'Shelf-ready cases, counter display units, POP boxes, hanging packaging and window boxes in printed corrugated board. Built for retail listings and merchandising.',
  crumbs: [HOME, SHOP, { name: 'Retail and display packaging', path: '/product-category/retail-and-display-packaging/' }],
  authored: {
    h1: 'Retail and Display Cardboard Packaging',
    eyebrow: 'Point of sale',
    lede: 'Packaging that has to do two jobs at once: protect the product in transit, then become part of the fixture when the case is opened. Shelf-ready cases, counter units, hanging packs and window boxes.',
    facts: [
      { label: 'From', value: '$0.30 / piece' },
      { label: 'Minimum order', value: '100 units' },
      { label: 'Print', value: 'Litho, flexo or digital' },
      { label: 'Design', value: 'Dieline and artwork free' },
    ],
    productIds: [3217, 3218, 3220, 3222, 3223, 3204, 2246, 3202, 2286, 2276, 2984, 3130, 3216, 3164, 2241, 2988],
  },
  intro: `<p class="scb-lede">Printed corrugated packaging for products that sell from a shelf, a peg or a counter. Every format here ships flat, protects stock on the way to the store and then does a merchandising job once it is opened.</p>
<p>Orders start at 100 units, design support is free, and production takes 7–10 business days after artwork approval.</p>`,
  quote: {
    heading: 'Brief us on a retail rollout',
    note: 'Tell us the retailer, the shelf or counter dimensions and the case quantity. We will come back with a structure that fits the fixture.',
    boxTypes: ['Shelf-ready case', 'Counter display unit', 'POP display box', 'Hanging pack', 'Window box', 'Printed retail carton'],
    buttonLabel: 'Brief our retail team',
  },
  sections: `
<section class="scb-section scb-tinted">
  <h2>Shelf-ready cases</h2>
  <p>A shelf-ready case arrives at the store as a sealed transit carton. Staff tear along a perforated line, lift away the top and front, and slide the printed base straight onto the shelf. No unpacking unit by unit.</p>
  <p>The same carton protects stock on the truck and in the stockroom, so it needs real stacking strength as well as a clean printed face. We size the board to the case weight and the pallet height, then print the front panel the shopper sees.</p>
  <p>We build each case to the retailer's specification: units per case, outer size, tray height and tear-line position. Order <a href="/product/cardboard-shelf-ready-packaging/">shelf-ready cardboard packaging cases</a> in plain kraft or fully printed board.</p>
</section>

<section class="scb-section">
  <h2>Which display format to order</h2>
  ${specTable('Retail and display formats', ['Format', 'What it is for', 'Usual order size', 'Board'], [
    ['<strong>Counter display unit</strong>', 'Impulse lines beside the register', '250–5,000', 'E or B flute, printed'],
    ['<strong>POP display box</strong>', 'Promotions at aisle ends', '250–2,500', 'B flute, laminated print'],
    ['<strong>Hanging pack</strong>', 'Small items on peg hooks', '500+', 'Card with a reinforced hang slot'],
    ['<strong>Display tray</strong>', 'Stacked shelf stock that faces forward', '500+', 'B flute corrugated'],
    ['<strong>Window box</strong>', 'Products the shopper wants to see', '250+', 'Folding carton with a clear window'],
  ])}
  <p>Most counter units are bought for a promotional cycle of a few weeks. For something that must last a full season, ask for a heavier flute and a protective finish. Browse our <a href="/product/cardboard-counter-display-units/">printed cardboard counter display units</a> for till-side lines.</p>
</section>

<section class="scb-section">
  <h2>Ordering for a store rollout</h2>
  <p>Send the retailer's spec sheet, the product size and the store count. A quote usually comes back within one business day. Our team draws the dieline and sets up your artwork free, then sends a structural sample to check on the real fixture before the full run.</p>
  <p>Small brands ordering for a few local stores get the same service as national rollouts. Start with 100 units, check them on the shelf, and reorder the same structure with updated print when the line sells. Digital print suits those first short runs; from about 500 units, offset or flexo usually lowers the price per piece.</p>
  <p>Units ship flat with free US delivery and an assembly sheet for store staff. Before you brief us, our <a href="/resources/retail-packaging-guide/">retail packaging planning guide</a> lists what to measure and test.</p>
</section>`,
  faqHeading: 'Retail and display packaging questions',
  ctaHeading: 'Brief us on a retail rollout',
  ctaBody: 'Send the retailer specification, the fixture dimensions and the store count. We will build the structure and price the delivery.',
  faqs: [
    { q: 'What do I need to send for a shelf-ready quote?', a: 'The retailer specification if you have one, the product dimensions and the units per case. If there is no spec sheet yet, send the shelf depth and height and we will propose a case size.' },
    { q: 'What is the minimum order for display packaging?', a: 'One hundred units. Counter and POP units commonly run from 250 to a few thousand; shelf-ready cases usually run higher because they follow product volume.' },
    { q: 'Do display units arrive assembled?', a: 'No. They ship flat to save freight and come with a simple assembly sheet. Larger units can be supplied part-built so store staff have fewer steps.' },
    { q: 'Which print finish should I choose for a counter unit?', a: 'A laminated printed sheet for photographic artwork or an exact brand color. Direct print on the corrugated liner for bold flat colors and simple type, at a lower cost.' },
    { q: 'Can hanging packs carry a hang slot?', a: 'Yes. We die-cut a reinforced slot sized for standard peg hooks, so the pack hangs level and does not tear after repeated handling.' },
    { q: 'Can several products share one display structure?', a: 'Yes. We keep one approved dieline and print a different design for each variant, so you pay for one structure and one approval.' },
    { q: 'Do you print barcodes and compliance text?', a: 'We print exactly what you supply. Send the barcode at the size the retailer asks for, plus any required text, and we place it where the spec requires.' },
    { q: 'How long does a retail order take?', a: 'Production takes 7–10 business days after artwork approval, then shipping. Allow extra time for the structural sample on a first order.' },
  ],
};

export const wholesale: CategoryContent = {
  path: '/product-category/wholesale-cardboard-boxes/',
  title: 'Wholesale Cardboard Boxes in Bulk | Volume Pricing',
  description: 'Buy cardboard boxes wholesale from 100 units to full pallet quantities. Volume pricing, scheduled call-off deliveries, free design and US-wide shipping.',
  crumbs: [HOME, SHOP, { name: 'Wholesale and bulk', path: '/product-category/wholesale-cardboard-boxes/' }],
  authored: {
    h1: 'Wholesale Cardboard Boxes in Bulk',
    eyebrow: 'Volume ordering',
    lede: 'The commodity end of the catalog, priced for quantity: plain and printed corrugated boxes bought by the pallet, with scheduled deliveries for businesses that would rather not store six months of stock at once.',
    facts: [
      { label: 'From', value: '$0.30 / piece' },
      { label: 'Minimum order', value: '100 boxes' },
      { label: 'Volume breaks', value: '500 / 2.5k / 10k / 50k' },
      { label: 'Shipping', value: 'Free across the US' },
    ],
    productIds: [2227, 2226, 2228, 2217, 2218, 2219, 2238, 2236, 2233, 2221, 2242, 2997, 2990, 3210, 3206, 2998, 2231, 2234],
  },
  intro: `<p class="scb-lede">Buying cardboard in volume is mostly an exercise in not over-committing. The per-unit price keeps falling, the storage cost keeps rising, and somewhere between those two lines is the order you should actually place.</p>
<p>This collection groups the boxes that are bought by the pallet rather than by the piece, alongside the terms that apply to them: where the price breaks fall, how call-off delivery works, and what changes above ten thousand units.</p>`,
  quote: {
    heading: 'Request volume pricing',
    note: 'Tell us the box, the annual quantity and whether you want it in one delivery or called off across the year. Quotes come back with the breaks laid out.',
    boxTypes: ['Plain corrugated boxes', 'Printed shipping boxes', 'Mailers', 'Storage boxes', 'Pallet boxes', 'Mixed order'],
    buttonLabel: 'Request volume pricing',
  },
  sections: `
<section class="scb-section scb-tinted">
  <h2>Where the price breaks fall</h2>
  <p>Unit price falls in steps rather than smoothly, because the fixed costs — dieline, plates, machine setup — are spread across the run. The steps below are where the change is large enough to be worth planning around.</p>
  ${specTable('What changes at each volume', ['Quantity', 'What changes', 'Best suited to'], [
    ['<strong>100–499</strong>', 'Digital printing only; setup is a visible share of the price', 'Launches, samples, seasonal one-offs'],
    ['<strong>500–2,499</strong>', 'Offset and flexo become viable; plate cost starts to amortize', 'Small brands with steady sales'],
    ['<strong>2,500–9,999</strong>', 'Setup costs largely disappear into the run', 'Established ecommerce and food service'],
    ['<strong>10,000–49,999</strong>', 'Board is bought at mill rates; call-off scheduling available', 'Retail supply and multi-site operations'],
    ['<strong>50,000+</strong>', 'Dedicated production scheduling and stock holding', 'National distribution'],
  ])}
  <p>The largest single saving for most buyers is not the next volume break. It is fixing the box size so that fewer SKUs cover the same range — three well-chosen sizes usually beat seven that each get ordered in small quantities.</p>
</section>

<section class="scb-section">
  <h2>Ordering a year without storing a year</h2>
  <p>Committing to a volume and taking delivery in instalments gets you the volume price without the warehouse. You agree the annual quantity, we produce it, and it ships on a schedule you set — monthly, quarterly, or when you call it off.</p>
  <p>It suits seasonal businesses particularly well: a bakery ordering <a href="/product/cardboard-storage-boxes/">storage boxes</a> and food cartons in one commitment, taking a light delivery through summer and a heavy one before December, pays the annual rate on all of it.</p>
  <div class="scb-callout"><p><strong>Before committing to a year:</strong> confirm the artwork is final and the box size is settled. A stored pallet of boxes with last season's logo is the most common way a volume saving turns into a write-off.</p></div>
</section>

<section class="scb-section">
  <h2>What is bought in bulk most often</h2>
  <ul>
    <li><strong>Plain corrugated.</strong> <a href="/product/corrugated-cardboard-boxes/">Corrugated cardboard boxes</a> and <a href="/product/brown-cardboard-boxes/">brown kraft boxes</a> in two or three sizes cover the majority of transit needs and are the cheapest thing to hold in volume.</li>
    <li><strong>Unbranded stock.</strong> <a href="/product/blank-cardboard-boxes/">Blank boxes</a> for resellers and fulfillment operations that apply their own labels on despatch.</li>
    <li><strong>Size ladders.</strong> <a href="/product/small-cardboard-boxes/">Small</a>, <a href="/product/medium-cardboard-boxes/">medium</a> and <a href="/product/large-cardboard-boxes/">large</a> ordered together, which is usually cheaper than three separate orders across a year.</li>
    <li><strong>Pallet formats.</strong> <a href="/product/cardboard-corrugated-pallet-boxes/">Pallet boxes</a> and <a href="/product/cardboard-bulk-shipping-trays/">bulk shipping trays</a> for warehouse and industrial handling.</li>
  </ul>
  ${linkRow([
    { path: '/product-category/cardboard-shipping-boxes/', label: 'Shipping and mailing boxes' },
    { path: '/product-category/cardboard-boxes-by-material-strength/', label: 'Board strengths' },
    { path: '/resources/reduce-packaging-and-shipping-costs/', label: 'Reducing packaging costs' },
    { path: '/resources/cardboard-box-sizes-guide/', label: 'Choosing a size ladder' },
  ])}
</section>`,
  faqHeading: 'Wholesale and bulk ordering questions',
  ctaHeading: 'Get volume pricing',
  ctaBody: 'Tell us the box, the annual quantity and whether you want one delivery or a call-off schedule. The quote comes back with the breaks laid out.',
  faqs: [
    { q: 'What is the minimum wholesale order?', a: '100 boxes. That is genuinely the floor rather than a headline figure, though the per-unit price at 100 is materially higher than at 2,500 because setup costs are spread over fewer pieces.' },
    { q: 'Do I have to take the whole order at once?', a: 'No. Scheduled call-off delivery lets you commit to an annual quantity for the volume price and take it in instalments across the year. Storage stays with us until you need it.' },
    { q: 'Is there a discount for ordering several box types together?', a: 'Yes, where they share a board grade and can be produced in the same run. Combining three sizes of the same corrugated spec is usually cheaper than ordering them separately across a year.' },
    { q: 'How much does printing add at volume?', a: 'Proportionally less the more you order, because plate and setup costs are fixed. At 500 units printing is a visible share of the unit price; at 10,000 it is a small fraction of it.' },
    { q: 'Can you hold stock for us?', a: 'For scheduled call-off orders, yes. Ad-hoc storage outside an agreed schedule is not something we offer, because unallocated stock ties up production capacity.' },
    { q: 'What are the payment terms on a large order?', a: 'Terms are agreed per account. Larger and repeat orders are commonly structured as a deposit with the balance before despatch. Talk to us before ordering rather than after and we will set it up.' },
    { q: 'Do bulk prices include delivery?', a: 'Shipping across the United States is included. For multi-drop delivery to several sites, tell us the addresses at quote stage so the freight is priced correctly rather than adjusted afterwards.' },
    { q: 'Can we get a sample before a large commitment?', a: 'Yes, and on a large order you should. A plain structural sample confirms the fit; a printed sample confirms the color. Both are far cheaper than discovering a problem on a pallet of ten thousand.' },
    { q: 'What happens if we need to change the artwork mid-contract?', a: 'For unproduced quantities on a call-off schedule, artwork can be revised before the next production batch. Boxes already produced cannot be changed, which is why we recommend committing to shorter batches when a rebrand may be coming.' },
  ],
};
