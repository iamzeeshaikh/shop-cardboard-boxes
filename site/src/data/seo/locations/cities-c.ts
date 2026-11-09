import type { LocationPage } from './types';
import { specTable } from '../../../lib/seo/blocks';

export const jacksonville: LocationPage = {
  slug: 'jacksonville', kind: 'city', name: 'Jacksonville', stateName: 'Florida', stateSlug: 'florida', region: 'Southeast',
  title: 'Cardboard Boxes in Jacksonville | Port Freight & Navy Moves',
  description: 'Cardboard packaging for Jacksonville businesses — the Puerto Rico sea lane, I-95 and I-10 distribution, vehicle parts, Navy moves and storm season.',
  h1: 'Cardboard Boxes for Jacksonville',
  eyebrow: 'City',
  summary: 'Boxes for the Puerto Rico sea lane, I-95 and I-10 distribution, vehicle parts, Navy relocations and storm-season stocking.',
  lede: `<p>Jacksonville is where Interstate 95 meets the eastern end of Interstate 10, where CSX runs its railroad from, and where a great deal of the cargo bound for Puerto Rico goes to sea. Few cities put a single carton through so many different kinds of handling.</p>
<p>The packaging questions we get from here follow those routes. A box might ride a trailer to Richmond, a container ship to San Juan, or a moving truck to a new duty station. Each trip breaks a different part of it.</p>`,
  layout: 'form-after-first-section',
  sections: [
    {
      h2: 'Two interstates, two very different trips',
      html: `<p>Distribution centers on the Westside and Northside ship in two directions at once. North on I-95, a trailer reaches the Carolinas and Virginia in a day. West on I-10, the same trailer crosses the Panhandle toward Mobile and New Orleans, through some of the hottest, wettest road miles in the country.</p>
<p>The westbound load is the harder one. It spends longer in a closed trailer, it often picks up extra stops along the Gulf coast, and each stop means another forklift pass and a pallet that gets rebuilt by someone else.</p>
<p>Some of that freight never touches a highway at all. With CSX headquartered in the city, a number of warehouses here are rail-served, and a boxcar load takes hard jolts every time the train couples or brakes. Loads that ride the rails need voids filled and pallets strapped tight, or the cartons at the ends of the car take the damage.</p>
<p>That argues for designing the carton around the worst route rather than the average one. A box that survives the I-10 run will survive the I-95 run without a second specification. <a href="/resources/how-to-choose-a-shipping-box/">How to choose a shipping box</a> walks through matching board to the longest leg.</p>`,
    },
    {
      h2: 'Shipping on the Puerto Rico lane',
      html: `<p>Jacksonville is one of the main mainland gateways for Puerto Rico cargo, and a large share of it is consumer goods: appliances, furniture, grocery and retail stock. The trip is domestic, so there is no customs paperwork, but it is still a sea voyage in a steel box.</p>
<p>Two things happen on that voyage. The container heats in the sun at the terminal, then cools at sea, and the moisture sealed inside condenses on the cargo. At the far end, the load is often broken down and re-handled for island distribution before it reaches a store.</p>
<ol>
  <li><strong>Seal the moisture problem first.</strong> A coated outer or a liner protects the board where condensation drips from the container roof.</li>
  <li><strong>Specify for the second handling.</strong> Boxes re-stacked in San Juan need corner strength that survives a second pallet build.</li>
  <li><strong>Print handling marks large.</strong> Orientation arrows and a gross weight save damage when crews work fast.</li>
  <li><strong>Pack tight.</strong> Void space lets heavy goods shift when the ship rolls.</li>
</ol>
<p>Large household goods are the most common failure. <a href="/product/cardboard-appliance-packaging-boxes/">Corrugated appliance packaging boxes</a> with corner posts carry a washer or a range through both handlings.</p>`,
    },
    {
      h2: 'Vehicles and the parts that follow them',
      html: `<p>JAXPORT is one of the busiest vehicle-handling ports in the country. The cars arrive on their own wheels, but the parts, accessories and aftermarket stock that follow them move in cartons, and that trade supports a cluster of distributors around the port.</p>
<p>Parts packaging fails in a predictable way. A finished surface rubs against the next part, or a heavy casting slides into a light one. Dividers fix both problems more cheaply than wrapping each piece.</p>
${specTable('Common part types and what protects them', ['Part type', 'Box', 'Inside the box'], [
  ['<strong>Trim and finished panels</strong>', 'Long single wall carton', 'Slotted dividers so faces never touch'],
  ['<strong>Brake and suspension parts</strong>', 'Double wall, 48 ECT', 'Fitted base pad to spread the weight'],
  ['<strong>Lighting assemblies</strong>', 'Single wall with lid', 'Die-cut cradle holding the lens off the wall'],
  ['<strong>Mixed accessory kits</strong>', 'Mailer-style box', 'Cell partition, one item per cell'],
])}
<p>For mixed kits, <a href="/product/cardboard-divider-packaging/">cardboard divider packaging for parts</a> keeps each piece in its own cell through the whole distribution chain.</p>`,
    },
    {
      h2: 'Navy families on the move',
      html: `<p>Naval Station Mayport and NAS Jacksonville mean a steady flow of service members relocating on orders. Many families handle part of the move themselves, and the moving and storage businesses that serve them buy boxes year-round, with a peak in summer when most orders take effect.</p>
<p>A military move is hard on a carton. Boxes are packed at one base, stored, and sometimes moved again months later. Board that stays in a storage unit through a Jacksonville summer softens, so the stack needs margin.</p>
<ul>
  <li><strong>Books and tools:</strong> small, double wall boxes so no single carton gets too heavy to lift.</li>
  <li><strong>Kitchen goods:</strong> medium boxes with cell dividers for glassware.</li>
  <li><strong>Bedding and clothing:</strong> large, light boxes that stack on top, never underneath.</li>
  <li><strong>Long-term storage:</strong> lidded boxes that open and close without new tape each time.</li>
</ul>
<p>For moving and storage businesses, <a href="/product/collapsible-cardboard-boxes/">collapsible cardboard boxes that fold flat</a> save floor space between busy months.</p>`,
    },
    {
      h2: 'Buying before hurricane season',
      html: `<p>The Atlantic hurricane season runs from June through November. Businesses here that depend on packaging have learned not to reorder in late August, when a storm track can close roads and delay freight for days.</p>
<p>The better pattern is to stock ahead in spring and store the boxes flat, off the floor and away from exterior walls. Flat-packed board takes up little space and keeps its strength far better than assembled cartons sitting in a warm warehouse.</p>
<p>Employers and property managers also buy boxes for storm kits: water, a flashlight, documents and basic medical supplies handed to staff or tenants. A printed kit box makes the contents obvious and keeps them together. <a href="/product/cardboard-first-aid-kit-boxes/">First aid kit boxes for storm kits</a> come printed with a contents list on the lid.</p>`,
    },
    {
      h2: 'Records, finance and clinical shipping',
      html: `<p>Several financial technology and title insurance companies are headquartered in Jacksonville, and the city also hosts a Mayo Clinic campus. Both produce packaging needs that are small in volume and strict in detail.</p>
<p>Financial firms ship signed originals, closing packages and archived files. The requirements are a flat, rigid mailer that will not fold a document, and an archive box sized to a standard file so it stacks cleanly on shelving. Clinical and research shipping asks for clean white board, clear labeling panels and a structure that holds an inner container still.</p>
<p>In both cases, the box is reordered in small, regular batches rather than one big run. Our minimum of 100 boxes suits that pattern, and the approved dieline stays on file so each batch matches the last.</p>`,
    },
  ],
  faqHeading: 'Jacksonville packaging questions',
  faqs: [
    { q: 'Do boxes shipped to Puerto Rico need export paperwork?', a: 'No. Puerto Rico is domestic trade, so there is no customs export filing. The packaging still has to survive an ocean voyage, which is the part people underestimate.' },
    { q: 'Why does cargo get wet inside a sealed container?', a: 'Warm air sealed in at the terminal cools at sea and releases its moisture as condensation. It drips from the roof onto the top layer of cartons. A coated outer or a liner protects them.' },
    { q: 'Should one carton cover both I-95 and I-10 shipments?', a: 'Usually yes. Specify for the longer, hotter westbound run and the same box will handle the northbound trip. Two specifications add purchasing work without saving much.' },
    { q: 'What box sizes do moving and storage companies near the bases stock?', a: 'Small, medium and large, plus a lidded storage box. Small double wall boxes carry books and tools, and large light boxes take bedding and clothing on top of the stack.' },
    { q: 'When should a Jacksonville business stock up before storm season?', a: 'In spring, before June. Store the boxes flat, off the floor and away from outside walls. Flat board keeps its strength far better than assembled cartons.' },
    { q: 'How are auto parts kept from damaging each other in one box?', a: 'With slotted dividers or a cell partition. Each part sits in its own space, so finished faces never rub and heavy pieces cannot slide into light ones.' },
    { q: 'Can you print a contents list on a storm kit box?', a: 'Yes. Most kit boxes carry the contents and a check-by date on the lid. Digital printing keeps short runs, from the 100-box minimum order (MOQ) to a few hundred, affordable.' },
    { q: 'How fast can a Jacksonville order arrive?', a: 'Production takes 7 to 10 business days after artwork approval, then free shipping anywhere in the US. Quotes usually come back within one business day.' },
  ],
  products: [
    { path: '/product/cardboard-first-aid-kit-boxes/', note: 'Printed kit boxes for employers and property managers putting together hurricane-season first aid kits for staff, tenants and volunteer crews.', industry: 'Health & wellness' },
    { path: '/product/cardboard-pill-packaging-boxes/', note: 'Small cartons for pharmacies and clinical suppliers packing labeled pill bottles that must stay dry through humid Florida summers.', industry: 'Health & wellness' },
    { path: '/product/cardboard-medical-device-packaging/', note: 'Fitted boxes for small clinical devices and monitors, printed with lot numbers and instructions that stay legible after warehouse handling.', industry: 'Health & wellness' },
    { path: '/product/cardboard-led-bulb-packaging-boxes/', note: 'Snug bulb cartons for aftermarket auto lighting and storm-season flashlights, holding glass steady on long parcel routes up I-95.', industry: 'Electronics & tech' },
    { path: '/product/cardboard-power-bank-packaging-boxes/', note: 'Retail boxes for power banks and chargers that stores stock heavily before storm season, with room for battery warnings on the panel.', industry: 'Electronics & tech' },
    { path: '/product/cardboard-pen-packaging-boxes/', note: 'Slim gift boxes for branded pens that title, banking and insurance firms hand to clients at closings and signings.', industry: 'Corporate & promotional' },
    { path: '/product/cardboard-pop-up-gift-boxes/', note: 'Pop-up gift boxes for coastal gift shops and homecoming presents for Navy families, shipped flat and opened with a small surprise.', industry: 'Gifts & souvenirs' },
  ],
  shop: [
    { path: '/product/cardboard-heavy-duty-shipping-crates/', label: 'Export crates' },
    { path: '/product/cardboard-corrugated-pallet-boxes/', label: 'Pallet boxes' },
    { path: '/product-category/wholesale-cardboard-boxes/', label: 'Wholesale ordering' },
  ],
  guides: [
    { path: '/resources/corrugated-box-strength-guide/', label: 'Board strength and humidity' },
    { path: '/resources/boxes-for-heavy-products/', label: 'Boxes for heavy products' },
  ],
  cta: { heading: 'Quote a Jacksonville shipment', body: 'Tell us the weight, the destination and how long it sits before it moves. All three change the board.', label: 'Request a quote' },
};

