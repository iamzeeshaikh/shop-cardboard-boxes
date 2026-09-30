/**
 * Extra sections appended to recovered WordPress pages, before their FAQ. Used where
 * a page ranks for a search the recovered copy barely covers. One internal link per
 * section at most; every figure is one the site's own guides already state.
 */
export const PAGE_APPENDS: Record<string, string> = {
  // "corrugated cardboard properties" and "corrugated packaging design" (position ~50,
  // 686 words before this was added).
  '/key-features-of-using-corrugated-cardboard-in-modern-packaging-design/': `
<section class="scb-section">
  <h2>Corrugated cardboard properties at a glance</h2>
  <p>Corrugated board is two flat liners glued to a wavy fluted layer. That simple build gives it a set of properties no other packaging material matches at the same weight and cost.</p>
  <div class="scb-tablewrap"><table class="scb-table">
    <thead><tr><th scope="col">Property</th><th scope="col">What it means</th><th scope="col">Why it matters</th></tr></thead>
    <tbody>
      <tr><th scope="row">Strength for its weight</th><td>The flutes act like a row of arches</td><td>Strong boxes that stay light to ship</td></tr>
      <tr><th scope="row">Stacking strength</th><td>Measured as Edge Crush Test (ECT)</td><td>Decides how high boxes can stack</td></tr>
      <tr><th scope="row">Cushioning</th><td>Taller flutes absorb more impact</td><td>Protects fragile goods in transit</td></tr>
      <tr><th scope="row">Printability</th><td>Finer flutes give a smoother surface</td><td>Sharper logos and artwork</td></tr>
      <tr><th scope="row">Moisture</th><td>Damp air softens the board over time</td><td>Coatings help in humid storage</td></tr>
      <tr><th scope="row">Recyclability</th><td>Widely recycled, often from recycled fiber</td><td>Easy for customers to dispose of</td></tr>
    </tbody>
  </table></div>
  <p>Stacking strength is the property buyers ask about most. <a href="/resources/corrugated-box-strength-guide/">Our corrugated box strength guide</a> explains ECT and Mullen ratings in plain terms.</p>
</section>
<section class="scb-section scb-tinted">
  <h2>How flute and wall construction change the board</h2>
  <p>Two choices shape almost every property in the table above: the flute and the number of walls.</p>
  <ul>
    <li><strong>A flute</strong> is the tallest and cushions best.</li>
    <li><strong>C flute</strong> is the everyday choice for shipping boxes.</li>
    <li><strong>B flute</strong> is strong and prints well on retail-facing boxes.</li>
    <li><strong>E and F flutes</strong> are fine and thin, for small printed cartons.</li>
    <li><strong>Single wall</strong> suits most parcels; <strong>double</strong> and <strong>triple wall</strong> carry heavier and palletized loads.</li>
  </ul>
  <p>For heights, uses and combined boards such as BC flute, see <a href="/resources/cardboard-flute-types/">flute types explained in detail</a>.</p>
</section>
<section class="scb-section">
  <h2>Designing packaging around corrugated</h2>
  <p>Good corrugated packaging design starts with the product, not the artwork. These steps keep the box strong and the print sharp:</p>
  <ol>
    <li>Measure the product and weigh it, including anything packed with it.</li>
    <li>Choose single, double or triple wall for that weight.</li>
    <li>Pick the flute: finer for print, taller for cushioning.</li>
    <li>Choose the structure, such as a slotted carton, mailer or tuck-end box.</li>
    <li>Pick a print method: digital for short runs, offset or flexo for larger ones.</li>
    <li>Approve a proof before production starts.</li>
  </ol>
  <p>Every box is made to order from 100 units. If you are ready to price a design, <a href="/product/corrugated-cardboard-boxes/">custom corrugated cardboard boxes</a> can be built to your exact size.</p>
</section>
<section class="scb-section scb-tinted">
  <h2>When corrugated is not the best choice</h2>
  <p>Corrugated is not right for everything. Very small retail cartons usually look better in smooth paperboard, which prints more finely. Luxury gift boxes that must feel heavy in the hand are made from rigid chipboard wrapped in printed paper. For a side-by-side comparison, <a href="/resources/cardboard-packaging-materials/">our guide to packaging materials</a> covers corrugated, kraft, SBS and chipboard.</p>
</section>`,
};
