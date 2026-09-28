import type { LocationPage } from './types';
import { specTable } from '../../../lib/seo/blocks';

export const illinois: LocationPage = {
  slug: 'illinois', kind: 'state', name: 'Illinois', region: 'Midwest',
  title: 'Cardboard Boxes in Illinois | Food Manufacturing & Freight',
  description: 'Cardboard packaging for Illinois food manufacturers and distributors — shelf-ready cases, food-grade coatings and boxes specified for rail and intermodal freight.',
  h1: 'Cardboard Boxes for Illinois Food and Freight',
  eyebrow: 'Midwest',
  summary: 'Food manufacturing at scale, shelf-ready retail cases, and boxes specified for intermodal freight rather than parcels.',
  lede: `<p>Illinois sits at the junction of two things that shape packaging: a very large food manufacturing sector, and the country's densest rail freight interchange. Both push in the same direction — high volume, palletized, and specified against a retailer's requirements rather than your own.</p>
<p>Downstate adds a third pressure. Grain, seed and farm machinery move through the river towns and the Quad Cities, and their cartons go to dealers and parts counters rather than grocery shelves. That work needs a different brief from a snack line in the suburbs.</p>`,
  layout: 'form-at-end',
  sections: [
    {
      h2: 'Shelf-ready packaging for grocery',
      html: `<p>Most Illinois food manufacturers sell into grocery, and grocery buyers increasingly specify shelf-ready packaging rather than accepting whatever case you use. The requirement arrives fixed: case count, external case dimensions, tray height after opening, perforation position, front panel print area.</p>
<p>Those figures come from the retailer's fixture and replenishment model, not from your preference. Guessing at them is the most common reason a first sample gets rejected. Send us the spec sheet and we build to it.</p>
<p>The structure that has to satisfy all of it at once is <a href="/product/cardboard-shelf-ready-packaging/">shelf-ready packaging with a tear line</a>, where one perforation decides both how the case opens and how the tray then presents.</p>
<p>A first shelf-ready case usually goes through the same five steps:</p>
<ol>
  <li>Collect the retailer's case spec sheet and the planogram shelf height.</li>
  <li>Confirm the pack count and the product's own dimensions, with tolerances.</li>
  <li>We draw the dieline with the tear line and front print area marked.</li>
  <li>You approve a digital proof, then a physical sample if the buyer asks for one.</li>
  <li>Production runs in 7–10 business days once the sample is signed off.</li>
</ol>`,
    },
    {
      h2: 'Candy, chocolate and snack lines',
      html: `<p>Illinois has a long history of candy and confectionery making, and plenty of chocolate, gum and snack producers still run lines in the state. Their cartons carry a problem most food packaging does not: the product itself is sensitive to heat.</p>
<p>Chocolate that softens in a hot trailer and sets again comes out with bloom, and no carton prevents that alone. What the carton can do is avoid making it worse. A white or light kraft outer reflects more sun on a dock, and a snug fit stops pieces rubbing while they are soft.</p>
<ul>
  <li><strong>Seasonal peaks</strong> — Valentine's Day, Easter, Halloween and the holidays each need their own print, often on one shared structure.</li>
  <li><strong>Mixed SKUs</strong> — assortments need a tray or divider so each piece stays in its place.</li>
  <li><strong>Gift and retail</strong> — a lid that lifts cleanly matters more than board weight on a gift box.</li>
</ul>
<p>For boxed assortments, <a href="/product/cardboard-chocolate-packaging-boxes/">custom chocolate packaging boxes with inserts</a> hold each piece apart and take the seasonal artwork on a single dieline.</p>`,
    },
    {
      h2: 'Food-grade board and coatings',
      html: `<p>Food-contact orders are produced on food-grade board with food-safe inks, with the specification stated on the quote rather than assumed. What varies is the barrier, and the barrier is chosen from the product rather than from a price list:</p>
<ul>
  <li><strong>Dry goods</strong> — uncoated food-grade board. Fully recyclable, no barrier needed.</li>
  <li><strong>Greasy or buttery</strong> — a water-based dispersion coating, which resists fat while staying recyclable in most streams.</li>
  <li><strong>Wet or high moisture</strong> — a PE coating, which resists more and recycles considerably less easily.</li>
  <li><strong>Frozen</strong> — a moisture barrier plus a board grade that tolerates condensation cycles.</li>
</ul>
<p>The range runs from freezer-grade board that has to survive condensation to a dry carton where print quality is the whole job. <a href="/product/cardboard-frozen-food-boxes/">Frozen food boxes with moisture barriers</a> sit at the demanding end, because a coating that fails at temperature takes the print with it.</p>
<p>At the other end is a cracker or biscuit carton. The board never gets wet, and the specification is about print consistency across runs and a lid that recloses.</p>`,
    },
    {
      h2: 'Intermodal freight and what it does to a box',
      html: `<p>Freight moving by rail is stacked, held and shunted rather than handed between people. The yards around Chicago and Joliet see containers from both coasts change trains, and a load can sit for days between moves.</p>
<p>Compression under sustained load is the dominant risk, and vibration over long hauls works contents loose in a way a short truck run does not. That means Edge Crush Test rather than Mullen, and it means fit matters more than usual. A product that can move will move for a very long time.</p>
${specTable('How the route changes the carton', ['Route', 'Main risk', 'What to specify'], [
  ['<strong>Rail intermodal</strong>', 'Long dwell under stacked weight', 'ECT grade for the full stack, tight fit, fitted insert'],
  ['<strong>Truckload to a distribution center</strong>', 'Clamp and forklift handling', 'Square pallet pattern, corner strength'],
  ['<strong>Parcel from a plant</strong>', 'Drops and single-box handling', 'Cushioning and a mailer-style closure'],
])}
<p>A fitted insert is often a better investment than a heavier board. The <a href="/resources/corrugated-box-strength-guide/">corrugated box strength and ECT guide</a> shows how to size the grade to the stack rather than to the product.</p>`,
    },
    {
      h2: 'Downstate: farm machinery parts and seed',
      html: `<p>Farm equipment is a major industry in western Illinois, and replacement parts reach dealers in every farming county. A parts carton here is small, dense and oily, and it often waits on a dealer's shelf through a whole season before anyone opens it.</p>
<p>Seed and crop input companies ship a different mix: sample kits, trial packs and promotional pieces sent to growers ahead of planting. Those need to look good and survive a rural parcel route rather than stack six high.</p>
<p>Grain and ag chemicals also move out along the Illinois and Mississippi rivers to barge terminals. Packaging that reaches those terminals, from sample kits to spare parts for handling equipment, sees dust, damp air and rough handling. Plain kraft with a clear printed label tends to outlast glossy print there.</p>
<p>Where many small parts travel to one dealer together, <a href="/product/cardboard-bulk-shipping-trays/">corrugated bulk shipping trays for parts</a> let a whole order ride on one pallet and be picked straight onto a shelf.</p>`,
    },
    {
      h2: 'Display trays for the retail reset calendar',
      html: `<p>Grocery and convenience chains reset their shelves on a schedule, and promotional space is booked weeks ahead. A manufacturer who wins an endcap or a counter slot needs display packaging ready for that date, not a week after it.</p>
<p>That timing is the real constraint. Artwork, a structural sample and production all have to fit inside the gap between the buyer's yes and the reset. Allow for a proof round, then 7–10 business days of production, and free shipping to the store's distribution center.</p>
<p>For counter and shelf promotions, <a href="/product/cardboard-retail-display-trays/">printed retail display trays</a> ship flat, erect in seconds and carry the promotion on the front lip where a shopper sees it.</p>`,
    },
  ],
  faqHeading: 'Illinois packaging questions',
  faqs: [
    { q: "Can you build to a grocery retailer's shelf-ready specification?", a: 'Yes. Send the spec sheet — case count, external dimensions, tray height, perforation position and print area — and we build the dieline to it rather than to a standard format.' },
    { q: 'Are food-safe inks standard?', a: 'On food-contact orders, yes, along with food-grade board. The specification is written on the quote so you have the document rather than an assurance.' },
    { q: 'What coating suits frozen food packaging?', a: 'A moisture barrier that tolerates repeated condensation as the box moves between temperatures. A dispersion coating works for many frozen lines; heavily wet products need PE, with the recyclability trade-off that brings.' },
    { q: 'Does rail freight need different packaging from road?', a: 'It rewards stacking strength and tight fit. Compression under sustained load and long-duration vibration are the risks, so specify against ECT and use an insert rather than relying on void fill.' },
    { q: 'Can one dieline cover several product variants?', a: 'Yes, and it is the usual approach across a range. One structural approval and one tooling cost, with only the printed artwork changing per variant.' },
    { q: 'What tear-line placement do grocery buyers usually require?', a: 'A perforation that opens the case cleanly with one pull and leaves a tray whose front panel still holds its shape. The common failure is a tear line set too high, which looks tidy in a drawing and lets product tip forward on a shelf.' },
    { q: 'How do I protect chocolate in summer transit?', a: 'The carton cannot cool the product, but it can avoid making heat worse. A light outer, a snug fit that stops pieces rubbing while soft, and a route that avoids long dock waits all help. Insulated packaging is the step up for direct shipments.' },
    { q: 'Do grocery chains require a case code on the outer?', a: 'Case count, gross weight and a scannable code are close to universal, though placement rules vary by chain and are the part most often missed. Send the receiving guide with your artwork so the code lands where the chain expects it.' },
    { q: 'What suits a farm machinery parts carton that sits on a dealer shelf?', a: 'A tight-fitting box with a clear printed part label on two faces, so it can be found without being pulled out. Oily parts do better with a coated inner face that keeps residue from soaking through to the print.' },
    { q: 'Can two product lines on kraft and white board look like one brand?', a: 'Yes, by matching a spot ink rather than the board. The same ink reads differently on kraft and coated white, so we tune the ink for each substrate and proof them side by side.' },
  ],
  products: [
    { path: '/product/cardboard-snack-boxes/', note: 'Retail snack cartons for Illinois food brands launching single-serve and multipack formats into convenience and grocery aisles.', industry: 'Snacks & confectionery' },
    { path: '/product/cardboard-heart-shaped-boxes/', note: 'Heart-shaped boxes for Chicago chocolatiers and candy makers building Valentine lines that need to stand out on a seasonal shelf.', industry: 'Snacks & confectionery' },
    { path: '/product/cardboard-biscuit-packaging-boxes/', note: 'Cartons for cracker and cookie lines where print consistency across long runs matters more than any barrier coating.', industry: 'Bakery & desserts' },
    { path: '/product/cardboard-cookie-packaging-boxes/', note: 'Cookie boxes for Chicago bakeries selling gift tins, sampler packs and holiday assortments by the dozen.', industry: 'Bakery & desserts' },
    { path: '/product/cardboard-display-window-boxes/', note: 'Window boxes that show the product on an Illinois grocery or drugstore shelf, letting shoppers see the item before they buy.', industry: 'Retail stores' },
    { path: '/product/cardboard-product-packaging/', note: 'Printed retail cartons for Illinois consumer brands preparing for a store reset, with one dieline shared across several flavors.', industry: 'Retail stores' },
    { path: '/product/cardboard-meal-prep-boxes/', note: 'Meal prep boxes for Chicago kitchens and specialty food startups packing portioned meals for delivery and grab-and-go fridges.', industry: 'Specialty food' },
  ],
  shop: [
    { path: '/product/cardboard-shelf-ready-packaging/', label: 'Shelf ready packaging' },
    { path: '/product-category/food-related-cardboard-boxes/', label: 'Food packaging boxes' },
    { path: '/product/cardboard-frozen-food-boxes/', label: 'Frozen food boxes' },
  ],
  guides: [
    { path: '/resources/retail-packaging-guide/', label: 'Retail packaging guide' },
    { path: '/resources/food-packaging-box-guide/', label: 'Food packaging guide' },
  ],
  cta: { heading: 'Quote an Illinois food packaging run', body: 'Send the retailer specification or the product details and we will build to it.', label: 'Send a specification' },
};

