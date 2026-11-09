import type { LocationPage } from './types';
import { specTable } from '../../../lib/seo/blocks';

export const philadelphia: LocationPage = {
  slug: 'philadelphia', kind: 'city', name: 'Philadelphia', stateName: 'Pennsylvania', stateSlug: 'pennsylvania', region: 'Northeast',
  title: 'Cardboard Boxes in Philadelphia | Food Service & Pharma',
  description: 'Cardboard packaging for Philadelphia businesses — hoagie and sandwich boxes, pharmaceutical cartons, and packaging for a compact delivery footprint.',
  h1: 'Cardboard Boxes for Philadelphia',
  eyebrow: 'City',
  summary: 'Sandwich and food service packaging, pharmaceutical cartons, and a compact delivery footprint that rewards fit over strength.',
  lede: `<p>Philadelphia's food service packaging problem is a shape problem. A hoagie is long, soft-sided and greasy, and a square box serves none of those well. The city gets through a great deal of packaging built around exactly that geometry.</p>
<p>Past the lunch counter, the buyers change completely. Drug makers, hospital systems and universities all order boxes here, and so do bakeries selling pretzels by the flat. Many of those boxes end their trip on a rowhouse stoop.</p>`,
  layout: 'form-after-first-section',
  sections: [
    {
      h2: 'Hoagies, cheesesteaks and the long box',
      html: `<p>Sandwich formats are specified around length rather than volume, and that changes two things. The board has to resist bending along the long axis. The closure has to hold a lid with a lot of unsupported span in the middle.</p>
<p>A shallow clamshell with a center score handles both. A wedge box solves it another way, by making the long dimension part of the structure. <a href="/product/cardboard-sandwich-wedge-boxes/">Sandwich wedge boxes for long rolls</a> are the usual pick for delis that sell halves.</p>
<p>A cheesesteak is harder than a cold hoagie. It arrives hot, it steams, and the fat is still liquid. The barrier has to cope with all three for the length of a delivery ride.</p>
${specTable('Matching the barrier to the filling', ['Filling', 'Main threat', 'What works'], [
  ['<strong>Cold cuts and provolone</strong>', 'Oil from dressing', 'Water-based dispersion coating'],
  ['<strong>Cheesesteak with fried onions</strong>', 'Hot fat and steam', 'Greaseproof liner plus side vents'],
  ['<strong>Roast pork with greens</strong>', 'Juice pooling in the base', 'Coated board with a raised tray'],
  ['<strong>Breakfast rolls</strong>', 'Short dwell, light grease', 'Uncoated kraft is often enough'],
])}
<p>A dispersion coating keeps the box recyclable in most streams. A separate greaseproof liner outperforms it on heavily saturated items and lifts out cleanly before recycling.</p>`,
    },
    {
      h2: 'Soft pretzels and Italian Market pastry',
      html: `<p>The figure-eight soft pretzel is sold by the dozen and by the flat, often to offices and schools in the morning. Pretzels go stale fast and sweat if they are sealed warm. The box needs to breathe a little and stack flat on a car seat.</p>
<p>Along the Italian Market on 9th Street, the pastry trade asks for something else. Cannoli, sfogliatelle and cookie trays are bought for gatherings, carried by hand and opened in front of guests.</p>
<ul>
  <li><strong>Pretzel flats</strong> want a wide, low tray with a vented lid, so steam leaves and the crust stays soft rather than wet.</li>
  <li><strong>Filled pastry</strong> needs a lid tall enough to clear piped cream, with a window if the display is the sales pitch.</li>
  <li><strong>Cookie trays</strong> are heavy for their size, so the base needs a folded rim to stop it bowing when lifted by one end.</li>
  <li><strong>Holiday orders</strong> run in short, sharp peaks, which suits digital print runs from 100 boxes.</li>
</ul>
<p>For cream-filled items that must arrive upright, <a href="/product/cardboard-pastry-boxes/">pastry boxes with tall tuck lids</a> give the clearance without crushing the tops.</p>`,
    },
    {
      h2: 'Cartons for the pharmaceutical corridor',
      html: `<p>The drug and vaccine makers around the city need cartons that reproduce identically, batch after batch. Regulated text sits at a fixed size. The barcode must scan on the first try, and the spot ink must not drift between runs.</p>
<p>That rules out digital print on kraft for most of this work. Offset lithography on a consistent bleached board keeps a batch code crisp on the first carton and the last. A typical approval runs in this order:</p>
<ol>
  <li><strong>Lock the dieline</strong> against the blister card or bottle it has to hold, with tolerance for the filling line.</li>
  <li><strong>Proof the regulated panel</strong> at full size, checking minimum type height and barcode quiet zones.</li>
  <li><strong>Approve a press sheet</strong> for the spot ink, since a screen proof cannot confirm it.</li>
  <li><strong>File the approved version</strong> so each reorder runs from the same artwork and board.</li>
</ol>
<p>Why bleached board is chosen over recycled comes down to how ink sits on the surface. <a href="/resources/cardboard-packaging-materials/">Our guide comparing board materials</a> explains the difference.</p>`,
    },
    {
      h2: 'Hospitals and University City labs',
      html: `<p>Philadelphia has several large teaching hospitals and a dense cluster of research labs around Penn and Drexel. Their packaging is less about print and more about order and cleanliness.</p>
<p>Procedure kits, patient discharge packs and sample shipments all share one need. Each item has a fixed place, so a nurse or a lab tech sees at a glance that nothing is missing. A die-cut insert does that better than loose fill, and it does not shed fibers into a clean area.</p>
<p>Labeling carries as much weight as structure. A kit box printed with its contents list and a lot number on the end panel can be picked from a shelf without opening it. Plain white board takes that print cleanly and looks right in a clinical setting.</p>
<p>Fragile glassware and small instruments add shock to the list. A suspended inner box, or a fitted corrugated cradle, keeps them off the walls. <a href="/resources/packaging-fragile-products/">Packing fragile lab and medical items</a> covers the options in more depth.</p>`,
    },
    {
      h2: 'Diplomas, drawings and campus mail',
      html: `<p>With Penn, Temple, Drexel and a long list of smaller colleges, the city mails a lot of flat paper that must not bend. Diplomas, certificates and signed documents go out every spring, and a creased one is a complaint.</p>
<p>A rigid document mailer with a stiff back panel solves the flat items. Architecture and engineering firms, of which there are many in Center City, have the opposite problem: large drawings that should be rolled rather than folded. <a href="/product/cardboard-drawing-roll-tubes/">Drawing roll tubes with end caps</a> carry plans and prints without a single fold.</p>
<p>Both formats print well with a school crest or a firm's name. Short digital runs suit a single graduation season or one project handover.</p>`,
    },
    {
      h2: 'Rowhouse stoops and short, dense routes',
      html: `<p>Much of the city is rowhouses on narrow streets. Parcels are left on stoops, pushed through vestibule doors or stacked in a shared hallway. Routes are short, but each box is picked up and set down many times along the way.</p>
<p>Fit matters more than board grade here. A product that can move inside the box will move on every one of those handling events. A smaller box with an insert beats a bigger box with filler, and it costs less on the carrier bill as well.</p>
<p>Weather is the other factor. Humid summers soften board left outside, and winter brings slush on the steps. A single wall box with a moisture-resistant coating holds up on a stoop far better than an uncoated one. <a href="/resources/how-to-choose-a-shipping-box/">Choosing the right shipping box size</a> helps get the fit right first time.</p>`,
    },
  ],
  faqHeading: 'Philadelphia packaging questions',
  faqs: [
    { q: 'What packaging suits long sandwich formats?', a: 'A shallow clamshell with a center score, or a wedge box that makes the long dimension structural. The failure mode is bending along the long axis, not crushing.' },
    { q: 'Which grease barrier should a sandwich shop use?', a: 'A water-based dispersion coating for most items, since it resists fat and stays recyclable in most streams. For heavily saturated fillings such as cheesesteaks, a greaseproof liner performs better and separates cleanly.' },
    { q: 'Why offset printing for pharmaceutical cartons?', a: 'Consistency across batches. A mixed spot ink reproduces exactly and small regulated type stays sharp, while digital builds each shade from four process inks and can drift slightly between runs.' },
    { q: 'How should a bakery pack soft pretzels?', a: 'In a wide, low tray with a vented lid. Sealing warm pretzels traps steam and makes the crust wet, while a little airflow keeps them soft without going soggy.' },
    { q: 'Does a window panel weaken a pastry or sandwich box?', a: 'It removes load-bearing board from the face it sits on, so a windowed lid takes less top load than a plain one. On a box that is carried this rarely matters. On a box stacked in a display fridge, it does.' },
    { q: 'What is the minimum order?', a: '100 boxes. Digital printing carries no plate cost at that quantity, which makes a single shop or a single graduation run economic.' },
    { q: 'What lead time suits a restaurant group opening a new site?', a: 'Production is normally 7 to 10 business days after artwork approval, plus transit, and shipping is free anywhere in the US. Opening dates move and printing does not, so order the first run against a confirmed date with a week of contingency.' },
    { q: 'Can diplomas ship without bending?', a: 'Yes. A rigid document mailer with a stiff back panel keeps them flat, and oversize certificates or drawings can go in a roll tube instead.' },
  ],
  products: [
    { path: '/product/cardboard-sandwich-wedge-boxes/', note: 'Built for halved hoagies and long rolls, so Philadelphia delis can send lunch orders out without squashing the bread.', industry: 'Restaurants & takeout' },
    { path: '/product/cardboard-sandwich-boxes/', note: 'Grease-resistant clamshells for delis and cheesesteak shops packing hot, dripping sandwiches for pickup and delivery.', industry: 'Restaurants & takeout' },
    { path: '/product/cardboard-pastry-boxes/', note: 'Tall tuck lids that clear piped cannoli cream and sfogliatelle, for Italian Market bakeries boxing orders to go.', industry: 'Bakery & desserts' },
    { path: '/product/cardboard-cookie-packaging-boxes/', note: 'Cookie boxes for South Philly bakeries packing pignoli, rainbow cookies and tray assortments for holidays and weddings.', industry: 'Bakery & desserts' },
    { path: '/product/cardboard-snack-boxes/', note: 'Low vented boxes for soft pretzels and snack cakes that ship across Philadelphia by the dozen for offices and schools.', industry: 'Snacks & confectionery' },
    { path: '/product/cardboard-pill-packaging-boxes/', note: 'Offset-printed cartons on bleached board for pharmaceutical corridor firms needing clean, legible labeling on small runs.', industry: 'Health & wellness' },
    { path: '/product/cardboard-certificate-holders/', note: 'Stiff certificate holders for University City commencements, keeping diplomas flat and clean for graduates and families.', industry: 'Events & weddings' },
  ],
  shop: [
    { path: '/product/cardboard-sandwich-boxes/', label: 'Sandwich boxes' },
    { path: '/product/cardboard-sandwich-wedge-boxes/', label: 'Sandwich wedge boxes' },
    { path: '/product/cardboard-pill-packaging-boxes/', label: 'Pill packaging boxes' },
  ],
  guides: [
    { path: '/resources/food-packaging-box-guide/', label: 'Food packaging guide' },
    { path: '/resources/cardboard-packaging-materials/', label: 'Board materials compared' },
  ],
  cta: { heading: 'Quote a Philadelphia order', body: 'Send the product dimensions — long formats especially — and we will build the box around the shape.', label: 'Request a quote' },
};

