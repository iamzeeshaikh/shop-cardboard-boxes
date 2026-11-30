# Strategy: small folding cartons first (draft, 30 Nov 2026)

Status: **proposal, nothing here is live.** Branch `strategy-small-cartons`. The home page,
menu, Merchant data, prices, Product/Offer JSON-LD and policy pages are untouched.

## Why

Since 1 September 2026 this site produced 631 genuine leads and 6 orders (ZeeOps, read
30 Nov). Leads marked Lost with a reason are mostly "size". The catalog explains it: 208
products, all titled "cardboard", none of them a tuck end, auto-lock bottom or two-piece
folding carton, and many oversize corrugated pages (pallet boxes, triple wall, heavy duty
crates). The site asks for the enquiries the team cannot convert.

## Already drafted on this branch

1. Guide `/resources/cardboard-vs-kraft-vs-corrugated/` (dated post, 12 FAQs with FAQPage
   schema, comparison table, 4-step "which one do you need" list). Uses only an existing
   product photo and the existing wall diagram.
2. Quote forms ask for the size and the quantity:
   - `quoteForm()` in `site/src/lib/seo/blocks.ts` (category and location pages): quantity
     required; size split into Length, Width, Height and a unit (in / cm / mm), all required.
   - The recovered "Instant Quote" form on the 186 product pages had **no size or quantity
     field at all**. `site/public/scripts/site.js` now adds Quantity, Length, Width, Height
     and Unit above the message box.
   - Required in the browser only. `/api/forms` is unchanged and still delivers an enquiry
     that arrives without them (checked with a direct POST).
   - Limits line shown: "Minimum order (MOQ) 100 boxes" (the figure the site already uses,
     `site/src/lib/seo/moq-wording.ts`). **No maximum size is stated anywhere on the site**
     (the copy says large formats "run past 24 × 18 × 18 in"), so none is shown. The owner
     must give the maximum size the team can actually make before one is printed.

## (a) New product pages to add once photos are available

None of these exist today (checked against all 208 titles in `public/product-search.json`).
Added through the existing `src/data/seo/new-products` mechanism with `merchant: false`, so
nothing reaches the Merchant feed. Photo folders are the image-archive names already used by
the Order Cardboard Boxes catalog (`catalog.src.json`); the drive was not connected, so the
photos themselves were not checked. Archive photos need the usual logo/watermark screening.

| # | Name | Slug | Category | Archive folders needed |
|---|---|---|---|---|
| 1 | Cardboard Tuck End Boxes | `cardboard-tuck-end-boxes` | Cardboard Boxes By Functionality | Tuck Boxes/Tuck Boxes |
| 2 | Straight Tuck End Cardboard Boxes | `straight-tuck-end-cardboard-boxes` | Cardboard Boxes By Functionality | Tuck Boxes/Straight Tuck End Boxes |
| 3 | Reverse Tuck End Cardboard Boxes | `reverse-tuck-end-cardboard-boxes` | Cardboard Boxes By Functionality | Tuck Boxes/Reverse Tuck End Boxes |
| 4 | Auto Lock Bottom Cardboard Boxes | `auto-lock-bottom-cardboard-boxes` | Cardboard Boxes By Functionality | Tuck Boxes/Auto Lock Boxes; Tuck Boxes/Tuck End Auto Bottom Boxes |
| 5 | Snap Lock Bottom Cardboard Boxes | `snap-lock-bottom-cardboard-boxes` | Cardboard Boxes By Functionality | Tuck Boxes/Snap Lock Bottom Boxes; Tuck Boxes/1 2 3 Bottom Boxes |
| 6 | Roll End Tuck Top Cardboard Boxes | `roll-end-tuck-top-cardboard-boxes` | Cardboard Boxes By Functionality | Tuck Boxes/Roll End Tuck Top Boxes |
| 7 | Two Piece Cardboard Boxes | `two-piece-cardboard-boxes` | Cosmetic and Gift Cardboard Boxes | Retail Boxes/Paperboard Box with Lid; Retail Boxes/Raised Lid Boxes |
| 8 | Mini Cardboard Boxes With Lids | `mini-cardboard-boxes-with-lids` | Cardboard Boxes by Size and Shape | Retail Boxes/Mini Boxes with Lids |
| 9 | Cardboard Window Cartons | `cardboard-window-cartons` | Cardboard Boxes By Functionality | Folding Boxes/Foldable Window Boxes; Folding Boxes/Window Die Cut Insert Boxes |
| 10 | Tuck Top Cardboard Mailer Boxes | `tuck-top-cardboard-mailer-boxes` | Cardboard Boxes By Functionality | Mailer Boxes/Tuck Top Mailer Boxes |
| 11 | Cardboard Mailer Boxes With Inserts | `cardboard-mailer-boxes-with-inserts` | Cardboard Boxes By Functionality | Mailer Boxes/Mailer Boxes with Inserts |
| 12 | Cardboard Folding Carton Inserts | `cardboard-folding-carton-inserts` | Packaging For Specific Items | Folding Boxes/Folding Carton Inserts |