export const ohio: LocationPage = {
  slug: 'ohio', kind: 'state', name: 'Ohio', region: 'Midwest',
  title: 'Cardboard Boxes in Ohio | Manufacturing & Auto Parts',
  description: 'Cardboard boxes for Ohio manufacturers and distributors — parts packaging with fitted inserts, returnable-alternative crates and bulk ordering.',
  h1: 'Cardboard Boxes for Ohio Manufacturing',
  eyebrow: 'Midwest',
  summary: 'Parts packaging with fitted inserts, corrugated alternatives to returnable containers, and distribution-scale ordering.',
  lede: `<p>Ohio's packaging demand is dominated by parts: automotive components, industrial hardware, and everything that moves between a supplier and an assembly line. Parts packaging is unusual because the box has to protect something dense and irregular, and it usually has to do it hundreds of times a week to a consistent standard.</p>
<p>Around that core sit older industries with their own demands. Toledo built its name on glass, Akron on rubber and polymers, and appliance and lighting plants still run across the state. Each one breaks a plain carton in a different way.</p>`,
  layout: 'form-in-hero',
  facts: [
    { label: 'Minimum', value: '100 boxes' },
    { label: 'Board', value: '32 to 90+ ECT' },
    { label: 'Delivery', value: 'Free, US-wide' },
  ],
  sections: [
    {
      h2: 'Parts packaging: the insert does the work',
      html: `<p>A dense metal component in a plain box is a puncture waiting to happen. The load concentrates on whatever corner it rests against, and the wall gives before the board grade is anywhere near its rating.</p>
<p>The fix is almost always geometry rather than board. A die-cut corrugated insert that stands the part off every face, or a divider grid where several identical parts travel together, prevents the contact that causes the failure.</p>
<p>Where one part travels alone, <a href="/product/cardboard-box-inserts/">a die-cut insert holding it clear</a> does more than any board upgrade will. We build it in four steps:</p>
<ol>
  <li>You send the part drawing, or post a physical sample with its weight.</li>
  <li>We set the cavity to the part's largest dimensions plus a small clearance.</li>
  <li>A sample insert goes back to you for a fit test on the real part.</li>
  <li>Once it fits, the dieline is held on file so every reorder matches.</li>
</ol>`,
    },
    {
      h2: 'Where corrugated replaces a returnable container',
      html: `<p>Returnable plastic totes make sense on a short closed loop with a reliable return leg. Where the return leg is unreliable — a distant supplier, a one-way shipment, a low-volume part — the accounting usually favors corrugated. An unreturned tote is a total loss; a corrugated box is not.</p>
${specTable('Tote or corrugated?', ['Situation', 'Better choice', 'Why'], [
  ['<strong>Short loop, steady volume</strong>', 'Returnable tote', 'The return leg is cheap and reliable'],
  ['<strong>One-way or export shipment</strong>', 'Corrugated', 'Nothing has to come back'],
  ['<strong>Volume swings by season</strong>', 'Corrugated', 'No idle fleet to store or wash'],
  ['<strong>Low-volume service part</strong>', 'Corrugated', 'Sized to the part, bought as needed'],
])}
<p>For heavier assemblies, <a href="/product/cardboard-heavy-duty-shipping-crates/">heavy-duty corrugated shipping crates</a> handle several hundred pounds strapped to a pallet, weigh less than timber, and are recyclable at the receiving end rather than a disposal cost.</p>`,
    },
    {
      h2: 'Glass, bottles and breakables from the Toledo tradition',
      html: `<p>Glass packaging in northwest Ohio ranges from container glass to tableware, lighting lenses and automotive glass. The common thread is that glass fails at a point, not across a surface. One contact between two pieces is enough.</p>
<p>So the specification starts with separation. Each piece gets its own cell, and the cell walls run the full height of the item so necks and rims never meet. Partition board also adds column strength, which lets a case of glass stack higher than an empty carton of the same grade would.</p>
<p>For multi-piece packs, <a href="/product/cardboard-divider-packaging/">cardboard divider packaging for glassware</a> sets the cells to the item and slots together without glue, which keeps the packing line quick.</p>`,
    },
    {
      h2: 'Appliances and clamp-truck handling',
      html: `<p>Ohio has long made household appliances, and appliance cartons meet a handling method most boxes never see. Distribution centers move them with clamp trucks that squeeze the sides of a unit load and lift it without a pallet.</p>
<p>That puts crushing force on the side panels rather than the top. The carton needs corner posts or edge boards that carry the clamp pressure into the frame of the appliance, and a top cap that protects controls and glass doors from a dropped load.</p>
<ul>
  <li><strong>Corner posts</strong> — take clamp pressure off the panels and the finish.</li>
  <li><strong>Base tray</strong> — keeps feet and leveling legs from punching through.</li>
  <li><strong>Printed handling marks</strong> — this side up, clamp here, do not stack beyond a set height.</li>
</ul>
<p>Built around those loads, <a href="/product/cardboard-appliance-packaging-boxes/">appliance packaging boxes with corner protection</a> are sized from the unit's own dimensions rather than a stock carton.</p>`,
    },
    {
      h2: 'Lighting and electrical components',
      html: `<p>Lighting research and manufacturing have deep roots around Cleveland, and electrical parts makers are spread across the state. Their packaging sits between industrial and retail: it has to protect a fragile bulb or driver and still hang on a store peg or sit on a contractor's shelf.</p>
<p>A bulb carton works best with an internal cradle that holds the glass off the ends, plus a window or a clear printed image of the fitting type. Contractors buy by base and wattage, so those details belong on the end panel, where a stacked box is read.</p>
<p>For retail and trade lines, <a href="/product/cardboard-led-bulb-packaging-boxes/">LED bulb packaging boxes with cradles</a> keep the lamp centered and print the spec on every face that shows on a shelf.</p>`,
    },
    {
      h2: 'Rubber, plastics and molded parts around Akron',
      html: `<p>Akron's tire industry left behind a wide base of rubber and polymer companies: seals, hoses, gaskets, molded housings and compounded pellets. These parts are light for their size and rarely break, so the packaging problem is different from metal.</p>
<p>Molded plastic parts scuff and deform rather than crack. They need a carton that stops them rubbing and a stack that does not press warm, freshly molded parts out of shape. Rubber goods can mark board they sit against for a long time, so a liner sheet keeps the carton clean for reuse inside a plant.</p>
<p>Because the parts are light, dimensional weight often costs more than the box. Sizing the carton to the part count, rather than using one large stock box for everything, is usually the biggest saving on the order.</p>`,
    },
    {
      h2: 'Heavy board for steel and machined goods',
      html: `<p>Steel service centers, foundries and machine shops ship castings, fasteners and machined blocks that outweigh anything a single-wall carton was designed for. The load is small in volume and very large in mass, so the box sees high pressure on a small base.</p>
<p>Triple wall board carries that weight on a pallet without timber, and it keeps its shape when a forklift nudges it. Pair it with a base pad that spreads the load and strapping through the base rather than tape across the top.</p>
<p>For the heaviest of these, <a href="/product/triple-wall-corrugated-cardboard-boxes/">triple wall corrugated boxes for heavy loads</a> replace a wooden box at a fraction of the weight and with no heat-treatment rules for export.</p>`,
    },
  ],
  faqHeading: 'Ohio manufacturing questions',
  faqs: [
    { q: 'What packaging suits dense metal components?', a: 'A tightly fitted box with a die-cut insert that keeps the part off every wall. Puncture from concentrated contact is the usual failure, and geometry solves it more cheaply than a board upgrade.' },
    { q: 'Can inserts be made to hold several different parts?', a: 'Yes. A single outer with two or three insert variants covers a family of parts without holding several complete box SKUs, and it is usually cheaper than the alternative.' },
    { q: 'Is corrugated a realistic alternative to returnable totes?', a: 'On one-way shipments and unreliable return legs, frequently. A tote that does not come back is a total loss; corrugated is consumed by design and priced accordingly.' },
    { q: 'How much weight will a corrugated crate carry?', a: 'Several hundred pounds when the load is evenly distributed and the crate is strapped to a pallet. Concentrated loads need an insert that spreads the weight across the base.' },
    { q: 'How do you decide between an insert and a heavier board?', a: 'By where the failure happens. If parts arrive marked or scuffed, that is contact between components and an insert fixes it. If the carton itself is crushing, that is compression and the board grade is the answer. A photograph of a failed shipment usually settles it.' },
    { q: 'Can one insert hold parts that vary slightly between batches?', a: 'Within a millimeter or two, yes — corrugated has enough give to absorb small variation. Beyond that, a divider grid sized to the largest part with a foam pad is more tolerant than a die-cut cavity.' },
    { q: 'What packaging suits a case of glass bottles or lenses?', a: 'A partitioned case with cells that run the full height of each item, so rims and necks never meet. The partitions also add stacking strength, which lets the case sit lower in a pallet stack safely.' },
    { q: 'Why do appliance cartons need corner posts?', a: 'Because warehouses move them with clamp trucks that squeeze the sides. Corner posts carry that pressure into the appliance frame rather than denting panels or the finish underneath.' },
    { q: 'How should a corrugated crate be closed for a heavy component?', a: 'Strapping through the base rather than tape across the top. Tape holds a lid closed; it does not carry load. The weight has to reach the pallet through the corner posts, and strapping keeps the walls in contact with them.' },
  ],
  products: [
    { path: '/product/cardboard-led-bulb-packaging-boxes/', note: 'Bulb boxes for Ohio lighting companies, with fitted inserts that stop glass and LED lamps from rattling in the carton.', industry: 'Electronics & tech' },
    { path: '/product/cardboard-router-packaging-boxes/', note: 'Retail boxes for routers, switches and electrical components, printed with product specs for distributors and store shelves.', industry: 'Electronics & tech' },
    { path: '/product/cardboard-computer-accessory-boxes/', note: 'Boxes for cables, adapters and small controls made by Ohio electrical manufacturers and sold through retail and trade counters.', industry: 'Electronics & tech' },
    { path: '/product/cardboard-cylindrical-boxes/', note: 'Tube boxes for jar candles and glass diffusers, a good fit for Ohio makers carrying on the glassware tradition around Toledo.', industry: 'Candles & home fragrance' },
    { path: '/product/cardboard-photo-frames-packaging/', note: 'Flat boxes for glass photo frames and home goods, protecting the corners and front panel on the way to Ohio retail shelves.', industry: 'Retail stores' },
    { path: '/product/cardboard-badge-packaging-boxes/', note: 'Small boxes for pins, badges and service awards that Ohio manufacturers present to employees and hand out at trade shows.', industry: 'Corporate & promotional' },
    { path: '/product/branded-cardboard-boxes/', note: 'Branded boxes for Ohio industrial companies sending sample kits and client gifts that carry the company look.', industry: 'Corporate & promotional' },
  ],
  shop: [
    { path: '/product/cardboard-industrial-parts-packaging/', label: 'Industrial parts packaging' },
    { path: '/product/cardboard-box-inserts/', label: 'Cardboard box inserts' },
    { path: '/product/cardboard-heavy-duty-shipping-crates/', label: 'Heavy duty crates' },
  ],
  guides: [
    { path: '/resources/cardboard-box-inserts-guide/', label: 'Specifying inserts' },
    { path: '/resources/boxes-for-heavy-products/', label: 'Boxes for heavy products' },
  ],
  cta: { heading: 'Spec a parts pack', body: 'Send the part dimensions and weight, or post us a sample. We will build the insert around it.', label: 'Start a parts brief' },
};

