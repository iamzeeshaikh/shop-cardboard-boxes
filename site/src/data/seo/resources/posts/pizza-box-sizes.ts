import type { Resource } from '../types';
import { specTable } from '../../../../lib/seo/blocks';

const post: Resource = {
  slug: 'pizza-box-sizes',
  title: 'Pizza Box Sizes: 10, 12, 14, 16 and 18 Inch Explained',
  h1: 'Pizza Box Sizes: How to Match a Box to Every Pizza on Your Menu',
  description: 'Standard pizza box sizes from 10 to 18 inches, how much clearance a pie needs, which depth suits thin crust or deep dish, and how to measure for a custom size.',
  summary: 'What the inch number on a pizza box really means, how much room each pizza needs, which depth and board grade to pick, and how to measure for a custom size.',
  topic: 'Specification',
  published: '2026-12-20',
  updated: '2026-12-20',
  readingMinutes: 8,
  heroProduct: '/product/cardboard-pizza-boxes/',
  heroAlt: 'Kraft corrugated pizza box opened out with a vegetable pizza inside and slotted locking tabs on both side flaps',
  body: `
<p class="scb-lede">A pizza box looks like the simplest thing you will ever order: a square of corrugated board with a lid. Then the first case arrives and the 14 inch pies touch all four walls, the cheese sticks to the lid of the deep dish, and the 10 inch box you ordered for kids' meals turns out to be the same price as the 12. Most pizza box problems come from a size or depth chosen from a menu name instead of a measured pizza.</p>
<p>This guide explains what the inch number on a pizza box actually describes, gives the common sizes and depths with what fits in each, covers board grade and box features, and finishes with a measuring routine for a custom size. It builds on our wider <a href="/resources/food-packaging-box-guide/">guide to grease, heat and food box coatings</a>, so read that first if you also pack sides, desserts or wraps.</p>

<h2>What the size on a pizza box means</h2>
<p>Pizza boxes are named by the pizza they hold, not by a measured box. A "14 inch pizza box" is a box meant for a 14 inch pizza, and its inside floor is usually 14 × 14 in or a fraction larger. That sounds tidy, but suppliers are not consistent: some quote the inside floor, some quote the outside, and some round both. A box listed as 14 × 14 × 2 in from one maker can be a quarter of an inch bigger or smaller than the same listing from another.</p>
<p>Two habits will save you trouble:</p>
<ul>
  <li><strong>Ask whether the size is inside or outside.</strong> On a corrugated pizza box the outside is larger by roughly twice the board thickness on each axis, so an E flute box gains about an eighth of an inch and a B flute box about a quarter.</li>
  <li><strong>Measure your real pizza, not the menu.</strong> A "12 inch" hand-tossed pie often bakes out to 12.5 in once the crust rises, and a hand-stretched Neapolitan can vary by half an inch from one pizza to the next.</li>
</ul>

<h2>Standard pizza box sizes and what fits in each</h2>
<p>The table lists the sizes most US pizzerias stock. Areas are for a round pizza of that diameter, which is the honest way to compare sizes: a 16 inch pizza is not a third bigger than a 12, it is nearly 80 percent bigger.</p>
${specTable('Common square pizza box sizes', ['Box size', 'Pizza area', 'Typical use', 'Usual board'], [
  ['<strong>8 to 10 in</strong>', '50 to 79 sq in', 'Personal pies, kids\' meals, lunch specials, dessert pizzas', 'E flute'],
  ['<strong>12 in</strong>', '113 sq in', 'Small or medium on most menus, thin crust singles', 'E or B flute'],
  ['<strong>14 in</strong>', '154 sq in', 'The most common large; the default family order', 'B flute'],
  ['<strong>16 in</strong>', '201 sq in', 'Extra large, party orders, heavier toppings', 'B flute'],
  ['<strong>18 in</strong>', '254 sq in', 'Jumbo and New York style slices cut from big pies', 'B flute, sometimes heavier'],
])}
<p>Note the jump from 12 to 18 inches. One 18 inch pizza has more area than two 12s, yet it goes out in one box instead of two. That arithmetic is why some shops build their whole menu around two or three sizes and stop there.</p>
<p>Our view: most independent pizzerias need three box sizes, not five. A 10, a 14 and a 16 (or 12, 14 and 18 if your large is a New York pie) cover almost every order. Each extra size is another stack on the shelf, another print plate and another chance for a busy line cook to grab the wrong one.</p>

<h2>How much room to leave around the pizza</h2>
<p>A round pie in a square box already has empty corners: about a fifth of the floor of a box that fits exactly. You do not need to add much more. Aim for a quarter to half an inch of clearance over the baked diameter, measured at the widest point of the crust.</p>
<ul>
  <li><strong>Too tight</strong> and the crust touches the walls, the side panels pick up grease, and the pizza tears when someone slides it out.</li>
  <li><strong>Too loose</strong> and the pie slides on every turn of the delivery car, the slices separate and the toppings pile up against one wall.</li>
</ul>
<p>If your pizzas are consistent, size the box to the real baked diameter plus a quarter inch. If they vary, size to your largest normal pie plus a quarter inch and accept a little slide on the small ones. Pizzas that come out of a pan, such as a pan pizza or a Detroit-style pie, are the most consistent of all, so you can run them tighter.</p>

<h2>Box depth for thin crust, hand-tossed and deep dish</h2>
<p>Depth is where most first orders go wrong. Two inches is the default for a reason: it clears a hand-tossed pizza with a normal topping load and leaves room for air above the cheese. But it is not right for everything.</p>
${specTable('Pizza box depth by style', ['Pizza style', 'Typical depth', 'Why'], [
  ['Thin crust, flatbread, tavern style', '1.5 to 1.75 in', 'Less air to heat, flatter stacks on the counter'],
  ['Hand-tossed, New York style', '2 in', 'Clears a risen crust and normal toppings'],
  ['Loaded specialty pies', '2 to 2.5 in', 'Tall toppings and extra cheese need head room'],
  ['Pan, Detroit-style, Sicilian', '2.5 to 3 in', 'Thick crust and raised edges'],
  ['Chicago deep dish', '3 to 3.5 in', 'Tall sides; the pie usually stays in its tin or on a board'],
])}
<p>Measure the tallest point of the baked pizza, add at least half an inch, and round up to the next depth you can order. If you use a plastic table (the small tripod that holds the lid up in the middle), add its height instead, since it will be the tallest thing in the box. Our pizza boxes can be made from 1.5 to 3.5 in deep, so you are not stuck choosing between a box that crushes the cheese and one that leaves an inch of cold air.</p>

<h2>Rectangular, slice and specialty boxes</h2>
<p>Not every pizza is round. Square-cut and pan pizzas need rectangular boxes sized to the pan, not to a diameter. Detroit-style pans are commonly 8 × 10 in and 10 × 14 in, and a Sicilian or grandma pie is often baked on a half sheet pan of about 13 × 18 in. Measure the baked pizza out of the pan, because many pans flare at the top and the pie is larger than the pan's base.</p>
<p>Other formats worth knowing:</p>
<ul>
  <li><strong>Slice boxes and wedges.</strong> Triangular or small square boxes for single slices at counters, schools and events. Size them to your largest slice, tip to crust.</li>
  <li><strong>Calzone and stromboli boxes.</strong> Usually a shallow rectangle sized to the folded pie, which is longer and narrower than people expect, so measure a baked one.</li>
  <li><strong>Side boxes.</strong> Garlic knots, wings and breadsticks travel better in their own <a href="/product/cardboard-takeout-box/">takeout boxes for sides and snacks</a> than loose in a pizza box corner, where they press into the crust.</li>
</ul>

<h2>Board grade: E flute or B flute</h2>
<p>Almost all delivery pizza boxes are single wall corrugated. The question is which flute. E flute is about 1.5 mm thick, folds crisply and gives a smoother surface for printing. B flute is about 3 mm thick, stacks better and holds heat a little longer, because the thicker air gap between the liners is a better insulator. The full comparison of profiles is in our explainer on <a href="/resources/cardboard-flute-types/">E, B and C flute board</a>.</p>
<p>A practical split:</p>
<ul>
  <li><strong>E flute</strong> for 8 to 12 inch boxes, takeout counters, short delivery runs and boxes where the print matters most.</li>
  <li><strong>B flute</strong> for 14 inch and up, delivery orders that get stacked three or four high in a bag, and anything heavy like deep dish.</li>
</ul>
<p>Liner color is mostly a branding choice. Kraft (brown) liners hide grease spots better. White liners print brighter colors but show every mark. Some shops print white outside and leave the inside kraft. If your pizza is especially oily, ask about a grease-resistant liner or coating on the inside face, and weigh that against recyclability, which is covered below.</p>

<h3>Grease and recycling</h3>
<p>A common worry is that a greasy box cannot be recycled. Industry testing says ordinary grease and a little cheese are not a problem for corrugated recycling mills; the <a href="https://recyclingpartnership.org/pizzaboxes/" target="_blank" rel="noopener">Recycling Partnership's pizza box research</a> summarizes the findings. What does cause trouble is leftover food and heavy plastic or wax coatings, so a plain corrugated box is the simplest choice if you want to tell customers to recycle it. Local rules still vary, so a short "empty it, then recycle it" line printed on the lid is more useful than a promise.</p>

<h2>Features that change how the box works</h2>
<p>Most pizza boxes are a one-piece folding style: a single die-cut sheet that folds into a base with a hinged lid, double-thickness front and side walls, and tabs that lock into slots. The photo above shows the open blank of that style, with the locking tabs on each side flap. Our <a href="/resources/box-styles-explained/">overview of common box styles</a> shows where it sits next to mailers and tuck-end cartons. Within that style, a few features are worth specifying:</p>
<ul>
  <li><strong>Steam vents.</strong> Small cut-outs or punched holes in the walls or lid let steam escape so the crust does not go soft. Two to four small vents is plenty; large vents lose heat.</li>
  <li><strong>Double-walled sides.</strong> The side walls fold back on themselves, which adds stiffness and an extra air layer. Standard on most delivery boxes.</li>
  <li><strong>Front lock.</strong> A tab in the lid that tucks into the front wall. Keeps the box closed when the driver carries it at an angle.</li>
  <li><strong>Lid support.</strong> On very large or very loaded pies, a plastic table in the center stops the lid sagging onto the cheese as steam softens the board.</li>
</ul>
<div class="scb-callout"><p><strong>Stacking test:</strong> before you approve a size, stack four filled sample boxes and leave them for the length of your longest delivery. If the top lid of the bottom box has sagged onto the cheese, go up a depth or a flute grade.</p></div>

<h2>How to measure your pizza for a custom box size</h2>
<p>When your pizza does not fit a stock size, measure it properly before you ask for a custom quote. Do this during a normal service, with pizzas from the real oven.</p>
<ol>
  <li><strong>Bake five of each size.</strong> One pizza tells you nothing about variation. Use your normal dough weight and topping load.</li>
  <li><strong>Measure the widest diameter of each.</strong> Lay a ruler across the pie at the crust, in two directions, and note the largest number.</li>
  <li><strong>Measure the tallest point.</strong> Rest a flat card on the highest topping or crust edge and measure from the counter to the card.</li>
  <li><strong>Take the largest numbers.</strong> Size for your biggest normal pizza, not the average.</li>
  <li><strong>Add clearance.</strong> A quarter to half an inch on the floor, half an inch or more on the height.</li>
  <li><strong>Write it as inside dimensions.</strong> Length × width × depth inside the box, and say so on your request.</li>
  <li><strong>Test a sample in the real journey.</strong> Fill it, close it, carry it in the delivery bag and open it fifteen minutes later. Check the crust, the lid and the corners.</li>
</ol>
<p>If you print on the boxes, confirm the size before you send artwork, because the printable area of the lid shrinks or grows with it. The <a href="/resources/custom-box-printing-methods/">flexo, litho and digital printing options</a> also differ in how fine a detail they can hold on corrugated board, which matters for small boxes with a lot of text.</p>

<h2>Before you order</h2>
<p>Pick your two or three core sizes, measure five baked pizzas of each, choose the depth for your thickest style, and decide on E or B flute by size and delivery distance. Then order samples and run them through a real Friday night before you commit to a full print run.</p>
<p>When you have your numbers, send them with your artwork through our <a href="/product/cardboard-pizza-boxes/">pizza boxes made to your size</a> page for a custom quote.</p>`,
  faqHeading: 'Pizza box sizing questions',
  faqs: [
    { q: 'What size box does a 12 inch pizza go in?', a: 'A 12 inch pizza box, which usually has an inside floor of about 12 × 12 inches or a fraction larger. If your 12 inch pies bake out wider than 12 inches, ask for a box with a quarter to half an inch of extra room rather than jumping to a 14.' },
    { q: 'Are pizza box sizes measured inside or outside?', a: 'Pizza boxes are named after the pizza they hold, and most suppliers quote the inside floor. Some listings give the outside size instead, so ask which it is before you compare quotes.' },
    { q: 'What is the most common pizza box depth?', a: 'Two inches. It suits hand-tossed and New York style pizzas with normal toppings. Thin crust can go to 1.5 inches, and pan or deep dish pizzas need 2.5 to 3.5 inches.' },
    { q: 'How many slices are in each pizza size?', a: 'There is no rule, but many shops cut a 10 inch into 6 slices, a 12 or 14 inch into 8, and a 16 or 18 inch into 8 to 12. Slice count does not affect the box, but it is a useful way to explain sizes to customers.' },
    { q: 'Is a 16 inch pizza much bigger than a 12 inch?', a: 'Yes. A 16 inch pizza has about 201 square inches of area and a 12 inch has about 113, so the 16 is close to 80 percent bigger. Box sizes grow the same way, which matters for storage space.' },
    { q: 'Can I use one box size for two pizza sizes?', a: 'You can put a slightly smaller pizza in a bigger box, but more than an inch of slide lets the slices separate and toppings shift in transit. A one-inch gap is about the limit for delivery.' },
    { q: 'Why do some pizza boxes have holes in the sides?', a: 'They are steam vents. Hot pizza gives off moisture, and without an exit it softens the crust and weakens the lid. A few small vents are enough, because large ones let heat escape too fast.' },
    { q: 'What is the plastic piece in the middle of a pizza?', a: 'It is a small three-legged plastic table, often called a pizza saver. It holds the lid up so steam-softened board does not sag onto the cheese, which helps most on large or heavily topped pies.' },
    { q: 'Should pizza boxes be white or kraft?', a: 'Kraft liners hide grease spots and look natural. White liners make printed colors brighter but show every mark. Some shops use a white outside for print and keep the inside kraft.' },
    { q: 'Can I ship frozen pizzas in pizza boxes?', a: 'A pizza box works as the inner pack for a frozen pizza, but it is not a shipping carton on its own. For parcel delivery, the boxed pizzas go inside an insulated shipper with a coolant.' },
    { q: 'What size box does a Detroit-style pizza need?', a: 'A rectangular box sized to the baked pizza, which follows the pan. Pans are commonly 8 × 10 or 10 × 14 inches, and the box usually needs a depth of 2.5 to 3 inches for the tall crust.' },
    { q: 'Do pizza boxes come flat?', a: 'Yes. Pizza boxes are supplied flat and folded on site, which saves a lot of storage space. Fold a day\'s worth before service so nobody is assembling boxes during the rush.' },
  ],
  shop: [
    { path: '/product/cardboard-pizza-boxes/', label: 'Cardboard pizza boxes' },
    { path: '/product/cardboard-takeout-box/', label: 'Cardboard takeout boxes' },
    { path: '/product/cardboard-burger-boxes/', label: 'Cardboard burger boxes' },
    { path: '/product-category/food-related-cardboard-boxes/', label: 'Food boxes' },
  ],
  next: [
    { path: '/resources/food-packaging-box-guide/', label: 'Food packaging box guide' },
    { path: '/resources/cardboard-flute-types/', label: 'Cardboard flute types' },
    { path: '/resources/how-to-ship-frozen-food/', label: 'How to ship frozen food' },
  ],
};

export default post;