export const fortWorth: LocationPage = {
  slug: 'fort-worth', kind: 'city', name: 'Fort Worth', stateName: 'Texas', stateSlug: 'texas', region: 'Southwest',
  title: 'Cardboard Boxes in Fort Worth | Aerospace & Western Wear',
  description: 'Cardboard packaging for Fort Worth businesses — aerospace part boxes, boot and hat packaging, Stock Show awards, Alliance freight and museum prints.',
  h1: 'Cardboard Boxes for Fort Worth',
  eyebrow: 'City',
  summary: 'Aerospace part boxes, western wear and hat packaging, Stock Show awards, Alliance freight and museum print shipping.',
  lede: `<p>Fort Worth calls itself the place where the West begins, and its packaging reflects both halves of that. One order is for boot boxes and rodeo award cases. The next is for a precision part going to an aircraft line a few miles away.</p>
<p>Those buyers want very different boxes. What they share is a low tolerance for a box that arrives looking like it lost a fight.</p>`,
  layout: 'form-at-end',
  sections: [
    {
      h2: 'Aerospace parts and the paperwork that rides with them',
      html: `<p>Military aircraft assembly and helicopter manufacturing anchor a wide supplier base across Tarrant County. Machine shops, finishers and distributors all ship parts into those lines, and the receiving docks are strict about what arrives.</p>
<p>Aviation parts are often irregular, with fittings that stick out and finishes that cannot be scratched. Protrusions are where punctures happen, so the insert has to be built around the fittings, not just the outline of the part. Paperwork usually travels with the part, so a document pocket on the box is part of the design.</p>
<ol>
  <li><strong>Send a sample part or a drawing</strong> with the fittings marked.</li>
  <li><strong>Approve a structural sample</strong> before any print is added.</li>
  <li><strong>Run a drop and vibration check</strong> with a real part inside.</li>
  <li><strong>Lock the dieline on file</strong> so every reorder matches the qualified box.</li>
</ol>
<p>For small parts that ship several to a carton, <a href="/product/cardboard-partitioned-insert-boxes/">partitioned insert boxes for small parts</a> give each piece its own cell.</p>`,
    },
    {
      h2: 'Boots, hats and western wear',
      html: `<p>Fort Worth has long been home to boot makers and western outfitters, and the Stockyards keep a steady trade in hats, belts and saddlery. These goods sell on presentation, and they ship to customers who expect them to arrive perfect.</p>
<ul>
  <li><strong>Boots</strong> need a box deep enough for the shaft to stand without bending, with a tissue wrap or a shaper inside.</li>
  <li><strong>Felt and straw hats</strong> need a round box that holds the brim flat and keeps weight off the crown.</li>
  <li><strong>Belts and buckles</strong> ship best coiled in a shallow lidded box with a card insert.</li>
  <li><strong>Saddle pads and tack</strong> are bulky but light, so size the carton to the item to avoid paying to ship air.</li>
</ul>
<p>Hat damage is almost always a crushed crown. <a href="/product/round-cardboard-boxes/">Round cardboard boxes for hats</a> carry the load on the rim so the crown never takes the weight of the stack.</p>`,
    },
    {
      h2: 'Stock Show season',
      html: `<p>The Fort Worth Stock Show and Rodeo runs for several weeks from mid-January. Exhibitors, vendors and sponsors all need packaging at once: buckles and trophies for winners, retail boxes for vendor booths, and sponsor gift boxes for hospitality suites.</p>
<p>The timing is the trap. Orders placed in early December run into the holiday slowdown, and anything approved after that lands close to opening day. Brief the job in November, approve artwork before Thanksgiving, and the boxes are on hand with time to pack.</p>
<p>Award buckles and engraved pieces need a box that looks worthy of the win. <a href="/product/cardboard-presentation-boxes/">Presentation boxes for awards and buckles</a> hold the piece on a fitted insert so it shows well when the lid comes off.</p>`,
    },
    {
      h2: 'Freight through Alliance',
      html: `<p>BNSF Railway is headquartered in Fort Worth, and the Alliance area to the north combines an intermodal rail yard, an industrial airport and a large cluster of distribution centers. Freight leaving through Alliance often changes mode more than once.</p>
<p>Each mode stresses a carton differently, so the specification should follow the toughest leg of the trip.</p>
${specTable('What each freight mode asks of a box', ['Mode', 'Main stress', 'What to specify'], [
  ['<strong>Intermodal rail</strong>', 'Long shocks from coupling and slack', 'Tight load, voids filled, strapped pallet'],
  ['<strong>Truckload</strong>', 'Stack pressure over long runs', 'ECT sized to the full pallet height'],
  ['<strong>Air cargo</strong>', 'Charged on dimensions', 'Box cut close to the product'],
  ['<strong>Parcel from a DC</strong>', 'Drops and conveyor impacts', 'Fitted insert, strong corners'],
])}
<p>For bulk loads that ride the rail yard, <a href="/product/cardboard-corrugated-pallet-boxes/">corrugated pallet boxes for intermodal loads</a> ship as one unit strapped to the pallet.</p>`,
    },
    {
      h2: 'Museum shops and fine art prints',
      html: `<p>The Cultural District puts several major art museums within walking distance of each other, and their shops, along with local galleries and print studios, ship prints and posters to buyers across the country.</p>
<p>Prints fail in two ways. They crease when mailed flat in a thin envelope, and they crush when a tube is too light for the parcel network. A thick-walled tube with snug end caps avoids both, and the tube should be a little longer than the rolled print so the edges do not touch the caps.</p>
<p>Framed pieces are another matter. They need a box with corner protectors and a rigid face panel, and they should be packed so the glass never carries weight. For rolled work, <a href="/product/cardboard-poster-shipping-tubes/">poster shipping tubes for print orders</a> come in lengths matched to common print sizes.</p>`,
    },
    {
      h2: 'Feed stores and ranch supply',
      html: `<p>Ranch supply stores across the county still sell feed supplements, mineral blocks, veterinary products and fencing hardware. These are heavy, dense items that often sit in a barn or an open-sided shed before use.</p>
<p>Dense goods concentrate weight in a small footprint, which is the opposite of what a general carton expects. Hand holes help staff carry them, but they must sit high on the side panel and away from the corners, which carry the stack. Order the season's quantity at once for the price, and schedule delivery so the boxes arrive just before they are needed rather than sitting through a humid summer.</p>
<p>Veterinary products and supplements add a labeling job to the strength job. Dose information and batch codes must stay readable after weeks in a dusty feed room, so a white printing panel on a kraft box is worth the small extra cost.</p>`,
    },
    {
      h2: 'Airline supply and hangar spares',
      html: `<p>American Airlines is headquartered in Fort Worth, and the airline and maintenance trade around the region moves a constant stream of spares, galley supplies and cabin items. Much of it ships between hangars and airports on tight turnaround times.</p>
<p>Hangar packaging lives a hard life. A carton may be opened, checked and resealed several times before the part inside is fitted, and it may sit on a shelf in a hangar for months as a standby spare. That calls for a box that reopens cleanly, such as a lidded or tuck-front style, rather than one sealed with tape that tears the board.</p>
<p>Clear labeling matters as much as strength. A printed panel for the part number, a serial number and an inspection stamp saves a technician from writing on the board, and it stays legible after repeated handling.</p>
<p>Weight is the other variable. A carton of galley supplies is light and bulky, while a box of brake parts is small and dense. Specify each by how its load sits in the box rather than by total weight, because a concentrated load fails a carton well below its rating.</p>`,
    },
  ],
  faqHeading: 'Fort Worth packaging questions',
  faqs: [
    { q: 'How do I package a part with protruding fittings?', a: 'Build the insert around the fittings, not the outline of the part. Protrusions press the weight onto a small area of wall, and that is where punctures start.' },
    { q: 'Do you keep dielines on file for traceable reorders?', a: 'Yes. Once a structure is approved it stays on file, so every repeat run matches the box that was qualified and a reorder only needs a quantity.' },
    { q: 'What box keeps a cowboy hat from being crushed?', a: 'A round hat box that carries weight on its rim. The brim sits flat on the base and the crown never touches the lid.' },
    { q: 'When should Stock Show packaging be ordered?', a: 'Brief it in November and approve artwork before Thanksgiving. That clears production before the holiday slowdown and puts boxes on hand well before mid-January.' },
    { q: 'Why does intermodal freight damage boxes that trucks do not?', a: 'Rail cars bump and jolt as they couple and brake. Loose loads slide into each other, so fill voids, strap the pallet and keep the load tight.' },
    { q: 'How long should a poster tube be?', a: 'A little longer than the rolled print, so the edges stay clear of the end caps. Choose a thick wall for anything going through the parcel network.' },
    { q: 'Where should hand holes go on a heavy feed box?', a: 'High on the side panel and away from the corners. The corners carry the stack, so cutting there costs far more strength than cutting the middle of a panel.' },
    { q: 'What does a small run of boot boxes cost?', a: 'Prices start from $0.20 per box, and the final figure depends on size, board, printing and quantity. The minimum is 100 boxes, with free shipping anywhere in the US.' },
  ],
  products: [
    { path: '/product/cardboard-shoulder-boxes/', note: 'Shoulder boxes for western wear shops packing belts, bandanas and hat accessories, with a lid that lifts cleanly for a gift-ready reveal.', industry: 'Apparel & footwear' },
    { path: '/product/cardboard-hanging-display-packaging/', note: 'Peg-hook packs for socks, spur straps and boot care kits that western outfitters hang near the register.', industry: 'Apparel & footwear' },
    { path: '/product/cardboard-boxes-for-jewellery/', note: 'Small jewelry boxes for silver buckles, turquoise pieces and conchos sold by western makers online and at show booths.', industry: 'Jewelry & accessories' },
    { path: '/product/cardboard-photo-frames-packaging/', note: 'Flat frame boxes for museum shops selling framed prints and postcards, keeping glass and corners safe in a visitor\'s bag or mailer.', industry: 'Gifts & souvenirs' },
    { path: '/product/cardboard-stationery-gift-boxes/', note: 'Gift sets of cards, notebooks and art print packs for museum stores, printed to match an exhibition\'s artwork.', industry: 'Gifts & souvenirs' },
    { path: '/product/cardboard-badge-packaging-boxes/', note: 'Small boxes for exhibitor badges, ribbons and commemorative pins handed out during Stock Show season and rodeo events.', industry: 'Events & weddings' },
    { path: '/product/cardboard-gadget-kit-boxes/', note: 'Fitted kit boxes for small avionics tools, sensors and hangar gadgets, with inserts that keep each piece in its own slot.', industry: 'Electronics & tech' },
  ],
  shop: [
    { path: '/product/cardboard-bulk-shipping-trays/', label: 'Bulk shipping trays' },
    { path: '/product/cardboard-industrial-parts-packaging/', label: 'Industrial parts packaging' },
    { path: '/product/cardboard-heavy-duty-shipping-crates/', label: 'Heavy duty crates' },
  ],
  guides: [
    { path: '/resources/boxes-for-heavy-products/', label: 'Boxes for heavy products' },
    { path: '/resources/cardboard-box-inserts-guide/', label: 'Specifying inserts' },
  ],
  cta: { heading: 'Quote a Fort Worth order', body: 'Send the weight and how the load sits in the box. Concentrated loads change the answer.', label: 'Request pricing' },
};