export const georgia: LocationPage = {
  slug: 'georgia', kind: 'state', name: 'Georgia', region: 'Southeast',
  title: 'Cardboard Boxes in Georgia | Export, Poultry & Distribution',
  description: 'Cardboard packaging for Georgia businesses — export crates that avoid timber heat-treatment rules, protein and poultry packaging, and distribution volume.',
  h1: 'Cardboard Packaging for Georgia',
  eyebrow: 'Southeast',
  summary: 'Export packaging that sidesteps timber regulations, protein and poultry boxes, and distribution-scale ordering.',
  lede: `<p>The Port of Savannah is one of the busiest container gateways in the country, and Georgia is one of the largest poultry producers. Between them they account for most of the packaging questions we get from the state. One is about weeks inside a steel box at sea; the other is about hours in a cold chain.</p>
<p>The rest of the state is just as specific. Peaches, pecans and Vidalia onions each have their own harvest window, and the carpet and flooring mills around Dalton ship some of the heaviest cartons we make.</p>`,
  layout: 'form-after-first-section',
  sections: [
    {
      h2: 'Stuffing a container bound for Savannah',
      html: `<p>A carton heading out through Savannah spends most of its life inside a sealed container. The steel walls heat by day and cool at night, and moisture in the air condenses on the ceiling and drips onto the top tier. Shippers call it container rain, and it soaks the cartons nearest the roof first.</p>
<p>The second issue is cube. A container is paid for whole, so cartons sized to fill the floor pattern without gaps cut the cost per unit and stop loads shifting. Gaps get filled with dunnage or they become a crush point when the ship rolls.</p>
${specTable('Export carton checklist', ['Check', 'Why it matters', 'What to specify'], [
  ['<strong>Top tier moisture</strong>', 'Condensation drips from the roof', 'Coated outer or a sheet cap over the load'],
  ['<strong>Floor pattern</strong>', 'Gaps let the load shift at sea', 'Carton footprint set to the container width'],
  ['<strong>Stack height</strong>', 'Bottom tier carries weeks of load', 'ECT grade for the full column, not one box'],
  ['<strong>Wood content</strong>', 'Timber needs ISPM 15 treatment', 'Corrugated crates and pallets are exempt'],
])}
<p>For heavy export goods, <a href="/product/cardboard-heavy-duty-shipping-crates/">heavy-duty corrugated export crates</a> avoid the heat-treatment and marking step that timber needs, and they weigh far less on the manifest.</p>`,
    },
    {
      h2: 'Poultry, eggs and the cold chain',
      html: `<p>Protein packaging is a leak and condensation problem before it is anything else. The box moves between temperatures, moisture forms on every surface, and untreated board absorbs it and weakens under the stack.</p>
<p>Poultry processors in north Georgia ship chilled and frozen product in volume, so the carton has to hold a pallet pattern through a blast freezer and a refrigerated trailer. <a href="/product/cardboard-meat-packaging-boxes/">Meat packaging boxes with moisture barriers</a> use a wet-strength board that keeps its rigidity through repeated condensation.</p>
<p>Egg producers face a gentler version of the same problem. The shell is the fragile part, so the tray or flat does the protecting and the outer case mostly carries the stack. Anything shipped direct to a customer rather than trucked short-haul needs an insulated liner and coolant sized to the route.</p>`,
    },
    {
      h2: 'Peaches, Vidalia onions and pecans',
      html: `<p>Georgia's best-known crops have short seasons and very different packaging needs. Getting the box right before harvest matters, because there is no time to change it once picking starts.</p>
<ul>
  <li><strong>Peaches</strong> — soft fruit that bruises under its own weight. Shallow layers, a tray or cell pack, and vents so field heat can escape.</li>
  <li><strong>Vidalia onions</strong> — a sweet onion with a thin skin that needs airflow in storage. Vented cartons and bags inside a carton both work.</li>
  <li><strong>Pecans</strong> — shipped in shell or shelled, much of it as holiday gifts. Retail boxes and gift packs rather than field cartons.</li>
</ul>
<p>For peaches and other soft fruit, <a href="/product/cardboard-fruit-packaging-boxes/">vented fruit packaging boxes for peaches</a> are set to a shallow depth so the bottom layer does not carry the whole box.</p>`,
    },
    {
      h2: 'Carpet tile and flooring from northwest Georgia',
      html: `<p>Dalton and the towns around it make a large share of the country's carpet and flooring. Broadloom ships on rolls, but carpet tile, vinyl plank and underlay ship in cartons, and those cartons are heavy for their size.</p>
<p>A flat, dense load like that punishes the bottom flaps and the corners. The carton needs a strong base, a snug fit so tiles cannot slide, and a weight that one person can still lift on a job site. A printed label with the style, dye lot and coverage saves the installer from opening the box to check.</p>
<p>Board choice here is about weight per carton rather than volume. The <a href="/resources/boxes-for-heavy-products/">packaging guide for heavy products</a> shows how to match the wall to the load without overbuilding it.</p>`,
    },
    {
      h2: 'Summer storage in a Georgia warehouse',
      html: `<p>Much of Georgia's distribution space along I-75 and I-85 is not air conditioned. Through a long, humid summer, corrugated board takes on moisture from the air and loses part of its stacking strength while it does.</p>
<p>A few habits cut the damage without changing the whole specification:</p>
<ol>
  <li>Store flat, unused board off the floor and away from dock doors.</li>
  <li>Plan stack height for summer conditions, not for a dry spring.</li>
  <li>Step up one board grade for loaded cartons held more than a few weeks.</li>
  <li>Rotate stock so older pallets ship first.</li>
</ol>
<p>Where the choice is between grades, the <a href="/resources/single-wall-vs-double-wall/">single wall versus double wall comparison</a> sets out when the extra wall pays for itself.</p>`,
    },
    {
      h2: 'Pine forests and recycled board',
      html: `<p>Georgia has one of the country's largest forestry sectors, and pulp and paperboard mills sit across the southern half of the state. Many Georgia buyers ask about fiber content because their own customers do.</p>
<p>Corrugated is widely recycled, and most boxes already contain recycled fiber. What varies is how much, and whether a coating or plastic window makes a box harder to recycle. For a poultry carton, a barrier is needed. For a gift pack or a retail box, uncoated kraft keeps the whole thing in the paper stream.</p>
<p>When a customer asks for a recycled claim, state only what the board supports. The <a href="/resources/recyclable-cardboard-packaging/">recyclable cardboard packaging guide</a> sets out which finishes keep a box recyclable.</p>`,
    },
    {
      h2: 'Gift packs for the holiday food trade',
      html: `<p>Georgia pecans, peanuts, candies and preserves are sold heavily as holiday gifts. The packaging for that trade is closer to retail than to farm: it has to look good on a table and still survive a parcel route in December.</p>
<p>A gift pack usually combines a printed outer with inserts for jars, bags or tins. Artwork changes each season while the structure stays the same, which keeps the cost down year after year.</p>
<p>For mixed assortments, <a href="/product/cardboard-gift-hamper-boxes/">cardboard gift hamper boxes with inserts</a> hold several products in place and print well enough to go straight under a tree.</p>`,
    },
  ],
  faqHeading: 'Georgia packaging questions',
  faqs: [
    { q: 'Do corrugated crates need ISPM 15 treatment for export?', a: 'No. The heat-treatment and marking requirements apply to solid wood packaging. Corrugated crates are exempt, which removes a cost, a lead time and a compliance risk from an export shipment.' },
    { q: 'What causes cartons to get wet inside a sealed container?', a: 'Condensation. The container heats by day and cools at night, and moisture collects on the roof and drips onto the top tier. A coated outer or a sheet over the top of the load protects the cartons most exposed.' },
    { q: 'What packaging suits chilled poultry distribution?', a: 'A moisture-barrier board that tolerates condensation cycles, and an insulated liner for anything traveling beyond a short trucked leg. Coolant is sized to the route rather than to the box.' },
    { q: 'How much can a corrugated export crate carry?', a: 'Several hundred pounds evenly distributed and strapped to a pallet. Above that, or where the crate must be reused for years, timber remains the better answer.' },
    { q: 'Can you ship boxes to a freight forwarder rather than our site?', a: 'Yes, with free shipping anywhere in the US. Give us the forwarder address, reference, receiving window and any pallet-height limit at quote stage so the delivery is accepted first time.' },
    { q: 'How deep should a peach box be?', a: 'Shallow enough that the bottom layer is not carrying the whole box. One or two layers with a tray or cell pack is typical for tree-ripe fruit, with vents so field heat can escape.' },
    { q: 'What board suits a heavy carton of carpet tile?', a: 'A double wall or stronger board with a solid base, sized so the tiles cannot slide. Keep the filled weight within what one installer can lift, and print the style and dye lot on the end panel.' },
    { q: 'Does a box stored through a Georgia summer need a higher grade?', a: 'If it holds weight while stored, yes. An empty box on a rack recovers most of its strength when the air dries. A loaded box deforms while weakened and keeps that deformation afterwards.' },
    { q: 'Can a pecan gift box change artwork each year?', a: 'Yes. Keep the same structure and dieline and only the printed artwork changes, so each new season is a print job rather than a new design.' },
  ],
  products: [
    { path: '/product/cardboard-rigid-drawer-boxes/', note: 'Drawer boxes for Georgia pecan halves, peach preserves and Vidalia onion relishes packed as upscale gifts for the holidays.', industry: 'Specialty food' },
    { path: '/product/cardboard-hexagon-rigid-boxes/', note: 'Hexagon boxes for pecan pralines, divinity and candy made in Georgia, a shape that reads as a gift on sight.', industry: 'Snacks & confectionery' },
    { path: '/product/cardboard-pillow-packaging-boxes/', note: 'Pillow boxes for single-serve pecan brittle, peach candy and treats sold at Georgia farm stands and roadside markets.', industry: 'Snacks & confectionery' },
    { path: '/product/christmas-cardboard-gift-boxes/', note: 'Christmas gift boxes for the holiday food trade, letting Georgia producers ship seasonal assortments to customers across the country.', industry: 'Gifts & souvenirs' },
    { path: '/product/cardboard-ribbon-closure-boxes/', note: 'Ribbon-tied boxes for Savannah and Atlanta gift shops selling local sweets, soaps and keepsakes to visitors.', industry: 'Gifts & souvenirs' },
    { path: '/product/cardboard-corporate-gift-packaging/', note: 'Corporate gift boxes for Atlanta companies sending clients Georgia pecans and treats at the end of the year.', industry: 'Corporate & promotional' },
    { path: '/product/lunch-cardboard-boxes/', note: 'Lunch boxes for Georgia chicken restaurants and caterers packing fried chicken, biscuits and sides for office orders.', industry: 'Restaurants & takeout' },
  ],
  shop: [
    { path: '/product/cardboard-heavy-duty-shipping-crates/', label: 'Heavy duty export crates' },
    { path: '/product/cardboard-meat-packaging-boxes/', label: 'Meat packaging boxes' },
    { path: '/product/cardboard-insulated-cold-boxes/', label: 'Insulated cold boxes' },
  ],
  guides: [
    { path: '/resources/boxes-for-heavy-products/', label: 'Boxes for heavy products' },
    { path: '/resources/corrugated-box-strength-guide/', label: 'Board strength guide' },
  ],
  cta: { heading: 'Quote a Georgia shipment', body: 'Tell us the weight and the destination. Export and cold chain both change the specification, and we would rather know first.', label: 'Request a quote' },
};