export const sanAntonio: LocationPage = {
  slug: 'san-antonio', kind: 'city', name: 'San Antonio', stateName: 'Texas', stateSlug: 'texas', region: 'Southwest',
  title: 'Cardboard Boxes in San Antonio | Catering, Tourism & Volume',
  description: 'Cardboard packaging for San Antonio businesses — high-volume catering trays, tourism and gift retail boxes, and institutional food service ordering.',
  h1: 'Cardboard Boxes for San Antonio',
  eyebrow: 'City',
  summary: 'High-volume catering, tourism and gift retail, and packaging bought at institutional food service scale.',
  lede: `<p>San Antonio buys a lot of catering packaging, and catering packaging is judged on a different axis from restaurant packaging: portion count, stacking in a transport rack, and how fast a box can be assembled by someone who assembles two hundred of them.</p>
<p>The city's calendar shapes the rest. Tamale orders peak in December, Fiesta fills April, and visitors to the River Walk buy gifts all year. Military bases and a large medical district add steady institutional demand underneath.</p>`,
  layout: 'form-in-hero',
  facts: [
    { label: 'Minimum', value: '100 boxes' },
    { label: 'Volume breaks', value: '500 / 2.5k / 10k' },
    { label: 'Delivery', value: 'Free, US-wide' },
  ],
  sections: [
    {
      h2: 'Catering at volume',
      html: `<p>Three things separate catering packaging from restaurant packaging.</p>
<ul>
  <li><strong>Assembly speed.</strong> At two hundred boxes per event, seconds per box matter. A crash-lock base that pops open in one motion beats a box requiring four folds, and the unit cost difference is recovered quickly.</li>
  <li><strong>Stacking in a rack.</strong> Catering boxes are stacked in transport racks rather than carried individually, so the lid has to take the weight of everything above it without deflecting into the food.</li>
  <li><strong>Portion geometry.</strong> The box is sized around a portion count, and getting it wrong by one portion means either wasted space or a second box.</li>
</ul>
<p>Volume catering asks the box to hold weight and then stack while it is still warm. <a href="/product/cardboard-catering-trays/">Catering trays with reinforced bases</a> take that load without flexing through the middle.</p>
<p>Individually portioned service is a different structure, assembled fast and carried one per person. Boxed lunches for conferences and job sites use a fold-flat lid so a stack of them stays level on a folding table.</p>`,
    },
    {
      h2: 'Tamale season, by the dozen',
      html: `<p>Every December, families across the city order tamales by the dozen for Christmas and New Year. Kitchens that sell a few hundred in a normal month suddenly sell thousands, and the packaging has to keep up.</p>
<p>Tamales travel hot and wrapped in husks, so steam is the main problem. A sealed box turns the husks soggy and the masa sticky. A box with a small vent and a board that tolerates moisture keeps them firm for the drive home.</p>
${specTable('Sizing a tamale order box', ['Order', 'Box style', 'Why it works'], [
  ['<strong>Half dozen</strong>', 'Small tuck-top with vent', 'Fits one hand, keeps heat in'],
  ['<strong>One dozen</strong>', 'Shallow tray with lid', 'Tamales lie in two rows without stacking'],
  ['<strong>Several dozen</strong>', 'Handled carrier', 'Carried by one person to a family gathering'],
  ['<strong>Masa and fillings</strong>', 'Coated food box', 'Resists oil from red chile pork'],
])}
<p>Order before Thanksgiving to be safe. <a href="/product/cardboard-thermal-food-boxes/">Thermal food boxes that hold heat</a> suit shops that deliver across town in cool December evenings.</p>`,
    },
    {
      h2: 'Fiesta and the festival calendar',
      html: `<p>Fiesta San Antonio takes over the city in April, with parades, food booths and the tradition of collecting and trading Fiesta medals. Groups that make medals need small boxes to present and protect them. Food booths need trays that survive a crowd.</p>
<p>Because the date never moves, the timeline can be planned backward. Working from a fixed opening day:</p>
<ol>
  <li><strong>Eight weeks out:</strong> send sizes and quantities so the dieline is ready early.</li>
  <li><strong>Six weeks out:</strong> finalize artwork, including the year, which is the detail most often changed late.</li>
  <li><strong>Four weeks out:</strong> approve the proof and release production of 7 to 10 business days.</li>
  <li><strong>Two weeks out:</strong> receive stock, with free US shipping, and leave room for a reprint if anything is wrong.</li>
</ol>
<p>For medals, pins and small keepsakes, <a href="/product/cardboard-event-favor-boxes/">printed event favor boxes</a> hold the item upright and give the club name its own panel.</p>`,
    },
    {
      h2: 'River Walk and Alamo gift retail',
      html: `<p>Visitors to the Alamo and the River Walk buy souvenirs, candy and hot sauces, and most of it goes home in a suitcase. That rewards packaging that protects without bulk and survives being sat on.</p>
<p>A folding carton with a fitted insert weighs less and travels flatter than a rigid box. A rigid box reads as a better gift and holds its shape, but it costs more and cannot be flattened. The right answer depends on whether the box is the gift or simply carries it.</p>
<p>Small souvenirs are the easy win. A keychain or a magnet in a printed box looks like a finished gift rather than a loose trinket. <a href="/product/cardboard-keychain-boxes/">Keychain boxes with die-cut slots</a> hold the item in place so it does not rattle in the bag.</p>`,
    },
    {
      h2: 'Bases, graduations and the medical district',
      html: `<p>Joint Base San Antonio brings a steady flow of trainees, families and contractors. Basic training graduations at Lackland draw visitors every week, and families often buy gifts and care packages around them. Those orders favor sturdy, printable boxes that can be shipped on to another base.</p>
<p>The South Texas Medical Center adds another kind of buyer. Hospitals, clinics and research groups order first aid kits, supply packs and patient take-home boxes on annual contracts rather than ad hoc.</p>
<p>That suits scheduled call-off delivery: commit to the annual quantity for the volume price, take delivery to a schedule, and avoid storing a year of stock. <a href="/product-category/wholesale-cardboard-boxes/">Wholesale cardboard box ordering terms</a> set out how the breaks work.</p>`,
    },
    {
      h2: 'Panaderias and pan dulce',
      html: `<p>The city has panaderias in almost every neighborhood, selling conchas, empanadas and cookies by the tray. Customers pick their own pastries with tongs, and the shop boxes them at the counter in seconds.</p>
<p>That workflow favors a box that is already folded or folds in one movement, with a lid that closes over a domed concha without flattening its sugar topping. For weddings, quinceaneras and office orders, the same shops sell full trays, which need a stiffer base because a loaded tray is carried by two corners.</p>
<p>A shop name printed on the lid turns every box that leaves the counter into a small advertisement. Digital print from 100 boxes keeps that affordable for a single bakery. A kraft board with one ink often looks more at home on a traditional counter than a glossy white box.</p>`,
    },
    {
      h2: 'Heat on the loading dock',
      html: `<p>South Texas summers are long and hot. Boxes stored in a trailer or an uncooled back room can sit well above indoor temperature for weeks. Hot-melt glue softens, and a lid that fit in March can pop open in August.</p>
<p>Two changes help. A mechanical lock, such as a crash-lock base or a tuck with a locking tab, does not rely on glue at all. Storing flat stock off the floor and away from dock doors keeps the board dry during summer storms. <a href="/resources/food-packaging-box-guide/">The food packaging box guide</a> covers which closures suit hot food.</p>`,
    },
  ],
  faqHeading: 'San Antonio packaging questions',
  faqs: [
    { q: 'Is a crash-lock base worth the extra cost for catering?', a: 'At catering volumes, usually yes. It opens into shape with one movement instead of four folds, and across a few hundred boxes before service the time saved recovers the unit premium quickly.' },
    { q: 'How does a catering tray hold weight in a transport rack?', a: 'Through the corners, provided the lid does not deflect into the food below. A reinforced rim or a double-thickness edge carries the tray above without pressing on the contents.' },
    { q: 'What box keeps tamales from going soggy?', a: 'One with a small vent and a moisture-tolerant board. A fully sealed box traps steam, which softens the husks and makes the masa sticky before it reaches the table.' },
    { q: 'When should Fiesta packaging be ordered?', a: 'About eight weeks ahead. That leaves time for artwork, proofing and 7 to 10 business days of production, with a margin for a reprint before the April date.' },
    { q: 'Can institutional contracts be priced annually and delivered monthly?', a: 'Yes. The annual quantity sets the unit price and deliveries follow an agreed schedule, so a hospital or base supplier does not have to store a full year of boxes.' },
    { q: 'What gift packaging survives being packed in a suitcase?', a: 'A folding carton with a fitted insert, or a rigid box if the budget allows. Both hold their shape between clothing, while thin sleeves arrive creased.' },
    { q: 'Can a venue or event name be added to a standard box?', a: 'Yes. When the structure stays the same, a name is an artwork change rather than a tooling change, and digital print keeps an order at the 100-box minimum (MOQ) economic.' },
    { q: 'How are boxes shipped to San Antonio?', a: 'Free anywhere in the US. Quotes usually come back within one business day, and prices start from $0.20 per box depending on size, board, print and quantity.' },
  ],
  products: [
    { path: '/product/lunch-cardboard-boxes/', note: 'Fold-flat lunch boxes for San Antonio caterers sending boxed meals to job sites, conferences and base events.', industry: 'Restaurants & takeout' },
    { path: '/product/cardboard-takeout-box/', note: 'Vented takeout boxes for tamales sold by the dozen in December, holding heat without steaming the husks soggy.', industry: 'Restaurants & takeout' },
    { path: '/product/cardboard-event-favor-boxes/', note: 'Small printed boxes for Fiesta medals, pins and party favors handed out during the city\'s April celebrations.', industry: 'Events & weddings' },
    { path: '/product/cardboard-invitation-boxes/', note: 'Boxed invitations for San Antonio weddings and quinceañeras, where the invite itself is part of the celebration.', industry: 'Events & weddings' },
    { path: '/product/cardboard-keychain-boxes/', note: 'Die-cut souvenir boxes for River Walk and Alamo gift shops selling keychains, magnets and small keepsakes.', industry: 'Gifts & souvenirs' },
    { path: '/product/cardboard-ornament-boxes/', note: 'Ornament boxes for San Antonio gift retailers selling mission and River Walk ornaments to holiday visitors.', industry: 'Gifts & souvenirs' },
    { path: '/product/cardboard-boxes-with-window/', note: 'Window boxes for panaderias showing off conchas, marranitos and pan dulce assortments sold to go.', industry: 'Bakery & desserts' },
  ],
  shop: [
    { path: '/product/cardboard-catering-trays/', label: 'Catering trays' },
    { path: '/product/lunch-cardboard-boxes/', label: 'Lunch boxes' },
    { path: '/product/cardboard-gift-boxes/', label: 'Gift boxes' },
  ],
  guides: [
    { path: '/resources/food-packaging-box-guide/', label: 'Food packaging guide' },
    { path: '/resources/box-styles-explained/', label: 'Box styles explained' },
  ],
  cta: { heading: 'Quote a San Antonio order', body: 'Tell us the portion count and the volume and we will size the box and the price around both.', label: 'Request pricing' },
};

