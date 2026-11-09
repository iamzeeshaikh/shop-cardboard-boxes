import type { Resource } from './types';
import { specTable } from '../../../lib/seo/blocks';

/** Articles written for a particular kind of business rather than a particular box. */

export const ecommerce: Resource = {
  slug: 'ecommerce-packaging-guide',
  title: 'Ecommerce Packaging Guide | Boxes, Costs & Unboxing',
  h1: 'Ecommerce Packaging Guide',
  description: 'Building an ecommerce packaging set-up: choosing a size ladder, controlling dimensional weight, packing bench speed and where branding is worth paying for.',
  summary: 'How to put together an ecommerce packaging set-up that survives the carrier, the packing bench and the finance review.',
  topic: 'By industry',
  updated: '2026-08-27',
  readingMinutes: 8,
  body: `
<p class="scb-lede">Ecommerce packaging has to satisfy three audiences that want different things. The carrier wants small and robust. The packing bench wants fast. The customer wants an experience. Most of the craft is in not letting one of them win outright.</p>

<h2>Start with a week of real orders</h2>
<p>Not the catalog — the orders. Export a week of shipments with dimensions and weights. Almost every range clusters far more tightly than the product list suggests, and the cluster is what your box ladder should serve.</p>
<p>Sort by largest single dimension, because that is what forces a box size. Then draw three or four cut lines so each box covers roughly a quarter of orders. <a href="/resources/cardboard-box-sizes-guide/">The sizes guide</a> works through this in more detail.</p>

<h2>Control dimensional weight before anything else</h2>
<p>Carriers bill on whichever is greater: actual weight, or volume divided by a fixed divisor. For most ecommerce parcels the volume figure wins, which means you are paying to ship air.</p>
<p>Two consequences follow. First, a tighter box is worth more than a cheaper box. Second, void fill is not free — every inch of clearance it needs is billed on every parcel that leaves.</p>

<h2>The packing bench is a real cost</h2>
<p>A few seconds per parcel does not sound like much until you multiply it by a year of volume. Three things move the number:</p>
<ul>
  <li><strong>Closure.</strong> A <a href="/product/cardboard-mailing-boxes/">self-seal mailer</a> closes in one motion. A taped carton needs a tape gun, a strip and a check.</li>
  <li><strong>Number of sizes.</strong> Every additional box size is a decision the packer has to make. Fewer sizes means faster and fewer wrong choices.</li>
  <li><strong>Void fill.</strong> Reaching for filler, judging how much, and stuffing it takes longer than dropping a product into a fitted insert.</li>
</ul>

<h2>Where branding earns its cost</h2>
<p>Printed outers are the most common place ecommerce brands overspend. The box is opened and recycled within a minute, and a printed one costs materially more than a plain one.</p>
<p>The spend goes further on things the customer actually experiences:</p>
${specTable('Branding spend, ranked by effect per dollar', ['Option', 'Relative cost', 'What the customer notices'], [
  ['Printed inner face of the lid', 'Low', 'The first thing seen on opening — high impact'],
  ['Branded tape on a plain box', 'Very low', 'Visible on arrival, replaces a plain tape you buy anyway'],
  ['Printed sleeve over a plain box', 'Low–medium', 'Full retail look, and versionable per season'],
  ['A card or insert in the box', 'Low', 'Read, kept more often than the box'],
  ['Fully printed outer', 'Highest', 'Seen briefly, then recycled'],
])}

<h2>Returns are packaging too</h2>
<p>If your category has meaningful returns, the box has to survive being opened and reclosed. A taped regular slotted carton does not — the customer cuts it open and then has nothing to seal it with. A mailer with a second adhesive strip, or a box with a separate lid, turns a support problem into a non-event.</p>

<h2>Subscription boxes are a different problem</h2>
<p>A subscription box is opened every month, photographed sometimes, and judged against the last one. That justifies a printed inner and a fitted insert in a way a one-off order does not. It also means the structure should stay fixed while the print varies — one dieline, versioned artwork, no retooling each cycle.</p>

<h2>A sensible starting set-up</h2>
<ol>
  <li>Three box sizes covering roughly a quarter of orders each, in 32 ECT single wall.</li>
  <li>One larger double wall size for the heavy tail.</li>
  <li>Fitted inserts for the two or three products that generate most of the damage claims.</li>
  <li>Branded tape rather than printed outers, unless unboxing is central to the brand.</li>
  <li>An annual volume commitment with staged delivery, so you get the volume price without the warehouse.</li>
</ol>
<p><a href="/product-category/cardboard-shipping-boxes/">The shipping collection</a> covers the boxes; <a href="/product-category/wholesale-cardboard-boxes/">wholesale ordering</a> covers the commitment.</p>`,
  faqs: [
    { q: 'How many box sizes does an ecommerce brand need?', a: 'Three or four covers most ranges. More than that and fragmented purchasing plus packer decision time usually cost more than the freight saving from a closer fit.' },
    { q: 'Are printed boxes worth it for ecommerce?', a: 'Rarely for the transit outer, which is recycled within a minute. Branded tape, a printed inner face or a card in the box deliver more noticed brand per dollar.' },
    { q: 'What board grade for a typical ecommerce parcel?', a: '32 ECT single wall for anything under about 20 lb on a parcel network. Move to double wall only for heavier orders or if boxes are stacked in storage before despatch.' },
    { q: 'How do I stop paying dimensional weight on empty space?', a: 'Right-size the boxes and replace loose fill with fitted inserts. Loose fill needs one to two inches of clearance per side, and you are billed for that volume on every parcel.' },
    { q: 'Should the box be resealable for returns?', a: 'If your category has meaningful returns, yes. A mailer with a second adhesive strip, or a box with a separate lid, removes a recurring support problem for a small unit cost.' },
    { q: 'Can I order a small quantity to test before committing?', a: 'Yes. Digitally printed boxes start at 100 units, which is enough to run a real test through your own packing bench and carrier before committing to a volume.' },
  ],
  faqHeading: 'Ecommerce packaging questions',
  shop: [
    { path: '/product-category/cardboard-shipping-boxes/', label: 'Shipping and mailing boxes' },
    { path: '/product/cardboard-mailing-boxes/', label: 'Self-seal mailers' },
    { path: '/product/custom-cardboard-shipping-boxes/', label: 'Custom shipping boxes' },
    { path: '/product-category/wholesale-cardboard-boxes/', label: 'Wholesale ordering' },
  ],
  next: [
    { path: '/resources/reduce-packaging-and-shipping-costs/', label: 'Reducing packaging costs' },
    { path: '/resources/how-to-choose-a-shipping-box/', label: 'Choosing a shipping box' },
    { path: '/resources/cardboard-box-sizes-guide/', label: 'Building a size ladder' },
  ],
};

