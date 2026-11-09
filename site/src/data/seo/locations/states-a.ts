import type { LocationPage } from './types';
import { specTable } from '../../../lib/seo/blocks';

export const california: LocationPage = {
  slug: 'california', kind: 'state', name: 'California', region: 'West',
  title: 'Cardboard Boxes in California | Custom Packaging, Wholesale',
  description: 'Custom cardboard boxes shipped to California businesses — produce packing in the Central Valley, beauty brands in LA, and ecommerce across the state.',
  h1: 'Cardboard Boxes for California Businesses',
  eyebrow: 'West',
  summary: 'Produce packing in the Central Valley, nut and date gift boxes, Bay Area hardware and fulfillment in the Inland Empire.',
  lede: `<p>California asks more different things of a cardboard box than any other state we ship to. A grower near Fresno needs a vented tray that stacks high in a cold room. A date grower in the Coachella Valley needs a gift box that stays neat through a hot August. A hardware startup in the South Bay needs a retail carton with an insert cut to the millimeter. A fulfillment operation in the Inland Empire needs three sizes and a price that holds all year.</p>
<p>We produce every one of those to order, in 7–10 business days after artwork approval, with free delivery anywhere in the United States. What follows is what tends to matter to each of those customers, region by region.</p>`,
  layout: 'form-in-hero',
  facts: [
    { label: 'Delivery', value: 'Free, US-wide' },
    { label: 'Production', value: '7–10 days' },
    { label: 'Minimum', value: '100 boxes' },
  ],
  sections: [
    {
      h2: 'Produce packing in the Central Valley',
      html: `<p>The farm counties running from Bakersfield up to Sacramento generate the state's most demanding packaging requirement, and it is not strength. It is airflow. Field-packed produce keeps respiring after harvest, and a sealed box spoils a load faster than a rough journey does.</p>
<p>That means die-cut vents and hand holes placed high on the side walls, where they move air without cutting into the corner posts that carry the stack. Because every one of those cuts removes load-bearing board, a vented box needs a higher grade than a plain box of the same size to stack the same.</p>
<p>That trade-off is already built into the <a href="/product/cardboard-vegetable-packaging-boxes/">vegetable packing boxes we produce</a>, where the grade is set from the vented panel area rather than from the flat sheet.</p>
<p>Shallow loads buy the strength back more cheaply. A single-layer tray carries less weight per stack, so the same vent pattern needs less extra grade. Cold-room humidity is the other factor. Corrugated loses a real share of its stacking strength in sustained damp, so anything going into refrigerated storage for more than a few days is normally specified a grade up.</p>`,
    },
    {
      h2: 'Almonds, pistachios and desert dates',
      html: `<p>California orchards grow most of the almonds and pistachios eaten in the country, and the Coachella Valley is home to the date gardens that supply Medjools each fall. Bulk nuts leave the hullers in tote bags and lined cartons. The custom box work sits further down the chain, with the family farms, roadside stands and online shops that sell roasted, flavored and gift-packed nuts and dates straight to shoppers.</p>
<p>Those products are light but oily, and sugar-rich dates turn sticky in a warm truck. The box has to keep grease off the print and hold a tidy arrangement through a long parcel trip. What usually works:</p>
<ul>
  <li>A grease-resistant liner or an inner pouch, so oil from roasted nuts never reaches the printed board.</li>
  <li>Fitted trays with shallow wells, so an assortment of dates or flavored almonds arrives in the order it was packed.</li>
  <li>A lid with a snug friction fit rather than a tuck flap, which keeps the gift closed once the tape is cut.</li>
  <li>Plain kraft outers for summer shipments, with the printed box riding inside where heat and scuffs cannot reach it.</li>
</ul>
<p>Holiday orders from corporate buyers are the busiest part of the year for this trade, so artwork should be settled by early fall. For mixed assortments, <a href="/product/cardboard-gift-hamper-boxes/">gift hamper boxes for nut assortments</a> hold several compartments inside one printed outer.</p>`,
    },
    {
      h2: 'Hardware and devices from the Bay Area',
      html: `<p>The consumer hardware companies around the South Bay buy packaging on a different basis from almost anyone else. The box sits on a retail shelf, gets opened on camera in reviews, and holds a product worth far more than its packaging. Tolerance is the number that matters. A device that shifts a few millimeters in its tray feels cheap in the hand, however good the print.</p>
<p>That points at a rigid or SBS outer with a fitted insert, cut from the product's real dimensions rather than a nominal size. Send a production unit if one exists, because a prototype is often a millimeter or two off the final shape. Headsets, wearables and anything with cables need a separate cavity for each part, so nothing rattles on the way to the customer.</p>
<p>One structure can then scale across a whole product family. <a href="/product/cardboard-vr-headset-boxes/">VR headset boxes with board inserts</a> show how a large, irregular device can be held by paperboard alone, with no foam.</p>`,
    },
    {
      h2: 'Fulfillment and the Inland Empire',
      html: `<p>The warehouse corridor around Ontario, Fontana and Riverside runs on a different clock. Volume is high, margins are thin, and much of what lands at the southern ports is broken down and reshipped from here. The decision that matters is the size ladder rather than any single box.</p>
<p>Three or four sizes that each cover a real share of orders beat seven sizes that each miss the volume break. A practical way to build the ladder:</p>
<ol>
  <li>Pull three months of order data and list the outer dimensions of what actually shipped.</li>
  <li>Group orders into clusters and size one box to the largest item in each cluster, plus padding.</li>
  <li>Drop any size that covers only a sliver of orders, and move those items up one size.</li>
  <li>Order the sizes that remain together, so they share one production run and one delivery.</li>
</ol>
<p>Carriers bill on dimensional weight, so the freight saving from a tighter fit repeats on every parcel. <a href="/resources/reduce-packaging-and-shipping-costs/">Our guide to reducing packaging costs</a> ranks the other levers by what they usually save.</p>`,
    },
    {
      h2: 'SB 54 and choosing materials that recycle',
      html: `<p>California has pushed harder on packaging waste than most states. SB 54, the state's producer responsibility law for packaging, moves the cost of packaging waste onto the brands that use it and steers covered packaging toward materials that are actually recycled or composted. The detailed rules are still being phased in, but the direction is clear enough to design for now.</p>
<p>For a cardboard box the practical rules are simple. Keep it to one material where you can. Use water-based coatings rather than plastic laminates, paper tape rather than plastic tape, and board inserts rather than foam. A window patch or a PE lining is the part most likely to cause trouble for a recycling claim.</p>
${specTable('Finishes and California recycling', ['Finish or component', 'Stays in the paper stream', 'Notes'], [
  ['<strong>Plain kraft or printed corrugated</strong>', 'Yes', 'The simplest claim to make'],
  ['<strong>Water-based dispersion coating</strong>', 'Yes', 'Repulps with the fiber'],
  ['<strong>Soft-touch or gloss lamination</strong>', 'Often not', 'A plastic film bonded to the board'],
  ['<strong>PE or wax lining</strong>', 'No', 'Has to be separated first'],
  ['<strong>Foam insert</strong>', 'No', 'Replace with a folded board insert'],
])}
<p>Where the brand makes a compostability claim, <a href="/product/cardboard-eco-friendly-compostable-boxes/">compostable eco-friendly cardboard boxes</a> keep the whole structure to fiber.</p>`,
    },
    {
      h2: 'Clean beauty and wellness brands statewide',
      html: `<p>California turns out a long list of natural skincare, supplement and wellness brands, from Orange County to Marin. Here the carton is a marketing surface, and the choices are about finish rather than flute: soft touch or matte, foil on the logo or nothing, printed interior or plain.</p>
<p>These brands also tend to make sustainability claims, which pulls against the finishes they like. A soft-touch laminate looks right and complicates recycling. An uncoated SBS carton with a single foil detail often gets the same effect on the shelf without the film.</p>
<p>The most common mistake from launching brands is spending the budget on the outside of a shipper that gets recycled in thirty seconds. A printed carton inside a plain kraft mailer usually reaches the customer better for less. For droppers and pumps, see <a href="/product/cardboard-cosmetic-serum-boxes/">serum boxes sized for dropper bottles</a>.</p>`,
    },
    {
      h2: 'Distance, ports and export freight',
      html: `<p>Two things shape specification here that do not apply everywhere. Distance is one. A shipment from Redding to San Diego covers more miles than a lot of interstate freight elsewhere, and it often moves palletized up and down I-5, which makes Edge Crush Test the figure to specify against.</p>
<p>The second is that a large share of the country's container trade moves through the ports at Los Angeles, Long Beach and Oakland. Export cargo can sit in a humid container for weeks, so the board grade should allow for damp as well as weight. A corrugated crate also avoids the heat-treatment rules that apply to solid wood packaging, which is worth knowing before specifying timber. See <a href="/product/cardboard-heavy-duty-shipping-crates/">heavy-duty corrugated shipping crates for export</a>.</p>`,
    },
  ],
  faqHeading: 'Ordering from California',
  faqs: [
    { q: 'How long does delivery to California take?', a: 'Production runs 7–10 business days from artwork approval, and delivery is included anywhere in the United States. Transit time on top of production depends on the destination within the state; we confirm it on the quote.' },
    { q: 'Do you have a warehouse in California?', a: 'No. We produce to order and ship nationwide, so there is no California stockholding and no local pickup. If a fixed delivery date matters, tell us at quote stage and we will confirm it before you commit.' },
    { q: 'Can boxes be delivered to a third-party fulfillment center in the Inland Empire?', a: 'Yes. Give us the receiving address, any booking reference and the pallet or carton labeling that site requires, and the shipment goes directly there.' },
    { q: 'What board grade suits produce shipping in the Central Valley?', a: 'Vented single wall handles most field-pack work, but the die cuts remove load-bearing board and cold-room humidity removes more. For anything stacking high or sitting in refrigeration for days, double wall is the safer specification.' },
    { q: 'Are food-grade boxes available for California food businesses?', a: 'Yes. Food-contact orders are produced on food-grade board with food-safe inks, and the specification is stated on the quote so it is documented rather than assumed.' },
    { q: 'Do you supply small California brands as well as large operations?', a: 'Minimum order is 100 boxes, and digital printing makes that viable at a sensible price. Prices start from $0.20 per box and depend on size, board, printing and quantity.' },
    { q: 'Are your boxes recyclable in California curbside collection?', a: 'Plain corrugated and boxes finished with a water-based dispersion coating stay in the paper stream and are accepted as cardboard. Wax and polyethylene laminates are not — they have to be separated first, and most households will not do it. If the recycling claim matters to your brand, say so at quote stage and we will keep the specification to a single material.' },
    { q: 'Can a Central Valley grower order for one harvest window rather than a full year?', a: 'Yes. Produce buying is seasonal and there is little advantage in holding boxes through the off-season, where humidity cycles cost strength anyway. Order the season\'s requirement in one production run for the unit price, and we can schedule delivery across two or three drops so the shed is not full in week one.' },
    { q: 'What changes when a beauty box ships monthly instead of once?', a: 'The failure mode moves from transit damage to inconsistency. A subscription customer sees twelve boxes a year and notices when the twelfth is a slightly different white from the first. That points at a coated board and a spot ink rather than a digital simulation, and at keeping the same approved dieline on file between runs.' },
    { q: 'Can you print barcodes or carton labels directly onto the box?', a: 'Yes, as part of the print rather than as an applied label. Send the symbology and the quiet-zone requirement with your artwork. Scanning reliability depends more on contrast and on flute direction beneath the code than on the printing method, so tell us which face gets scanned and we will orient the board around it.' },
  ],
  products: [
    { path: '/product/cardboard-cosmetic-serum-boxes/', note: 'Slim folding cartons for California clean-beauty serums, printable on uncoated board so a recycling claim on the box stays accurate.', industry: 'Beauty & cosmetics' },
    { path: '/product/cardboard-facial-mask-packaging-boxes/', note: 'Flat cartons for sheet masks and skincare sachets from Los Angeles beauty brands, sized to sit neatly in retail trays and gift sets.', industry: 'Beauty & cosmetics' },
    { path: '/product/cardboard-skincare-kit-boxes/', note: 'Kit boxes for California skincare brands bundling a cleanser, serum and cream into one routine set for launches and subscription drops.', industry: 'Beauty & cosmetics' },
    { path: '/product/cardboard-vr-headset-boxes/', note: 'Retail cartons with fitted board inserts for Bay Area hardware launches, where a device loose in its tray looks like a cheap one.', industry: 'Electronics & tech' },
    { path: '/product/cardboard-earbuds-packaging-boxes/', note: 'Compact boxes for earbuds and charging cases, giving South Bay audio startups a premium unboxing without a plastic clamshell.', industry: 'Electronics & tech' },
    { path: '/product/cardboard-mailing-boxes/', note: 'Printed mailers for California direct-to-consumer brands shipping out of Inland Empire fulfillment centers, built to survive parcel sorting and still look good.', industry: 'Subscriptions & ecommerce' },
    { path: '/product/cardboard-supplement-boxes/', note: 'Folding cartons for supplement jars and powders from California wellness brands, with room on the panels for labeling and ingredient copy.', industry: 'Health & wellness' },
  ],
  shop: [
    { path: '/product/cardboard-vegetable-packaging-boxes/', label: 'Vegetable packing boxes' },
    { path: '/product/cardboard-cosmetic-packaging/', label: 'Cosmetic packaging' },
    { path: '/product-category/cardboard-shipping-boxes/', label: 'Shipping and mailing boxes' },
  ],
  guides: [
    { path: '/resources/reduce-packaging-and-shipping-costs/', label: 'Reducing packaging costs' },
    { path: '/resources/food-packaging-box-guide/', label: 'Food packaging guide' },
  ],
  cta: { heading: 'Price a California order', body: 'Send dimensions and a quantity and a specialist replies with pricing, board options and a delivery date.', label: 'Request pricing' },
};