export const columbus: LocationPage = {
  slug: 'columbus', kind: 'city', name: 'Columbus', stateName: 'Ohio', stateSlug: 'ohio', region: 'Midwest',
  title: 'Cardboard Boxes in Columbus | Apparel Fulfillment & Returns',
  description: 'Cardboard packaging for Columbus businesses — apparel fulfillment boxes, resealable mailers built for returns, and high-volume distribution ordering.',
  h1: 'Cardboard Boxes for Columbus',
  eyebrow: 'City',
  summary: 'Test-market packaging runs, returns-ready apparel mailers, fragrance and candle boxes, campus moves and Rickenbacker freight.',
  lede: `<p>Columbus has a long reputation as a test market. National chains try new products and new packaging here first, because the city's mix of ages, incomes and backgrounds looks a lot like the country as a whole.</p>
<p>It is also home to some of the largest apparel, fragrance and footwear retailers in the US. That brings a lot of fulfillment, and apparel comes back more often than almost anything sold online. Both facts shape the boxes bought here.</p>`,
  layout: 'form-in-hero',
  facts: [
    { label: 'Minimum', value: '100 boxes' },
    { label: 'Volume breaks', value: '500 / 2.5k / 10k / 50k' },
    { label: 'Delivery', value: 'Free, US-wide' },
  ],
  sections: [
    {
      h2: 'Packaging for a test market',
      html: `<p>A product trial needs packaging before anyone knows whether the product will last. Restaurant chains test menu items, retailers test new lines, and consumer brands test a new pack against the old one on the same shelf.</p>
<p>That calls for short runs, several versions and fast changes. Digital printing is usually cheapest below about 500 units and needs no plates, so three designs of 200 each cost little more than one design of 600.</p>
<ol>
  <li><strong>Keep one structure</strong> and vary only the print, so the test measures the design, not the box.</li>
  <li><strong>Print a small code</strong> on each version so returns and feedback can be traced.</li>
  <li><strong>Order the smallest useful run</strong> of each, from 100 boxes.</li>
  <li><strong>Move the winner to offset or flexo</strong> once volume passes about 500.</li>
</ol>
<p>The trade-offs between processes are set out in <a href="/resources/custom-box-printing-methods/">our guide to custom box printing methods</a>.</p>`,
    },
    {
      h2: 'Designing apparel packaging around returns',
      html: `<p>A taped carton cannot be resealed by a customer who has cut it open. They improvise with whatever tape they have, the parcel comes back damaged, and it turns into a support ticket.</p>
<p>A <a href="/product/cardboard-mailing-boxes/">mailer with a second adhesive strip</a> solves that. The customer peels the second liner and closes the same box. The added cost is small, and in a category with frequent returns it pays for itself in support time alone.</p>
<p>Two details matter. The second strip must sit far enough from the first that the flap still closes cleanly. The return address panel should be printed on the box, not left to a label the customer has to find.</p>`,
    },
    {
      h2: 'Fragrance, candles and body care',
      html: `<p>Some of the biggest names in home fragrance and body care are headquartered in Columbus, and a wide network of suppliers, designers and smaller brands has grown up around them. Their products share a set of packaging headaches.</p>
<ul>
  <li><strong>Glass jars</strong> need a partition or a die-cut cradle so they cannot knock together.</li>
  <li><strong>Wax softens</strong> in a hot delivery van, so candles should sit upright with the lid held down.</li>
  <li><strong>Pumps and sprays</strong> need a snug fit so the nozzle does not take the weight of a drop.</li>
  <li><strong>Gift sets</strong> need an insert that holds several sizes in a fixed layout.</li>
</ul>
<p>Most of this category sells on a shelf as well as online, so the retail box and the shipping box are often the same box. <a href="/product/cardboard-candle-boxes/">Cardboard candle boxes with jar inserts</a> handle both jobs.</p>`,
    },
    {
      h2: 'Fulfillment box ladders',
      html: `<p>At fulfillment volume, the set of box sizes matters more than any one box. Every extra size is a decision for the packer, another item that misses a volume break, and more shelf space in the pick area.</p>
<p>Most apparel operations settle on three or four sizes. Because carriers bill on dimensional weight, a shallow rectangle beats a cube for folded garments on both fit and freight.</p>
${specTable('A typical apparel box ladder', ['Size', 'What it carries', 'Share of orders to aim for'], [
  ['<strong>Flat small</strong>', 'One folded top or accessory', 'About a quarter'],
  ['<strong>Flat medium</strong>', 'Two or three garments', 'About a quarter'],
  ['<strong>Deep medium</strong>', 'Shoes, outerwear, bundles', 'About a quarter'],
  ['<strong>Large</strong>', 'Multi-item and heavy coats', 'The remainder'],
])}
<p>Draw the cut lines from real order data rather than guesswork. <a href="/resources/cardboard-box-sizes-guide/">The cardboard box sizes guide</a> shows how.</p>`,
    },
    {
      h2: 'Burger chains and their test kitchens',
      html: `<p>Two well-known burger chains are headquartered in the Columbus area, and the city's food scene tests new menu items constantly. A new sandwich or side often needs its own box, printed in a short run for a handful of stores.</p>
<p>Food packaging for a trial has to work in a real kitchen from day one. It must fold fast during a rush, hold heat without going soggy, and carry the right information for the customer. The print can be simple, but the structure has to be right the first time.</p>
<p>Vents are the detail that gets missed. A closed box traps steam, and steam turns a crisp product limp within minutes. Small vent holes on the lid let moisture out without letting heat escape too quickly.</p>
<p>If the item goes national, the same structure moves to a long offset or flexo run with no redesign. That is the main reason to test in the final structure rather than a stock box.</p>`,
    },
    {
      h2: 'Campus move-in and move-out',
      html: `<p>Ohio State has one of the largest single campuses in the country, and the neighborhoods around it turn over in a rush every August and May. Apartment managers, storage businesses and student services buy boxes by the hundred ahead of both weeks.</p>
<p>Student moves are short, hand-carried and often done without a cart. That makes a built-in handle and a modest size more useful than extra board strength. Boxes that fold flat also let a storage business hold stock through the quiet months. A printed checklist on the side helps a first-time mover pack in the right order.</p>
<p>Orders for August should be placed by early July, since freight across the region gets busy late in summer. <a href="/product/cardboard-boxes-with-handle/">Cardboard boxes with carry handles</a> are the most requested style for campus moves.</p>`,
    },
    {
      h2: 'Freight through Rickenbacker',
      html: `<p>Rickenbacker, on the south side of the city, combines a cargo airport with a large rail intermodal terminal and a ring of distribution centers. Many Columbus fulfillment operations receive inbound stock through it and ship outbound parcels from buildings nearby.</p>
<p>The mix of air cargo and rail means inbound stock arrives in very different condition. Air freight tends to arrive light and well protected, while containers off the rail terminal may have shifted over a long trip. Receiving teams often repack the rail stock into fresh cartons before it goes to the pick shelves.</p>
<p>Pick-area space in those buildings is scarce. Above roughly 10,000 units a year, it pays to agree an annual quantity for the price and take delivery monthly, so boxes arrive as they are used. <a href="/product-category/wholesale-cardboard-boxes/">Wholesale cardboard box ordering terms</a> cover how the scheduled deliveries work.</p>`,
    },
  ],
  faqHeading: 'Columbus fulfillment questions',
  faqs: [
    { q: 'What makes a mailer resealable for returns?', a: 'A second adhesive strip on the closing flap, placed far enough from the first that the flap still closes cleanly. The customer peels the liner and closes the same box.' },
    { q: 'Is a returns-friendly mailer worth the extra cost?', a: 'In apparel, almost always. The strip adds a few cents, while a return that needs a new box adds a whole box plus the labor to pack it.' },
    { q: 'Why does apparel ship in shallow boxes rather than cubes?', a: 'Folded clothing is wide and flat. A shallow box sized to the fold stops the stack shifting and sits lower on dimensional weight, so it ships for less.' },
    { q: 'How do I run a packaging test with several designs?', a: 'Keep one box structure and vary only the print. Digital printing needs no plates, so several short runs, each at the 100-box minimum (MOQ) or more, cost little more than one run.' },
    { q: 'How should candles be packed for hot delivery vans?', a: 'Upright, with the lid held down and the jar held still by a partition or cradle. Softened wax shifts if the jar can tilt.' },
    { q: 'When should boxes for August move-in be ordered?', a: 'By early July. Production takes 7 to 10 business days after artwork approval, and regional freight gets busier as summer ends.' },
    { q: 'Can deliveries follow a monthly schedule?', a: 'Yes. Agree an annual quantity for the volume price and take delivery monthly, which keeps pick-area space free. Tell us the pattern at quote stage.' },
    { q: 'How many box sizes should a fulfillment operation carry?', a: 'Usually three or four, each covering a good share of orders. A few weeks of real order dimensions show which sizes earn their place.' },
  ],
  products: [
    { path: '/product/cardboard-candle-boxes/', note: 'Candle cartons for the region\'s home fragrance brands, sized for jars and tins and printed with scent notes and burn warnings.', industry: 'Candles & home fragrance' },
    { path: '/product/cardboard-perfume-sleeve-boxes/', note: 'Printed sleeves for fragrance mists and eau de parfum bottles, a small format body care brands test in new stores quickly.', industry: 'Beauty & cosmetics' },
    { path: '/product/cardboard-soap-boxes/', note: 'Soap boxes for bar soap and body care lines, with vent cuts or windows that let the scent and color show on shelf.', industry: 'Beauty & cosmetics' },
    { path: '/product/cardboard-cosmetic-jar-boxes/', note: 'Snug cartons for body butter and lotion jars, keeping lids tight and labels clean from fulfillment line to customer.', industry: 'Beauty & cosmetics' },
    { path: '/product/cardboard-ribbon-closure-boxes/', note: 'Ribbon-tied boxes for apparel brands packing accessories and gift sets, easy to reseal when a customer sends an item back.', industry: 'Apparel & footwear' },
    { path: '/product/cardboard-mailing-boxes/', note: 'Printed mailer boxes for online brands building a box ladder, with a few standard sizes that cover most orders.', industry: 'Subscriptions & ecommerce' },
    { path: '/product/cardboard-burger-boxes/', note: 'Clamshell burger boxes for chains trialing new menu items, printed short-run while a recipe is still being tested.', industry: 'Restaurants & takeout' },
    { path: '/product/cardboard-sticker-packaging-boxes/', note: 'Small packs for stickers and decals sold in campus shops and gift stores during move-in weeks and game days.', industry: 'Retail stores' },
  ],
  shop: [
    { path: '/product/cardboard-mailing-boxes/', label: 'Resealable mailers' },
    { path: '/product/custom-cardboard-shipping-boxes/', label: 'Custom shipping boxes' },
    { path: '/product-category/wholesale-cardboard-boxes/', label: 'Wholesale and call-off' },
  ],
  guides: [
    { path: '/resources/ecommerce-packaging-guide/', label: 'Ecommerce packaging guide' },
    { path: '/resources/cardboard-box-sizes-guide/', label: 'Building a size ladder' },
  ],
  cta: { heading: 'Model a Columbus box ladder', body: 'Send a month of order dimensions and we will show you which sizes to keep and which to drop.', label: 'Send my order data' },
};