export const foodGuide: Resource = {
  slug: 'food-packaging-box-guide',
  title: 'Food Packaging Box Guide | Grease, Heat, Cold & Coatings',
  h1: 'Food Packaging Boxes: Grease, Heat and Cold',
  description: 'How to specify food packaging boxes by what goes inside — grease barriers, ventilation for hot food, cold chain liners and food-safe inks.',
  summary: 'Specifying food packaging from what goes inside: barriers for grease, vents for steam, liners for the cold chain.',
  topic: 'By industry',
  updated: '2026-08-27',
  readingMinutes: 7,
  body: `
<p class="scb-lede">Food packaging is specified from the contents outwards. Three properties of the food decide almost the whole specification: how greasy it is, what temperature it is, and whether it needs to breathe.</p>

<h2>Grease and moisture</h2>
<p>Untreated board absorbs fat within minutes, and once it does the box weakens and looks unpleasant. Anything fried, buttery or oily needs a barrier.</p>
${specTable('Grease barrier options', ['Barrier', 'Resists', 'Recycles', 'Typical use'], [
  ['<strong>None (food-grade board)</strong>', 'Dry contact only', 'Yes', 'Bakery, confectionery, dry snacks, tea'],
  ['<strong>Water-based dispersion</strong>', 'Grease, light moisture', 'Yes, in most streams', 'Burgers, pastries, sandwich wedges'],
  ['<strong>Greaseproof liner</strong>', 'Grease', 'Yes — liner separates', 'Fried food, catering trays'],
  ['<strong>PE coating</strong>', 'Grease and liquid', 'Harder to recycle', 'Wet foods, salads, meal prep'],
])}
<div class="scb-callout"><p><strong>"Food safe" and "recyclable" pull against each other.</strong> The stronger the barrier, the harder the box is to recycle. Most operators end up with a coated box for wet lines and an uncoated one for dry, rather than one compromise box for everything.</p></div>

<h2>Temperature</h2>
<h3>Hot food</h3>
<p>Steam is the enemy. Trapped in a sealed box it condenses on the lid, drips back onto the food and softens both the food and the board. Vents solve it, and placement matters more than count: high on the side walls lets steam escape without letting heat dump straight out of the top.</p>
<p>See <a href="/product/cardboard-pizza-boxes/">pizza boxes</a>, <a href="/product/cardboard-burger-boxes/">burger boxes</a> and <a href="/product/cardboard-takeout-box/">takeout boxes</a>.</p>

<h3>Chilled and frozen</h3>
<p>The box has to hold temperature and resist the condensation that forms when a cold pack meets warm air. <a href="/product/cardboard-insulated-cold-boxes/">Insulated cold boxes</a> pair a moisture barrier with an insulating liner, and the coolant is sized to the route rather than to the box. Two to three days is the window most chilled subscription and direct-to-consumer food operates in.</p>

<h2>Ventilation for fresh produce</h2>
<p>Produce respires, and a sealed box accelerates spoilage. <a href="/product/cardboard-vegetable-packaging-boxes/">Vegetable boxes</a> and <a href="/product/cardboard-fruit-packaging-boxes/">fruit boxes</a> use die-cut vents and hand holes that double as airflow. Those cuts remove load-bearing board, so a ventilated produce box needs a higher grade than a plain box of the same size to stack the same.</p>

<h2>Food-safe inks and board</h2>
<p>Food-contact packaging is produced on food-grade board with food-safe inks. That should be stated on the quote rather than assumed, and it is worth keeping the specification on file — it is the document you will be asked for.</p>
<p>Where print is heavy and contact is direct, a common approach is to print the outside only and leave the food-contact surface unprinted, which removes the question entirely.</p>

<h2>Specifying by service type</h2>
<ul>
  <li><strong>Takeaway and delivery.</strong> Vented, stackable in a delivery bag, rigid enough for a moped. <a href="/product/cardboard-noodle-boxes/">Noodle boxes</a>, <a href="/product/cardboard-salad-boxes/">salad boxes</a>.</li>
  <li><strong>Bakery.</strong> Often no barrier needed, but nearly always a fitted insert so nothing tips. <a href="/product/cardboard-muffin-boxes/">Muffin boxes</a>, <a href="/product/cardboard-macaron-boxes/">macaron boxes</a>.</li>
  <li><strong>Catering.</strong> Sized around a portion count, with hand holes. <a href="/product/cardboard-catering-trays/">Catering trays</a>.</li>
  <li><strong>Grocery retail.</strong> Printed cartons where barrier requirements are usually minimal. <a href="/product/cardboard-coffee-packaging-boxes/">Coffee</a>, <a href="/product/cardboard-tea-packaging-boxes/">tea</a>.</li>
</ul>`,
  faqs: [
    { q: 'Which coating should I use for fried food?', a: 'A water-based dispersion coating handles most fried items and keeps the box recyclable in most streams. For heavily saturated items such as chips sitting in their own oil, a greaseproof liner performs better and separates cleanly.' },
    { q: 'Where should vents go on a hot food box?', a: 'High on the side walls rather than in the lid. That lets steam escape without dumping heat straight out of the top, and it keeps condensation off the food.' },
    { q: 'How long does an insulated box hold temperature?', a: 'A cold box with an appropriate coolant typically holds a chilled range through a two to three day window. Performance depends on coolant mass and ambient temperature, so the coolant is sized to your route.' },
    { q: 'Are your food boxes microwave or oven safe?', a: 'Plain uncoated board tolerates short microwave reheating. PE-coated board is not oven safe. If reheating in packaging is part of your service, say so at quote stage so a rated board is specified rather than assumed.' },
    { q: 'Can I print full color on food packaging?', a: 'Yes, with food-safe inks. On coated board the quality matches standard retail packaging. On uncoated kraft the colors sit back noticeably, which many bakery brands choose deliberately.' },
    { q: 'Do ventilated boxes stack as well as plain ones?', a: 'No. Every die cut removes load-bearing board, so a vented produce box needs a higher board grade than a plain box of the same size to reach the same stacking performance.' },
    { q: 'Are compostable food boxes available?', a: 'Uncoated food-grade board and water-based coatings are broadly compostable in industrial facilities. Home-compostable claims depend on the coating and the local scheme, so we describe what the material is rather than making a blanket claim.' },
  ],
  faqHeading: 'Food packaging questions',
  shop: [
    { path: '/product-category/food-related-cardboard-boxes/', label: 'All food packaging boxes' },
    { path: '/product/cardboard-pizza-boxes/', label: 'Pizza boxes' },
    { path: '/product/cardboard-bakery-boxes/', label: 'Bakery boxes' },
    { path: '/product/cardboard-insulated-cold-boxes/', label: 'Insulated cold boxes' },
  ],
  next: [
    { path: '/resources/recyclable-cardboard-packaging/', label: 'Recyclable cardboard packaging' },
    { path: '/resources/cardboard-packaging-materials/', label: 'Board materials compared' },
    { path: '/resources/retail-packaging-guide/', label: 'Retail packaging guide' },
  ],
};

