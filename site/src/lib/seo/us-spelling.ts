/**
 * US spelling for text served from the recovered WordPress snapshots. The site sells to
 * the US, but the recovered product copy mixes British forms ("colour", "jewellery",
 * "catalogue") with the American product names above it.
 *
 * Only visible text is rewritten: tags, attributes (so URLs, ids and class names such as
 * /product/cardboard-boxes-for-jewellery/) and <script>/<style> bodies pass through
 * untouched. JSON-LD is not run through this, so Merchant data is byte-identical.
 */
const WORDS: Record<string, string> = {
  colour: 'color', colours: 'colors', coloured: 'colored', colouring: 'coloring', colourful: 'colorful', colourfast: 'colorfast', colourway: 'colorway', colourways: 'colorways',
  centre: 'center', centres: 'centers', centred: 'centered',
  catalogue: 'catalog', catalogues: 'catalogs', catalogued: 'cataloged',
  fulfilment: 'fulfillment', fulfil: 'fulfill', fulfils: 'fulfills',
  millimetre: 'millimeter', millimetres: 'millimeters', centimetre: 'centimeter', centimetres: 'centimeters', metre: 'meter', metres: 'meters', litre: 'liter', litres: 'liters',
  jewellery: 'jewelry', jeweller: 'jeweler', jewellers: 'jewelers',
  labour: 'labor', behaviour: 'behavior', behaviours: 'behaviors', favour: 'favor', favours: 'favors', favourite: 'favorite', favourites: 'favorites',
  flavour: 'flavor', flavours: 'flavors', odour: 'odor', odours: 'odors', neighbour: 'neighbor', neighbours: 'neighbors', neighbouring: 'neighboring', harbour: 'harbor', honour: 'honor',
  mould: 'mold', moulds: 'molds', moulded: 'molded', moulding: 'molding', fibre: 'fiber', fibres: 'fibers',
  grey: 'gray', greyer: 'grayer', greyboard: 'grayboard', aluminium: 'aluminum', kerbside: 'curbside', tyre: 'tire', tyres: 'tires',
  labelled: 'labeled', labelling: 'labeling', travelling: 'traveling', travelled: 'traveled', cancelled: 'canceled', cancelling: 'canceling', modelling: 'modeling',
  programme: 'program', programmes: 'programs', licence: 'license', defence: 'defense', practise: 'practice', whilst: 'while', ageing: 'aging', sizeable: 'sizable',
  organise: 'organize', organised: 'organized', organising: 'organizing', organiser: 'organizer', organisers: 'organizers', organisation: 'organization', organisations: 'organizations',
  recognise: 'recognize', recognised: 'recognized', recognises: 'recognizes', recognisable: 'recognizable',
  personalise: 'personalize', personalised: 'personalized', personalisation: 'personalization',
  customise: 'customize', customised: 'customized', customisation: 'customization', customisable: 'customizable',
  optimise: 'optimize', optimised: 'optimized', optimising: 'optimizing', minimise: 'minimize', minimised: 'minimized', minimises: 'minimizes', minimising: 'minimizing',
  maximise: 'maximize', maximised: 'maximized', prioritise: 'prioritize', specialise: 'specialize', specialised: 'specialized', specialises: 'specializes',
  utilise: 'utilize', utilised: 'utilized', visualise: 'visualize', finalise: 'finalize', standardised: 'standardized', realise: 'realize', realised: 'realized',
  emphasise: 'emphasize', summarise: 'summarize', analyse: 'analyze', analysed: 'analyzed', authorised: 'authorized', categorised: 'categorized', stabilised: 'stabilized',
  sterilise: 'sterilize', sterilised: 'sterilized', pasteurised: 'pasteurized', palletise: 'palletize', palletised: 'palletized', palletising: 'palletizing',
  metallised: 'metallized', acclimatise: 'acclimate', amortise: 'amortize', equalises: 'equalizes',
};

const PATTERN = new RegExp(`\\b(${Object.keys(WORDS).sort((a, b) => b.length - a.length).join('|')})\\b`, 'gi');

function swap(word: string): string {
  const us = WORDS[word.toLowerCase()];
  if (!us || us === word.toLowerCase()) return word;
  if (word === word.toUpperCase()) return us.toUpperCase();
  return word[0] === word[0].toUpperCase() ? us[0].toUpperCase() + us.slice(1) : us;
}

/** Rewrite a plain string (a title or description). */
export function usSpellingText(text: string): string {
  return text.replace(PATTERN, swap);
}

/** Rewrite the text nodes of an HTML fragment, leaving markup and scripts alone. */
export function usSpellingHtml(html: string): string {
  let skip: string | null = null;
  return html.split(/(<[^>]*>)/).map((part) => {
    if (part.startsWith('<')) {
      const open = /^<(script|style|textarea)\b/i.exec(part);
      if (open) skip = open[1].toLowerCase();
      else if (skip && new RegExp(`^</${skip}\\s*>`, 'i').test(part)) skip = null;
      return part;
    }
    return skip ? part : part.replace(PATTERN, swap);
  }).join('');
}