export const texas: LocationPage = {
  slug: 'texas', kind: 'state', name: 'Texas', region: 'Southwest',
  title: 'Cardboard Boxes in Texas | Industrial & Food Packaging',
  description: 'Cardboard boxes and corrugated crates shipped across Texas — oilfield and industrial parts, restaurant and food service packaging, and long in-state freight.',
  h1: 'Cardboard Boxes and Crates for Texas',
  eyebrow: 'Southwest',
  summary: 'Industrial parts packaging, food service volume and the freight distances that come with the biggest contiguous state.',
  lede: `<p>Texas packaging problems tend to be problems of weight, heat and distance. Oilfield and petrochemical parts are dense and awkward. Meat processing and food service buy in volumes where a cent a box adds up. And a delivery from Amarillo to Brownsville covers more ground than most people's idea of interstate freight.</p>
<p>We produce to order and deliver free to any Texas address, from the Panhandle to the Rio Grande Valley. The sections below follow the state's economy region by region rather than city by city.</p>`,
  layout: 'form-after-first-section',
  sections: [
    {
      h2: 'Permian Basin parts and oilfield supply',
      html: `<p>West Texas oilfield work produces some of the heaviest packaging requests we handle: valve bodies, pump parts, drill tooling and replacement seals that travel out to well sites from the Midland–Odessa supply base. Dense parts in small boxes are the hard case. The load sits on a fraction of the base, so a box rated for the total weight can still fail at one corner.</p>
<p>Two things usually solve it. The first is board grade, stepping up to triple wall once gross weight passes roughly 65 lb. The second is an insert that spreads the load across the base instead of letting it rest in one spot.</p>
${specTable('Board choice by part weight', ['Gross weight', 'Board', 'Closure'], [
  ['30–65 lb', 'Double wall, 48 ECT', 'H-taped regular slotted carton'],
  ['65–120 lb', 'Triple wall, 90+ ECT', 'Full overlap base'],
  ['120 lb and above', 'Corrugated crate', 'Strapped to a pallet'],
])}
<p>Oilfield freight is also rough freight. Boxes ride on flatbeds and in the backs of service trucks over caliche lease roads, so a printed part number and weight on two faces saves time at a site where nobody wants to open the wrong box. For the heaviest single parts, <a href="/product/triple-wall-corrugated-cardboard-boxes/">triple wall corrugated boxes for dense parts</a> carry the load without moving up to a crate.</p>`,
    },
    {
      h2: 'Gulf Coast refining and chemical products',
      html: `<p>The refineries and chemical plants strung along the coast from Beaumont to Corpus Christi ship a steady flow of lubricants, additives, sample kits and maintenance supplies. Much of it is liquid in bottles, jugs or pails, so the box has to contain a leak as well as carry a load.</p>
<ul>
  <li><strong>Leak containment.</strong> A coated inner face or a liner stops a small spill wicking through the board and weakening the whole case.</li>
  <li><strong>Hazard marks.</strong> Diamonds, UN numbers and orientation arrows can be printed on the carton. Classification stays with the shipper, so send us the marks and we print to them.</li>
  <li><strong>Cells.</strong> Dividers keep containers upright and apart, so one cracked bottle does not take the rest with it.</li>
  <li><strong>Coastal air.</strong> Humidity softens board, so stock stored near the coast needs a grade above what a dry inland building would use.</li>
</ul>
<p>Regulated goods often need a tested combination of container and outer, and we build to a supplied specification rather than guess at one. See <a href="/product/cardboard-chemical-safe-cardboard-packaging/">chemical-safe cardboard packaging for liquids</a>.</p>`,
    },
    {
      h2: 'Cattle country and boxed beef',
      html: `<p>Texas raises more cattle than any other state, and the Panhandle has several large beef processing plants. Boxed beef is what it sounds like: cuts vacuum-packed and shipped in corrugated cartons, chilled or frozen, to grocers and restaurants across the country.</p>
<p>Meat cartons fail through moisture before they fail through weight. Condensation forms every time a carton moves from a cooler into warm air, and a Texas loading dock in August makes that worse. A water-based moisture-resistant coating is an alternative to wax that keeps the carton in the paper recycling stream.</p>
<p>Smaller processors, ranch-direct beef brands and jerky makers use the same structures at lower volumes, often with printing that tells the ranch's story. For them the box is also the brand's first impression, so print quality matters as much as the coating. <a href="/product/cardboard-meat-packaging-boxes/">Meat packaging boxes with moisture-resistant coatings</a> are built for chilled and frozen handling.</p>`,
    },
    {
      h2: 'Barbecue, catering and restaurant supply',
      html: `<p>Texas restaurant groups, barbecue joints and caterers buy takeout packaging in quantities where the specification pays for itself fast. The recurring issue is grease. Untreated board soaks up rendered fat within minutes, and once it does the box weakens and looks poor on arrival.</p>
<p>A water-based dispersion coating handles most of it while keeping the box recyclable in most paper streams. For brisket, ribs and anything heavily sauced, a greaseproof liner performs better and separates cleanly. Vents placed high on the side walls let steam leave before it condenses on the lid and runs back into the board.</p>
<p>Catering adds weight and a drive to the venue. <a href="/product/cardboard-catering-trays/">Catering trays with reinforced bases</a> are built for full pans of meat that get carried, stacked in a van and then set out on a buffet line.</p>`,
    },
    {
      h2: 'Laredo, the border and the Rio Grande Valley',
      html: `<p>A large share of US–Mexico truck trade crosses at Laredo, and the Rio Grande Valley grows citrus, onions and vegetables through the winter. Both put cardboard on long truck routes north through the state.</p>
<p>Valley produce needs vented, stackable cartons that tolerate cooler humidity. Cross-border manufacturing freight needs clear marking and cartons that survive being opened for inspection and closed again. A few rules apply to both:</p>
<ol>
  <li>Print contents, count and origin on two adjacent faces so they can be read on a stacked pallet.</li>
  <li>Choose a closure that can be re-taped after inspection without tearing the flaps.</li>
  <li>Size cartons to build a stable pallet pattern with no overhang at the edges.</li>
  <li>Specify stacking strength for the whole trip, including hours in a trailer yard, not only the drive.</li>
</ol>
<p>For field-packed produce moving in volume, <a href="/product/cardboard-bulk-shipping-trays/">bulk shipping trays for produce loads</a> stack square and let air move up through the pallet.</p>`,
    },
    {
      h2: 'Distance, heat and why they change the board',
      html: `<p>An in-state Texas shipment is often palletized rather than sent as parcels, simply because of the distances. That moves the specification question from puncture resistance to stacking strength, which means Edge Crush Test rather than Mullen burst.</p>
<p>Summer heat compounds it. Sustained heat in a closed trailer softens hot-melt adhesives and can loosen plastic tape. On the Gulf side, humidity also cuts stacking strength over a multi-day haul. West Texas air is drier, which is kinder to board but harder on tape and on printed finishes left in the sun at a job site.</p>
<p>For loads that sit before they are unpacked, going up a grade is cheap insurance. Water-activated paper tape bonds into the fiber and tends to hold better in heat than pressure-sensitive plastic tape.</p>`,
    },
  ],
  faqHeading: 'Texas ordering questions',
  faqs: [
    { q: 'Do you ship to rural Texas addresses?', a: 'Yes. Delivery is included anywhere in the United States, including ranch, lease and small-town addresses in West Texas and the Panhandle. We produce to order, so lead time is 7–10 business days of production plus transit.' },
    { q: 'Are corrugated crates acceptable for international shipments?', a: 'For many loads, yes. The international heat-treatment and stamping rules cover solid wood packaging only, so an all-corrugated crate ships without them. It is also lighter than timber, which lowers the freight bill on air and ocean cargo.' },
    { q: 'Which board grade suits a load crossing Texas in July?', a: 'One grade above what the same load would need in November, if it sits on a pallet before it is unpacked. Heat softens adhesive and Gulf humidity does the rest, and stacking strength falls with both. The extra grade costs a few cents a box against a load that arrives leaning.' },
    { q: 'How do you stop a brisket box going soggy?', a: 'Coat it for fat rather than for water, and vent it high. A dispersion coating or a greaseproof liner handles the grease, and vents near the top of the side walls let steam out before it condenses. Where the holes sit matters more here than the board grade.' },
    { q: 'Can one order be split across several Texas sites?', a: 'Yes. One approved dieline produced in a single run gives every site an identical box. Send all the delivery addresses at quote stage so the split freight is priced upfront rather than added afterwards.' },
    { q: 'Can you print hazard marks on cartons for chemical products?', a: 'Yes. We print diamonds, UN numbers and handling arrows as part of the artwork. Classifying the goods and choosing the required marks is the shipper\'s job, so send the marking specification and we reproduce it exactly.' },
    { q: 'What should a ranch-direct beef brand use for frozen shipping?', a: 'A moisture-resistant printed outer with an insulated liner and coolant sized to the route. The outer carries the brand and the stacking load; the liner does the temperature work. Orders start at 100 boxes, which suits a small ranch testing direct sales.' },
    { q: 'Is a corrugated crate strong enough for oilfield components?', a: 'That depends on the load path rather than the weight alone. Corrugated carries compression through the corners well and point loads badly, so a heavy component resting on a flat panel needs an insert that transfers the weight into the corner posts. Send the component dimensions and gross weight and we will specify against them.' },
  ],
  products: [
    { path: '/product/cardboard-burger-boxes/', note: 'Clamshell burger boxes for Texas restaurants and food trucks, holding heat and shape through a delivery run across a sprawling metro.', industry: 'Restaurants & takeout' },
    { path: '/product/cardboard-takeout-box/', note: 'Grease-resistant takeout boxes for barbecue joints and Tex-Mex kitchens sending brisket plates, tacos and sides out the door.', industry: 'Restaurants & takeout' },
    { path: '/product/cardboard-sandwich-wedge-boxes/', note: 'Wedge boxes for sandwich shops and catering lunches, showing the filling through the front while keeping bread fresh in Texas heat.', industry: 'Restaurants & takeout' },
    { path: '/product/small-cardboard-food-boxes/', note: 'Small food boxes for Texas jerky, rubs and barbecue sauce brands selling at markets, in gift shops and online.', industry: 'Specialty food' },
    { path: '/product/custom-cardboard-boxes-with-logo/', note: 'Logo boxes for oilfield service and energy companies sending branded gifts and kits to clients across the Permian and Gulf Coast.', industry: 'Corporate & promotional' },
    { path: '/product/cardboard-promotional-packaging-boxes/', note: 'Promotional boxes for Houston and Dallas companies handing out trade-show merchandise, safety awards and client appreciation gifts.', industry: 'Corporate & promotional' },
    { path: '/product/cardboard-phone-accessory-boxes/', note: 'Hanging and shelf boxes for phone cases and chargers sold through border-town retailers and Texas convenience store chains.', industry: 'Retail stores' },
  ],
  shop: [
    { path: '/product/cardboard-industrial-parts-packaging/', label: 'Industrial parts packaging' },
    { path: '/product/cardboard-heavy-duty-shipping-crates/', label: 'Heavy duty crates' },
    { path: '/product/cardboard-catering-trays/', label: 'Catering trays' },
  ],
  guides: [
    { path: '/resources/boxes-for-heavy-products/', label: 'Boxes for heavy products' },
    { path: '/resources/food-packaging-box-guide/', label: 'Food packaging guide' },
  ],
  cta: { heading: 'Get a Texas quote', body: 'Tell us the weight, the size and the quantity. We will specify the board and come back with a price.', label: 'Request a quote' },
};