export const retail: Resource = {
  slug: 'retail-packaging-guide',
  title: 'Retail Packaging Guide | Shelf Ready, Display & Compliance',
  h1: 'Retail and Shelf-Ready Packaging Guide',
  description: 'What retailers specify for shelf-ready packaging, how display units are built, and a realistic timeline for getting packaging approved before a launch.',
  summary: 'What a retailer actually specifies, how display units are built, and a realistic timeline from brief to shelf.',
  topic: 'By industry',
  updated: '2026-08-27',
  readingMinutes: 5,
  body: `
<p class="scb-lede">A retail pack has two audiences. The store buyer cares about fixture fit and how quickly staff can restock. The shopper decides in seconds from the aisle. Planning in the right order is what lets one pack satisfy both.</p>

<h2>Start with the fixture, not the artwork</h2>
<p>Most retail packaging problems are measurement problems that surface late. Before anyone opens a design file, collect the numbers of the place the product will sit.</p>
<ul>
  <li><strong>Shelf depth and the gap to the shelf above.</strong> These set the maximum case size and how tall a tray can stand.</li>
  <li><strong>Peg length and hook spacing</strong> for hanging products. They decide how many packs fit on one hook.</li>
  <li><strong>Counter footprint</strong> for a till-side unit. Space beside a register is small and shared.</li>
  <li><strong>Facings on the planogram.</strong> How many packs sit side by side tells you how wide each front panel really is to a shopper.</li>
  <li><strong>The pallet pattern</strong> the distribution center uses, so the cases tile without overhang.</li>
</ul>
<p>Ask the buyer for these early. If they cannot supply them, visit a store and measure the fixture yourself.</p>

<h2>Reading the retailer's spec sheet</h2>
<p>Large retailers usually issue a packaging specification. It is not a suggestion. A sample that misses it is rejected, and a rejection costs weeks.</p>
<p>The sheet normally fixes the units per case, the outer case size, how much of the case remains after opening, where the tear line runs, which area of the front may carry print, and where the barcode goes. Read it line by line with your supplier before a dieline is drawn.</p>
<p>The common format is a case that opens into a tray in one movement, which saves store labor. Our <a href="/product/cardboard-shelf-ready-packaging/">shelf-ready cardboard packaging cases</a> are built to a supplied spec sheet.</p>

<h2>Compliance details to plan for</h2>
${specTable('Compliance items on a retail pack', ['Item', 'Who supplies it', 'When to check it'], [
  ['<strong>Barcode</strong>', 'You, at the size and quiet zone the retailer asks for', 'Scan it on the printed proof'],
  ['<strong>Net quantity</strong>', 'You, on the main display panel', 'Artwork review'],
  ['<strong>Country of origin</strong>', 'You, where it applies', 'Artwork review'],
  ['<strong>Material or recycling claim</strong>', 'You, worded to match the actual board and finish', 'Before artwork sign-off'],
  ['<strong>Product warnings</strong>', 'You, following the rules for your product category', 'Artwork review'],
  ['<strong>Case markings</strong>', 'The retailer spec: item number, count, orientation', 'Structural sample'],
])}
<p>We place what you supply exactly where the spec says. The content itself is your responsibility, so have it checked before artwork starts rather than after the proof.</p>

<h2>Testing a display before rollout</h2>
<p>A display that fails in store is expensive to recall. These tests catch most failures with a single sample.</p>
<ol>
  <li><strong>Full load.</strong> Fill the unit with real stock and leave it for a few days. Watch for bowing shelves and leaning sides.</li>
  <li><strong>Partial load.</strong> Remove stock until about a third remains. Units that rely on the product for rigidity fold at this point.</li>
  <li><strong>Assembly.</strong> Hand a flat unit to someone who has never seen it. Time them and note every question they ask.</li>
  <li><strong>Transit.</strong> Ship a packed unit through the real route to a test address, then inspect corners and print.</li>
  <li><strong>Fixture fit.</strong> Put it on the actual shelf, hook or counter. Drawings do not show lips, brackets or price rails.</li>
  <li><strong>Scan.</strong> Scan every barcode on the printed sample with a handheld scanner.</li>
</ol>

<h2>Planning for the store team</h2>
<p>The people who put your product out are busy, and they have hundreds of other lines to handle. Packaging that is quick for them is packaging that gets put out properly.</p>
<p>Print the product name and case count on at least two sides of the outer case, so it can be found in a stockroom stack. Make the tear line obvious, with a printed arrow at the start. Keep assembly to a few folds, with no loose parts that can go missing.</p>
<p>Then ask one question at the sample stage: could a new staff member set this up without instructions? If not, simplify it before the run.</p>

<h2>Planning the print</h2>
<p>Shelf packs are read from a distance first. Plan the front panel around one product name and one reason to buy, readable from a few steps away.</p>
<p>The print method follows the quantity and the artwork. Digital print suits runs below about 500 units and test markets. From about 500 units, offset or flexo is usually cheaper per piece. Photographic artwork on corrugated generally needs a laminated printed sheet. Our <a href="/resources/custom-box-printing-methods/">guide to box printing methods</a> covers where each one fits.</p>

<h2>A planning calendar</h2>
${specTable('From brief to delivered stock', ['Stage', 'What happens', 'What to protect'], [
  ['<strong>Weeks 1–2</strong>', 'Spec sheet in, dieline drawn, structural sample made', 'Fixture measurements'],
  ['<strong>Week 3</strong>', 'Sample tested on the fixture and approved', 'Partial-load and assembly tests'],
  ['<strong>Weeks 3–4</strong>', 'Artwork built to the approved dieline', 'Compliance content'],
  ['<strong>Week 5</strong>', 'Printed proof checked and signed off', 'Color and barcode scan'],
  ['<strong>Weeks 6–7</strong>', 'Production and delivery', '7–10 business days after approval'],
])}
<p>That is about seven weeks with no round trips. For a first launch with a new retailer, plan nine. There is almost always one round trip, usually at the structural sample.</p>

<h2>Versioning across a range</h2>
<p>Keep the structure fixed and vary the print. One dieline means one tooling cost and one structural approval, with only artwork changing per variant.</p>
<p>Seasonal and limited editions follow the same rule. Plan them as a print change on an approved structure and they skip the slowest stages of the calendar.</p>
<p>Where the product carries its own branding, a plain carton with <a href="/product/cardboard-sleeve-packaging/">printed cardboard sleeve packaging</a> is cheaper still, because only the sleeve changes between versions.</p>`,
  faqs: [
    { q: 'What should I measure before designing retail packaging?', a: 'The shelf depth and the gap to the shelf above, peg length for hanging items, the counter space for till-side units, the number of facings on the planogram and the pallet pattern. Those numbers set the size limits before any artwork starts.' },
    { q: 'How do I test a counter display before a rollout?', a: 'Load one sample fully, then remove stock until about a third remains and check it still stands. Have someone unfamiliar with it assemble it, ship one through the real route and put it on the actual fixture.' },
    { q: 'Who is responsible for barcodes and compliance text?', a: 'The brand owner. The packaging supplier places the content where the retailer spec requires, but the barcode, net quantity, claims and any warnings should be checked before artwork begins.' },
    { q: 'How far ahead should I start a retail packaging project?', a: 'Around seven weeks from brief to delivered stock with no round trips, so plan nine for a first launch with a new retailer. The structural approval and the printed proof are the two stages worth protecting.' },
    { q: 'Which print method suits a test market?', a: 'Digital print, for runs below about 500 units. It needs no plates, so a small trial batch stays affordable. Move to offset or flexo once volumes pass about 500 units.' },
    { q: 'How do I keep costs down across a product range?', a: 'Approve one structure and change only the print between variants. That avoids new tooling and repeat structural approvals, and seasonal versions become a print change rather than a new project.' },
  ],
  faqHeading: 'Retail packaging questions',
  shop: [
    { path: '/product-category/retail-and-display-packaging/', label: 'Retail and display packaging' },
    { path: '/product/cardboard-shelf-ready-packaging/', label: 'Shelf ready packaging' },
    { path: '/product/cardboard-counter-display-units/', label: 'Counter display units' },
    { path: '/product/cardboard-boxes-with-window/', label: 'Window boxes' },
  ],
  next: [
    { path: '/resources/custom-box-printing-methods/', label: 'Printing methods compared' },
    { path: '/resources/cardboard-boxes-with-lids-guide/', label: 'Lid and closure styles' },
    { path: '/resources/box-styles-explained/', label: 'Box styles explained' },
  ],
};

