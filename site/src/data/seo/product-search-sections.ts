/**
 * One extra section per product page, written in the words people search with where the
 * recovered copy never uses them. Chosen from Search Console (2026-06-30 to 2026-09-27):
 * pages with impressions but no clicks and an average position beyond 20. Each section
 * carries at most one internal link and states only what the page or the site already
 * says, and quotes the product's own price. Rendered straight after the description tabs, before the box designer.
 */
export const PRODUCT_SECTIONS: Record<string, { h2: string; html: string }> = {
  // December 2026 recovery pass (GSC 2026-09-08 to 12-28). Medium, large, mailing and insulated
  // boxes lost position on the moving, mailing and insulated-shipping terms their recovered copy
  // barely uses ("medium moving boxes" 18.6 to 23.3, "mailing boxes" 5.8 to 29.2, "large moving
  // boxes" at 28.7, "insulated shipping boxes" at 21). Medium and mailing boxes also had only
  // eight internal links each, so the large and medium sections link to each other.
  '/product/medium-cardboard-boxes/': {
    h2: 'Medium moving boxes: what they hold and when to size up',
    html: `<p>The medium box does most of the work in any move. It holds a useful load, and one person can still carry it when it is full. That is why moving companies, storage operators and offices planning a relocation buy more medium moving boxes than any other size.</p>
<p>One rule keeps every box liftable: the heavier the contents, the smaller the box.</p>
<div class="scb-tablewrap"><table class="scb-table"><caption>What to pack in each moving box size</caption><thead><tr><th scope="col">Box size</th><th scope="col">Pack it with</th><th scope="col">Why</th></tr></thead><tbody>
<tr><th scope="row">Small</th><td>Books, files, tools and canned food</td><td>Dense items get heavy fast</td></tr>
<tr><th scope="row">Medium</th><td>Kitchenware, toys, shoes, small appliances and office supplies</td><td>The everyday size for most rooms</td></tr>
<tr><th scope="row">Large</th><td>Bedding, pillows, coats and lampshades</td><td>Bulky but light</td></tr>
</tbody></table></div>
<p>Board strength matters as much as size:</p>
<ul>
  <li><strong>Single wall</strong> is enough for a one-way move of ordinary household goods.</li>
  <li><strong>Double wall</strong> earns its cost for dishes and glassware, and for boxes that will sit stacked in storage for months.</li>
</ul>
<p>We cut medium boxes to your dimensions, so a classic moving carton of around 18 x 18 x 16 inches is as easy to order as a smaller shipping size. Most buyers choose plain kraft; a printed logo or room labels are optional. The minimum order (MOQ) is 100 boxes, shipping is free anywhere in the US and production takes 7–10 business days. For bedding and other bulky loads, pair them with our <a href="/product/large-cardboard-boxes/">large and extra large moving boxes</a>.</p>`,
  },
  '/product/large-cardboard-boxes/': {
    h2: 'Large and extra large moving boxes: what to pack in them',
    html: `<p>Big cardboard boxes are for things that take up room without weighing much. Fill one with books and nobody can lift it. Fill it with bedding and it carries easily. That holds whether you are moving the contents of a house, shipping bulky stock or putting seasonal goods into storage.</p>
<div class="scb-tablewrap"><table class="scb-table"><caption>Large box types and what they suit</caption><thead><tr><th scope="col">Box</th><th scope="col">Typical contents</th><th scope="col">Board</th></tr></thead><tbody>
<tr><th scope="row">Large moving box</th><td>Bedding, cushions, toys and kitchen plastics</td><td>Single wall</td></tr>
<tr><th scope="row">Extra large moving box</th><td>Comforters, coats, lampshades and light bulky stock</td><td>Single or double wall</td></tr>
<tr><th scope="row">Heavy-duty large box</th><td>Appliances, equipment and stacked warehouse storage</td><td>Double or triple wall</td></tr>
</tbody></table></div>
<p>Check three things before you order extra large shipping boxes:</p>
<ol>
  <li><strong>Packed weight.</strong> If one person cannot lift the full box comfortably, split the load across two boxes or move up to double wall.</li>
  <li><strong>Stacking time.</strong> Boxes that spend months under other boxes need double wall, even when the contents are light.</li>
  <li><strong>Carrier pricing.</strong> Parcel carriers charge for size as well as weight, so very large cartons often cost less to send on a pallet.</li>
</ol>
<p>Every large box is made to order, so you set the exact length, width and height. The minimum order (MOQ) is 100 boxes, with free shipping anywhere in the US and production in 7–10 business days. Dishes, books and other dense items belong in <a href="/product/medium-cardboard-boxes/">medium boxes for heavier household items</a>.</p>`,
  },
  '/product/cardboard-mailing-boxes/': {
    h2: 'Mailing boxes or shipping boxes: which one to order',
    html: `<p>People use the two names for the same thing, but the boxes are built differently. A mailing box is die-cut from a single sheet and closes with its own tabs or a self-seal strip. A shipping box is a slotted carton with four flaps that you tape shut.</p>
<div class="scb-tablewrap"><table class="scb-table"><caption>Mailing boxes and shipping cartons compared</caption><thead><tr><th scope="col"></th><th scope="col">Mailing box</th><th scope="col">Shipping carton</th></tr></thead><tbody>
<tr><th scope="row">How it closes</th><td>Tuck-in tabs or a self-seal strip, no tape</td><td>Flaps sealed with packing tape</td></tr>
<tr><th scope="row">Packing speed</th><td>Folds and locks in one motion</td><td>Slower, with tape top and bottom</td></tr>
<tr><th scope="row">Best for</th><td>Clothing, cosmetics, books, accessories and subscription orders</td><td>Heavy, bulky or multi-item orders</td></tr>
<tr><th scope="row">Printing</th><td>Outside and inside, so the box opens like a lid on your brand</td><td>Usually a logo on the outside</td></tr>
</tbody></table></div>
<p>Choose a mailing box when:</p>
<ul>
  <li>you send the same few products again and again, and the box can be sized to them;</li>
  <li>the parcel goes straight to a customer and the opening matters;</li>
  <li>your packing bench is busy enough that tape and void fill slow it down.</li>
</ul>
<p>Stay with a taped carton for heavy goods, or when one order holds several products of different sizes. We make mailing boxes in custom sizes from 100 boxes, plain or printed, with free shipping in the US and production in 7–10 business days. If each order is one item in a plain carton, look at our <a href="/product/single-cardboard-boxes/">single shipping boxes for individual items</a>.</p>`,
  },
  '/product/cardboard-insulated-cold-boxes/': {
    h2: 'Insulated shipping boxes: choosing the liner, coolant and size',
    html: `<p>An insulated shipping box is three parts working together: a corrugated outer that survives the parcel network, an insulating liner inside it, and a coolant. Cardboard does not make cold. It slows the heat getting in, and the coolant absorbs what leaks through.</p>
<div class="scb-tablewrap"><table class="scb-table"><caption>Liner options for insulated boxes</caption><thead><tr><th scope="col">Liner</th><th scope="col">Suits</th><th scope="col">Worth knowing</th></tr></thead><tbody>
<tr><th scope="row">Reflective foil bubble</th><td>One to two day routes</td><td>Stores flat and drops into the box quickly</td></tr>
<tr><th scope="row">Paper or plant fiber panels</th><td>One to two day routes, with more margin than foil</td><td>The easiest liner for a customer to recycle</td></tr>
<tr><th scope="row">Molded foam</th><td>Longer routes and hot weather</td><td>The best insulator, but bulky to store</td></tr>
</tbody></table></div>
<p>Work through the order in this sequence:</p>
<ol>
  <li><strong>Count the hours, not the service name.</strong> Size the pack for your slowest lane, including a weekend on a dock.</li>
  <li><strong>Match the coolant to the product.</strong> Gel packs keep chilled food cold. Only dry ice holds a hard freeze.</li>
  <li><strong>Size the box around the product and the coolant.</strong> Empty air inside the liner warms the load faster.</li>
</ol>
<p>We build insulated boxes around your product, coolant and route, with a minimum order (MOQ) of 100 boxes and free shipping in the US. For the pack-out order and how much coolant to use, read our <a href="/resources/how-to-ship-frozen-food/">guide to shipping frozen food</a>.</p>`,
  },
  // December 2026 falling-clicks pass (GSC 2026-11-14 to 12-11). Blank boxes owns the plain,
  // blank and bulk queries ("boxes", "plain boxes", "bulk boxes", "cheap boxes"); the homepage
  // keeps "cardboard boxes". Inserts lost position on "box inserts", "cardboard insert" and
  // "box inserts for packaging" after the folding carton insert page launched, so this section
  // sets the two apart and links the carton page for the paperboard use only.
  '/product/blank-cardboard-boxes/': {
    h2: 'Plain boxes in bulk: picking the right blank box',
    html: `<p>Blank boxes are plain cardboard boxes with nothing printed on them. With no artwork, proof or printing plate to set up, they are the cheapest way to buy boxes in bulk, and one plain box can serve every product you sell. Resellers, fulfillment centers, moving companies and makers who label by hand order them by the hundred.</p>
<p>Three questions decide which plain box to order:</p>
<ul>
  <li><strong>What goes inside.</strong> Light items such as clothing, books and accessories travel well in single wall board. Heavy or fragile goods need double wall.</li>
  <li><strong>How it closes.</strong> Regular slotted cartons tape shut and suit shipping, storage and moving. Tuck-top mailers close without tape and look neater when opened.</li>
  <li><strong>Which surface you need.</strong> Brown kraft hides scuffs in transit. White board shows a printed label or a rubber stamp more cleanly.</li>
</ul>
<div class="scb-tablewrap"><table class="scb-table"><caption>Blank box types and what they suit</caption><thead><tr><th scope="col">Plain box</th><th scope="col">Board</th><th scope="col">Best for</th></tr></thead><tbody>
<tr><th scope="row">Plain shipping carton</th><td>Single wall kraft corrugated</td><td>Ecommerce orders, storage and moving</td></tr>
<tr><th scope="row">Plain mailer box</th><td>E flute, kraft or white</td><td>Subscription orders, gifts and small retail items</td></tr>
<tr><th scope="row">Heavy-duty blank box</th><td>Double wall corrugated</td><td>Tools, parts, books and bulk stock</td></tr>
<tr><th scope="row">White blank box</th><td>White top corrugated or paperboard</td><td>Labeled retail and gift packs</td></tr>
</tbody></table></div>
<p>Blank cardboard boxes start from $0.20 per piece, with a minimum order (MOQ) of 100 boxes and free shipping anywhere in the US. Production takes 7–10 business days. If you are unsure how big the box should be, <a href="/resources/how-to-choose-a-shipping-box/">our guide to choosing a shipping box</a> covers size and wall strength.</p>`,
  },
  '/product/cardboard-box-inserts/': {
    h2: 'Box inserts for packaging: which insert type to choose',
    html: `<p>A box insert is any piece of board fitted inside a box to hold the product still. The right type depends on what you are packing and how the box travels. Most orders fall into one of four types.</p>
<div class="scb-tablewrap"><table class="scb-table"><caption>Cardboard insert types compared</caption><thead><tr><th scope="col">Insert type</th><th scope="col">Board</th><th scope="col">What it does</th><th scope="col">Typical use</th></tr></thead><tbody>
<tr><th scope="row">Corrugated dividers</th><td>Slotted corrugated strips</td><td>Splits the box into separate cells</td><td>Bottles, jars and glassware in shipping cartons</td></tr>
<tr><th scope="row">Die-cut cavity insert</th><td>Corrugated or chipboard cut to shape</td><td>Holds one product or a set in fixed positions</td><td>Electronics, gift sets and jewelry</td></tr>
<tr><th scope="row">Chipboard pad or platform</th><td>Flat or folded chipboard</td><td>Raises or levels the product</td><td>Apparel, prints and shallow boxes</td></tr>
<tr><th scope="row">Folding carton insert</th><td>Thin paperboard</td><td>Grips light items inside a retail carton</td><td>Serums, vials and cosmetics</td></tr>
</tbody></table></div>
<p>Corrugated box inserts suit shipping and mailer boxes, because the flutes soak up knocks on the way. Chipboard inserts are thinner and lower in cost, and they suit lighter products in presentation and jewelry boxes. For a small retail carton, our <a href="/product/cardboard-folding-carton-inserts/">paperboard inserts for folding cartons</a> are cut from thinner board made for that job.</p>
<p>To size custom cardboard inserts, send the inside measurements of the box and the size of each product. We cut every cavity a fraction larger than the product, so it loads easily but cannot rattle. Inserts start from $0.20 per piece, the minimum order is 100 pieces, and shipping inside the US is free.</p>`,
  },
  // November 2026 backlink anchor "custom boxes with windows"; GSC queries "boxes with
  // windows", "packaging boxes with window", "boxes with see through window".
  '/product/cardboard-boxes-with-window/': {
    h2: 'Custom boxes with windows, planned around your product',
    html: `<p>A window only works when the product lines up behind it. Before anything is cut, we place the opening on the panel the shopper sees first and size it to the part of the product worth showing, such as a label, the top of a cupcake or the face of a candle.</p>
<p>Three choices shape every custom window box.</p>
<ul>
  <li><strong>Placement.</strong> A front window suits boxes that stand on a shelf. A lid window suits bakery and gift boxes that are seen from above. A side window suits long, narrow products.</li>
  <li><strong>Size and shape.</strong> Square, round, oval and custom die-cut shapes are all possible. We keep a solid border of board around the opening so the panel stays stiff.</li>
  <li><strong>Clear film or open cut-out.</strong> A see-through PET film keeps dust and fingers off the product. An open cut-out leaves the box all paper, which makes it easier to recycle.</li>
</ul>
<div class="scb-tablewrap"><table class="scb-table"><caption>Typical window placement by product</caption><thead><tr><th scope="col">Product</th><th scope="col">Window</th><th scope="col">Film or open</th></tr></thead><tbody>
<tr><th scope="row">Cookies, cupcakes and pastries</th><td>On the lid</td><td>Clear film, to keep food covered</td></tr>
<tr><th scope="row">Soap bars and candles</th><td>Front panel</td><td>Open cut-out or film</td></tr>
<tr><th scope="row">Toys and action figures</th><td>Large front window</td><td>Clear film</td></tr>
<tr><th scope="row">Cosmetics and skincare</th><td>Front or side panel</td><td>Clear film</td></tr>
<tr><th scope="row">Apparel and accessories</th><td>Lid or front panel</td><td>Either works</td></tr>
</tbody></table></div>
<p>Custom boxes with windows start from $0.20 per box, with a minimum order (MOQ) of 100 boxes and free shipping anywhere in the US. Production takes 7–10 business days after you approve the proof. If the box will sit on a store shelf, <a href="/resources/retail-packaging-guide/">our guide to retail packaging design</a> is a useful next read.</p>`,
  },
  '/product/cardboard-poster-shipping-tubes/': {
    h2: 'Wholesale mailing tubes and cardboard shipping tubes',
    html: `<p>Mailing tubes are the simplest way to ship anything that rolls: posters, prints, maps, plans and drawings. A round wall spreads the pressure of a parcel sorter evenly, so the contents arrive without creases.</p>
<p>We make every tube to order, so you choose the two numbers that matter:</p>
<ul>
  <li><strong>Internal diameter.</strong> Wide enough to roll the item loosely, without forcing it.</li>
  <li><strong>Length.</strong> The rolled width plus a little room at each end cap.</li>
  <li><strong>Finish.</strong> Plain kraft for transit, or printed for retail and gifting.</li>
</ul>
<p>Buying cardboard tube packaging in bulk lowers the price per tube. Orders start at 100 tubes, starting from $0.30 per box, with free shipping anywhere in the US. For a very large or heavy roll, <a href="/resources/how-to-choose-a-shipping-box/">our guide to choosing shipping packaging</a> explains when to step up the wall strength.</p>`,
  },
  '/product/cardboard-popcorn-packaging-boxes/': {
    h2: 'Popcorn boxes wholesale for cinemas, fairs and events',
    html: `<p>Cardboard popcorn boxes stand upright, fill quickly and hold their shape in the hand. That is why cinemas, school events, fairs and snack stalls buy them in bulk.</p>
<ol>
  <li><strong>Pick the portion.</strong> Small boxes suit kids' servings and event favors. Large boxes suit sharing at movie nights and crowd events.</li>
  <li><strong>Choose open-top or lidded.</strong> Open tops are fastest at the counter. Lids keep popcorn clean when boxes are carried or stacked.</li>
  <li><strong>Add your print.</strong> Brand colors and a logo make each box easy to recognize across a snack range.</li>
</ol>
<p>Popcorn packaging is made to order from 100 boxes, starting from $0.30 per box. Every order includes free design help and free US shipping, with production in 7–10 business days.</p>`,
  },
  '/product/cardboard-recycled-kraft-boxes/': {
    h2: 'Recycled box board: what recycled cardboard boxes are made of',
    html: `<p>Recycled cardboard boxes are made from recovered paper fiber that is pulped and pressed back into board. Recycled box board has a warm brown kraft look and still folds, prints and stacks well.</p>
<ul>
  <li><strong>Good for:</strong> shipping, storage, retail and gift packaging where a natural look fits the brand.</li>
  <li><strong>Strength:</strong> choose single, double or triple wall to match the weight inside.</li>
  <li><strong>Print:</strong> brown board mutes bright inks, so bold, simple artwork reads best.</li>
</ul>
<p>Recycled boxes can be recycled again after use. Leaving off plastic windows and laminations keeps them easy to recycle. <a href="/resources/recyclable-cardboard-packaging/">Our guide to recyclable cardboard packaging</a> explains which claims you can print on the box.</p>`,
  },
  '/product/cardboard-chocolate-packaging-boxes/': {
    h2: 'Chocolate packaging supplies: boxes, inserts and lids',
    html: `<p>Good chocolate packaging does two jobs. It keeps every piece in place, and it looks like a gift the moment it is opened. Most chocolate packaging supplies come down to three parts:</p>
<table class="scb-table"><thead><tr><th scope="col">Part</th><th scope="col">What it does</th></tr></thead><tbody>
<tr><th scope="row">The box</th><td>Holds the set and carries your brand, flavor names and ingredients.</td></tr>
<tr><th scope="row">The insert</th><td>Gives each piece its own cell so shells and toppings do not rub.</td></tr>
<tr><th scope="row">The lid</th><td>Closes cleanly for counter sales, gifting and corporate orders.</td></tr>
</tbody></table>
<p>Chocolate boxes are made to order in any size, from 100 boxes at $0.30 per box. <a href="/resources/cardboard-box-inserts-guide/">Our guide to box inserts</a> explains how to size the cells for each piece.</p>`,
  },
  '/product/cardboard-noodle-boxes/': {
    h2: 'Noodle box sizes and portions',
    html: `<p>Cardboard noodle boxes are sized by what they hold. Restaurants usually carry a few sizes so every portion on the menu has a box that fits it closely, with less spill in delivery.</p>
<table class="scb-table"><thead><tr><th scope="col">Portion</th><th scope="col">Typical use</th></tr></thead><tbody>
<tr><th scope="row">Side</th><td>Rice, dumplings and small noodle servings</td></tr>
<tr><th scope="row">Single meal</th><td>A standard noodle or rice dish for one</td></tr>
<tr><th scope="row">Large</th><td>Big appetites, combos and delivery bundles</td></tr>
<tr><th scope="row">Family</th><td>Sharing portions for group orders and events</td></tr>
</tbody></table>
<p>Every size is made to order, plain or printed, from 100 boxes at $0.30 per box. Takeout noodle boxes ship free anywhere in the US, and production takes 7–10 business days.</p>`,
  },
  '/product/cardboard-product-packaging/': {
    h2: 'Printed cardboard packaging and product cartons',
    html: `<p>Product cartons are the boxes a customer sees on the shelf or when an order arrives. Printed cardboard packaging turns that box into part of the product: your brand, the product name and the details a buyer needs.</p>
<ol>
  <li><strong>Size the carton to the product,</strong> so it looks full and does not rattle.</li>
  <li><strong>Choose the board:</strong> paperboard for retail cartons, corrugated where the box also ships.</li>
  <li><strong>Pick the print method:</strong> digital for short runs, offset or flexo from about 500 boxes.</li>
  <li><strong>Approve a proof</strong> before anything is printed.</li>
</ol>
<p>Custom product boxes start from $0.30 per box with a minimum order (MOQ) of 100 boxes. <a href="/resources/custom-box-printing-methods/">Our guide to box printing methods</a> compares the print options side by side.</p>`,
  },
  '/product/cardboard-pillow-packaging-boxes/': {
    h2: 'Cardboard pillow boxes wholesale',
    html: `<p>Cardboard pillow boxes fold flat, snap into a curved shape in seconds and close without tape. They suit small, light items: jewelry, soaps, cosmetics, gift cards and boutique accessories.</p>
<ul>
  <li><strong>Sizes:</strong> made to your item, from a gift card to a small accessory.</li>
  <li><strong>Board:</strong> kraft for a natural look, or white board for bright print.</li>
  <li><strong>Print:</strong> plain, or printed with your logo and brand colors.</li>
</ul>
<p>Pillow packaging boxes are sold wholesale from 100 boxes, starting from $0.30 per box. Because they ship flat, a large order takes little storage space until you need it. Free design help and free US shipping come with every order.</p>`,
  },
  '/product/cardboard-corporate-gift-packaging/': {
    h2: 'Corporate gifting packaging with inserts',
    html: `<p>Corporate gift boxes are usually packed as sets: a few branded items that should arrive in the right place, looking deliberate. A fitted insert does most of that work.</p>
<ol>
  <li><strong>List the items</strong> in the set and measure each one.</li>
  <li><strong>Choose the box style,</strong> such as a lid-and-base, magnetic or mailer box.</li>
  <li><strong>Add an insert</strong> with a cutout for each item, so nothing moves in transit.</li>
  <li><strong>Print the brand</strong> on the lid, the inside or both.</li>
</ol>
<p>Corporate gift packaging is made to order from 100 boxes, with free design help. <a href="/resources/cardboard-box-inserts-guide/">Our guide to inserts and dividers</a> shows how to lay out a multi-item gift set.</p>`,
  },
};