export const florida: LocationPage = {
  slug: 'florida', kind: 'state', name: 'Florida', region: 'Southeast',
  title: 'Cardboard Boxes in Florida | Humidity, Cold Chain & Retail',
  description: 'Cardboard packaging for Florida businesses — how humidity changes board specification, cold chain for seafood and produce, and tourism retail packaging.',
  h1: 'Cardboard Packaging for Florida',
  eyebrow: 'Southeast',
  summary: 'Where humidity changes the board specification, plus cold chain for seafood and produce and packaging for tourism retail.',
  lede: `<p>Florida is the state where the climate genuinely changes the packaging answer. Corrugated board is hygroscopic: it takes up moisture from the air, and as it does it loses stacking strength. In sustained high humidity that loss is large enough that a box specified for a dry warehouse will fail in a Florida one.</p>
<p>Most of what follows comes back to that, plus a cold chain, a hurricane season and a tourism trade that are all unusually large here. We ship free to every Florida address, from Pensacola to Key West, and specify each order for the air the box will actually sit in.</p>`,
  layout: 'form-at-end',
  sections: [
    {
      h2: 'What humidity does to a box, and what to do about it',
      html: `<p>Fiber absorbs water, the bond between liner and flute softens, and the board's ability to resist crush drops. It is not a small effect and it is not linear. The loss speeds up as humidity rises and as time under load extends.</p>
<p>Three practical responses:</p>
<ol>
  <li><strong>Specify a grade up</strong> for anything stored more than a few days in a space without air conditioning. The cost of double wall over single wall is small against a collapsed stack.</li>
  <li><strong>Ask for a moisture-resistant coating</strong> where the box sits in refrigeration or outdoors. It slows absorption considerably.</li>
  <li><strong>Reduce stack height rather than trusting the grade.</strong> Board creeps under sustained load, and humidity speeds creep up. Two pallets stacked lower often outperform one stacked high.</li>
</ol>
<p><a href="/resources/corrugated-box-strength-guide/">The corrugated box strength guide</a> covers how Edge Crush Test figures translate into real stacking limits.</p>`,
    },
    {
      h2: 'Matching the board to where it will sit',
      html: `<p>The same box can be right in one Florida building and wrong in the one next door. What decides it is the air around the box and how long it sits there under load.</p>
${specTable('Florida storage conditions and board choice', ['Where the box sits', 'Main risk', 'Suggested specification'], [
  ['<strong>Air-conditioned warehouse</strong>', 'Low', 'Standard grade for the load'],
  ['<strong>Open-sided shed or garage</strong>', 'Heat and humidity', 'One grade up, dispersion coating'],
  ['<strong>Cold room or reefer trailer</strong>', 'Condensation', 'Double wall with a moisture-resistant coating'],
  ['<strong>Outdoor or open-front display</strong>', 'Sun, rain and damp air', 'Coated board and a lower stack'],
  ['<strong>Export container to the Caribbean</strong>', 'Weeks of damp', 'Double wall minimum, desiccant in the load'],
])}
<p>Florida's ports carry a lot of trade with the Caribbean and Latin America, and that cargo can sit in a container for weeks before it is opened. If you are not sure which row applies, describe the storage and the route on the quote request. It changes the price by less than a failed pallet costs.</p>`,
    },
    {
      h2: 'Seafood and the cold chain',
      html: `<p>Commercial boats on the Gulf and Atlantic coasts land shrimp, grouper, snapper and, in season, stone crab, and a lot of it ships chilled to restaurants and customers out of state. When a chilled box meets warm humid air, moisture forms on every surface, including inside the board.</p>
<p>Seafood needs a moisture barrier and an insulating liner working together, with the coolant sized to the route rather than to the box. Gel packs suit overnight routes; longer transit needs more coolant mass and a tighter lid. The outer should also resist leaks, because a wet parcel is one a carrier may refuse to keep moving.</p>
<p><a href="/product/cardboard-seafood-packaging-boxes/">Seafood packaging with a moisture barrier</a> is built for that combination, and pairs with an insulated liner for overnight service.</p>
<p>Live product such as stone crab claws or Gulf shrimp for restaurant kitchens often moves on a tight weekly schedule. Printing the handling instructions and the receiving date on two faces of the box helps a busy kitchen move it straight into the cooler.</p>`,
    },
    {
      h2: 'Citrus groves, winter vegetables and gift fruit',
      html: `<p>The citrus groves of central and south Florida and the winter vegetable farms further south reverse the priority. The load comes in from the field warm and needs to lose heat rather than hold it, so ventilation matters more than insulation. Tomato and pepper growers ship through the cooler months, when much of the country cannot grow them outdoors.</p>
<p>Gift fruit is its own trade. Florida oranges and grapefruit have been mailed north as holiday gifts for generations, and those boxes need to look good as well as breathe. A printed lid, a tray with cups that stop each fruit rolling, and vents placed where they do not spoil the artwork make up the usual brief.</p>
<p>For packing-house work, <a href="/product/cardboard-fruit-packaging-boxes/">fruit packaging boxes with die-cut vents</a> are graded to make up for the board the vents remove.</p>`,
    },
    {
      h2: 'Planning around hurricane season',
      html: `<p>From June through November, hurricane season shapes how Florida businesses plan their stock. Two packaging questions come up every year.</p>
<p>The first is timing. Carriers pause routes when a storm approaches, and ports and highways can close for days. Order ahead of the season rather than during it, and hold enough to ride out a week of disruption.</p>
<p>The second is product. Emergency kits, first aid supplies and storm-prep bundles sell hard before landfall, and retailers and distributors assemble them in volume. A good kit box is:</p>
<ul>
  <li>Sturdy enough to be thrown in a car trunk and stay closed.</li>
  <li>Printed with a contents list on the outside, so nobody opens it to check.</li>
  <li>Fitted with a handle or a tuck lid that closes again after use.</li>
  <li>Coated enough to shrug off a damp garage for a season or two.</li>
</ul>
<p><a href="/product/cardboard-first-aid-kit-boxes/">First aid kit boxes with printed contents</a> are a common starting point for these ranges.</p>`,
    },
    {
      h2: 'Retail and tourism packaging',
      html: `<p>Gift and souvenir retail makes up a larger share of Florida's packaging demand than it does almost anywhere else, and it has an unusual constraint. A meaningful proportion of what is sold ends up packed in a suitcase.</p>
<p>That rewards packaging that is light, that protects without bulk, and that survives being sat on. A <a href="/product/cardboard-rigid-lid-base-boxes/">rigid lid and base box</a> reads as a gift and holds its shape; a folding carton with a fitted insert weighs less and travels flatter. Which one is right depends on whether the box is the gift or just carries it.</p>
<p>Theme-park and beach-town shops also sell small items in large numbers: keychains, magnets, shells and small jewelry. A small printed box turns a low-priced item into a gift and makes it easier to hang on a peg or stand on a counter. In open-front beach stores, humidity strikes again, and an uncoated carton can curl at the edges within a season.</p>`,
    },
  ],
  faqHeading: 'Florida packaging questions',
  faqs: [
    { q: 'How much strength does Florida humidity actually cost?', a: 'Enough to plan around. Corrugated reaches moisture balance with the air within a day or two and at that point holds noticeably less stacking strength than it did dry. Most of the loss comes with that first exposure, so for storage without air conditioning, specify a grade above what a dry warehouse would need.' },
    { q: 'Can boxes be moisture resistant and still recyclable?', a: 'A water-based dispersion coating slows moisture absorption considerably and repulps with the fiber, so the box still goes in as cardboard. A wax or polyethylene laminate resists more but has to be separated first, which most recyclers will not do.' },
    { q: 'What packaging suits shipping seafood from Florida?', a: 'An insulated box with a moisture barrier, sized around the coolant as much as the product. Condensation is the specific risk here — a box that handles cold but not damp fails on the second day.' },
    { q: 'Do you deliver to Florida during hurricane season?', a: 'We ship nationwide year-round, but severe weather can delay carriers. If you have a fixed date, tell us at quote stage and build contingency into the order rather than into the delivery.' },
    { q: 'What vent pattern suits citrus shipped in warm weather?', a: 'Vents on the side walls rather than the ends, placed high, and aligned between layers so air keeps moving up the stack. Field heat has to leave through the stack, and a pattern that does not line up between layers moves almost no air at all.' },
    { q: 'Can you deliver to the Keys or a barrier-island address?', a: 'Yes, though those routes add transit days and are the first to pause under a storm advisory. Give us the delivery address at quote stage — freight to these addresses is priced differently, and we would rather show it upfront than adjust an invoice later.' },
    { q: 'Do you make packaging for holiday gift fruit?', a: 'Yes. Gift fruit boxes combine a printed lid, a cupped tray that keeps each piece from rolling, and vents placed around the artwork. Order ahead of the holiday season so production does not compete with the packing rush.' },
    { q: 'Will a printed carton hold up in an open-front beach store?', a: 'Uncoated board in that air softens and curls within a season. A heavier board with a coating on the printed face holds its shape long enough to sell through, and costs little more.' },
  ],
  products: [
    { path: '/product/cardboard-keychain-boxes/', note: 'Small printed boxes for keychains and trinkets sold in Florida beach shops and theme-park gift stores, easy to pack in a suitcase.', industry: 'Gifts & souvenirs' },
    { path: '/product/cardboard-pyramid-boxes/', note: 'Pyramid boxes for souvenir candy, shells and resort gifts, a shape that stands out on a crowded Florida gift-shop shelf.', industry: 'Gifts & souvenirs' },
    { path: '/product/cardboard-gable-boxes/', note: 'Gable boxes with a carry handle for Florida citrus candies, marmalades and gift fruit sampler packs bought by winter visitors.', industry: 'Specialty food' },
    { path: '/product/cardboard-sushi-boxes/', note: 'Sushi boxes for coastal Florida restaurants sending out fresh seafood rolls, with coated board that handles humidity and condensation.', industry: 'Restaurants & takeout' },
    { path: '/product/cardboard-salad-boxes/', note: 'Salad and poke boxes for Florida cafes and beach-side takeout counters, sealing well so dressing stays inside in humid air.', industry: 'Restaurants & takeout' },
    { path: '/product/cardboard-cosmetic-jar-boxes/', note: 'Jar boxes for Florida sunscreen, after-sun balm and skincare brands selling to tourists in resort boutiques and pharmacies.', industry: 'Beauty & cosmetics' },
    { path: '/product/cardboard-hanging-display-packaging/', note: 'Peg-hook boxes for sunglasses, lanyards and small accessories sold at Florida attraction stores and airport retail counters.', industry: 'Retail stores' },
  ],
  shop: [
    { path: '/product/cardboard-insulated-cold-boxes/', label: 'Insulated cold boxes' },
    { path: '/product/cardboard-seafood-packaging-boxes/', label: 'Seafood packaging' },
    { path: '/product/cardboard-fruit-packaging-boxes/', label: 'Fruit packaging boxes' },
  ],
  guides: [
    { path: '/resources/corrugated-box-strength-guide/', label: 'Board strength and humidity' },
    { path: '/resources/food-packaging-box-guide/', label: 'Food packaging guide' },
  ],
  cta: { heading: 'Specify a Florida order', body: 'Tell us where the boxes will be stored and for how long. Humidity changes the answer, and we would rather get it right first time.', label: 'Ask for a specification' },
};

