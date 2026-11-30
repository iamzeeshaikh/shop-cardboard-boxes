import type { Resource } from '../types';
import { specTable } from '../../../../lib/seo/blocks';
import { wallConstructions } from '../../../../lib/seo/diagrams';

const post: Resource = {
  slug: 'cardboard-vs-kraft-vs-corrugated',
  title: 'Cardboard vs Kraft vs Corrugated: Which Box Do You Need?',
  h1: 'Cardboard vs Kraft vs Corrugated: Which One Do You Actually Need?',
  description: 'Cardboard, kraft and corrugated are three different things. How to tell them apart by eye, how thick each one is, and which suits a retail carton or a shipping box.',
  summary: 'The three words customers mix up most, explained by what each one is, how thick it is and what it is used for, so the quote you ask for is the box you wanted.',
  topic: 'Materials',
  published: '2026-11-30',
  updated: '2026-11-30',
  readingMinutes: 8,
  heroProduct: '/product/cardboard-recycled-kraft-boxes/',
  heroAlt: 'Brown recycled kraft cardboard boxes stacked together',
  body: `
<p class="scb-lede">Most quote requests we read use one of three words: cardboard, kraft or corrugated. Quite often the word and the box do not match. Someone asks for a "kraft box" and means a brown shipping carton. Someone asks for "corrugated" and wants a slim carton for a lip balm.</p>
<p>The mix-up is understandable, because the three words are not the same kind of word. One names a structure, one names a fiber and a color, and one is a catch-all. This guide sorts them out so you can ask for the right box the first time.</p>

<h2>The short answer</h2>
<p><strong>Corrugated</strong> is a structure: a wavy layer glued between flat sheets. <strong>Kraft</strong> is a type of paper fiber, usually seen as its natural brown. <strong>Cardboard</strong> is the everyday word people use for all of it, and in the trade it usually points to thin, solid paperboard, the material a cereal box or a toothpaste carton is made from.</p>
<p>That means the words overlap. A box can be corrugated and kraft at the same time, which is exactly what a plain brown shipping carton is. A box can also be kraft and not corrugated at all, like a brown soap carton. If you only remember one thing, remember that kraft answers "what color and fiber" and corrugated answers "how is it built". The wider family of boards is laid out in our <a href="/resources/cardboard-packaging-materials/">guide to cardboard packaging materials</a>.</p>

<h2>Cardboard (paperboard): the thin, solid one</h2>
<p>When a packaging supplier says cardboard without another word next to it, they usually mean paperboard, also called folding carton board. It is a single solid sheet with no hollow layer inside. Look at a cut edge and you see one clean line.</p>
<p>It is thin. Carton board is measured in points, where one point is a thousandth of an inch, and most product cartons sit between 14 pt and 24 pt. That is roughly 0.35 to 0.6 mm, about the thickness of a business card up to a stiff greeting card.</p>
<p>Because the surface is smooth, it takes sharp print, small text, foil and embossing well. Because it is thin, it creases cleanly on tiny panels. Those two facts are why nearly every small retail box is paperboard: tuck end cartons, sleeves, display boxes and <a href="/product/cardboard-cosmetic-packaging/">printed cartons for cosmetic products</a>.</p>
<p>What it does not do is survive a parcel network on its own. A paperboard carton protects a product on a shelf and inside an outer box. It is not the outer box.</p>

<h2>Kraft: a fiber and a color, not a box type</h2>
<p>Kraft is a way of making paper pulp that leaves long, strong fibers. Left unbleached it is the warm brown most people picture. Bleached, it is white, and you would never guess it was kraft.</p>
<p>So kraft is not a third kind of box sitting beside the other two. It is a material choice that applies to both. Kraft paperboard makes brown folding cartons at the same 14 pt to 24 pt thickness as white board. Kraft liner is also the brown paper on the outside of most corrugated shipping boxes.</p>
<p>The practical points about kraft are these:</p>
<ul>
  <li><strong>Ink reads darker and flatter on it.</strong> The brown base shows through, so a bright yellow turns mustard and pale colors nearly vanish. Black and white ink look best.</li>
  <li><strong>It hides scuffs.</strong> A brown surface forgives handling marks that would show on a white gloss carton.</li>
  <li><strong>It signals natural.</strong> Soap makers, candle brands, coffee roasters and bakeries choose it for the look as much as the strength.</li>
  <li><strong>It is not automatically recycled.</strong> Kraft can be virgin or recycled fiber. If recycled content matters to you, ask for it by name.</li>
</ul>
<p>If the brown look is what you are after and the product is small, you most likely want <a href="/product/cardboard-recycled-kraft-boxes/">recycled kraft boxes in carton board</a> rather than a corrugated carton.</p>

<h2>Corrugated: the one with the wavy layer</h2>
<p>Corrugated board is three layers at minimum: a flat liner, a fluted (wavy) sheet and another flat liner. The flutes work like a row of small arches, which is why the board is stiff and cushioning for very little weight. Look at a cut edge and you see the wave.</p>
${wallConstructions()}
<p>It is much thicker than paperboard. The finest flutes used for printed retail mailers are about 0.8 to 1.5 mm. The common shipping flutes are about 3 to 4 mm, and double wall board, two fluted layers stacked, runs around 6 to 7 mm.</p>
<p>Corrugated is the right answer whenever the box itself travels: ecommerce mailers, shipping cartons, subscription boxes and anything stacked on a pallet. It is the wrong answer for a very small carton, because a thick board will not fold cleanly on a panel an inch wide. The <a href="/product/corrugated-cardboard-boxes/">corrugated cardboard boxes we make</a> start where paperboard stops being strong enough.</p>

<h2>Side by side</h2>
${specTable('Cardboard, kraft and corrugated compared', ['', 'Cardboard (paperboard)', 'Kraft', 'Corrugated'], [
  ['<strong>What the word names</strong>', 'A thin solid sheet', 'A fiber, usually brown', 'A fluted, layered structure'],
  ['<strong>Cut edge looks like</strong>', 'One solid line', 'Solid line (carton) or wave (shipping box)', 'A wave between two lines'],
  ['<strong>Typical thickness</strong>', '14 to 24 pt (about 0.35 to 0.6 mm)', 'Same as the board it is made into', 'About 0.8 mm (F flute) to 7 mm (double wall)'],
  ['<strong>Print quality</strong>', 'Sharpest, fine detail and foil', 'Muted colors on a brown base', 'Good on fine flutes, coarser on thick board'],
  ['<strong>Folds on small panels</strong>', 'Yes', 'Yes, as carton board', 'Only in E or F flute'],
  ['<strong>Ships on its own</strong>', 'No', 'Only when corrugated', 'Yes'],
  ['<strong>Usual jobs</strong>', 'Retail cartons, sleeves, display boxes', 'Natural-look cartons, brown shipping boxes', 'Mailers, shipping cartons, pallet loads'],
])}
<p>If your product is one of the small retail items in the left column, start from our <a href="/product/folding-cardboard-boxes/">folding cardboard boxes for retail products</a> rather than from a shipping carton.</p>

<h2>How to tell which one you need</h2>
<p>You do not need to know the board grade before asking for a price. You only need to answer four questions in order.</p>
<ol>
  <li><strong>Does this box go through the mail by itself?</strong> If a carrier label goes on it, you need corrugated. If it sits inside another box or on a shelf, keep reading.</li>
  <li><strong>How big is the product?</strong> If the longest side is under about 8 inches and the product is light, a paperboard carton is almost always the right structure. Tall flutes crack when folded on small panels.</li>
  <li><strong>How heavy is it?</strong> A glass jar, a full bottle or anything over about two pounds may need E flute corrugated or an insert even when the box is small.</li>
  <li><strong>Brown or white?</strong> This is the kraft question, and it comes last on purpose. Pick the natural brown look or a white printable surface after the structure is settled.</li>
</ol>
<div class="scb-callout"><p><strong>A quick check you can do now:</strong> find a box you already like, tear a corner and look at the edge. A solid edge is paperboard. A wavy edge is corrugated. Tell us which, and the quote comes back for the right board.</p></div>
<p>If you are still unsure of the dimensions, the page on <a href="/resources/how-to-measure-a-cardboard-box/">how to measure a box correctly</a> shows which three numbers to send.</p>

<h2>The mix-ups that slow a quote down</h2>
<p>These are the requests that most often need a follow-up email before we can price them.</p>
<ul>
  <li><strong>"Kraft boxes" for shipping.</strong> Usually means brown corrugated. Say "brown corrugated shipping box" and add the size.</li>
  <li><strong>"Corrugated" for a product carton.</strong> If the box is for a serum, a candle or a bar of soap, you probably want paperboard with a tuck end.</li>
  <li><strong>"Cardboard" with no size.</strong> The word alone covers everything from a ring box to a pallet container. The size narrows it in one line.</li>
  <li><strong>"Thick cardboard" for a premium feel.</strong> That is often a rigid box, which is dense board wrapped in printed paper, not a thicker carton.</li>
  <li><strong>One box for both shelf and shipping.</strong> Possible in E flute, but worth saying up front so the board suits both jobs.</li>
</ul>
<p>For small branded products that also get posted, a printed mailer is the usual middle ground, and our <a href="/product/cardboard-mailing-boxes/">cardboard mailing boxes with custom print</a> are built for that.</p>

<h2>What to send when you ask for a price</h2>
<p>Three details settle the material question for us even if you never use the right word: the inside size as length, width and height, the quantity, and what goes in the box. A photo of a box you like helps more than any description.</p>
<p>The minimum order (MOQ) is 100 boxes. Send the three details through the form on any product page, or start from <a href="/product/custom-size-cardboard-boxes/">custom size cardboard boxes made to order</a> and we will reply with a custom quote on the board that suits the product.</p>`,
  faqHeading: 'Cardboard, kraft and corrugated questions',
  faqs: [
    { q: 'Is cardboard the same as corrugated?', a: 'No. Corrugated board has a wavy fluted layer between flat liners and is used for shipping boxes. Cardboard is an everyday word that usually means thin, solid paperboard, the material of a cereal box or a cosmetics carton.' },
    { q: 'Is kraft the same as cardboard?', a: 'Kraft is the fiber the board is made from, usually left its natural brown. Both thin carton board and corrugated board can be made from kraft, so kraft describes the material and color rather than the type of box.' },
    { q: 'Can a box be both kraft and corrugated?', a: 'Yes. A plain brown shipping carton is corrugated board with kraft liners. It is the most common example of the two words describing one box.' },
    { q: 'How can I tell paperboard from corrugated by looking?', a: 'Look at a cut or torn edge. Paperboard shows one solid line. Corrugated shows a wavy layer sandwiched between two flat sheets.' },
    { q: 'How thick is a folding carton?', a: 'Most product cartons are 14 pt to 24 pt board, which is about 0.35 to 0.6 mm. One point is a thousandth of an inch.' },
    { q: 'How thick is corrugated board?', a: 'It depends on the flute. F flute is about 0.8 mm, E flute about 1.5 mm, B flute about 3 mm, C flute about 4 mm, and double wall board is roughly 6 to 7 mm.' },
    { q: 'Which material is best for small product boxes?', a: 'Paperboard. It folds cleanly on small panels and prints sharply, which is why soap, candle, cosmetic and supplement cartons are made from it. Choose E flute corrugated only if the small box also has to ship on its own.' },
    { q: 'Which material should I use for shipping?', a: 'Corrugated. Single wall suits most parcels, and double wall suits heavy or stacked loads. A paperboard carton needs an outer shipping box around it.' },
    { q: 'Does printing look different on kraft?', a: 'Yes. The brown base darkens and flattens every color, so bright shades look muted. Black and white ink read best. For accurate brand colors, choose a white board.' },
    { q: 'Is kraft board always recycled?', a: 'No. Kraft can be made from virgin or recycled fiber, and both look brown. If you need recycled content, ask for it specifically when you request a quote.' },
    { q: 'Is a rigid box made of thick cardboard?', a: 'It is made of dense chipboard wrapped in printed paper. It does not fold flat like a carton, which is why it feels heavier and more premium in the hand.' },
    { q: 'What is the minimum order?', a: 'The minimum order (MOQ) is 100 boxes, whichever material you choose.' },
  ],
  shop: [
    { path: '/product/folding-cardboard-boxes/', label: 'Folding cardboard boxes' },
    { path: '/product/cardboard-recycled-kraft-boxes/', label: 'Recycled kraft boxes' },
    { path: '/product/corrugated-cardboard-boxes/', label: 'Corrugated cardboard boxes' },
    { path: '/product/cardboard-mailing-boxes/', label: 'Cardboard mailing boxes' },
  ],
  next: [
    { path: '/resources/cardboard-packaging-materials/', label: 'Packaging materials compared' },
    { path: '/resources/cardboard-flute-types/', label: 'Flute types explained' },
    { path: '/resources/box-styles-explained/', label: 'Box styles explained' },
  ],
};

export default post;