export const sanDiego: LocationPage = {
  slug: 'san-diego', kind: 'city', name: 'San Diego', stateName: 'California', stateSlug: 'california', region: 'West',
  title: 'Cardboard Boxes in San Diego | Coffee, Biotech & Seafood',
  description: 'Cardboard packaging for San Diego businesses — coffee roaster mailers and gift boxes, biotech shipping, and seafood and cold chain boxes.',
  h1: 'Cardboard Boxes for San Diego',
  eyebrow: 'City',
  summary: 'Coffee roaster boxes, biotech shipping, and cold chain packaging for a coastal food trade.',
  lede: `<p>San Diego orders boxes for two trades that could hardly be more different. Its specialty coffee roasters treat the box as part of the brand. Its biotech labs treat the shipper as part of a protocol.</p>
<p>Around them sit a working harbor, avocado groves in the backcountry and factories just across the border. Each one brings its own packaging headache, and none of them is the same as Los Angeles.</p>`,
  layout: 'form-at-end',
  sections: [
    {
      h2: 'Roasters, subscriptions and the coffee gift box',
      html: `<p>San Diego has a busy specialty coffee scene, with small-batch roasters and cafes spread from North Park and Little Italy up to Encinitas and Oceanside. Many of them sell as much beans online and by subscription as they do over the counter, so the box does double duty as shipper and shelf face.</p>
<p>Roasted coffee is light but sensitive. The bag inside carries the freshness valve, and the carton around it has to keep that valve from being crushed while still fitting a mailbox slot or a retail shelf.</p>
${specTable('Coffee pack formats roasters ask about', ['Format', 'Typical contents', 'Build'], [
  ['<strong>Single-bag mailer</strong>', 'One 12 oz valve bag', 'E-flute mailer sized to the bag'],
  ['<strong>Subscription box</strong>', 'Two or three bags plus a card', 'Printed mailer with a folding divider'],
  ['<strong>Retail carton</strong>', 'One bag or a tin', 'Paperboard carton with a hang tab or flat base'],
  ['<strong>Holiday gift set</strong>', 'Beans, a mug and filters', 'Rigid lid box with a fitted insert'],
])}
<p>Oils in fresh roasts can mark uncoated paperboard, so a carton that touches the bag directly benefits from a light coating or an inner sleeve. Roasters who sell whole bean and ground in different bag sizes often keep one outer and change only the insert.</p>
<p>Plan the range early. Holding one mailer size across subscription tiers keeps flat stock simple and ordering predictable. <a href="/product/cardboard-coffee-packaging-boxes/">Printed coffee packaging boxes for roasters</a> cover mailers, retail cartons and gift sets.</p>`,
    },
    {
      h2: 'Torrey Pines and Sorrento Valley labs',
      html: `<p>The mesa around Torrey Pines and Sorrento Valley is packed with biotech, diagnostics and device companies. Their shipping specifications are written into validated procedures, and a box that changes without notice can mean paperwork.</p>
<p>The requirement we hear most is repeatability. Once a shipper passes testing, every later order has to match it. A repeat order usually works like this:</p>
<ol>
  <li><strong>We hold the approved dieline and board grade</strong> on file after the first validated run.</li>
  <li><strong>You reorder by reference,</strong> giving only the quantity and delivery address.</li>
  <li><strong>Any change is flagged before production,</strong> so your quality team decides whether it needs retesting.</li>
</ol>
<p>Diagnostic kits and small instruments often need a fitted cradle rather than loose fill, since particles are unwelcome in a lab. Cold-chain samples add a second layer: an insulated shipper inside a printed outer, with the coolant sized to the transit time rather than to a guess.</p>
<p>Clear labeling on the outer also matters, since receiving docks at hospitals and labs sort by what they can read without opening. <a href="/product/cardboard-medical-device-packaging/">Medical device packaging with fitted inserts</a> holds each part in a fixed place.</p>`,
    },
    {
      h2: 'Tuna, uni and the harbor trade',
      html: `<p>San Diego was once a major tuna port, and the harbor still lands local fish, spiny lobster and sea urchin. Much of the catch goes to restaurants in hours, not days, packed with ice.</p>
<p>That creates a specific kind of damage. Board fails from repeated wetting rather than one soaking.</p>
<ul>
  <li><strong>Melting ice</strong> pools in the base and wicks up the side walls.</li>
  <li><strong>Salt air</strong> keeps stored flat stock slightly damp near the waterfront.</li>
  <li><strong>Hosing down</strong> dock areas splashes the lower edges of stacked boxes.</li>
  <li><strong>Moving in and out of a cooler</strong> forms condensation on every trip.</li>
</ul>
<p>Wet-strength board with a coating, plus a liner or drain tray for the ice, handles all four. <a href="/product/cardboard-seafood-packaging-boxes/">Seafood boxes with moisture-resistant board</a> are built for that cycle.</p>`,
    },
    {
      h2: 'Cross-border manufacturing through Otay Mesa',
      html: `<p>Factories in Tijuana make medical devices, electronics and auto parts, and much of that output crosses into San Diego at Otay Mesa. Parts often move north for final assembly or distribution, and back again for rework.</p>
<p>Boxes on that route face something most do not: inspection. A carton may be opened, checked and resealed at the border. A box that only closes properly once, or depends on a tear strip, arrives looking tampered with.</p>
<p>A reusable closure and clear part labeling help the box survive the check. <a href="/product/cardboard-industrial-parts-packaging/">Industrial parts packaging with partitions</a> keeps components sorted even after a customs officer has looked inside.</p>`,
    },
    {
      h2: 'Avocados from the backcountry',
      html: `<p>North and east of the city, San Diego County grows a large share of the nation's avocados, along with citrus and nursery plants. Growers and packers ship fruit that bruises easily and keeps ripening in the box.</p>
<p>Fruit boxes need airflow, so ethylene and heat can escape, and they need to stack high on a pallet without the bottom layer crushing. Vent holes placed in line across stacked boxes keep the air moving. <a href="/product/cardboard-fruit-packaging-boxes/">Vented fruit packaging boxes for growers</a> are the usual starting point for farm stands and direct shippers.</p>
<p>Growers who sell gift boxes of avocados or citrus online need something different again: a smaller printed box with a molded tray, so each fruit sits apart and arrives without bruises after several days in transit.</p>`,
    },
    {
      h2: 'Golf clubs and surf gear in North County',
      html: `<p>Carlsbad and the towns around it are home to several of the best-known golf equipment makers, and North County has a long surf and skate trade. Both ship long, awkward products that are costly to replace.</p>
<p>Club heads, shafts and surfboard fins have one thing in common: a small part that takes all the damage when the box is dropped on its end. The fix is an end cap or insert that holds that part away from the box wall, not heavier board all over.</p>
<p>These brands also sell through pro shops and surf shops, where the box sits on display. A printed outer earns its cost there, while shipments to customers can go in a plainer shipper.</p>`,
    },
    {
      h2: 'Marine layer and coastal storage',
      html: `<p>The coast rarely gets very hot or cold, but May and June bring the marine layer, and humidity stays high near the water. Corrugated takes on moisture from the air and loses stacking strength as it does.</p>
<p>A box rated for dry conditions can sag in a garage in Ocean Beach or a unit near the harbor. Buying a grade with headroom, and keeping stock off concrete floors, matters more here than it would inland. <a href="/resources/corrugated-box-strength-guide/">The corrugated box strength guide</a> explains how humidity affects stacking ratings.</p>`,
    },
  ],
  faqHeading: 'San Diego packaging questions',
  faqs: [
    { q: 'What size mailer suits a 12 oz coffee bag?', a: 'Measure the filled bag lying flat, including the valve, then add a little clearance on each side. A mailer that pinches the valve can stop it venting and crease the bag.' },
    { q: 'Can one outer box serve several coffee subscription tiers?', a: 'Yes. Keep the outer size fixed and change the folding insert, so a one-bag and a three-bag order ship in the same printed mailer.' },
    { q: 'Can a lab reorder exactly the box it validated?', a: 'Yes. The approved dieline and board grade are kept on file, so a reorder needs only the quantity, and any proposed change is flagged before production.' },
    { q: 'What damages seafood boxes most?', a: 'Repeated wetting from ice melt, salt air and washdown. Each wet and dry cycle costs strength that does not come back, so wet-strength board and a coating are the baseline.' },
    { q: 'How do boxes survive a border inspection?', a: 'With a closure that can be opened and closed again cleanly, and labels that show what is inside. A box that only seals once looks tampered with after a check.' },
    { q: 'Why do fruit boxes have holes?', a: 'To let heat and ripening gas escape. Lining the vents up across a stacked pallet keeps air moving through every layer.' },
    { q: 'Can a coffee gift box be printed inside and out?', a: 'Yes, including the inside of the lid, which is the face people see when the gift is opened. Digital print suits runs from 100, and flexo or offset becomes cheaper from about 500.' },
  ],
  products: [
    { path: '/product/cardboard-supplement-boxes/', note: 'Printed supplement cartons for Sorrento Valley and Carlsbad wellness brands with room for detailed ingredient panels.', industry: 'Health & wellness' },
    { path: '/product/cardboard-vitamin-packaging-boxes/', note: 'Vitamin boxes for San Diego nutrition brands packing bottles and sachets for retail shelves and online orders.', industry: 'Health & wellness' },
    { path: '/product/cardboard-sushi-boxes/', note: 'Flat, lidded boxes for San Diego sushi bars packing tuna and uni orders to go without crushing the rolls.', industry: 'Restaurants & takeout' },
    { path: '/product/cardboard-minimalist-packaging-boxes/', note: 'Clean, simple boxes for North County surf and golf apparel brands shipping hats, rash guards and gloves.', industry: 'Apparel & footwear' },
    { path: '/product/cardboard-eco-friendly-compostable-boxes/', note: 'Compostable boxes for coastal surf brands whose customers expect packaging that matches their environmental values.', industry: 'Apparel & footwear' },
    { path: '/product/cardboard-soap-packaging/', note: 'Soap boxes for North County makers selling natural bars in beach shops, farmers markets and online.', industry: 'Beauty & cosmetics' },
    { path: '/product/cardboard-gable-boxes/', note: 'Handled gable boxes for San Diego taco shops and poke counters packing to-go orders for the beach.', industry: 'Restaurants & takeout' },
  ],
  shop: [
    { path: '/product/cardboard-coffee-packaging-boxes/', label: 'Coffee packaging' },
    { path: '/product/cardboard-insulated-cold-boxes/', label: 'Insulated cold boxes' },
    { path: '/product/cardboard-seafood-packaging-boxes/', label: 'Seafood packaging' },
  ],
  guides: [
    { path: '/resources/cardboard-box-inserts-guide/', label: 'Dividers and inserts' },
    { path: '/resources/packaging-fragile-products/', label: 'Packaging fragile products' },
  ],
  cta: { heading: 'Quote a San Diego order', body: 'Send the container dimensions and the pack count, or the protocol, and we will build to it.', label: 'Request a quote' },
};