export const newYork: LocationPage = {
  slug: 'new-york', kind: 'state', name: 'New York', region: 'Northeast',
  title: 'Cardboard Boxes in New York | Fashion, Retail & Ecommerce',
  description: 'Custom cardboard boxes for New York businesses — apparel and accessories, specialty food, and packaging built for dense urban delivery and small stockrooms.',
  h1: 'Cardboard Boxes for New York Businesses',
  eyebrow: 'Northeast',
  summary: 'Upstate orchards, dairy, maple and visitor gifts, plus precision parts and winter storage beyond the city.',
  lede: `<p>Most people picture one city when they hear New York, but the state's packaging demand is spread across orchards, dairy farms, maple woods, tourist towns and manufacturing towns running from the Hudson Valley to Buffalo. The five boroughs are covered on our page on <a href="/locations/new-york-city/">packaging for New York City businesses</a>. This page is about the rest of the state, and about downstate brands whose goods are made upstate.</p>
<p>Two things tie the state together from a packaging point of view: long winters that change how boxes are stored and sealed, and seasonal producers who need their packaging inside a narrow window.</p>`,
  layout: 'form-in-hero',
  facts: [
    { label: 'Minimum', value: '100 boxes' },
    { label: 'Delivery', value: 'Free, US-wide' },
    { label: 'Call-off', value: 'Staged delivery available' },
  ],
  sections: [
    {
      h2: 'Orchards of the Hudson Valley and Lake Ontario',
      html: `<p>Apple orchards line the Hudson Valley and the southern shore of Lake Ontario, and the harvest runs from late summer well into the fall. Wholesale fruit moves in the bins and cartons the packing houses already use. The part of the trade that needs custom boxes is the direct side: farm stands, pick-your-own orchards, orchard bakeries and mail-order gift packs.</p>
<p>Those customers want a box that carries a few pounds of fruit, has a handle, and takes the orchard's name home in the car. A handled gable box does that without a bag, and it ships flat until the season opens. Apple donuts, pies and jars of apple butter ride out in the same structures from the same stand.</p>
<p><a href="/product/cardboard-gable-boxes/">Handled gable boxes for farm stands</a> start at 100 units, so a small orchard can print its own rather than using stock boxes.</p>`,
    },
    {
      h2: 'Dairy, yogurt and farmstead cheese',
      html: `<p>Dairy is the largest part of New York agriculture, and the state's plants turn a great deal of that milk into yogurt and cheese. For large processors, the corrugated side of dairy is shipping cases and shelf-ready trays. For small creameries and farmstead cheese makers selling direct, the needs are smaller and more particular:</p>
<ul>
  <li>Carriers for glass milk bottles, which are back in farm shops and at farmers markets.</li>
  <li>Gift boxes for cheese assortments, with an insulated liner for warm-month shipping.</li>
  <li>Moisture-resistant cartons for anything that lives in a walk-in cooler.</li>
  <li>Clear space on the box for dates and handling instructions.</li>
</ul>
<p>Cheese gift boxes sell hardest in the fall and before the holidays, and the insulated liner can be dropped from winter orders when the weather does the cooling.</p>
<p>Returnable glass is the most specific of these, because the carrier has to survive many trips between farm and kitchen. <a href="/product/cardboard-milk-bottle-holders/">Milk bottle holders with carry handles</a> keep two or four bottles upright and apart.</p>`,
    },
    {
      h2: 'Visitor gifts from Niagara Falls to Lake Placid',
      html: `<p>Upstate New York draws visitors year round: summer crowds at Niagara Falls, hikers and skiers around Lake Placid, baseball fans in Cooperstown, and weekend drivers touring the Finger Lakes towns. Many of them head home with something from a gift shop, a museum store or a farm market, and a small printed box turns a loose item into a present.</p>
${specTable('Gift packaging by where it sells', ['Where it sells', 'Structure', 'What matters most'], [
  ['<strong>Gift shop counter</strong>', 'Small printed tuck box', 'A clear picture of the place and a low unit price'],
  ['<strong>Museum or visitor center store</strong>', 'Two-piece box with an insert', 'A finish that suits a keepsake'],
  ['<strong>Farm market or roadside stand</strong>', 'Handled carry box', 'Easy to carry back to the car'],
  ['<strong>Online reorder after the trip</strong>', 'Mailer with the gift box inside', 'Arrives looking like the shop version'],
])}
<p>Seasonality drives the order. Summer and fall foliage weekends sell the most, so boxes for the year are usually printed in spring and delivered in drops. For ornaments, magnets and small keepsakes, <a href="/product/cardboard-ornament-boxes/">ornament boxes for gift shop keepsakes</a> hold the item in a fitted insert behind a printed lid.</p>`,
    },
    {
      h2: 'Maple season in the Adirondacks and Catskills',
      html: `<p>New York is a serious maple state, with sugarbushes across the Adirondacks, the Catskills and the hills of the western counties. The sap season is short and early, usually late winter into early spring, and most of the syrup is sold months later as gifts. That timing rewards planning:</p>
<ol>
  <li>Settle bottle and jug sizes before the sap runs, since the box is cut around them.</li>
  <li>Approve artwork in the quiet months rather than during boiling.</li>
  <li>Order gift boxes in late summer, ahead of fall festivals and holiday orders.</li>
  <li>Keep a small reserve for the late rush of corporate gift requests.</li>
</ol>
<p>Glass syrup bottles need cells like any other glass, and plastic jugs need a snug fit so they do not dent in transit. <a href="/product/cardboard-syrup-packaging-boxes/">Syrup packaging boxes for glass bottles</a> can be made for either.</p>`,
    },
    {
      h2: 'Optics, glass and precision parts upstate',
      html: `<p>Rochester has been a center of optics and imaging for more than a century, the Southern Tier is known for specialty glass, and the Capital Region has built up semiconductor work. The parts these industries ship share one trait: they are small, costly and easy to scratch.</p>
<p>The packaging answer is a snug insert that holds the part by its edges, a clean board face wherever it touches the part, and an outer that survives a drop without passing the shock through. Kraft liners shed fiber dust, so a coated or SBS insert is usually the better choice next to a lens or a polished surface.</p>
<p>For instrument makers and optical suppliers, <a href="/product/cardboard-camera-lens-boxes/">camera lens boxes with fitted inserts</a> are a useful model even when the part inside is not a lens.</p>
<p>Many of these firms also ship samples and replacement parts in small quantities to customers around the world. A short run of printed boxes, from 100 units, gives those shipments the same finish as the main product line without tying up cash in stock.</p>`,
    },
    {
      h2: 'Winter storage, cold docks and staged delivery',
      html: `<p>Lake-effect snow around Buffalo, Rochester and Syracuse, and long cold spells across the North Country, change how boxes should be handled. Board itself copes with cold well. The weak points are tape and condensation.</p>
<p>Pressure-sensitive tape loses tack below freezing and can lift from a carton sealed in an unheated barn or dock. Store boxes and tape indoors and bring them up to room temperature before packing, or switch to water-activated paper tape. When cold stock moves into a warm room, let it sit before stacking, because condensation softens the board for the first few hours.</p>
<p>Storage is the other constraint. Farms and small makers rarely have space for a year of boxes, so staged delivery lets you commit to an annual quantity for the volume rate and receive it in several drops. Our page on <a href="/product-category/wholesale-cardboard-boxes/">wholesale cardboard boxes with staged delivery</a> covers how the price breaks fall.</p>`,
    },
  ],
  faqHeading: 'New York ordering questions',
  faqs: [
    { q: 'Do you deliver to rural addresses upstate?', a: 'Yes. Delivery is included anywhere in the United States, including farms and small towns in the North Country and the Southern Tier. Production is 7–10 business days from artwork approval, plus transit.' },
    { q: 'Can a small orchard or farm stand order printed boxes?', a: 'Yes. The minimum is 100 boxes, and digital printing keeps short runs affordable. Prices start from $0.20 per box and depend on size, board, printing and quantity.' },
    { q: 'Does freezing weather affect tape and adhesives?', a: 'It affects tape more than board. Pressure-sensitive tape loses tack below freezing, so seal cartons indoors or use water-activated paper tape, which bonds into the fiber and holds in the cold.' },
    { q: 'When should a maple producer order holiday gift boxes?', a: 'Late summer is a good target. It leaves time for artwork, production and delivery before fall festivals, and keeps the order clear of the holiday rush when many other gift brands are ordering too.' },
    { q: 'Can a gift shop order several small designs at once?', a: 'Yes. Send the size and artwork for each design on one quote request and we price them together. The 100-box minimum and digital printing keep a short run for each attraction or product line affordable.' },
    { q: 'What stops an optical part being scratched in transit?', a: 'An insert that holds the part by its edges, a coated or SBS face wherever board touches it, and enough clearance that the outer can take a knock without the part moving. Send the part drawing and we cut the cavity to it.' },
    { q: 'Can I spread an annual order across the season?', a: 'Yes. You commit to the annual quantity, which sets the price, and we ship it in drops on a schedule you choose. It suits farms and makers with little storage and a busy few months.' },
    { q: 'Can boxes go to a co-packer instead of the farm?', a: 'Yes. Boxes go to whichever address receives them, which is often a co-packer, a creamery or a fulfillment center rather than the farm itself. Give us the receiving details at quote stage so freight is priced to the right place.' },
  ],
  products: [
    { path: '/product/cardboard-syrup-packaging-boxes/', note: 'Protective boxes for maple syrup bottles from Adirondack and Catskill sugarhouses, sized for farm-store shelves and holiday gift orders.', industry: 'Specialty food' },
    { path: '/product/cube-cardboard-boxes/', note: 'Cube boxes for farmstead cheese wedges and specialty dairy gifts from upstate New York creameries sold at markets and online.', industry: 'Specialty food' },
    { path: '/product/cardboard-cookie-packaging-boxes/', note: 'Cookie boxes for upstate bakeries and orchard farm stands packing a dozen for visitors to carry home in the fall.', industry: 'Bakery & desserts' },
    { path: '/product/cardboard-shoulder-boxes/', note: 'Shoulder boxes give upstate farms and maple producers a premium lift-off gift box for syrup, honey or preserves.', industry: 'Gifts & souvenirs' },
    { path: '/product/cardboard-donut-boxes/', note: 'Donut boxes for orchard bakeries selling apple donuts by the half dozen during New York apple-picking season.', industry: 'Bakery & desserts' },
    { path: '/product/cardboard-muffin-boxes/', note: 'Muffin boxes with inserts for New York cafes and farm bakeries packing apple, blueberry and pumpkin muffins for takeout.', industry: 'Bakery & desserts' },
    { path: '/product/cardboard-camera-lens-boxes/', note: 'Fitted boxes for lenses, optics and precision components from upstate makers, with inserts that stop glass from shifting in transit.', industry: 'Electronics & tech' },
  ],
  shop: [
    { path: '/product/cardboard-mailing-boxes/', label: 'Resealable mailers' },
    { path: '/product/cardboard-boxes-for-jewellery/', label: 'Jewelry boxes' },
    { path: '/product-category/wholesale-cardboard-boxes/', label: 'Wholesale and staged delivery' },
  ],
  guides: [
    { path: '/resources/ecommerce-packaging-guide/', label: 'Ecommerce packaging guide' },
    { path: '/resources/cardboard-box-sizes-guide/', label: 'Cardboard box sizes' },
  ],
  cta: { heading: 'Set up a New York account', body: 'Tell us your annual volume and your storage constraint. We will structure the order around both.', label: 'Talk to us' },
};

