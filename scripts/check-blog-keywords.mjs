// Checks the blog keyword rule against a finished build (run after `npm run build`):
// each mapped post has 1 primary + 3 to 5 supporting keywords, all from the commercial / transactional / informational banks,
// every phrase appears in the published text, and the primary is in the SEO title and the H1.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const bank = new Map();
for (const [file, kind, kd] of [['commercial', 'C', 20], ['transactional', 'T', 25], ['informational', 'I', 15]]) {
  for (const line of fs.readFileSync(path.join(root, 'docs/keywords', file + '.csv'), 'utf8').split(/\r?\n/).slice(1).filter(Boolean)) {
    const m = line.match(/^"([^"]*)",(\d+),(\d+)/);
    if (m && Number(m[3]) < kd && !bank.has(m[1].toLowerCase())) bank.set(m[1].toLowerCase(), kind);
  }
}
const map = JSON.parse(fs.readFileSync(path.join(root, 'docs/keywords/blog-post-keywords.json'), 'utf8'));
// Posts written under the category-and-shop linking rule.
const BLOG_LINK_RULE_FROM = ['beer-and-wine-fridge-guide', 'drinks-fridge-glass-door-guide', '70l-bar-fridge-guide', 'bar-fridge-black-friday-checklist', 'stainless-steel-outdoor-fridge-guide', 'small-freezers-for-sale-guide', 'black-fridges-for-sale-guide', 'boxing-day-fridge-sale-checklist', 'buy-a-wine-fridge-guide', 'commercial-bar-fridge-for-sale-guide', 'glass-door-refrigerators-for-sale-guide', 'outdoor-bar-fridge-buyer-guide', 'retro-bar-fridge-for-sale-guide', 'vb-beer-fridge-guide', 'small-refrigerator-price-guide', 'bar-fridges-brisbane-guide', 'bar-fridges-perth-guide', 'upright-freezer-sale-guide', 'buy-fridge-melbourne-guide', 'fridge-sale-under-500-guide', '93l-bar-fridge-guide', '124l-bar-fridge-guide', 'fridges-on-sale-black-friday-guide', 'fridge-and-freezer-on-sale-guide', 'bar-fridge-glass-door-guide', 'bar-and-fridge-guide', 'bar-fridge-adelaide-guide', '80-litre-bar-fridge-guide', '43l-bar-fridge-guide', 'freezers-for-sale-perth-guide', 'outdoor-fridge-freezer-guide', '2-door-under-bench-commercial-fridge-guide', 'man-cave-fridges-guide', 'display-fridges-for-sale-guide', 'bev-fridge-guide', 'little-freezer-for-sale-guide', 'black-bar-refrigerator-guide', 'wine-coolers-dual-zone-guide', 'double-width-fridge-guide', 'undercounter-bar-refrigerator-guide', 'refrigerator-boxing-day-sale-guide', 'stainless-steel-fridge-guide', 'buy-freezer-online-guide', 'rhino-fridges-guide', 'bar-fridge-width-guide', 'tall-slim-fridge-guide', 'commercial-fridge-brisbane-guide', 'bar-fridges-sydney-guide', 'single-door-fridge-guide', 'drinks-fridge-for-sale-guide', 'built-in-fridge-guide', 'upright-freezers-for-sale-online-guide', 'bbq-fridge-guide', 'coloured-fridges-for-sale-guide', 'benchtop-fridge-guide', 'fridge-delivery-australia-guide', 'outdoor-fridge-guide', 'second-hand-fridge-for-sale-guide'];
// Standing rule (18 Nov 2026): every new post carries a hero image plus at least two inline product images with alt text.
const IMAGE_RULE_FROM = ['upright-freezer-sale-guide', 'buy-fridge-melbourne-guide', 'fridge-sale-under-500-guide', '93l-bar-fridge-guide', '124l-bar-fridge-guide', 'fridges-on-sale-black-friday-guide', 'fridge-and-freezer-on-sale-guide', 'bar-fridge-glass-door-guide', 'bar-and-fridge-guide', 'bar-fridge-adelaide-guide', '80-litre-bar-fridge-guide', '43l-bar-fridge-guide', 'freezers-for-sale-perth-guide', 'outdoor-fridge-freezer-guide', '2-door-under-bench-commercial-fridge-guide', 'man-cave-fridges-guide', 'display-fridges-for-sale-guide', 'bev-fridge-guide', 'little-freezer-for-sale-guide', 'black-bar-refrigerator-guide', 'wine-coolers-dual-zone-guide', 'double-width-fridge-guide', 'undercounter-bar-refrigerator-guide', 'refrigerator-boxing-day-sale-guide', 'stainless-steel-fridge-guide', 'buy-freezer-online-guide', 'rhino-fridges-guide', 'bar-fridge-width-guide', 'tall-slim-fridge-guide', 'commercial-fridge-brisbane-guide', 'bar-fridges-sydney-guide', 'single-door-fridge-guide', 'drinks-fridge-for-sale-guide', 'built-in-fridge-guide', 'upright-freezers-for-sale-online-guide', 'bbq-fridge-guide', 'coloured-fridges-for-sale-guide', 'benchtop-fridge-guide', 'fridge-delivery-australia-guide', 'outdoor-fridge-guide', 'second-hand-fridge-for-sale-guide'];
let problems = 0;
const bad = (m) => { problems++; console.log('  FAIL', m); };
for (const [slug, { primary, supporting }] of Object.entries(map)) {
  console.log(slug);
  const file = path.join(root, 'dist', slug, 'index.html');
  if (!fs.existsSync(file)) { bad('not built'); continue; }
  const html = fs.readFileSync(file, 'utf8');
  const title = norm((html.match(/<title>([^<]*)/) || [])[1]);
  const h1 = norm((html.match(/<h1>([^<]*)/) || [])[1]);
  const body = norm(html.slice(html.indexOf('data-prerender-wrap')).replace(/<[^>]+>/g, ' '));
  if (supporting.length < 3 || supporting.length > 5) bad(`needs 3 to 5 supporting keywords, has ${supporting.length}`);
  for (const k of [primary, ...supporting]) {
    if (!bank.has(k)) bad(`"${k}" is not a commercial (KD<20) or transactional (KD<25) bank keyword`);
    if (!body.includes(norm(k))) bad(`"${k}" is not used in the text`);
  }
  if (!title.includes(norm(primary))) bad(`primary "${primary}" is not in the SEO title`);
  if (!h1.includes(norm(primary))) bad(`primary "${primary}" is not in the H1`);
  if (IMAGE_RULE_FROM.includes(slug)) {
    const inline = [...html.matchAll(/<figure><img src="([^"]+)" alt="([^"]*)"/g)];
    if (inline.length < 2) bad(`needs at least 2 inline images, has ${inline.length}`);
    for (const [, src, alt] of inline) {
      if (!alt || alt.split(' ').length < 4) bad(`inline image ${src} needs descriptive alt text`);
      if (!fs.existsSync(path.join(root, 'public', src))) bad(`inline image ${src} does not exist`);
      else if (IMAGE_RULE_FROM.slice(3).includes(slug) && fs.statSync(path.join(root, 'public', src)).size > 100 * 1024) bad(`inline image ${src} is over 100 KB (optimise it)`);
    }
    console.log(`  images: ${inline.length} inline`);
  }
  // Standing rule (30 Oct 2026): posts point mostly at product category pages and the shop page.
  if (BLOG_LINK_RULE_FROM.includes(slug)) {
    const wrap = html.slice(html.indexOf('<h1'), html.indexOf('<footer', html.indexOf('<h1')));
    const hrefs = [...wrap.matchAll(/href="([^"#?]*)"/g)].map((m) => m[1]).filter((h) => h.startsWith('/'));
    const cat = hrefs.filter((h) => h.startsWith('/category/')).length;
    const shop = hrefs.filter((h) => h === '/shop' || h === '/shop/').length;
    const prod = hrefs.filter((h) => !h.startsWith('/category/') && !h.startsWith('/shop') && fs.existsSync(path.join(root, 'dist', h, 'index.html')) && h.split('-').length > 2 && !h.endsWith('-guide')).length;
    if (cat < 8) bad(`needs at least 8 links to category pages, has ${cat}`);
    if (shop < 3) bad(`needs at least 3 links to /shop, has ${shop}`);
    console.log(`  links: ${cat} category, ${shop} shop, ${prod} product`);
  }
}
console.log(problems ? `\n${problems} problem(s)` : '\nAll posts pass the keyword rule.');
process.exit(problems ? 1 : 0);