export const dallas: LocationPage = {
  slug: 'dallas', kind: 'city', name: 'Dallas', stateName: 'Texas', stateSlug: 'texas', region: 'Southwest',
  title: 'Cardboard Boxes in Dallas | Retail Rollouts & Distribution',
  description: 'Cardboard packaging for Dallas businesses — retail display rollouts, corporate and promotional boxes, and distribution ordering at volume.',
  h1: 'Cardboard Boxes for Dallas',
  eyebrow: 'City',
  summary: 'Retail display rollouts, corporate and promotional packaging, and distribution ordering at real volume.',
  lede: `<p>Dallas has an unusual concentration of retail and consumer brand head offices, which means a lot of packaging here is specified centrally and rolled out to stores rather than bought for a single site. That changes the priorities entirely: consistency and lead time beat unit price.</p>
<p>The same offices run large gifting programs, and the city hosts buyers from across the country at its wholesale markets. Packaging here is often judged by people who buy packaging for a living.</p>`,
  layout: 'form-after-first-section',
  sections: [
    {
      h2: 'Rolling out display packaging',
      html: `<p>A rollout has failure modes a single order does not. The unit that works in a photograph collapses when a store associate builds it wrong. The shade that looked right on screen varies between production batches. The delivery that was fine to one warehouse becomes forty deliveries to forty receiving bays.</p>
<p>Three things reduce the risk:</p>
<ol>
  <li><strong>Approve a structural sample loaded to 30%,</strong> not empty. A unit that relies on the product for rigidity collapses exactly when it is working.</li>
  <li><strong>Approve a printed proof, not a digital one.</strong> The digital proof confirms placement; only a printed one confirms how the ink will look.</li>
  <li><strong>Ship flat and keep assembly to a few steps.</strong> Every extra fold is a chance for someone to build it differently.</li>
</ol>
<p>A floor display has to arrive flat, go up without tools and then hold its own weight for weeks under store lighting. <a href="/product/cardboard-pop-display-boxes/">POP display boxes for store rollouts</a> are engineered for that third part, which is where most fail.</p>`,
    },
    {
      h2: 'Why displays sag in week three',
      html: `<p>Corrugated creeps under sustained load. A unit strong enough to arrive intact can still lean after a few weeks of full shelves in a warm store. The grade must be chosen for the dwell time, not the truck ride.</p>
<p>At the register the constraint is footprint rather than height. A counter unit competes for a few square inches and is knocked by every customer who reaches past it. Retailers also cap the height so staff can see over it. A wider base and a lower center of gravity matter more there than extra board.</p>
<p>Keeping the whole rollout on one press run is the best way to keep every store matching. <a href="/product/cardboard-counter-display-units/">Counter display units sized for checkouts</a> are quoted for the full store count at once.</p>`,
    },
    {
      h2: 'Samples for Dallas Market Center buyers',
      html: `<p>The Dallas Market Center hosts wholesale markets for gifts, home decor, apparel and toys several times a year. Brands that exhibit there need packaging that sells to a store buyer, not just to a shopper.</p>
<ul>
  <li><strong>Line sheets and samples</strong> travel in presentation boxes that open cleanly on a booth table.</li>
  <li><strong>Retail-ready packs</strong> show buyers how the product will sit on their shelf.</li>
  <li><strong>Case packs</strong> prove the brand can ship to a store in sensible quantities.</li>
  <li><strong>Short digital runs</strong> let a brand test a new box at one market before committing.</li>
</ul>
<p>Market dates are fixed, so artwork should be approved with room for 7 to 10 business days of production and transit. <a href="/product/cardboard-presentation-boxes/">Presentation boxes for trade samples</a> give a booth a finished look at low quantities.</p>`,
    },
    {
      h2: 'Corporate gifting from head offices',
      html: `<p>Corporate gifting and employee kits are short runs on fixed dates, which suits digital printing: no plate cost at 100 units, and artwork that can change until late.</p>
<p>Onboarding kits hold the contents in a fixed arrangement so every new hire opens the same thing. Client gifts ask the same structure to look more expensive than it is, usually through a printed interior, a magnetic closure or a soft-touch finish.</p>
<p>Year-end gifting is the crunch point. Plan by early fall, since every office in the city wants its boxes in December. <a href="/product/cardboard-welcome-kit-boxes/">Welcome kit boxes with fitted inserts</a> handle both onboarding and client programs.</p>`,
    },
    {
      h2: 'Restaurant chains run from Dallas',
      html: `<p>A long list of restaurant brands keep their headquarters in the Dallas area, and their packaging is written once and used in hundreds of kitchens. A specification that is slightly wrong gets repeated everywhere.</p>
<p>Chain packaging is judged on things a single restaurant rarely thinks about. The box must fold the same way for a new hire on day one. It must fit a standard delivery bag and a drive-through window. The logo has to match the signage in every market.</p>
<p>The safest route is to test a box in a handful of units before approving it chain-wide. A small digital run for that pilot costs little, and changes made at that stage cost nothing at scale.</p>
<p>Once approved, the spec should be locked and ordered on a schedule. Chains that let each region buy its own boxes end up with slightly different versions in every market, which undoes the point of a central spec.</p>`,
    },
    {
      h2: 'State Fair season at Fair Park',
      html: `<p>Each fall the State Fair of Texas runs for weeks at Fair Park, and its fried food is famous in its own right. Concession stands serve huge volumes of greasy, hot food to people who eat while walking.</p>
<p>That calls for open trays and boats rather than closed boxes, with a grease-resistant coating and a folded edge that stays rigid in one hand. Stands that sell for weeks straight benefit from ordering one printed design in volume. Fall weather in North Texas can swing from hot afternoons to storms, so flat stock needs to be stored dry behind the stand rather than under the counter. <a href="/resources/food-packaging-box-guide/">Our food packaging box guide</a> covers coatings for fried food.</p>`,
    },
    {
      h2: 'Distribution volume and box ladders',
      html: `<p>At distribution quantities the real saving is structural. Most companies carry too many box sizes, and each one is bought in quantities too small to earn a good price. Consolidating the range lets each remaining size reach a better volume break.</p>
${specTable('A consolidated box ladder', ['Tier', 'Role', 'What it replaces'], [
  ['<strong>Small</strong>', 'Single items and accessories', 'Several near-identical small sizes'],
  ['<strong>Medium</strong>', 'Most common order', 'Two or three medium sizes with filler'],
  ['<strong>Large</strong>', 'Multi-item orders', 'Oversize boxes used only occasionally'],
  ['<strong>Heavy</strong>', 'Dense or bulk goods', 'Double-boxing with two single wall boxes'],
])}
<p>Send a month of shipment dimensions and we will model the ladder rather than quote from a list. <a href="/product-category/wholesale-cardboard-boxes/">Wholesale cardboard box pricing breaks</a> show where the steps fall.</p>`,
    },
  ],
  faqHeading: 'Dallas packaging questions',
  faqs: [
    { q: 'How do I stop a display unit collapsing in store?', a: 'Approve a structural sample loaded to about 30% of capacity, and choose a grade for weeks of sustained load. Units that rely on the product for rigidity stand up full and fail half empty.' },
    { q: 'Should display units ship flat or assembled?', a: 'Flat, for anything at rollout volume, since freight costs far less and the units arrive square. Keep assembly to a few steps so store staff build them consistently.' },
    { q: 'How is print kept consistent across hundreds of stores?', a: 'By running the whole rollout at once on one process, with a spot ink rather than a four-process build. Splitting a rollout across production dates is the most common reason two stores look different.' },
    { q: 'Can deliveries go to individual store receiving bays?', a: 'Yes, though most rollouts go to a distribution center and are broken down there, which is cheaper. For direct store delivery, give us the addresses and receiving windows at quote stage.' },
    { q: 'What lead time does a multi-store rollout need?', a: 'Production of 7 to 10 business days, plus transit, plus time to approve a physical sample. The sample step decides whether a rollout is comfortable or rushed.' },
    { q: 'When should corporate year-end gifts be ordered?', a: 'By early fall. Artwork can change until late with digital print, but December demand is high everywhere, so a confirmed order in October leaves room for proofing.' },
    { q: 'What packaging works for Market Center samples?', a: 'Presentation boxes that open cleanly on a booth table, plus a retail-ready version showing how the product sits on a shelf. Short digital runs make testing a new design cheap.' },
  ],
  products: [
    { path: '/product/cardboard-hanging-display-packaging/', note: 'Peg-hook packaging for Dallas brands rolling small products into big-box and grocery stores across Texas.', industry: 'Retail stores' },
    { path: '/product/cardboard-display-window-boxes/', note: 'Window boxes let shoppers see the product on the shelf, useful for brands launching into Dallas-area retail chains.', industry: 'Retail stores' },
    { path: '/product/cardboard-presentation-boxes/', note: 'Clean-opening sample boxes for Dallas Market Center buyers, presenting a line the way it will sit in stores.', industry: 'Retail stores' },
    { path: '/product/cardboard-corporate-gift-packaging/', note: 'Client gift boxes with printed interiors for Dallas headquarters sending holiday and milestone gifts to partners.', industry: 'Corporate & promotional' },
    { path: '/product/cardboard-promotional-packaging-boxes/', note: 'Branded boxes for product launches and sales meetings run by the many companies based in Dallas.', industry: 'Corporate & promotional' },
    { path: '/product/cardboard-luxury-magnet-boxes/', note: 'Magnetic-closure boxes for executive gifts and awards, a reusable format recipients tend to keep on their desks.', industry: 'Corporate & promotional' },
    { path: '/product/cardboard-burger-boxes/', note: 'Clamshell burger boxes for restaurant chains headquartered in Dallas, printed consistently for every location they supply.', industry: 'Restaurants & takeout' },
  ],
  shop: [
    { path: '/product-category/retail-and-display-packaging/', label: 'Retail and display packaging' },
    { path: '/product/cardboard-welcome-kit-boxes/', label: 'Welcome kit boxes' },
    { path: '/product-category/wholesale-cardboard-boxes/', label: 'Wholesale ordering' },
  ],
  guides: [
    { path: '/resources/retail-packaging-guide/', label: 'Retail packaging guide' },
    { path: '/resources/custom-box-printing-methods/', label: 'Printing methods' },
  ],
  cta: { heading: 'Plan a Dallas rollout', body: 'Send the retailer specification and the store count. We will build the structure and price the delivery.', label: 'Start a rollout brief' },
};