export const pennsylvania: LocationPage = {
  slug: 'pennsylvania', kind: 'state', name: 'Pennsylvania', region: 'Northeast',
  title: 'Cardboard Boxes in Pennsylvania | Fulfillment & Distribution',
  description: 'Cardboard boxes for Pennsylvania distribution centers and manufacturers — palletized freight specification, pharmaceutical cartons and bulk ordering.',
  h1: 'Cardboard Boxes for Pennsylvania Distribution',
  eyebrow: 'Northeast',
  summary: 'Written for the distribution corridor: palletized freight, stacking strength and buying at fulfillment-center volumes.',
  lede: `<p>Pennsylvania's packaging demand is shaped by geography. The interstates crossing the state, I-78, I-81 and the Turnpike among them, put a very large share of the Northeast's population within a day's drive. That is why the Lehigh Valley and the Harrisburg and Carlisle area filled up with distribution centers.</p>
<p>Around that corridor sits a varied economy: snack and chocolate makers in the south-central counties, drug and medical device firms in the southeast, heavy industry and robotics in the west, and farms and furniture shops in Lancaster County. Each asks something different of a box, and the sections below take them one at a time. Every order is produced to size in 7–10 business days and delivered free anywhere in the state.</p>`,
  layout: 'form-after-first-section',
  sections: [
    {
      h2: 'Specifying for pallets rather than parcels',
      html: `<p>In a distribution center, boxes are stacked, racked and stored, sometimes for weeks. The failure mode is corner crush under sustained load, not puncture from a drop. That makes Edge Crush Test the number to quote against, and Mullen burst largely irrelevant.</p>
<p>Two things are worth knowing. First, board creeps: a stack that holds for a day can fail after three weeks at the same load. Second, proportions matter as much as grade, because a tall narrow box loses stacking strength far faster than a cube of the same board. A sound specification works through the load in order:</p>
<ol>
  <li>Start from the gross weight of one packed carton.</li>
  <li>Multiply by the number of cartons above the bottom layer at full stack height.</li>
  <li>Add a safety factor for storage time and for humidity in an unheated building.</li>
  <li>Choose the ECT grade that meets the result, then check the pallet pattern for overhang.</li>
</ol>
<p>Where loose parts or mixed stock move by forklift, <a href="/product/cardboard-corrugated-pallet-boxes/">corrugated pallet boxes for bulk loads</a> take the full footprint and carry the stack from the base up.</p>`,
    },
    {
      h2: 'Pharmaceutical and medical cartons in the southeast',
      html: `<p>The drug and medical device makers in the counties around Philadelphia have a different requirement again. The carton has to carry regulated information legibly and identically, batch after batch.</p>
<p>That points at offset lithography rather than digital, because spot inks and small type reproduce the same way across runs. It also points at a board with a reliable white surface, meaning SBS or coated recycled board rather than kraft.</p>
<p>Medical devices add a structural question. The sterile barrier is usually a pouch or tray inside, and the carton's job is to keep that barrier from being crushed or punctured. An insert that holds the tray still matters more than the outer's print.</p>
<p>Regulated print tolerates no drift. <a href="/product/cardboard-pill-packaging-boxes/">Pill packaging boxes on approved dielines</a> are produced against a file that stays on record, so a reorder matches the artwork that was signed off.</p>`,
    },
    {
      h2: 'Hershey, York and the snack food belt',
      html: `<p>The south-central counties around Hershey, York and Hanover have made chocolate, pretzels and chips for generations. The product itself goes into bags and wrappers, but corrugated carries it everywhere after that: shipping cases, shelf-ready trays, club-store displays and seasonal gift boxes.</p>
<p>Chocolate brings two problems. It melts, so summer shipping needs an insulated liner or a pause in direct orders. And its sales cluster around holidays, so packaging has to arrive well before each peak.</p>
${specTable('Seasonal confectionery packaging', ['Season', 'What ships', 'Packaging priority'], [
  ["<strong>Valentine's Day</strong>", 'Boxed assortments', 'Presentation and a fitted tray'],
  ['<strong>Easter</strong>', 'Molded shapes and baskets', 'Window panels and crush protection'],
  ['<strong>Summer</strong>', 'Direct orders', 'Insulated liner and coolant'],
  ['<strong>Fall and holidays</strong>', 'Gift tins, towers and corporate gifts', 'Rigid boxes and early ordering'],
])}
<p>For boxed assortments and gift lines, <a href="/product/cardboard-chocolate-packaging-boxes/">chocolate packaging boxes with fitted trays</a> hold each piece in place so nothing scuffs.</p>`,
    },
    {
      h2: 'Lancaster County farms, furniture and crafts',
      html: `<p>Lancaster County mixes some of the most productive farmland in the East with a long tradition of furniture making, quilting and small-batch food. Many of these businesses now sell online, and their goods ship in ways that were never planned for.</p>
<ul>
  <li><strong>Wood furniture and home goods</strong> need corner protection and a scuff-free face against the finish.</li>
  <li><strong>Quilts and textiles</strong> ship light but need a clean, dry box that does not snag fabric.</li>
  <li><strong>Jams, relishes and baked goods</strong> need cells for glass and grease-resistant board for pastry.</li>
  <li><strong>Market stall sales</strong> need a printed box that doubles as the shopping bag.</li>
</ul>
<p>Plain kraft suits the handmade look many of these makers want, and it hides the scuffs of a long trip. For decor and small furniture pieces, <a href="/product/cardboard-home-decor-packaging/">home decor packaging for handmade goods</a> adds inserts that keep finished surfaces off the board.</p>`,
    },
    {
      h2: 'Pittsburgh and western Pennsylvania industry',
      html: `<p>Western Pennsylvania still makes metal parts, glass and industrial equipment, and Pittsburgh has added robotics and autonomous systems to its old steel base. Both ship heavy, awkward items that do not fit standard carton sizes.</p>
<p>Machined parts need a snug fit and an insert that stops sharp edges cutting through the wall. Robotics components mix heavy frames with delicate sensors and circuit boards, so one shipment may need two very different levels of protection. Winters here are long and damp, and stock kept in an unheated building loses stacking strength as the board takes up moisture.</p>
<p>For most mid-weight parts, <a href="/product/double-wall-cardboard-boxes/">double wall boxes for heavy parts</a> give the panel strength without the handling cost of a pallet-sized container. Parts heavier than that step up to triple wall or a crate, with the part bolted or blocked to a base.</p>`,
    },
    {
      h2: 'Buying at distribution volume',
      html: `<p>At fulfillment-center quantities the bigger price breaks arrive in the thousands, and scheduled call-off delivery becomes practical. The larger saving, though, is usually structural rather than commercial: cutting seven box sizes down to four, so each one earns a real volume price.</p>
<p>A size audit usually finds boxes bought for one product years ago and still reordered out of habit. It also finds near-duplicates a quarter of an inch apart, and odd sizes used a few times a month that could move up to the next box with a little void fill. Every size removed makes the ones left cheaper, because their volumes rise.</p>
<p>Both levers move the same number from opposite ends. Where the quantity breaks fall for each size is set out on our <a href="/product-category/wholesale-cardboard-boxes/">wholesale cardboard boxes page</a>, and a quote on your full box ladder shows them against your own volumes.</p>`,
    },
  ],
  faqHeading: 'Pennsylvania distribution questions',
  faqs: [
    { q: 'Can you deliver directly to a fulfillment center?', a: 'Yes. Give us the receiving address, the booking reference and the pallet or carton labeling that site requires, and the shipment goes straight there rather than through you.' },
    { q: 'Which strength rating should a distribution center specify?', a: 'Edge Crush Test. It predicts stacking performance, which is the failure mode in racked storage. Mullen burst matters for individually handled parcels, not for palletized loads.' },
    { q: 'How high and how long can cartons stack before the bottom layer is at risk?', a: 'It follows from the ECT rating, the pallet pattern and the storage time. Board creeps under load, so a stack that is safe for a week is not necessarily safe for a quarter. Tell us the storage duration alongside the pallet height and we will specify the grade around both.' },
    { q: 'Does ordering several box sizes together cost less?', a: 'In almost every case, yes. Sizes produced together share scheduling and freight rather than each carrying their own. The saving is largest where the sizes use the same board grade, and it also simplifies the packing bench.' },
    { q: 'Can you produce cartons to a pharmaceutical customer\'s approved artwork?', a: 'Yes. We work to a supplied dieline and ink standard, hold the approved version on file, and produce every later run against it. Where a batch code or regulated symbol appears on the carton, tell us which face it sits on so the board is oriented for legibility.' },
    { q: 'Do you deliver on a schedule rather than all at once?', a: 'Yes. Call-off delivery gives you the price of the full quantity with deliveries spread across an agreed period, which is how most distribution customers buy. It is arranged at quote stage because the schedule affects freight.' },
    { q: 'Can chocolate ship in a Pennsylvania summer?', a: 'Yes, with an insulated liner and coolant sized to the route, or by pausing direct orders during heat waves. Many confectioners do both. We can supply the printed outer and the liner together.' },
    { q: 'Can you make shelf-ready trays that retailers accept?', a: 'Yes. Send the retailer\'s shelf-ready requirements, such as tray depth, tear-off front and case marking, and we build to them. Retailer rules vary, so the specification should come from the buyer rather than from a template.' },
  ],
  products: [
    { path: '/product/cardboard-chocolate-packaging-boxes/', note: 'Chocolate boxes for the confectioners around Hershey and York, with inserts that keep each piece apart and gift-ready.', industry: 'Snacks & confectionery' },
    { path: '/product/cardboard-candy-favor-boxes/', note: 'Small candy boxes for Pennsylvania candy makers offering sampler packs, wedding favors and seasonal treats in retail runs.', industry: 'Snacks & confectionery' },
    { path: '/product/cardboard-popcorn-packaging-boxes/', note: 'Popcorn and pretzel boxes for snack-belt brands and stadium concessions across Pennsylvania, printed bright enough to sell from a counter.', industry: 'Snacks & confectionery' },
    { path: '/product/cardboard-pill-packaging-boxes/', note: 'Pill cartons for pharmaceutical and nutraceutical companies in southeast Pennsylvania, with panel space for dosing and lot information.', industry: 'Health & wellness' },
    { path: '/product/cardboard-vitamin-packaging-boxes/', note: 'Vitamin boxes for Philadelphia-area wellness brands packing bottles for pharmacy shelves and online orders.', industry: 'Health & wellness' },
    { path: '/product/cardboard-candle-boxes/', note: 'Candle boxes for Lancaster County makers selling hand-poured soy and beeswax candles at craft fairs and country stores.', industry: 'Candles & home fragrance' },
    { path: '/product/cardboard-craft-packaging-boxes/', note: 'Kraft boxes for Pennsylvania Dutch crafts, woodwork and quilted goods sold to visitors as gifts and keepsakes.', industry: 'Gifts & souvenirs' },
  ],
  shop: [
    { path: '/product/cardboard-corrugated-pallet-boxes/', label: 'Corrugated pallet boxes' },
    { path: '/product-category/wholesale-cardboard-boxes/', label: 'Wholesale and bulk' },
    { path: '/product/cardboard-medical-device-packaging/', label: 'Medical device packaging' },
  ],
  guides: [
    { path: '/resources/corrugated-box-strength-guide/', label: 'ECT and stacking strength' },
    { path: '/resources/reduce-packaging-and-shipping-costs/', label: 'Reducing packaging costs' },
  ],
  cta: { heading: 'Quote a distribution volume', body: 'Send your box ladder and annual quantities. We will price it as one order and show where the breaks fall.', label: 'Request volume pricing' },
};