export const charlotte: LocationPage = {
  slug: 'charlotte', kind: 'city', name: 'Charlotte', stateName: 'North Carolina', stateSlug: 'north-carolina', region: 'Southeast',
  title: 'Cardboard Boxes in Charlotte | Corporate Gifts & Motorsport',
  description: 'Cardboard packaging for Charlotte businesses — welcome kit and client gift boxes, bank records and awards, motorsport merchandise and big-box retail cases.',
  h1: 'Cardboard Boxes for Charlotte',
  eyebrow: 'City',
  summary: 'Welcome kits and client gifts for head offices, bank records and awards, motorsport parts and merchandise, and big-box vendor cases.',
  lede: `<p>Charlotte is one of the largest banking centers in the country, and the head offices clustered uptown produce a steady, distinctive demand: welcome kits, client gifts and event boxes, usually in the low hundreds, usually on a fixed date, and judged on how they look when opened.</p>
<p>Around that sits a very different trade. The race shops north of the city ship parts and merchandise all year, and suppliers to national retailers based nearby need cases that meet strict receiving rules.</p>`,
  layout: 'form-after-first-section',
  sections: [
    {
      h2: 'Welcome kits and client gifts for head offices',
      html: `<p>A kit box is a presentation problem with a shipping problem attached. It has to hold several unlike items in a fixed layout, survive a courier, and look deliberate when the lid comes off.</p>
<p>The insert does most of that work. A die-cut insert with a cavity for each item keeps the layout intact and costs far less than foam. It also recycles with the box, which corporate buyers increasingly ask about.</p>
<p>The finish sets the tone. A kraft outer with a single-ink logo reads as practical and modern, while a rigid box with a soft-touch wrap reads as a keepsake. Many firms use the first for new hires and the second for senior clients, with the same insert layout inside both.</p>
<p>For quantities in the low hundreds, digital printing is the right process. There are no plates, and the artwork can be versioned by department or event without penalty. For onboarding programs, <a href="/product/cardboard-welcome-kit-boxes/">welcome kit boxes with fitted inserts</a> make every kit open the same way.</p>`,
    },
    {
      h2: 'Plan the gift date backward',
      html: `<p>Most corporate gifting has a fixed date: a new hire's first day, a client event, a year-end thank-you. The box is the part that sets the lead time, so plan from the delivery date back.</p>
<ol>
  <li><strong>List the contents</strong> with the size and weight of each item.</li>
  <li><strong>Agree the structure and insert</strong>, ideally with a plain sample in hand.</li>
  <li><strong>Approve print artwork.</strong> Free design support helps if the brand team is busy.</li>
  <li><strong>Allow 7 to 10 business days</strong> for production after approval.</li>
  <li><strong>Leave time to pack.</strong> Assembling several hundred kits by hand takes days, not hours.</li>
</ol>
<p>Year-end gifting is the busiest window, so briefs sent in September land far more comfortably than briefs sent in November. <a href="/design-your-box/">Our online box design tool</a> lets a team mock up the outer before a call.</p>`,
    },
    {
      h2: 'Banking records, awards and compliance',
      html: `<p>Banks and financial firms uptown ship far more paper than their size suggests: signed agreements, archived files and recognition awards. Each has a specific need.</p>
${specTable('What financial offices ship and how', ['Item', 'Packaging', 'Why'], [
  ['<strong>Signed originals</strong>', 'Rigid flat mailer', 'Documents must not fold or crease'],
  ['<strong>Archived files</strong>', 'Lidded records box', 'Stacks on standard shelving, reopens cleanly'],
  ['<strong>Employee awards</strong>', 'Certificate holder or folder', 'Presents well at a ceremony'],
  ['<strong>Branch materials</strong>', 'Printed mailer', 'Clear routing panel for internal mail'],
])}
<p>Compliance teams often want tamper-evident closures on anything that leaves the building with sensitive paper inside. A tear strip shows at a glance whether a box was opened. For recognition programs, <a href="/product/cardboard-certificate-holders/">cardboard certificate holders for awards</a> keep certificates flat and presentable.</p>`,
    },
    {
      h2: 'Race shops and motorsport merchandise',
      html: `<p>The NASCAR Hall of Fame sits in uptown Charlotte, the speedway is just up the road in Concord, and a large share of the sport's teams build cars in the Concord and Mooresville area. That makes the region a year-round center for racing parts and fan merchandise.</p>
<ul>
  <li><strong>Race parts</strong> move between shop and track every week, often in reusable cartons with fitted inserts.</li>
  <li><strong>Die-cast collectibles</strong> sell on display, so a window box that shows the car matters as much as protection.</li>
  <li><strong>Race weekend merchandise</strong> is a short run on a fixed date, with artwork that often arrives late.</li>
  <li><strong>Sponsor kits</strong> go out to partners and hospitality guests, and they are judged like a corporate gift.</li>
</ul>
<p>Race parts are the tougher job. A shop may send the same set of components to the track and back dozens of times a season, so the carton needs a fitted insert, a lid that reopens without tearing, and a printed panel for part numbers. Board that survives that cycle for a full season costs less than replacing cheaper boxes every few weeks.</p>
<p>Collectors keep the packaging, so a scuffed box lowers the value of what is inside. <a href="/product/cardboard-display-window-boxes/">Display window boxes for collectibles</a> hold the model in place behind a clear panel.</p>`,
    },
    {
      h2: 'Field kits for energy and industrial companies',
      html: `<p>Charlotte is also home to the head offices of a major electric utility and several large industrial and steel companies. Their field operations use a surprising amount of packaging, most of it for kits rather than products.</p>
<p>Line crews, plant staff and contractors receive safety gear, first aid supplies and tool sets in standard kits. After a major storm, utilities stage extra crews quickly, often with help from other states, and every arriving worker needs the same kit at once. A printed box with a contents list makes a missing item obvious before the kit leaves the staging yard.</p>
<p>These kits are stored for long periods and then used in a hurry, so the box must stay square in storage and open without a knife. A tuck lid or a tear strip works better than tape. Stock is usually ordered once and topped up in smaller batches, and the 100-box minimum makes those top-ups practical. <a href="/product/cardboard-ppe-packaging-boxes/">PPE packaging boxes for field crews</a> suit gloves, glasses and hearing protection.</p>`,
    },
    {
      h2: 'Supplying big-box retail',
      html: `<p>A national home improvement chain is headquartered in Mooresville, and many of its vendors, along with suppliers to other large retailers, are based in the Charlotte region. Selling into a big-box chain means meeting its receiving rules exactly.</p>
<p>Those rules cover case size, label position, pallet pattern and sometimes a shelf-ready format that opens straight onto the shelf. Every chain's guide is different, and a shipment that misses it can be refused or charged back.</p>
<p>Home improvement goods add their own problems. Hardware, fixtures and garden products are heavy for their size, and they are often stacked high in a warehouse aisle. The case must hold its shape at the bottom of that stack, and a shelf-ready tray must tear away cleanly without leaving ragged edges on a display. Send the retailer's packaging guide with the enquiry and we build to it. <a href="/product/cardboard-shelf-ready-packaging/">Shelf ready packaging for retail vendors</a> is the most common format on these jobs.</p>`,
    },
  ],
  faqHeading: 'Charlotte packaging questions',
  faqs: [
    { q: 'What holds a multi-item gift kit in place without foam?', a: 'A die-cut insert with a cavity for each item. It costs less than foam, recycles with the box, and keeps a fixed layout so every kit opens the same way.' },
    { q: 'Can gift boxes change design by department or event?', a: 'Yes. Digital printing needs no plates, so several versions in one order cost little extra. Names on each box are possible but add cost with every variant.' },
    { q: 'What quantity makes sense for a corporate gifting run?', a: 'From 100 boxes upward. Most corporate kit projects sit in the low hundreds, where digital printing is the most economical process.' },
    { q: 'How early should year-end corporate gifts be briefed?', a: 'September is comfortable. Production takes 7 to 10 business days after artwork approval, and assembling hundreds of kits by hand adds days on top.' },
    { q: 'Can a document box show whether it has been opened?', a: 'Yes. A tear strip closure breaks when the box is opened and cannot be resealed invisibly, which suits sensitive paper leaving an office.' },
    { q: 'How are die-cast collectibles protected without hiding them?', a: 'With a window box and a fitted insert. The model is held still behind the clear panel, so it shows on display and does not move in transit.' },
    { q: 'What case information does a retail buyer expect on the outer?', a: 'Usually a case count, a gross weight and a scannable code, placed where that chain specifies. Send the receiving guide with your artwork.' },
    { q: 'Can a kit insert change without changing the outer box?', a: 'Yes, and it is the cheaper way to vary a gifting program. The outer stays on one dieline while the insert is re-cut for each contents list.' },
  ],
  products: [
    { path: '/product/cardboard-welcome-kit-boxes/', note: 'Welcome kit boxes for head offices onboarding new hires, holding a notebook, badge holder and branded gifts in fitted slots.', industry: 'Corporate & promotional' },
    { path: '/product/cardboard-corporate-gift-packaging/', note: 'Printed gift boxes for client appreciation and year-end gifting, planned backward from the delivery date so every box arrives on time.', industry: 'Corporate & promotional' },
    { path: '/product/cardboard-rigid-flip-top-boxes/', note: 'Flip-top rigid boxes for service awards, commemorative coins and compliance milestones presented at banking and finance ceremonies.', industry: 'Corporate & promotional' },
    { path: '/product/cardboard-gift-card-holder-boxes/', note: 'Gift card boxes for Charlotte firms sending client and employee thank-yous that look finished, not like an envelope.', industry: 'Corporate & promotional' },
    { path: '/product/cardboard-keychain-boxes/', note: 'Small boxes for race team keychains and collectible pins sold at motorsport merchandise stands and online team stores.', industry: 'Gifts & souvenirs' },
    { path: '/product/cardboard-hanging-display-packaging/', note: 'Hang-tab packaging for small products headed to big-box retail, built to hang straight on pegs and survive planogram resets.', industry: 'Retail stores' },
    { path: '/product/cardboard-sticker-packaging-boxes/', note: 'Decal and sticker packs for race shops and fan merchandise, printed with car numbers and sponsor colors.', industry: 'Gifts & souvenirs' },
  ],
  shop: [
    { path: '/product/cardboard-welcome-kit-boxes/', label: 'Welcome kit boxes' },
    { path: '/product/cardboard-corporate-gift-packaging/', label: 'Corporate gift packaging' },
    { path: '/product/cardboard-shelf-ready-packaging/', label: 'Shelf ready packaging' },
  ],
  guides: [
    { path: '/resources/cardboard-box-inserts-guide/', label: 'Specifying inserts' },
    { path: '/resources/custom-box-printing-methods/', label: 'Printing methods' },
  ],
  cta: { heading: 'Brief a Charlotte project', body: 'Tell us what goes in the kit and when it has to land. We will build the insert around the contents.', label: 'Start a brief' },
};