export const austin: LocationPage = {
  slug: 'austin', kind: 'city', name: 'Austin', stateName: 'Texas', stateSlug: 'texas', region: 'Southwest',
  title: 'Cardboard Boxes in Austin | DTC Brands, Hardware & Food Trucks',
  description: 'Cardboard packaging for Austin businesses — direct-to-consumer subscription boxes, hardware and device packaging, and food truck and event boxes.',
  h1: 'Cardboard Boxes for Austin',
  eyebrow: 'City',
  summary: 'Subscription and direct-to-consumer boxes, hardware packaging, and short-run food and event work.',
  lede: `<p>Austin sends us a lot of first orders. Many come from direct-to-consumer brands ordering their first hundred boxes, and the advice at that stage is different from the advice at ten thousand.</p>
<p>The rest of the city's demand follows its calendar and its industries: launch kits in March, festival merch in the fall, device boxes for hardware startups and chip suppliers, and trays for food trailers all year.</p>`,
  layout: 'form-in-hero',
  sections: [
    {
      h2: 'A first run for a direct-to-consumer brand',
      html: `<p>Four things are worth knowing before a first order.</p>
<ol>
  <li><strong>Digital printing is the right process at 100 units.</strong> No plate cost, and the artwork can change for the second run without wasting anything.</li>
  <li><strong>Put the budget on the inside.</strong> A printed inner face costs less than a second outside finish and is what customers photograph.</li>
  <li><strong>Keep the structure simple.</strong> A mailer with a tuck-top does most of what a rigid box does, ships flat, and costs a fraction as much. Save rigid boxes for products above a price point where they are expected.</li>
  <li><strong>Do not commit to a year yet.</strong> Volume pricing is real, but a pallet of superseded boxes after a rebrand wipes out the saving.</li>
</ol>
<p>Sizing, dimensional weight and returns all interact. <a href="/resources/ecommerce-packaging-guide/">The ecommerce packaging guide</a> works through them together.</p>`,
    },
    {
      h2: 'Subscription boxes',
      html: `<p>A subscription box is opened every month and judged against the last one. That justifies a printed interior and a fitted insert in a way a one-off order does not.</p>
<p>The structural decision that saves the most money is keeping the box fixed and varying only the print. One dieline and one structural approval, and each cycle changes artwork rather than tooling. A fitted insert can also stay the same if the monthly items share a rough size, which keeps packing fast for a small team. <a href="/product/cardboard-sleeve-packaging/">Printed sleeves over a plain box</a> take that further, since a new sleeve costs far less than a new box.</p>`,
    },
    {
      h2: 'Hardware, chips and connected devices',
      html: `<p>Austin has a deep hardware base, from chip design and fabrication to consumer electronics startups. Their packaging must protect against shock rather than crush, and often it has to present well enough to be part of the product.</p>
<p>A die-cut corrugated insert holding the device off every wall does the protection. A printed interior does the presentation. Handling both in one box costs less than treating them separately.</p>
${specTable('Common device packaging choices', ['Product', 'Main risk', 'Typical build'], [
  ['<strong>Router or smart home hub</strong>', 'Corner drops', 'Folding carton with a corrugated cradle'],
  ['<strong>Dev board or sensor kit</strong>', 'Static and loose parts', 'Compartment insert with an anti-static bag'],
  ['<strong>Wearable or earbuds</strong>', 'Scuffing, theft at retail', 'Rigid box with a molded pulp or board tray'],
  ['<strong>Replacement parts</strong>', 'Mixed sizes', 'Plain mailer with a partitioned insert'],
])}
<p><a href="/product/cardboard-wifi-device-boxes/">Wi-Fi and smart device boxes</a> are a common starting point for connected hardware.</p>`,
    },
    {
      h2: 'SXSW launch and PR kits',
      html: `<p>Every March, South by Southwest brings brands, startups and press to the city at once. Plenty of companies time a launch for that week and send kits to journalists, investors and creators.</p>
<p>A good launch kit has a few traits in common:</p>
<ul>
  <li><strong>It opens in a clear order,</strong> so the story unfolds the way the brand intends.</li>
  <li><strong>It fits a hotel room or a venue table,</strong> not a warehouse shelf.</li>
  <li><strong>It survives a courier,</strong> because many kits are hand-delivered around downtown in a rush.</li>
  <li><strong>It is ready early,</strong> since the date is fixed and artwork approvals slip.</li>
</ul>
<p>Work back from the festival date and allow 7 to 10 business days of production plus transit. <a href="/product/cardboard-pr-kit-boxes/">PR kit boxes with custom inserts</a> hold a mix of items in a set sequence.</p>`,
    },
    {
      h2: 'Records, merch and the music calendar',
      html: `<p>The live music trade here runs on merch tables, and Austin City Limits Festival in the fall adds a surge of band and brand products. CDs, vinyl, posters and small goods all need packaging that ships to fans after a show.</p>
<p>Discs need snug sleeves and rigid mailers so they do not crack. Bundles of a record, a shirt and a print work best in a flat mailer with a printed inside panel, since fans often film the unboxing. <a href="/product/cardboard-cd-dvd-packaging-boxes/">CD and DVD packaging boxes</a> suit short runs for a single tour or release.</p>
<p>Posters and prints go in tubes or in rigid flat mailers, depending on whether the artist wants them rolled. Signed items deserve a stiff board on both sides.</p>`,
    },
    {
      h2: 'Natural food and wellness brands',
      html: `<p>Austin has a strong natural food and wellness scene, and many small brands here start at farmers markets before moving onto grocery shelves. Snacks, coffee, supplements and body care are the common categories.</p>
<p>The jump to grocery changes the packaging brief. A retailer wants a case that opens into a shelf tray, a barcode that scans and a unit carton that survives being stocked by staff in a hurry. Recycled and kraft board often suit these brands, because the look matches what the product promises.</p>
<p>It pays to design the retail carton and the shipping case together. A case sized to hold a round number of units, and to open cleanly on the shelf, keeps the store's stocking time low, which buyers notice. Brands that plan for this early avoid repacking their whole first grocery order by hand.</p>`,
    },
    {
      h2: 'Food trailers and barbecue',
      html: `<p>Austin food trailers serve from tight windows with little storage. Many trailers park in the same lot for years, while others move between food truck parks, festivals and events. Boxes must be compact when flat, quick to fold and able to handle grease and steam on short runs for pop-ups and events.</p>
<p>Barbecue adds weight. Brisket sold by the pound, with sides, pushes a thin clamshell past its limit. A water-based dispersion coating deals with the fat while staying recyclable, and vents high on the side walls stop steam from softening the box before it reaches the table. <a href="/product/cardboard-takeout-box/">Takeout boxes with grease-resistant coating</a> hold up to a full plate.</p>
<p>A trailer name printed on the lid costs little on a digital run and follows the food to offices and parks across town. Keep one size for mains and one for sides to save space in the window.</p>`,
    },
  ],
  faqHeading: 'Austin packaging questions',
  faqs: [
    { q: 'What should a brand order for its first packaging run?', a: '100 units, digitally printed, in a simple mailer structure with a printed inner face. It is economic, it looks far better than a plain box, and nothing is wasted when the artwork changes.' },
    { q: 'Is it worth committing to a year of boxes for the price?', a: 'If the design is settled, yes, and call-off delivery means you do not store them. If the design is still moving, no, since the saving rarely covers obsolete stock after a rebrand.' },
    { q: 'How does a subscription box stay cheap across monthly cycles?', a: 'By keeping one dieline and changing only the print, or by using a plain box with printed sleeves. Redesigning the structure each cycle is what makes subscription packaging expensive.' },
    { q: 'What does a hardware device need that a general box does not?', a: 'An insert built to the device outline, including any ports or protrusions, and a printed interior if unboxing is part of the product. The insert decides whether the device ever touches a wall.' },
    { q: 'Can packaging be produced for a launch during SXSW?', a: 'Yes, working back from the date through transit and 7 to 10 business days of production. Send dimensions before the artwork is final so the dieline can be made in parallel.' },
    { q: 'What box stops brisket from soaking through?', a: 'A coated board with a dispersion barrier, sized so the meat is not crammed against the lid. Side vents let steam out so the box stays firm.' },
    { q: 'Do you ship to Austin for free?', a: 'Yes, shipping is free anywhere in the US. Quotes usually come back within one business day, and design support is free.' },
  ],
  products: [
    { path: '/product/cardboard-sleeve-packaging/', note: 'Printed sleeves for subscription brands that change the artwork each month while keeping the same plain inner box.', industry: 'Subscriptions & ecommerce' },
    { path: '/product/cardboard-brand-story-packaging-boxes/', note: 'Printed-interior boxes for Austin direct-to-consumer brands that want a first order to explain who they are.', industry: 'Subscriptions & ecommerce' },
    { path: '/product/cardboard-wifi-device-boxes/', note: 'Cradled cartons for routers, sensors and smart home devices from Austin hardware startups shipping first production runs.', industry: 'Electronics & tech' },
    { path: '/product/cardboard-gadget-kit-boxes/', note: 'Compartment boxes for dev kits and maker bundles, keeping boards, cables and small parts separate in transit.', industry: 'Electronics & tech' },
    { path: '/product/cardboard-pr-kit-boxes/', note: 'Launch kits for brands timing a reveal to SXSW, sent to press and creators ahead of the festival crowds.', industry: 'Corporate & promotional' },
    { path: '/product/cardboard-cd-dvd-packaging-boxes/', note: 'Snug disc packaging for Austin bands and labels selling albums at shows, record stores and online.', industry: 'Music & entertainment' },
    { path: '/product/cardboard-tea-packaging-boxes/', note: 'Tea boxes for Austin natural food and wellness brands selling loose-leaf and herbal blends in grocery and online.', industry: 'Coffee & tea' },
  ],
  shop: [
    { path: '/product/cardboard-mailing-boxes/', label: 'Mailing boxes' },
    { path: '/product/cardboard-sleeve-packaging/', label: 'Printed sleeves' },
    { path: '/product/cardboard-computer-accessory-boxes/', label: 'Device packaging' },
  ],
  guides: [
    { path: '/resources/ecommerce-packaging-guide/', label: 'Ecommerce packaging guide' },
    { path: '/resources/custom-box-printing-methods/', label: 'Printing methods' },
  ],
  cta: { heading: 'Start an Austin first run', body: 'Tell us what you are shipping and roughly how many. We will keep the first order sensible.', label: 'Get started' },
};