export const recyclable: Resource = {
  slug: 'recyclable-cardboard-packaging',
  title: 'Recyclable Cardboard Packaging | What the Claims Mean',
  h1: 'Recyclable and Recycled Cardboard Packaging',
  description: 'What recyclable, recycled, compostable and biodegradable actually mean on packaging, which coatings break recyclability, and how to specify honestly.',
  summary: 'What the four common claims actually mean, which coatings break recyclability, and how to specify without overclaiming.',
  topic: 'Sustainability',
  updated: '2026-08-27',
  readingMinutes: 6,
  body: `
<p class="scb-lede">Four words get used interchangeably on packaging and mean four different things. Getting them right matters commercially as well as ethically, because overclaiming is increasingly something regulators and customers check.</p>

<h2>The four claims</h2>
<h3>Recyclable</h3>
<p>The material can be reprocessed <em>in the systems that actually exist where the customer lives</em>. Plain corrugated board is genuinely recyclable almost everywhere — it is one of the most recovered materials in use. Add a plastic film and that stops being straightforwardly true.</p>

<h3>Recycled</h3>
<p>A claim about what the board is made from, not what happens to it afterwards. A board can be 100% recycled and still be difficult to recycle again if it is laminated. The two claims are independent, and packaging often carries one while implying the other.</p>

<h3>Biodegradable</h3>
<p>Almost meaningless without a timeframe and conditions. Nearly everything biodegrades eventually. Unless the claim names a standard and a timescale, treat it as marketing.</p>

<h3>Compostable</h3>
<p>Specific and testable, but only against a named standard. Industrial composting reaches temperatures a home compost heap does not, so "industrially compostable" and "home compostable" are different claims and only one of them is easy to meet.</p>

<h2>How a used box becomes a new one</h2>
<p>Corrugated recycling is a simple process, and knowing it explains which finishes cause trouble.</p>
<p>Collected boxes are baled and sent to a paper mill. There they are mixed with water and broken down into a pulp of loose fibers. Screens and cleaners pull out what is not fiber: tape, staples, labels and plastic film. The cleaned fiber is then formed into new liner and fluting.</p>
<p>Anything that will not separate from the fiber in water is a problem. A coating that dissolves or breaks up is fine. A plastic film bonded to the surface is not, because it comes out in sheets and takes good fiber with it.</p>
<p>Fibers also shorten a little each time they are recycled. That is why fresh fiber keeps entering the system, and why recycled board can look slightly different from virgin board.</p>

<h2>What breaks recyclability</h2>
${specTable('Coatings and finishes against paper recycling', ['Finish', 'Effect on recycling', 'Alternative'], [
  ['<strong>Uncoated board</strong>', 'No effect — fully recyclable', '—'],
  ['<strong>Water-based varnish</strong>', 'No meaningful effect', '—'],
  ['<strong>Water-based dispersion coating</strong>', 'Accepted in most streams', '—'],
  ['<strong>Matte / gloss lamination</strong>', 'Film must separate; often rejected', 'Matte varnish'],
  ['<strong>Soft touch film</strong>', 'Same problem, harder to separate', 'Uncoated textured board'],
  ['<strong>PE coating</strong>', 'Significantly reduces recyclability', 'Dispersion coating where the food allows'],
  ['<strong>Foil stamping</strong>', 'Small areas tolerated; large areas not', 'Metallic ink or metallized board'],
  ['<strong>Plastic windows</strong>', 'Should be removable by the consumer', 'Open die-cut aperture'],
])}

<h2>Design choices that keep a box in the paper stream</h2>
<ul>
  <li><strong>Water-based inks</strong> instead of solvent inks. They print well on kraft and white board.</li>
  <li><strong>Paper tape</strong> instead of plastic tape. Plastic tape is screened out at the mill, but paper tape simply pulps with the box.</li>
  <li><strong>A corrugated insert</strong> instead of foam. The whole package then goes in one bin.</li>
  <li><strong>An open cutout</strong> instead of a film window, where the product can be shown without a cover.</li>
  <li><strong>Removable extras.</strong> Ribbons, magnets and metal fittings should come off by hand, and the box should say so.</li>
  <li><strong>One material where possible.</strong> Every extra material is one more thing a customer has to separate.</li>
</ul>

<h2>Specifying honestly</h2>
<ul>
  <li><strong>Say what the material is</strong> rather than making a blanket environmental claim. "Uncoated recycled kraft board" is checkable; "eco-friendly" is not.</li>
  <li><strong>If you laminate, do not print "fully recyclable".</strong> It is the single most common overclaim in packaging.</li>
  <li><strong>Name the standard for compostable claims,</strong> and say whether it is industrial or home.</li>
  <li><strong>Right-sizing is a sustainability lever too,</strong> and an unglamorous one. Less board, less void fill, fewer vehicles. It usually beats a material swap on measured impact.</li>
</ul>
<div class="scb-callout"><p><strong>The trade-off worth naming out loud:</strong> the coatings that make food packaging work are the same ones that make it hard to recycle. Choosing an uncoated box for a greasy product is not a sustainability win if it fails and the order is remade.</p></div>

<h2>Check a claim before it goes on the box</h2>
<p>In the US, the Federal Trade Commission's Green Guides explain how environmental marketing claims should be qualified. A short internal check keeps your wording on the right side of them.</p>
<ol>
  <li><strong>List every component.</strong> Board, ink, coating, window, tape, insert, ribbon and any magnets.</li>
  <li><strong>Check each one against the paper stream.</strong> Mark anything that will not pulp with the board.</li>
  <li><strong>Write the claim to match the result.</strong> If every part pulps, "recyclable" is fair. If one part does not, qualify the claim.</li>
  <li><strong>Tell the customer what to remove.</strong> "Remove the window film before recycling" is honest and useful.</li>
  <li><strong>Keep the paperwork.</strong> Hold the supplier's material details on file in case a customer or retailer asks.</li>
</ol>

<h2>Recycled board and box strength</h2>
<p>Recycled board is graded the same way as virgin board. A recycled single wall box still reaches 32–40 ECT and carries packed weights up to about 30 lb. Double wall at 48 ECT covers about 30–65 lb.</p>
<p>The difference shows on the surface. Recycled liners are usually darker and slightly less smooth, which affects fine print and pale colors more than bold artwork.</p>
<p>If the print matters, a white outer liner over a recycled core keeps most of the recycled content and gives a cleaner face.</p>

<h2>Food boxes and recycling</h2>
<p>Food packaging is where recyclability gets hardest. Grease and moisture soak into plain board, and soiled board is often rejected by recycling programs.</p>
<p>Start with the food, not the claim. Dry goods such as cookies, tea or cereal travel well in uncoated board, and the box stays easy to recycle. Oily or wet foods need a barrier. A water-based dispersion coating is the first option to test. A plastic coating is the last.</p>
<p>Be careful with wording on any box that touches food. "Recyclable when clean and dry" is more honest than "recyclable" on a pizza box, because the soiled base often cannot be recycled.</p>

<h2>Reducing material without changing it</h2>
<p>The greenest board is the board you do not use. Three changes usually cut material before any swap is needed.</p>
<p>Size each box to its contents so there is less board and less fill. Drop a grade only where the journey allows it, such as single wall for light parcels instead of double wall by habit. Replace loose fill with a small corrugated insert, which recycles with the box.</p>
<p>Each of these also lowers freight cost, so the business case and the environmental case point the same way.</p>

<h2>What we can supply</h2>
<p>Our <a href="/product/cardboard-recycled-kraft-boxes/">uncoated recycled kraft cardboard boxes</a> use high recycled content with no coating. Compostable boxes use uncoated food-grade board and water-based coatings suitable for industrial composting.</p>
<p>Most of the standard corrugated range is recyclable as supplied, because plain board with water-based ink is the default rather than an upgrade. Orders start at 100 boxes, starting from $0.20 per box, and our design team will flag any finish that would weaken a recycling claim before you approve the artwork.</p>`,
  faqs: [
    { q: 'Is laminated packaging recyclable?', a: 'Usually not straightforwardly. The plastic film has to separate from the fiber, and many facilities reject laminated board. If recyclability is a firm requirement, a water-based matte varnish gives a similar restrained look and stays in the paper stream.' },
    { q: 'Does recycled board perform as well as virgin?', a: 'For strength, yes — modern recycled liners reach the same ECT grades. What changes is surface brightness and print sharpness. A recycled inner with a virgin outer liner is a common compromise.' },
    { q: 'What is the difference between compostable and biodegradable?', a: 'Compostable is testable against a named standard within a defined timeframe. Biodegradable without a standard or timeframe means very little, because nearly everything biodegrades eventually.' },
    { q: 'Can food packaging be both grease resistant and recyclable?', a: 'Often, with a water-based dispersion coating, which most paper streams accept. A PE coating gives stronger resistance and significantly reduces recyclability.' },
    { q: 'Are window boxes recyclable?', a: 'The board is. The film should be removable by the consumer, and a box designed for that is a better claim than one where the window is bonded. An open die-cut aperture avoids the question entirely where the product allows it.' },
    { q: 'What is the single biggest sustainability improvement available?', a: 'Usually right-sizing. Less board, less void fill and fewer vehicle movements typically beat a material substitution on measured impact, and it saves money at the same time.' },
  ],
  faqHeading: 'Sustainability questions',
  shop: [
    { path: '/product/cardboard-recycled-kraft-boxes/', label: 'Recycled kraft boxes' },
    { path: '/product/cardboard-eco-friendly-compostable-boxes/', label: 'Compostable boxes' },
    { path: '/product/brown-cardboard-boxes/', label: 'Brown kraft boxes' },
    { path: '/product/cardboard-recycled-kraft-boxes/', label: 'Recycled kraft boxes' },
  ],
  next: [
    { path: '/resources/cardboard-packaging-materials/', label: 'Board materials compared' },
    { path: '/resources/food-packaging-box-guide/', label: 'Food packaging guide' },
    { path: '/resources/reduce-packaging-and-shipping-costs/', label: 'Reducing packaging costs' },
  ],
};