export const indianapolis: LocationPage = {
  slug: 'indianapolis', kind: 'city', name: 'Indianapolis', stateName: 'Indiana', stateSlug: 'indiana', region: 'Midwest',
  title: 'Cardboard Boxes in Indianapolis | Race Merch, Games & Events',
  description: 'Cardboard packaging for Indianapolis businesses — race-month merchandise, tabletop game boxes, convention freight, overnight hub sizing and sports awards.',
  h1: 'Cardboard Boxes for Indianapolis',
  eyebrow: 'City',
  summary: 'Race-month merchandise, tabletop game boxes, convention freight, overnight hub sizing, logistics parks and sports awards.',
  lede: `<p>Indianapolis runs on events and freight. May belongs to the 500, summer brings one of the biggest tabletop gaming conventions in the world, and the convention center downtown hosts trade shows most weeks of the year.</p>
<p>Underneath that, the city is a freight crossroads, with four interstates meeting and a major overnight air hub at the airport. Many local packaging questions come down to hitting a date or hitting a freight band.</p>`,
  layout: 'form-at-end',
  sections: [
    {
      h2: 'Race month merchandise',
      html: `<p>The Indianapolis 500 turns the whole of May into a selling season. Teams, sponsors, souvenir sellers and local shops all need packaged merchandise on hand before practice starts, and none of it can arrive after race day.</p>
<p>Race merchandise is a short run with a fixed deadline and artwork that often changes late, when a driver or sponsor lineup is confirmed. Digital printing handles all three: no plate cost at 100 units, and files can change until close to production.</p>
<ol>
  <li><strong>Lock the box structure in March</strong>, even if the design is not final.</li>
  <li><strong>Send final artwork in early April</strong> once lineups are known.</li>
  <li><strong>Allow 7 to 10 business days</strong> for production, then shipping.</li>
  <li><strong>Have stock on hand</strong> before the track opens for practice.</li>
</ol>
<p>Where several designs share one product, keep a single box and change only a printed <a href="/product/cardboard-sleeve-packaging/">cardboard sleeve for each design</a>.</p>`,
    },
    {
      h2: 'Engineering shops in Speedway',
      html: `<p>The town of Speedway, wrapped around the track, is home to race teams, chassis and engine specialists, and a long list of small engineering firms that grew out of the sport. They ship parts all year, not just in May.</p>
<p>Racing parts are light, expensive and often carbon fiber or machined aluminum. Carbon edges chip if they touch a box wall, and machined faces mark easily. A die-cut insert that holds the part by its strongest points is the usual answer, with a printed label panel for the part and revision number.</p>
<p>Many of these parts travel to races across the country and come home again in the same box. Reusable cartons with tuck lids last a season where taped boxes last a trip. Because runs are small, often a few hundred boxes per part family, digital printing and the 100-box minimum suit this work well.</p>`,
    },
    {
      h2: 'Tabletop game publishers',
      html: `<p>Gen Con brings tens of thousands of gamers to downtown Indianapolis each summer, and a community of small game publishers, designers and retailers has grown up around it. Their packaging needs are unusual.</p>
<ul>
  <li><strong>Game boxes</strong> are usually rigid lid-and-base styles that must survive years on a shelf.</li>
  <li><strong>Component trays</strong> keep cards, tokens and dice sorted so the game is ready to play.</li>
  <li><strong>Card decks</strong> need tight tuck boxes that do not scuff the edges.</li>
  <li><strong>Convention stock</strong> ships to the hall in master cartons and returns in the same ones.</li>
</ul>
<p>Small publishers often start with a run of a few hundred to test demand before a larger print. Our 100-box minimum lets a first edition ship at convention scale.</p>
<p>Weight is easy to underestimate. A heavy strategy game with a thick board and metal coins can weigh several pounds, and a carton of six of them is a real load. Master cartons for convention stock should be double wall, sized so the games cannot slide, and light enough for one volunteer to carry across the hall. <a href="/product/cardboard-rigid-lid-base-boxes/">Rigid lid and base game boxes</a> are the standard format.</p>`,
    },
    {
      h2: 'Shipping to a convention hall',
      html: `<p>The Indiana Convention Center is connected to a string of downtown hotels and fills with trade shows through most of the year. Exhibitors ship booth materials, samples and giveaways in, then ship whatever is left back out.</p>
${specTable('What exhibitors ship and how to pack it', ['Item', 'Box', 'Tip'], [
  ['<strong>Printed literature</strong>', 'Small double wall', 'Keep each box under about 40 lb for hand carrying'],
  ['<strong>Product samples</strong>', 'Carton with fitted insert', 'Design for repacking after the show'],
  ['<strong>Giveaways</strong>', 'Printed promo box', 'Branded outside doubles as booth decor'],
  ['<strong>Booth hardware</strong>', 'Heavy duty carton', 'Label every side with booth number'],
])}
<p>Most shows route freight through a contractor with its own labeling and delivery windows. Send those instructions with the enquiry and we print the details on the carton. <a href="/product/cardboard-promotional-packaging-boxes/">Promotional packaging boxes for exhibitors</a> suit booth giveaways.</p>`,
    },
    {
      h2: 'Late cutoffs at the overnight hub',
      html: `<p>FedEx runs one of its largest hubs at Indianapolis International Airport. For businesses nearby, that means late pickup cutoffs and next-morning delivery to much of the country. It also means shipping a lot by express services that charge on dimensional weight.</p>
<p>On a light product, the carrier bills the space the box takes up rather than what it weighs. Cutting an inch from each side can move a parcel into a cheaper band on every shipment. Dimensional weight uses outside measurements, so allow for the board thickness when you set inside sizes.</p>
<p>Our boxes cost no more for an odd size, because every box is cut to its own dieline. <a href="/product/custom-size-cardboard-boxes/">Custom size cardboard boxes</a> let a shipper match each product rather than round up to a stock size.</p>`,
    },
    {
      h2: 'The logistics parks west and north of town',
      html: `<p>Indiana's motto is the Crossroads of America, and it earns it here: I-65, I-69, I-70 and I-74 all meet at Indianapolis. Plainfield and Whitestown have filled with large distribution buildings, many run by third-party logistics firms for brands based elsewhere.</p>
<p>When boxes are delivered into a third-party warehouse, the receiving rules belong to that operator. Labels, pallet height and case counts all need to match its guide, and a delivery that arrives outside its booked window can be turned away. Tell us the receiving details at quote stage.</p>
<p>These buildings also push consolidation. Fewer box sizes, ordered in larger runs, save both pick space and cost. <a href="/resources/reduce-packaging-and-shipping-costs/">Ways to reduce packaging and shipping costs</a> ranks the options.</p>`,
    },
    {
      h2: 'Awards and team kits for sports bodies',
      html: `<p>The NCAA is headquartered in Indianapolis, along with several national governing bodies for Olympic sports. The city also hosts championship events regularly, which creates a steady demand for medals, pins, credentials and team welcome kits.</p>
<p>Medals and pins are small and easily scratched, so they need a snug insert more than a strong box. Credentials and badges ship in batches sorted by team or event. A printed team name on each small box saves hours of sorting at the check-in desk. <a href="/product/cardboard-badge-packaging-boxes/">Badge and pin packaging boxes</a> keep each piece separate and presentable.</p>`,
    },
  ],
  faqHeading: 'Indianapolis packaging questions',
  faqs: [
    { q: 'When should Indy 500 merchandise packaging be ordered?', a: 'Lock the box structure in March and send final artwork in early April. That leaves production and shipping time before the track opens in May.' },
    { q: 'How do I run several merchandise designs affordably?', a: 'Keep one box and vary a printed sleeve or label. One dieline and one structural approval, with only the artwork changing.' },
    { q: 'Can a small game publisher order a first edition run?', a: 'Yes. The minimum is 100 boxes, so a first run of a few hundred to test demand before a larger print is realistic.' },
    { q: 'How should boxes be labeled for a convention hall?', a: 'Follow the show contractor\'s instructions for booth number, company name and delivery window. Label every side, since cartons are stacked at random on the dock.' },
    { q: 'Is it worth changing box dimensions to save on express freight?', a: 'If the change moves the parcel into a lower dimensional weight band, almost always. The saving repeats on every shipment and a new dieline costs nothing extra.' },
    { q: 'Why do outside dimensions matter more than inside ones?', a: 'Carriers measure the outside of the box. The board adds thickness on every side, so set the inside size with that allowance or the parcel can land just over a band.' },
    { q: 'Can you deliver to a third-party warehouse in Plainfield or Whitestown?', a: 'Yes. Send the warehouse receiving guide and any booking window at quote stage, since deliveries outside the window can be refused.' },
    { q: 'What protects medals and pins in transit?', a: 'A snug insert that holds each piece apart. Small metal items scratch against each other long before the box itself is damaged.' },
  ],
  products: [
    { path: '/product/cardboard-ornament-boxes/', note: 'Small collectible boxes for race month ornaments, die-cast cars and souvenir pieces sold to fans before and after race day.', industry: 'Gifts & souvenirs' },
    { path: '/product/cardboard-shadow-boxes/', note: 'Shadow boxes for framed race memorabilia, signed cards and pit passes that collectors want displayed rather than stored.', industry: 'Gifts & souvenirs' },
    { path: '/product/cardboard-rigid-lid-base-boxes/', note: 'Lid-and-base boxes for tabletop game publishers, the classic game box format that stacks well on store shelves and at convention tables.', industry: 'Music & entertainment' },
    { path: '/product/cardboard-rigid-drawer-boxes/', note: 'Drawer boxes for card decks, dice sets and game expansions, a small premium format that sells well at convention booths.', industry: 'Music & entertainment' },
    { path: '/product/cardboard-badge-packaging-boxes/', note: 'Small boxes for convention badges, lanyards and enamel pins, packed ahead of a show and shipped to the hall in time.', industry: 'Events & weddings' },
    { path: '/product/cardboard-presentation-boxes/', note: 'Presentation boxes for medals, rings and team awards handed out by sports governing bodies and athletic associations.', industry: 'Corporate & promotional' },
    { path: '/product/cardboard-postal-boxes/', note: 'Postal boxes for online sellers who ship late in the day, sized to fit parcel limits and pack quickly on a busy line.', industry: 'Subscriptions & ecommerce' },
    { path: '/product/cardboard-computer-accessory-boxes/', note: 'Accessory boxes for sensors, cables and small electronic parts from engineering shops that supply race teams.', industry: 'Electronics & tech' },
  ],
  shop: [
    { path: '/product/custom-size-cardboard-boxes/', label: 'Custom size boxes' },
    { path: '/product/cardboard-pill-packaging-boxes/', label: 'Pill packaging boxes' },
    { path: '/product/cardboard-sleeve-packaging/', label: 'Printed sleeves' },
  ],
  guides: [
    { path: '/resources/how-to-choose-a-shipping-box/', label: 'Choosing a shipping box' },
    { path: '/resources/reduce-packaging-and-shipping-costs/', label: 'Reducing shipping costs' },
  ],
  cta: { heading: 'Size an Indianapolis order', body: 'Send your carrier band table and a week of order dimensions. We will build the ladder to fit inside it.', label: 'Send my dimensions' },
};