export const northCarolina: LocationPage = {
  slug: 'north-carolina', kind: 'state', name: 'North Carolina', region: 'Southeast',
  title: 'Cardboard Boxes in North Carolina | Furniture & Biotech',
  description: 'Cardboard packaging for North Carolina businesses — oversized furniture cartons, medical and laboratory packaging, and seasonal farm and holiday boxes.',
  h1: 'Cardboard Boxes for North Carolina',
  eyebrow: 'Southeast',
  summary: 'Oversized furniture cartons, laboratory and medical packaging, and seasonal boxes for sweet potatoes, Fraser firs and handmade pottery.',
  lede: `<p>North Carolina's packaging enquiries split along its geography. The Piedmont furniture belt around High Point needs very large, very strong cartons. The Research Triangle needs small, clean, precisely specified ones. The eastern farm counties need produce cartons by the truckload at harvest.</p>
<p>The one thing they share is that the standard catalog answer is rarely the right one. Each starts from the product and the route rather than from a stock size.</p>`,
  layout: 'form-at-end',
  sections: [
    {
      h2: 'Oversized cartons for furniture',
      html: `<p>Furniture packaging runs into a limit that has nothing to do with board: what one person can lift and maneuver. Above roughly 24 inches on the longest side, the conversation stops being about strength and starts being about handling.</p>
<p>That usually means double wall for panel strength, corner protection where the load concentrates, and a decision about whether the box should have handles at all. A die-cut handle encourages manual lifting, and on a heavy carton that is often the wrong behavior to encourage.</p>
${specTable('Furniture carton by piece type', ['Piece', 'Main risk', 'Specification'], [
  ['<strong>Upholstered chair</strong>', 'Bulky, light, easily crushed', 'Large single or double wall, top pad'],
  ['<strong>Case goods</strong>', 'Heavy, corner impacts', 'Double wall, corner posts, no handles'],
  ['<strong>Flat-pack components</strong>', 'Panels sliding and chipping', 'Tight fit, edge protectors, hardware pocket'],
  ['<strong>Tables and glass tops</strong>', 'Point impact on the surface', 'Fitted insert holding the top off every wall'],
])}
<p>Where the contents are bulky rather than dense, <a href="/product/large-cardboard-boxes/">large cardboard boxes for furniture</a> hold their shape across the span without needing the extra wall.</p>`,
    },
    {
      h2: 'Getting a High Point showroom piece to a buyer intact',
      html: `<p>Furniture sold at market has to reach retailers and homes looking exactly as it did on the showroom floor. Most damage claims come from the last mile, when a carton is dragged off a truck, walked through a doorway or stood on end.</p>
<p>A few steps catch the common failures before the first production run:</p>
<ol>
  <li>Measure the finished piece, then add clearance for pads on every face.</li>
  <li>Mark which faces carry weight and print orientation arrows to match.</li>
  <li>Place corner protection at every point the piece touches the carton.</li>
  <li>Ship the carton flat, with an assembly sheet, and test-pack one sample.</li>
</ol>
<p>Accent pieces and décor follow the same logic at a smaller scale. <a href="/product/cardboard-home-decor-packaging/">Home decor packaging with fitted inserts</a> suits lamps, mirrors and occasional pieces that ship alongside the larger items.</p>`,
    },
    {
      h2: 'Laboratory, medical and biotech packaging',
      html: `<p>Research Triangle work is the opposite problem: small, valuable and often fragile, with documentation requirements attached. A shock that a consumer product shrugs off can invalidate an instrument.</p>
<p>For genuinely shock-sensitive contents the two-box principle applies. An inner box holds the item snugly and sits suspended inside an outer with a cushioning gap. Foam is justified here in a way it rarely is elsewhere.</p>
<p><a href="/product/cardboard-medical-device-packaging/">Medical device packaging with an inner box</a> is built to that arrangement, with the inner dimensioned from the device rather than from a stock size. The approved dieline and board grade are held on file so every run matches the last.</p>
<p>Start-ups in the Triangle often need small quantities while a device is still in trials, then a larger run once it launches. The 100-box minimum and digital print suit that first stage, and the same dieline carries over to offset print when volumes grow.</p>`,
    },
    {
      h2: 'Reagents, kits and chemical-resistant cartons',
      html: `<p>Contract research groups and diagnostic companies across the Triangle ship reagent kits, sample collection packs and consumables. Those shipments raise questions a furniture carton never does:</p>
<ul>
  <li><strong>Leak containment</strong> — the carton must not wick a spill through to the outside print.</li>
  <li><strong>Cold packs</strong> — kits often travel with gel packs that sweat as they warm.</li>
  <li><strong>Labeling space</strong> — room for handling marks and any carrier-required labels.</li>
  <li><strong>Kit layout</strong> — an insert that shows the user what goes where.</li>
</ul>
<p>Where liquids or solvents are involved, <a href="/product/cardboard-chemical-safe-cardboard-packaging/">chemical-safe cardboard packaging with coated liners</a> keeps a leak inside the box. Regulated dangerous goods still need approved packaging, so tell us the contents at quote stage.</p>`,
    },
    {
      h2: 'Sweet potatoes and eastern farm crops',
      html: `<p>North Carolina grows more sweet potatoes than any other state, along with tobacco, peanuts and vegetables across the coastal plain. Sweet potatoes are cured and stored for months, then packed through the year as orders come in.</p>
<p>That rhythm changes the order pattern. Rather than one burst at harvest, packers need cartons steadily, often in a few sizes for grocery, food service and export. The carton has to take a damp, dense load and stack in a cool packing shed without softening.</p>
<p>For that work, <a href="/product/cardboard-vegetable-packaging-boxes/">vented vegetable packaging boxes for root crops</a> combine airflow with a base strong enough for a full carton of dense produce.</p>`,
    },
    {
      h2: 'Fraser fir trees and wreaths from the mountains',
      html: `<p>The mountain counties of western North Carolina are known for Fraser fir Christmas trees, and many farms also make wreaths and garland. A growing share of that is sold direct and shipped to customers in late November and December.</p>
<p>Fresh greenery is damp, sharp and needs air. A wreath box has to hold its shape around a ring of needles, breathe enough to stop mold during a few days in transit, and survive the busiest parcel week of the year. Vent holes, a snug depth and a printed care card inside the lid cover most of it.</p>
<p>Because the season is fixed, order dates are fixed too. Artwork should be approved in early fall, so production is finished long before the first cut.</p>`,
    },
    {
      h2: 'Seagrove pottery and mountain crafts',
      html: `<p>North Carolina has a long handmade tradition. Seagrove, in the Piedmont, is known for its many working pottery shops, and Asheville and the Blue Ridge towns are home to weavers, woodworkers, glassblowers and jewelers who sell through galleries, craft fairs and their own websites.</p>
<p>Handmade ware is hard to pack because no two pieces are quite the same. A mug or a bowl thrown on the wheel varies a little in height and width, so a box cut to the exact size of one piece can be loose around the next. The usual answer is a partitioned insert with a little spare room in each cell, filled with a crumpled paper wrap rather than foam.</p>
<p>Shows and holiday markets are where short runs pay off. A potter might need only a few hundred printed boxes for a fall sale, and digital print at that quantity keeps each collection in its own artwork without a plate cost.</p>
<p>For mugs, bowls and small vases shipped in sets, <a href="/product/cardboard-partitioned-insert-boxes/">partitioned insert boxes for handmade pottery</a> keep every piece in its own cell inside one printed outer.</p>`,
    },
  ],
  faqHeading: 'North Carolina questions',
  faqs: [
    { q: 'How large can a cardboard carton be?', a: 'Larger than most people expect — well past 24 × 18 × 18 inches, and pallet boxes go considerably beyond. The practical limit is usually manual handling rather than the board.' },
    { q: 'Should a heavy furniture carton have handles?', a: 'Often not. Handles encourage manual lifting, which is the wrong behavior above about 50 lb. Where they are needed they must be reinforced and positioned so the box hangs level, or they tear on the first lift.' },
    { q: 'What packaging suits laboratory instruments?', a: 'An inner box holding the instrument snugly, suspended inside an outer box with a cushioning gap. Foam is justified here where it usually is not, because the contents are genuinely shock sensitive.' },
    { q: 'What is the largest single-piece carton you can produce?', a: 'The limit is the board width on the corrugator rather than any rule about boxes. Beyond that width a carton is built as two pieces — a base and a telescoping lid, or a tray and sleeve — which is usually stronger anyway.' },
    { q: 'How is a furniture carton protected at the corners?', a: 'With corner pads or an integral die-cut post rather than more board on the panels. Furniture damage is almost always a corner impact, and the pad transfers the blow into the frame of the carton rather than into the item.' },
    { q: 'Do laboratory shipments need documentation with the packaging?', a: 'Where a protocol governs the shipment, the packaging usually has to be recorded rather than certified — dimensions, board grade and insert design held on file. We keep the approved dieline and can supply the specification sheet when asked.' },
    { q: 'Can you package reagent kits that travel with gel packs?', a: 'Yes. A coated liner or moisture-resistant board stops sweating gel packs from softening the carton, and an insert keeps the vials upright and separate from the coolant.' },
    { q: 'Should an oversized carton ship flat or assembled?', a: 'Flat, in nearly every case. An assembled carton of that size is mostly air on the freight invoice, and it arrives creased from handling. Flat-packed with an assembly sheet costs less to ship and reaches you square.' },
    { q: 'What carton suits sweet potatoes packed through the year?', a: 'A vented carton with a strong base, sized for the grade and pack weight you sell. Because packing runs year-round, a single approved size range reordered as needed works better than one huge harvest order.' },
    { q: 'How do you pack pottery that varies from piece to piece?', a: 'Size each cell for the largest piece in the range, then take up the difference with paper wrap. A cell cut tight to one sample leaves the next piece rattling, and a loose piece is the one that chips.' },
  ],
  products: [
    { path: '/product/cardboard-medical-device-packaging/', note: 'Cartons with fitted inserts for small medical devices from Research Triangle companies, keeping components secure through distribution.', industry: 'Health & wellness' },
    { path: '/product/cardboard-first-aid-kit-boxes/', note: 'First aid and test kit boxes for North Carolina health brands, with clear panels for contents and instructions.', industry: 'Health & wellness' },
    { path: '/product/cardboard-ppe-packaging-boxes/', note: 'Dispenser-style boxes for gloves, masks and lab consumables made or distributed by North Carolina life science suppliers.', industry: 'Health & wellness' },
    { path: '/product/cardboard-rigid-flip-top-boxes/', note: 'Flip-top gift boxes for Asheville and Outer Banks gift shops selling candles, soaps and local crafts to visitors.', industry: 'Gifts & souvenirs' },
    { path: '/product/christmas-cardboard-boxes/', note: 'Holiday boxes for mountain tree farms and wreath makers selling ornaments, garlands and small seasonal gifts alongside Fraser firs.', industry: 'Gifts & souvenirs' },
    { path: '/product/cardboard-ornament-boxes/', note: 'Ornament boxes with inserts for handmade glass and wood decorations sold in Blue Ridge shops during Christmas season.', industry: 'Gifts & souvenirs' },
    { path: '/product/cardboard-notebook-boxes/', note: 'Boxes for notebooks and branded stationery that Raleigh and Durham research firms hand out at conferences and onboarding.', industry: 'Corporate & promotional' },
  ],
  shop: [
    { path: '/product/large-cardboard-boxes/', label: 'Large cardboard boxes' },
    { path: '/product/cardboard-medical-device-packaging/', label: 'Medical device packaging' },
    { path: '/product/cardboard-mailing-boxes/', label: 'Resealable mailers' },
  ],
  guides: [
    { path: '/resources/packaging-fragile-products/', label: 'Packaging fragile products' },
    { path: '/resources/boxes-for-heavy-products/', label: 'Boxes for heavy products' },
  ],
  cta: { heading: 'Start a North Carolina brief', body: 'Furniture, laboratory or apparel — tell us which and we will start from the right place.', label: 'Send a brief' },
};

