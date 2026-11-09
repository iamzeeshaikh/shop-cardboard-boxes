/**
 * Owner rule (2026-11-08): state the minimum order as "minimum order (MOQ) 100 boxes",
 * never "low minimums", "runs of 100" or "100 minimum"; prices only as
 * "Starting from $X per <unit>". The recovered WordPress copy (snapshots) still carries
 * the old wording, so it is rewritten at render time, like us-spelling.ts: visible text,
 * title, description and FAQPage question/answer text only. Product/Offer JSON-LD and the
 * protected policy pages are never touched. The authored layer was edited at source with
 * the same rules.
 */
type Rule = [RegExp, string | ((...m: string[]) => string)];

const RULES: Rule[] = [
  [/\bLow Minimum, From 100 Boxes\b/g, 'MOQ 100 Boxes'],
  [/We accommodate small runs starting from 100 units depending on the box specs\. Please reach out to confirm availability for smaller orders\./g, 'The minimum order (MOQ) is 100 units, whatever the box specs.'],
  [/\bCan I place a low minimum order\?/g, 'What is the minimum order?'],
  [/\bDo you offer low minimum order quantities for startups\?/g, 'Do you support startups with a small first order?'],
  [/\bLow minimums are available for testing, samples, and small business needs/g, 'The minimum order (MOQ) is 100 boxes, which suits testing, samples and small business needs'],
  [/\bLow minimum quantities are available along with bulk pricing/g, 'The minimum order (MOQ) is 100 boxes, with bulk pricing on larger runs'],
  [/\bLow minimum order quantity is offered for small businesses and startups/g, 'A minimum order (MOQ) of 100 boxes suits small businesses and startups'],
  [/\bLow minimum order quantity (?:available|\(varies\))/g, 'Minimum order (MOQ) 100 boxes'],
  [/\b([Ll])ow minimum order quantit(?:y|ies) (?:starting (?:at|from) (?:just )?|of )100(?: (units|boxes))?/g, (_m, l, u) => `${l === 'L' ? 'Minimum' : 'a minimum'} order (MOQ) of 100 ${u || 'boxes'}`],
  [/\b([Ll])ow minimum order of 100 (units|boxes)/g, (_m, l, u) => `${l === 'L' ? 'A' : 'a'} minimum order (MOQ) of 100 ${u}`],
  [/\b([Ll])ow minimums starting from 100 (units|boxes)/g, (_m, l, u) => `${l === 'L' ? 'A' : 'a'} minimum order (MOQ) of 100 ${u}`],
  [/\b([Ll])ow minimum (?:order )?quantit(?:y|ies)\b/g, (_m, l) => l === 'L' ? 'Minimum order (MOQ) of 100 boxes' : 'a minimum order (MOQ) of 100 boxes'],
  [/\b([Ll])ow minimums\b/g, (_m, l) => l === 'L' ? 'MOQ 100 boxes' : 'a minimum order (MOQ) of 100 boxes'],
  [/\bLow Minimums?\b/g, 'MOQ 100 Boxes'],
  [/\bwith a 100-box minimum\b/g, 'with a minimum order (MOQ) of 100 boxes'],
  [/\ba 100-box minimum\b/g, 'a minimum order (MOQ) of 100 boxes'],
  [/\bwith a 100 minimum\b/g, 'with a minimum order (MOQ) of 100'],
  [/\b100 minimum\b/g, 'MOQ 100'],
  // prices
  [/\b([Ss]tarts?) at \$(\d+\.\d+)(?: (?:a|per) ([a-z]+)| each\b)?/g, (_m, v, p, n) => `${v} from $${p} per ${n || 'box'}`],
  [/\b(?<!starting |start |starts )([Ff])rom \$(\d+\.\d+) (?:a|an|per) ([a-z]+)/g, (_m, f, p, n) => `${f === 'F' ? 'Starting' : 'starting'} from $${p} per ${n}`],
  [/\b(?<!starting |start |starts )([Ff])rom \$(\d+\.\d+) each\b/g, (_m, f, p) => `${f === 'F' ? 'Starting' : 'starting'} from $${p} per box`],
  [/\$(\d+\.\d+) a (box|unit)\b/g, (_m, p, n) => `$${p} per ${n}`],
  [/\$(\d+\.\d+) each\b/g, (_m, p) => `$${p} per box`],
];

/** Rewrite a plain string (a title, description or FAQ text). */
export function moqText(text: string): string {
  let t = text;
  for (const [re, to] of RULES) t = t.replace(re, to as never);
  return t;
}

/** Rewrite the text nodes of an HTML fragment, leaving markup and scripts alone. */
export function moqHtml(html: string): string {
  let skip: string | null = null;
  return html.split(/(<[^>]*>)/).map((part) => {
    if (part.startsWith('<')) {
      const open = /^<(script|style|textarea)\b/i.exec(part);
      if (open) skip = open[1].toLowerCase();
      else if (skip && new RegExp(`^</${skip}\\s*>`, 'i').test(part)) skip = null;
      return part;
    }
    return skip ? part : moqText(part);
  }).join('');
}

/** FAQPage JSON-LD only (strings as stored on a Snapshot): question names and answer texts,
 * so the schema matches the rewritten page. Anything else, or anything unparsable, passes through. */
export function moqJsonLd(blocks: string[]): string[] {
  return blocks.map((raw) => {
    if (!/FAQPage/.test(raw)) return raw;
    try {
      const j = JSON.parse(raw);
      const fix = (n: any): any => {
        if (!n || typeof n !== 'object') return n;
        if (Array.isArray(n)) return n.map(fix);
        if (n['@graph']) return { ...n, '@graph': fix(n['@graph']) };
        if (n['@type'] !== 'FAQPage' || !Array.isArray(n.mainEntity)) return n;
        return { ...n, mainEntity: n.mainEntity.map((q: any) => ({ ...q, ...(typeof q.name === 'string' ? { name: moqText(q.name) } : {}), ...(q.acceptedAnswer && typeof q.acceptedAnswer.text === 'string' ? { acceptedAnswer: { ...q.acceptedAnswer, text: moqText(q.acceptedAnswer.text) } } : {}) })) };
      };
      const out = JSON.stringify(fix(j));
      return out === JSON.stringify(j) ? raw : out;
    } catch { return raw; }
  });
}