Checked for overlap and left out: sleeves (Cardboard Sleeve Packaging exists), display
boxes (five display pages exist), generic mailers (Cardboard Mailing Boxes, Cardboard Postal
Boxes exist), folding cartons in general (Folding Cardboard Boxes, Foldable Cardboard Boxes
exist), pillow, gable, cube, hexagon and rigid styles (all exist).

Suggested later, needs a photo folder name the owner or the drive must confirm: hang tab
cartons, five panel hanger boxes, dispenser cartons, seal end cartons.

## (b) Home page and menu (proposal only, not changed)

- Home hero and first product row: lead with small printed cartons (tuck end, auto-lock
  bottom, sleeves, two-piece, display, mailers). Move shipping and oversize corrugated
  ranges to a lower "Shipping and heavy duty" block.
- Menu: add a first item "Product Boxes" (or "Folding Cartons") listing the 12 pages above
  plus Sleeve Packaging, Display Window Boxes, Mailing Boxes, Soap, Candle, Cosmetic and
  Supplement boxes. Keep the current "Boxes" and "Gift & Retail" items after it.
- A new category page for these (name to be chosen by the owner, e.g. "Folding Cartons and
  Product Boxes") would give the menu item a landing page. It needs a category record, so
  it is listed here rather than built.
- Link the new guide from the home page material section and from the header "Guides" hub
  (the hub lists it automatically once merged).
- Home hero line stating what the site is for: small custom printed boxes, minimum order
  (MOQ) 100. Wording to be approved.

## (c) Existing pages that invite the wrong enquiries (by title only, no traffic data)

Oversize or plain shipping cartons, where enquiries tend to be a few plain boxes or sizes
past what the team produces. Nothing is to be removed or noindexed (owner rule); the
proposal is to move them down the menu and add a clear size-and-quantity line to each.

- Large Cardboard Boxes
- Cardboard Corrugated Pallet Boxes
- Cardboard Heavy Duty Shipping Crates
- Triple Wall Cardboard Boxes
- Triple Wall Corrugated Cardboard Boxes
- Double Wall Cardboard Boxes
- Cardboard Appliance Packaging Boxes
- Cardboard Industrial Parts Packaging
- Cardboard Bulk Shipping Trays
- Cardboard Storage Boxes
- Cardboard Magazine Storage Boxes
- Custom Cardboard Shipping Boxes
- Corrugated Cardboard Cartons
- Blank Cardboard Boxes
- Single Cardboard Boxes (the title itself invites one-box requests)

Also noted, outside this task: "Christmas Cardboard Boxes", "Christmas Cardboard Gift Boxes"
and "Cardboard Advent Calendar Boxes" are live products; the no-Christmas rule was written
for new sites, so they were left alone.

## Decisions needed from the owner

1. The maximum box size the team can make, to print next to the MOQ on the forms.
2. Approve the guide text and the two form changes before they go live.
3. Approve the 12 product names, and connect the image drive so photos can be picked.
4. The name of the new menu item and category.