export const michigan: LocationPage = {
  slug: 'michigan', kind: 'state', name: 'Michigan', region: 'Midwest',
  title: 'Cardboard Boxes in Michigan | Auto Parts & Cold Weather',
  description: 'Cardboard packaging for Michigan businesses — automotive parts boxes with fitted inserts, seasonal produce packing, and how cold storage affects board.',
  h1: 'Cardboard Boxes for Michigan',
  eyebrow: 'Midwest',
  summary: 'Automotive parts packaging, seasonal produce, and what a cold unheated warehouse does to corrugated board.',
  lede: `<p>Two things come up in Michigan packaging conversations that come up nowhere else with the same frequency: automotive supply chains, and unheated winter storage.</p>
<p>Behind them sit industries that are just as Michigan in character. West Michigan builds office furniture, the northwest grows tart cherries and apples, and Battle Creek has been a breakfast cereal town for more than a century. Each needs something different from a box.</p>`,
  layout: 'form-in-hero',
  sections: [
    {
      h2: 'Automotive and supplier packaging',
      html: `<p>Automotive parts packaging is judged on consistency more than on any single specification. The same part ships weekly, the receiving process is fixed, and a box that varies causes more trouble than a box that is merely adequate.</p>
<p>That means agreeing a dieline once and holding it. We keep approved dielines on file, so a reorder needs a quantity and nothing else. Dense components fail by puncturing a wall they should never have touched, so a fitted insert is usually part of the spec.</p>
<p>Before a supplier's first shipment, the packaging usually has to clear a short list:</p>
<ol>
  <li>Pack quantity per carton agreed with the customer's material planner.</li>
  <li>Carton size that fits their standard pallet and rack footprint.</li>
  <li>A label panel sized for the customer's standard shipping label.</li>
  <li>A sample pack sent for approval before the first production run.</li>
</ol>
<p>For tier suppliers shipping to assembly plants, <a href="/product/cardboard-industrial-parts-packaging/">industrial parts packaging for automotive suppliers</a> holds a fixed pack count in a carton that stays the same order after order.</p>`,
    },
    {
      h2: 'Cold storage and unheated warehouses',
      html: `<p>Cold on its own does not weaken corrugated board. What weakens it is the moisture that condenses when cold stock meets warmer air. Moving pallets from an unheated warehouse into a heated packing area does exactly that, repeatedly, all winter.</p>
${specTable('What a Michigan winter does to board', ['Condition', 'Effect on the carton', 'Response'], [
  ['<strong>Dry cold storage</strong>', 'Little change in strength', 'None needed'],
  ['<strong>Cold pallet into a warm room</strong>', 'Condensation on every face', 'Let it acclimate before unwrapping'],
  ['<strong>Daily warm and cold cycles</strong>', 'Repeated wetting, lost stacking strength', 'Moisture-resistant coating'],
  ['<strong>Snowmelt on a loading dock</strong>', 'Wet bottom tier', 'Keep pallets off the dock floor'],
])}
<p>Lake-effect snow adds one more hazard on the west side of the state. Trailers arrive with snow on the load, and it melts once the doors close in a warm dock. A top sheet over the pallet keeps that meltwater off the top tier.</p>
<p>Neither coating nor acclimation costs much; both are usually skipped. The <a href="/resources/corrugated-box-strength-guide/">guide to corrugated strength and moisture</a> explains how much stacking strength wet board gives up.</p>`,
    },
    {
      h2: 'Cherries, apples and blueberries',
      html: `<p>Michigan's fruit season is short and intense, which makes ordering rhythm the interesting problem rather than specification. Harvest arrives in weeks rather than months, so the packaging decision is made once and lived with all season.</p>
<ul>
  <li><strong>Tart cherries</strong> — mostly processed, so bulk bins and totes matter more than retail cartons.</li>
  <li><strong>Sweet cherries and blueberries</strong> — small, soft fruit that ships in clamshells inside a vented master carton.</li>
  <li><strong>Apples</strong> — stored for months in controlled atmosphere, then packed through winter and spring.</li>
</ul>
<p>Order the season's full requirement in one run for the best unit price, and have it delivered before picking starts rather than months early. <a href="/product/cardboard-fruit-packaging-boxes/">Fruit packaging boxes with die-cut vents</a> are specified for the stack height the crop actually travels at.</p>`,
    },
    {
      h2: 'Office furniture components in West Michigan',
      html: `<p>Grand Rapids and the lakeshore towns are home to some of the best-known office furniture makers in the country. Their packaging moves panels, steel frames, work surfaces and chair bases between plants, finishers and installers.</p>
<p>Those parts are long, heavy and easily scratched. A carton that lets a powder-coated frame rub against a staple or a cut edge produces a warranty claim. The answer is a heavy board with fitted end caps and inside faces free of anything abrasive.</p>
<p>For the heaviest components, <a href="/product/triple-wall-cardboard-boxes/">triple wall cardboard boxes for furniture parts</a> replace wooden crates on the pallet and take forklift contact without collapsing.</p>`,
    },
    {
      h2: 'Cereal and packaged food around Battle Creek',
      html: `<p>Breakfast cereal made Battle Creek famous, and packaged food production is still spread across south-central Michigan. The retail package there is a folding carton, usually printed SBS paperboard, inside a corrugated shipper.</p>
<p>That split matters when ordering. The folding carton carries the brand and the nutrition panel, so print quality leads the spec. The shipper carries the load, so its ECT rating leads. Specify them separately and each can be as cheap as its job allows.</p>
<p>For branded retail packs and private-label lines, <a href="/product/cardboard-food-packaging/">printed cardboard food packaging cartons</a> use food-grade board and food-safe inks, stated on the quote.</p>`,
    },
    {
      h2: 'Aftermarket and service parts',
      html: `<p>Alongside production parts, Michigan ships a steady flow of aftermarket and service parts: sensors, filters, trim pieces and small assemblies that go to dealers and repair shops rather than assembly lines.</p>
<p>These cartons live a different life. They sit on a parts shelf for months, get picked one at a time and often ship on by parcel. That calls for a retail-style printed box with the part number on two faces, a closure that survives being opened for inspection, and an insert for anything with a connector or a glass face.</p>
<p>Short runs matter here too. A service part may sell a few hundred units a year, so the 100-box minimum and digital print keep low-volume SKUs in a proper branded box rather than a plain one.</p>`,
    },
    {
      h2: 'Farm markets and u-pick season',
      html: `<p>Roadside markets and u-pick orchards run from strawberry season to the apple and pumpkin weeks in fall. They sell by the carry-out box, and the box is part of the visit.</p>
<p>What matters is a handle that holds a full load of apples, a base that does not sag on a warm afternoon and a printed farm name that goes home with the customer. Short runs from 100 boxes make seasonal artwork affordable, and digital print keeps small quantities economical.</p>
<p>A market that also ships jams, dried cherries or cherry salsa through the winter can reuse the same printed look on a mailer, so the brand carries from the farm stand to the doorstep.</p>
<p>For carry-out fruit, <a href="/product/cardboard-boxes-with-handle/">cardboard boxes with handles for farm markets</a> fold flat for storage and assemble in seconds at the till.</p>`,
    },
  ],
  faqHeading: 'Michigan packaging questions',
  faqs: [
    { q: 'Does cold weather weaken cardboard boxes?', a: 'Cold itself does not. Condensation does — moisture forming when cold stock meets warmer air, repeatedly through a winter. A moisture-resistant coating and letting pallets acclimate before opening both help.' },
    { q: 'Do you keep our dieline on file for repeat orders?', a: 'Yes. Once a structure is approved, a reorder needs only a quantity and any artwork change. Production is normally 7–10 business days, and holding the dieline removes the approval step.' },
    { q: 'What causes an automotive parts carton to fail most often?', a: 'Contact between parts rather than crushing of the box. Metal components that touch mark each other long before the carton is at risk, so the fix is a divider or a die-cut insert.' },
    { q: 'When should a seasonal produce order be placed?', a: 'Several weeks before picking starts, so artwork approval and 7–10 business days of production finish before the fruit is ready. Ordering the whole season at once gives the best unit price.' },
    { q: 'Is there a minimum order for a seasonal run?', a: '100 boxes. For a short orchard season or a farm market that is often the whole requirement, and digital printing makes it viable at a sensible price.' },
    { q: 'Does a box stored in an unheated warehouse need a different specification?', a: 'Dry cold barely affects corrugated. What matters is the cycle: a box that warms in daylight and cools overnight collects condensation each time. Insulated storage or a coated board handles it.' },
    { q: 'How do office furniture parts avoid scratches in the carton?', a: 'Fitted end caps and inside faces with no staples or rough cut edges near the finish. The part should not be able to slide, because rubbing does more damage than impact on powder-coated steel.' },
    { q: 'Should a cereal carton and its shipper use the same board?', a: 'No. The retail carton is usually printed SBS paperboard chosen for print quality, while the shipper is corrugated chosen for stacking strength. Specifying them separately keeps each one as light as its job allows.' },
    { q: 'Does a printed produce box cost much more than a plain one?', a: 'One or two inks on kraft adds little at seasonal quantities, and the plate cost is spread across the run. Full-process print on a coated board costs more, and on a box that carries fruit for a week it rarely earns its place.' },
  ],
  products: [
    { path: '/product/cardboard-boxes-with-lid/', note: 'Lidded boxes for Traverse City dried cherries, jams and cherry salsa packed as gifts for visitors and online orders.', industry: 'Specialty food' },
    { path: '/product/small-cardboard-boxes/', note: 'Small printed boxes for Michigan blueberry and apple products sold at farm markets and u-pick stands through the season.', industry: 'Specialty food' },
    { path: '/product/cardboard-pastry-boxes/', note: 'Pastry boxes for Michigan farm bakeries selling cherry and apple pies, turnovers and hand pies during harvest season.', industry: 'Bakery & desserts' },
    { path: '/product/cardboard-cupcake-carrier-boxes/', note: 'Carrier boxes with inserts for Detroit and Grand Rapids bakeries packing cupcakes for parties and office orders.', industry: 'Bakery & desserts' },
    { path: '/product/folding-cardboard-boxes/', note: 'Folding cartons for granola, cereal bars and snack lines from Michigan food brands, printed crisp for grocery shelves.', industry: 'Snacks & confectionery' },
    { path: '/product/cardboard-power-bank-packaging-boxes/', note: 'Retail boxes for power banks and car chargers from Michigan automotive accessory brands, with inserts that hold the unit still.', industry: 'Electronics & tech' },
    { path: '/product/cardboard-gadget-kit-boxes/', note: 'Kit boxes for aftermarket sensors, tools and small car accessories sold through Michigan parts stores and online.', industry: 'Electronics & tech' },
    { path: '/product/cardboard-welcome-kit-boxes/', note: 'Welcome kits for West Michigan office furniture makers and automotive suppliers onboarding new staff or thanking dealers.', industry: 'Corporate & promotional' },
  ],
  shop: [
    { path: '/product/cardboard-industrial-parts-packaging/', label: 'Industrial parts packaging' },
    { path: '/product/cardboard-fruit-packaging-boxes/', label: 'Fruit packaging boxes' },
    { path: '/product-category/wholesale-cardboard-boxes/', label: 'Wholesale and call-off' },
  ],
  guides: [
    { path: '/resources/cardboard-box-inserts-guide/', label: 'Specifying inserts' },
    { path: '/resources/corrugated-box-strength-guide/', label: 'Board strength and moisture' },
  ],
  cta: { heading: 'Plan a Michigan order', body: 'Whether it is a weekly parts pack or one seasonal run, tell us the rhythm and we will structure the order around it.', label: 'Talk to us' },
};
