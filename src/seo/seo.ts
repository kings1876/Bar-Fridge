// Single source of truth for per-page SEO. Used at runtime (src/components/Seo.tsx)
// and at build time (scripts/prerender.mjs) so crawlers get the right <head> without JS.
// Keyword targets come from docs/keywords/targets.md (Semrush AU, KD within limits).
// Deliberately emits NO ratings / reviews in structured data.
import { PRODUCTS, CATEGORIES } from '../data/products';
import { BLOG_POSTS } from '../data/blogPosts';
import { FAQS_DATA } from '../data/faqs';
import { CATEGORY_GUIDES } from '../data/categoryContent';
import { SUBCATEGORY_GUIDES, subStats } from '../data/subcategoryContent';
import { richToHtml, richToText } from './richtext';
import { longDescriptionFor } from '../data/productLongDescriptions';
import { keywordFor, titleCase, aboutHeading } from '../data/productKeywords';
import { SITE, REPLY } from '../../shared/reply.config.js';

export { PRODUCTS, CATEGORIES, CATEGORY_GUIDES, SUBCATEGORY_GUIDES, subStats, BLOG_POSTS, FAQS_DATA, SITE, richToHtml, longDescriptionFor, aboutHeading };

export interface SeoMeta {
  title: string;
  description: string;
  canonical: string;
  image: string;
  robots: string;
  ogType: 'website' | 'article' | 'product';
  jsonLd: object[];
  h1: string;
  keyword: string;
  lead?: string; // short crawlable intro used in the static HTML fallback
}

import { slugify } from './slug';
export { slugify };

const ORIGIN: string = SITE.origin;
const abs = (p: string) => (p.startsWith('http') ? p : `${ORIGIN}${p}`);
const DEFAULT_IMAGE = '/images/products/schmick-hus-sc70-ss-1.webp';

import { CATEGORY_SEO } from './categorySeo';
export { CATEGORY_SEO };

// Blog keyword plan (data-backed where the Semrush files had a match).
const BLOG_SEO: Record<string, { keyword: string; title: string; description: string }> = {
  'top-bar-fridges-for-sale-australia-guide': {
    keyword: 'best bar fridge',
    title: 'Best Bar Fridge in Australia: 2026 Buying Guide',
    description:
      'Our guide to the best bar fridge for Australian conditions: tropical ratings, glass door condensation, front venting and noise levels explained.'
  },
  'why-tropical-rated-bar-fridges-matter': {
    keyword: 'outdoor fridge',
    title: 'Outdoor Fridge Guide: Why Tropical Rating (43°C) Matters',
    description:
      'Why a standard fridge fails outdoors and why a Class T tropical-rated outdoor fridge is the right choice for Australian alfresco kitchens.'
  },
  'bar-fridge-vs-bar-freezer-comparison': {
    keyword: 'upright bar freezer',
    title: 'Bar Fridge vs Bar Freezer: Which One Do You Need?',
    description:
      'Bar fridge vs bar freezer: compare temperature, storage, upright and underbench options and running costs, then pick the right unit for your home bar or venue.'
  },
  'save-10-percent-bar-fridges-with-crypto': {
    keyword: 'bar fridge au',
    title: 'Save 10% on a Bar Fridge (AU) Paying with Crypto',
    description:
      'How the 10% crypto discount works on every bar fridge AU order: accepted coins, how the discount is applied and what happens after you order.'
  },
  'outdoor-kitchen-fridge-guide': {
    keyword: 'outdoor kitchen fridge',
    title: 'Outdoor Kitchen Fridge Guide for Alfresco BBQ Areas',
    description:
      'Choosing an outdoor kitchen fridge? Compare climate ratings, 316 stainless, front venting, size and placement for an Australian alfresco BBQ area.'
  },
  'glass-door-fridge-guide': {
    keyword: 'glass door fridge',
    title: 'Glass Door Fridge Guide: Glazing & Condensation',
    description:
      'A glass door fridge guide for Australian homes and venues: single, double and triple glazing, heated glass, condensation and sizing explained.'
  },
  'built-in-bar-fridge-guide': {
    keyword: 'built in bar fridge',
    title: 'Built In Bar Fridge Guide: Height, Size & Venting',
    description:
      'Choosing a built in bar fridge? Learn how to measure bar fridge height and width, why front venting matters and the clearance to allow.'
  },
  'beer-fridge-guide': {
    keyword: 'beer fridge',
    title: 'Beer Fridge: Best Temperature (2-5°C), Sizes & Models',
    description:
      'Choosing a beer fridge or drinks fridge? Compare bar fridges, beverage fridges and dual zone models, plus the best temperature for beer.'
  },
  'quiet-bar-fridge-guide': {
    keyword: 'quiet bar fridge',
    title: 'Quiet Bar Fridge: How to Choose a Low-Noise Model',
    description:
      'Need a quiet bar fridge for the lounge or home theatre? Learn what dB ratings mean, what makes fridges noisy and how to choose a quiet model.'
  },
  'dual-zone-wine-and-beverage-fridge-guide': {
    keyword: 'dual zone wine and beverage fridge',
    title: 'Dual Zone Wine and Beverage Fridge: How to Choose One',
    description:
      'A dual zone wine and beverage fridge holds wine and beer at different temperatures. Learn how zones work, sizes to consider and under bench fitting.'
  },
  'double-door-bar-fridge-guide': {
    keyword: 'double door bar fridge',
    title: 'Double Door Bar Fridge Guide: Sizes, Glass and Venues',
    description:
      'A double door bar fridge holds 208 to 473 litres. Compare 2 door bar fridge sizes, heated glass, sliding doors, noise and prices for home bars and venues.'
  },
  'bar-fridges-australia-buying-guide': {
    keyword: 'bar fridges australia',
    title: 'Bar Fridges Australia: Buying Guide by Type and Budget',
    description:
      'Buying bar fridges in Australia? Compare the five types, sizes, climate ratings and budgets, with real prices from $257, and find the best bar fridge for you.'
  },
  'three-door-bar-fridge-guide': {
    keyword: '3 door bar fridge',
    title: '3 Door Bar Fridge Guide: Sizes, Glass and Commercial Use',
    description:
      'A 3 door bar fridge holds 330 to 399 litres and up to 396 cans. Compare real widths, heated glass, solid doors, noise and prices for venues and big bars.'
  },
  'drink-fridge-guide': {
    keyword: 'drink fridge',
    title: 'Drink Fridge for Sale: Sizes From 23L, Prices From $297',
    description:
      'Choosing a drink fridge? Compare sizes from 23 to 737 litres, glass or solid doors, heated glass, noise and prices from $297, with real models and can counts.'
  },
  'under-bench-fridge-guide': {
    keyword: 'under bench fridges',
    title: 'Under Bench Fridges Guide: Front Venting, Sizes and Fit',
    description:
      'Under bench and under counter bar fridges: real heights, widths and front venting models from 89 to 330 litres, with noise ratings and prices from $800.'
  },
  'outdoor-bar-refrigerator-guide': {
    keyword: 'outdoor bar refrigerator',
    title: 'Outdoor Bar Refrigerators for Sale: 316 Stainless Guide',
    description:
      'Outdoor bar refrigerators for sale in Australia: 11 alfresco models from 129 to 248 litres, 316 stainless and weatherproof, tropical rated, from $2,057.'
  },
  'bar-fridge-prices-australia-guide': {
    keyword: 'bar refrigerator price',
    title: 'Bar Refrigerator Price in Australia: What You Pay',
    description:
      'Bar refrigerator price guide: 200 models from $257 to $4,997 by size, door type and category, with free shipping across Australia and 10% off with crypto.'
  },
  'wine-fridges-for-sale-australia-guide': {
    keyword: 'wine fridge for sale',
    title: 'Wine Fridge for Sale in Australia: Dual Zone Compared',
    description:
      'Wine fridge for sale in Australia: 8 dual zone wine and beer fridges from 122 to 405 litres with real bottle counts, zones, noise and prices from $800.'
  },
  'outdoor-refrigerator-cabinet-guide': {
    keyword: 'outdoor refrigerator cabinet',
    title: 'Outdoor Refrigerator Cabinet: Weatherproof Models',
    description:
      'Outdoor refrigerator cabinet guide: weatherproof and 316 stainless fridges with real cutout sizes, IP24 rating, noise and prices from $2,057. Free shipping.'
  },
  'bar-fridge-black-friday-checklist': {
    keyword: 'bar fridge black friday sale',
    title: 'Bar Fridge Black Friday Sale: Buyer Checklist',
    description:
      'Shopping a bar fridge Black Friday sale? Compare real prices from $297, check size, warranty and delivery, and take 10% off when you pay with crypto.'
  },
  'stainless-steel-outdoor-fridge-guide': {
    keyword: 'stainless steel outdoor fridge',
    title: 'Stainless Steel Outdoor Fridge: 316 Marine Grade',
    description:
      'Compare every stainless steel outdoor fridge we sell: six 316 marine grade models from $2,747 with real sizes, can counts, noise levels and ratings.'
  },
  'small-freezers-for-sale-guide': {
    keyword: 'small freezers for sale',
    title: 'Small Freezers for Sale: Bar Freezers From $427',
    description:
      'Small freezers for sale: compare seven bar freezers from 36 to 241 litres, from $427, with real sizes, noise and energy ratings, and free shipping.'
  },
  'black-fridges-for-sale-guide': {
    keyword: 'black fridges for sale',
    title: 'Black Fridge for Sale Australia: 37 Models From $377',
    description:
      'Looking for a black fridge for sale? Compare 37 black bar fridges from $377 to $3,327, compact glass door to triple door, with real sizes and free shipping.'
  },
  'boxing-day-fridge-sale-checklist': {
    keyword: 'boxing day fridge sale',
    title: 'Boxing Day Fridge Sale: Buyer Checklist',
    description:
      'Planning a Boxing Day fridge sale purchase? Pick the right size, compare real prices from $297 and take 10% off when you pay with crypto.'
  },
  'buy-a-wine-fridge-guide': {
    keyword: 'buy wine fridge',
    title: 'Buy Wine Fridge Guide: Dual Zone From $800',
    description:
      'Want to buy a wine fridge? Compare 8 dual zone and wine models from $800 to $2,177 with real bottle counts, sizes and ratings, and get a free quote.'
  },
  'commercial-bar-fridge-for-sale-guide': {
    keyword: 'commercial bar fridge for sale',
    title: 'Commercial Bar Fridge for Sale: 2 and 3 Door',
    description:
      'Compare 29 commercial bar fridges for sale from $1,527: real sizes, can counts and noise levels, free freight and a free trade quote.'
  },
  'glass-door-refrigerators-for-sale-guide': {
    keyword: 'glass door refrigerators for sale',
    title: 'Glass Door Refrigerators for Sale: 69 Models',
    description:
      'Glass door refrigerators for sale: 69 display models from $377, with real sizes, can counts and ratings. Order online or get a free quote. Free shipping.'
  },
  'outdoor-bar-fridge-buyer-guide': {
    keyword: 'outdoor bar fridge',
    title: 'Outdoor Bar Fridge for Sale: Weatherproof From $2,057',
    description:
      'Buying an outdoor bar fridge? Compare 11 weatherproof and marine grade stainless models from $2,057, plus covered patio fridges from $397. Free shipping.'
  },
  'display-fridges-for-sale-guide': {
    keyword: 'display fridges for sale',
    title: 'Display Fridges for Sale: Glass Door Models From $377',
    description:
      'Display fridges for sale for shops, cafes, offices and bars: lockable, heated glass and twin door models from $377. Free shipping, 2 year warranty.'
  },
  'benchtop-fridge-guide': {
    keyword: 'benchtop fridge',
    title: 'Benchtop Fridge Guide: Mini Models From $377',
    description:
      'Benchtop fridge guide: compact single door models from $377, with real sizes, can counts and noise levels. Free shipping across Australia, 2 year warranty.'
  },
  'fridge-delivery-australia-guide': {
    keyword: 'fridge delivery',
    title: 'Fridge Delivery Australia: Free Shipping, Metro 2-3 Days',
    description:
      'Fridge delivery across Australia: free shipping on every bar fridge, real timelines by region and fridges from $377. 2 year warranty.'
  },
  'outdoor-fridge-guide': {
    keyword: 'outdoor fridge',
    title: 'Outdoor Fridge Guide: Alfresco Models From $397',
    description:
      'Outdoor fridge guide: 11 purpose-built outdoor models plus alfresco fridges from $397, with real sizes, noise and ratings. Free shipping, 2 year warranty.'
  },
  'second-hand-fridge-for-sale-guide': {
    keyword: 'fridge second hand for sale',
    title: 'Fridge Second Hand for Sale? New Fridges From $297',
    description:
      'Fridge second hand for sale? Compare used fridges with new models from $297. Free shipping across Australia, 2 year warranty and 30 day returns.'
  },
  'bbq-fridge-guide': {
    keyword: 'bbq fridge',
    title: 'BBQ Fridge Guide: Outdoor Models From $577',
    description:
      'BBQ fridge guide: alfresco and outdoor rated models from $577 for your patio or outdoor kitchen, with real sizes and can counts. Free shipping, 2 year warranty.'
  },
  'coloured-fridges-for-sale-guide': {
    keyword: 'coloured fridges',
    title: 'Coloured Fridges for Sale: Black, White, Stainless',
    description:
      'Coloured fridges for sale: black, stainless, white, retro and multi colour LED bar fridges from $297, with real sizes. Free shipping, 2 year warranty.'
  },
  'built-in-fridge-guide': {
    keyword: 'built in fridge',
    title: 'Built In Fridge Guide: Integrated Models From $997',
    description:
      'Built in fridge guide: integrated under counter, upright and outdoor models from $997, plus front venting options. Real sizes, free shipping, 2 year warranty.'
  },
  'upright-freezers-for-sale-online-guide': {
    keyword: 'upright freezers for sale',
    title: 'Upright Freezers for Sale: Built-In Models From $1,497',
    description:
      'Upright freezers for sale online: two built in uprights from $1,497 and compact freezers from $427, with real sizes and ratings. Free shipping, 2 year warranty.'
  },
  'single-door-fridge-guide': {
    keyword: 'single door fridge',
    title: 'Single Door Fridge Guide: Models From $297',
    description:
      'Single door fridge guide: mini, glass door, solid stainless and tall models from $297, with real sizes and ratings. Free shipping, 2 year warranty.'
  },
  'drinks-fridge-for-sale-guide': {
    keyword: 'drinks fridge for sale',
    title: 'Drinks Fridge for Sale: Models From $297, Free Shipping',
    description:
      'Drinks fridge for sale online: mini, glass door, tall and beer and wine models from $297, with real sizes and can counts. Free shipping, 2 year warranty.'
  },
  'commercial-fridge-brisbane-guide': {
    keyword: 'commercial fridge for sale brisbane',
    title: 'Commercial Fridge for Sale Brisbane: Models From $857',
    description:
      'Commercial fridge for sale Brisbane: single, twin, triple door and upright models from $857, with sizes and ratings. Free shipping, 2 to 3 days to metro areas.'
  },
  'bar-fridges-sydney-guide': {
    keyword: 'bar fridges sydney',
    title: 'Bar Fridges Sydney: Home and Outdoor Models From $377',
    description:
      'Bar fridges Sydney homes and outdoor kitchens suit: mini, glass door, under bench and alfresco models from $377. Free shipping, 2 year warranty.'
  },
  'bar-fridge-width-guide': {
    keyword: 'bar fridge width',
    title: 'Bar Fridge Width: Models From 350 to 1,350 mm',
    description:
      'Bar fridge width guide: 190 fridges sorted from 350 to 1,350 mm wide, with depth, height, can counts and prices from $297. Free shipping across Australia.'
  },
  'tall-slim-fridge-guide': {
    keyword: 'tall slim fridge',
    title: 'Tall Slim Fridge: 33 Upright Models From $1,000',
    description:
      'Tall slim fridge guide: 33 upright bar fridges 1,770 to 2,130 mm tall, from 390 mm wide and $1,000, with sizes and ratings. Free shipping, 2 year warranty.'
  },
  'buy-freezer-online-guide': {
    keyword: 'buy freezer',
    title: 'Buy Freezer Online: 7 Models From $427, Free Shipping',
    description:
      'Buy freezer online: seven bar and built-in upright freezers from 36 to 241 litres, from $427, with real sizes and ratings. Free shipping, 2 year warranty.'
  },
  'rhino-fridges-guide': {
    keyword: 'rhino fridges',
    title: 'Rhino Fridges: 37 Commercial Bar Models From $1,437',
    description:
      'Rhino fridges compared: 37 commercial bar models from $1,437, single, twin, triple, upright and alfresco, with sizes and ratings. Free shipping.'
  },
  'refrigerator-boxing-day-sale-guide': {
    keyword: 'refrigerator boxing day sale',
    title: 'Refrigerator Boxing Day Sale: Real Prices From $297',
    description:
      'Refrigerator Boxing Day sale guide: our real listed prices from $297 by budget, free shipping across Australia and 10% off with crypto. No crossed-out prices.'
  },
  'stainless-steel-fridge-guide': {
    keyword: 'stainless steel fridge',
    title: 'Stainless Steel Fridge: 32 Bar Models From $1,127',
    description:
      'Stainless steel fridge guide: 32 solid door, glass door, twin, triple and alfresco bar models from $1,127, with sizes and ratings. Free shipping.'
  },
  'double-width-fridge-guide': {
    keyword: 'double width fridge',
    title: 'Double Width Fridge: Twin Door Models From $1,527',
    description:
      'Double width fridge models 870 to 900 mm wide from $1,527, plus triple door bars, with real sizes, can counts and ratings. Free shipping, 2 year warranty.'
  },
  'undercounter-bar-refrigerator-guide': {
    keyword: 'undercounter bar refrigerator',
    title: 'Undercounter Bar Refrigerator: 42 Models From $800',
    description:
      'Undercounter bar refrigerator guide: 42 under bench models from 650 to 875 mm tall, from $800, with sizes and ratings. Free shipping, 2 year warranty.'
  },
  'black-bar-refrigerator-guide': {
    keyword: 'black bar refrigerator',
    title: 'Black Bar Refrigerator: Models From $377, Free Shipping',
    description:
      'Black bar refrigerator models from $377: mini, glass door, under bench, upright and twin door, with real sizes and ratings. Free shipping, 2 year warranty.'
  },
  'wine-coolers-dual-zone-guide': {
    keyword: 'wine coolers dual zone',
    title: 'Wine Coolers Dual Zone: Compare 8 Models From $800',
    description:
      'Wine coolers dual zone compared: eight under bench and upright models from $800 with bottle counts, sizes and ratings. Free shipping, 2 year warranty.'
  },
  'little-freezer-for-sale-guide': {
    keyword: 'little freezer for sale',
    title: 'Little Freezer for Sale: Compact Models From $427',
    description:
      'Little freezer for sale: five compact bar freezers from 36 to 96 litres, from $427, with real sizes and ratings. Free shipping, 2 year warranty.'
  },
  'bev-fridge-guide': {
    keyword: 'bev fridge',
    title: 'Bev Fridge: What It Is and How to Choose One',
    description:
      'What is a bev fridge? Compare glass and solid door, outdoor and dual zone models with real temperatures, sizes and prices from $297. Free shipping.'
  },
  '2-door-under-bench-commercial-fridge-guide': {
    keyword: '2 door under bench commercial fridge',
    title: '2 Door Under Bench Commercial Fridge: 800 to 875 mm',
    description:
      '2 door under bench commercial fridge? 14 twin door fridges are 850 mm or less, from $1,687. Compare heights and sizes. Free shipping, 2 year warranty.'
  },
  'man-cave-fridges-guide': {
    keyword: 'man cave fridges',
    title: 'Man Cave Fridges: Branded and Retro From $297',
    description:
      'Man cave fridges from $297: branded, retro and tropical rated beer fridges for a garage or shed, plus a freezer for ice. Free shipping, 2 year warranty.'
  },
  'freezers-for-sale-perth-guide': {
    keyword: 'freezers for sale perth',
    title: 'Freezers for Sale Perth: 7 Models From $427, Free Shipping',
    description:
      'Freezers for sale Perth: 7 bar, under counter and upright freezers from $427 with real sizes and ratings. Free shipping to WA and a 2 year warranty.'
  },
  'outdoor-fridge-freezer-guide': {
    keyword: 'outdoor fridge freezer',
    title: 'Outdoor Fridge Freezer: Alfresco Pairs From $2,338',
    description:
      'Outdoor fridge freezer? Pair a tropical rated outdoor fridge with a freezer from $2,338. Real sizes, WA heat tips, free shipping and a 2 year warranty.'
  },
  '80-litre-bar-fridge-guide': {
    keyword: '80 litre bar fridge',
    title: '80 Litre Bar Fridge: Closest Sizes, 69 to 89 Litres',
    description:
      '80 litre bar fridge? No exact match, but 37 fridges from 65 to 89 litres hold 76 to 110 cans from $397. Free shipping and a 2 year warranty.'
  },
  '43l-bar-fridge-guide': {
    keyword: '43l bar fridge',
    title: '43L Bar Fridge: 42 and 46 Litre Models From $297',
    description:
      '43L bar fridge? No exact match, but 24 mini fridges from 42 to 50 litres hold 38 to 62 cans from $297. Free shipping and a 2 year warranty.'
  },
  'bar-and-fridge-guide': {
    keyword: 'bar and fridge',
    title: 'Bar and Fridge: Home Bar Fridge Plans From $577',
    description:
      'Bar and fridge plans for a home bar: six fridges from $577 matched to corner, under bench, wine, party and outdoor bars. Free shipping, 2 year warranty.'
  },
  'bar-fridge-adelaide-guide': {
    keyword: 'bar fridge adelaide',
    title: 'Bar Fridge Adelaide: Heat-Ready Models, Free Delivery',
    description:
      'Bar fridge Adelaide: tropical rated home, display and outdoor fridges from $857. Free shipping, 2 to 3 day metro delivery and a 2 year warranty.'
  },
  'fridges-on-sale-black-friday-guide': {
    keyword: 'fridges on sale black friday',
    title: 'Fridges on Sale Black Friday: Compare Cost Per Can',
    description:
      'Fridges on sale Black Friday? No markdown announced, so compare current prices by cost per can, from $3.21. Free shipping and a 2 year warranty.'
  },
  'fridge-and-freezer-on-sale-guide': {
    keyword: 'fridge and freezer on sale',
    title: 'Fridge and Freezer on Sale: Combos From $500',
    description:
      'Fridge and freezer on sale? Compare a $997 fridge with freezer, a $500 portable fridge freezer, or a bar fridge and freezer pair from $824.'
  },
  'bar-fridge-glass-door-guide': {
    keyword: 'bar fridge glass door',
    title: 'Bar Fridge Glass Door: Heated, Triple Glazed, Locked',
    description:
      'Bar fridge glass door: 86 models, 81 tropical rated, from $377. Compare heated, triple glazed and lockable doors. Free shipping, 2 year warranty.'
  },
  '93l-bar-fridge-guide': {
    keyword: '93l bar fridge',
    title: '93L Bar Fridge: 89 and 98 Litre Models, Free Shipping',
    description:
      '93L bar fridge? No exact 93 litre model, but nine 89 and 98 litre fridges hold 96 to 115 cans from $817. Free shipping and a 2 year warranty.'
  },
  '124l-bar-fridge-guide': {
    keyword: '124l bar fridge',
    title: '124L Bar Fridge: Closest Sizes, 115 to 132 Litres',
    description:
      '124L bar fridge? No exact match, but 32 models from 108 to 132 litres hold 120 to 140 cans, from $657. Free shipping and a 2 year warranty.'
  },
  'upright-freezer-sale-guide': {
    keyword: 'upright freezer sale',
    title: 'Upright Freezer Sale: Built-In and Bar Freezers From $427',
    description:
      'Upright freezer sale guide: two built-in uprights and five bar freezers from $427 with real sizes, noise and ratings. Free shipping and a 2 year warranty.'
  },
  'buy-fridge-melbourne-guide': {
    keyword: 'buy fridge melbourne',
    title: 'Buy Fridge Melbourne: Bar Fridges, Free Delivery',
    description:
      'Buy fridge Melbourne: bar fridges for flats, garages and venues from $457 with free shipping and 2 to 3 day metro delivery. Order online or get a quote.'
  },
  'fridge-sale-under-500-guide': {
    keyword: 'fridge sale under $500',
    title: 'Fridge Sale Under $500: 29 Bar Fridges From $297',
    description:
      'Fridge sale under $500: 29 bar fridges and 2 freezers cost $500 or less, from $297, with real sizes and can counts. Free shipping and a 2 year warranty.'
  },
  'bar-fridges-brisbane-guide': {
    keyword: 'bar fridges brisbane',
    title: 'Bar Fridges Brisbane: Heat-Ready Models, Free Delivery',
    description:
      'Bar fridges Brisbane buyers can order online: tropical rated home, display and commercial fridges from $397. Free shipping, 2 to 3 day metro delivery.'
  },
  'bar-fridges-perth-guide': {
    keyword: 'bar fridges perth',
    title: 'Bar Fridges Perth: Hot Summer Models, Free Delivery',
    description:
      'Bar fridges Perth buyers can order online: tropical rated and outdoor fridges from $397. Free shipping across Australia and a 2 year warranty.'
  },
  'retro-bar-fridge-for-sale-guide': {
    keyword: 'retro bar fridge',
    title: 'Retro Bar Fridge for Sale: 34 Models From $297',
    description:
      'Shopping for a retro bar fridge? Compare 34 retro and novelty mini bar fridges from $297 with real sizes, can counts and ratings. Order online or get a quote.'
  },
  'vb-beer-fridge-guide': {
    keyword: 'vb beer fridge',
    title: 'VB Beer Fridge and Branded Mini Bar Fridges',
    description:
      'Want a VB beer fridge? Compare six VB models plus Carlton Draught, Corona and Holden fridges from $447, with real sizes and ratings. Free shipping.'
  },
  'small-refrigerator-price-guide': {
    keyword: 'small refrigerator price',
    title: 'Small Refrigerator Price: 61 Mini Fridges From $297',
    description:
      'What is a fair small refrigerator price? See what 61 mini bar fridges cost from $297, by budget, with real can counts and ratings. Free shipping Australia-wide.'
  },
  'beer-and-wine-fridge-guide': {
    keyword: 'beer wine fridges',
    title: 'Beer Wine Fridges: One Dual Zone or Two Fridges?',
    description:
      'Beer wine fridges compared: dual zone models from $800 vs single zone bar fridges, with real bottle counts, zones and sizes. Free shipping across Australia.'
  },
  'drinks-fridge-glass-door-guide': {
    keyword: 'drinks fridge glass door',
    title: 'Drinks Fridge Glass Door: Glazing, Heated Glass, Locks',
    description:
      'Drinks fridge glass door guide: double and triple glazed, heated and low E glass, lockable models and 69 glass door fridges from $377. Free shipping.'
  },
  '70l-bar-fridge-guide': {
    keyword: '70l bar fridge',
    title: '70L Bar Fridge Guide: 27 Models, Sizes and Prices',
    description:
      '70L bar fridge guide: compare 27 models from $527 to $817, plus 50L, 65L and 121L sizes, with real can counts, dimensions and noise ratings.'
  },
  'commercial-bar-fridge-guide': {
    keyword: 'commercial bar fridge',
    title: 'Commercial Bar Fridge Guide for Pubs, Cafes and Venues',
    description:
      'Choosing a commercial bar fridge? Compare double, sliding and triple door models from 190 to 473 litres, plus noise, heat and running costs.'
  },
  'mini-bar-fridge-guide': {
    keyword: 'mini bar fridges',
    title: 'Mini Bar Fridge Guide: 31, 46 and 70 Litre Sizes Compared',
    description:
      'Choosing a mini bar fridge? Compare compact sizes from 23 to 70 litres, how many cans each holds, glass door vs retro styles and where they fit.'
  },
  'lockable-bar-fridge-guide': {
    keyword: 'lockable bar fridge',
    title: 'Lockable Bar Fridge for Sale: 4 Models, 50L-160L',
    description:
      'Lockable bar fridge or mini fridge with a lock? 4 models from 50 to 160 litres, with sizes, noise and energy ratings, plus where a lock helps. Free shipping.'
  },
  'rhino-bar-fridge-guide': {
    keyword: 'rhino bar fridge',
    title: 'Rhino Bar Fridges: ENVY, SG, GSP and SGT Ranges Explained',
    description:
      'A guide to Rhino bar fridges: how the ENVY, SG, GSP and SGT model codes work and which Rhino fridge suits indoor, alfresco or commercial use.'
  },
  'branded-beer-fridge-guide': {
    keyword: 'branded beer fridge',
    title: 'Branded Beer Fridge Guide: Carlton, Great Northern & More',
    description:
      'Looking for a branded beer fridge for your man cave? Compare Carlton, Great Northern and Corona designs in mini, glass door and upright sizes.'
  },
  'bar-fridge-dimensions-guide': {
    keyword: 'bar fridge dimensions',
    title: 'Bar Fridge Dimensions & Sizes: Typically 520 x 500 x 840 mm',
    description:
      'Typical bar fridge dimensions are 520 mm wide, 500 mm deep and 840 mm high. See width, depth and height by litres, from 23L minis to triple door units.'
  },
  'stainless-steel-bar-fridge-guide': {
    keyword: 'stainless steel bar fridge',
    title: 'Stainless Steel Bar Fridge Guide: 304 vs 316 and Finishes',
    description:
      'Choosing a stainless steel bar fridge? Compare 304 and 316 marine grade steel, solid stainless vs glass doors, and models for indoor and outdoor use.'
  },
  'black-bar-fridge-guide': {
    keyword: 'black bar fridge',
    title: 'Black Bar Fridge Guide: Sizes, Finishes and Styling',
    description:
      'Looking for a black bar fridge? Compare black mini, glass door and double door models from 31 to 473 litres, and how black compares with stainless.'
  },
  'slimline-bar-fridge-guide': {
    keyword: 'slimline bar fridge',
    title: 'Slimline Bar Fridge: 390 mm Narrow Upright Models',
    description:
      'Short on space? Compare slimline and narrow upright bar fridges, including 390 mm wide 160 litre models, with dimensions, brands and placement tips.'
  },
  'outdoor-bar-with-refrigerator-guide': {
    keyword: 'outdoor bar with refrigerator',
    title: 'Outdoor Bar With Refrigerator: How to Set One Up',
    description:
      'Planning an outdoor bar with a refrigerator? Learn how to choose the fridge, where to put it, what power and cover it needs and which models suit.'
  },
  'small-bar-freezer-guide': {
    keyword: 'small bar freezer',
    title: 'Small Bar Freezer for Sale: Mini, Under Counter, Upright',
    description:
      'Choosing a small bar freezer? Compare mini glass and solid door freezers, under counter built in models and uprights, with sizes and temperatures.'
  },
  'energy-efficiency-bar-fridge-power-bills': {
    keyword: 'energy efficient bar fridge',
    title: 'Energy Efficient Bar Fridge: Cut Running Costs',
    description:
      'Run an energy efficient bar fridge without high power bills: placement, ventilation, door seals and settings that keep running costs down.'
  }
};

const trim = (s: string, max: number) => {
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,.;:–-]+$/, '') + '…';
};
const firstSentence = (s: string) => (s.match(/^.*?[.!?](\s|$)/)?.[0] ?? s).trim();

const crumbs = (items: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: abs(path)
  }))
});

const NOINDEX = 'noindex, nofollow';
const INDEX = 'index, follow, max-image-preview:large';

const STATIC: Record<string, { title: string; description: string; h1: string; keyword: string }> = {
  about: {
    title: 'About Us | Bar Fridges For Sale Australia',
    description:
      'Meet the team behind Bar Fridges For Sale: Australian-tested outdoor bar fridges, commercial coolers and bar freezers built for tropical heat.',
    h1: 'About Bar Fridges For Sale',
    keyword: 'bar fridges australia'
  },
  contact: {
    title: 'Contact Us | Bar Fridges For Sale',
    description:
      'Questions about an outdoor bar fridge, alfresco fridge or bar freezer? Contact Bar Fridges For Sale for stock, delivery and order help.',
    h1: 'Contact Bar Fridges For Sale',
    keyword: 'bar fridge'
  },
  faq: {
    title: 'Bar Fridge FAQ | Orders, Shipping & Warranty',
    description:
      'Answers about ordering a bar fridge online, crypto payment, free shipping, tropical ratings, warranty and returns from Bar Fridges For Sale.',
    h1: 'Bar Fridge FAQ: Orders, Shipping & Warranty',
    keyword: 'bar fridge'
  },
  shipping: {
    title: 'Shipping & Delivery | Bar Fridges For Sale',
    description:
      'Free nationwide shipping on bar fridges, outdoor fridges and bar freezers. Delivery times, tailgate freight and what to expect on arrival.',
    h1: 'Shipping & Delivery',
    keyword: 'bar fridge'
  },
  refund: {
    title: 'Returns & Refund Policy | Bar Fridges For Sale',
    description:
      'Returns, refunds and warranty policy for bar fridges, outdoor fridges and bar freezers bought from Bar Fridges For Sale.',
    h1: 'Returns & Refund Policy',
    keyword: 'bar fridge'
  },
  privacy: {
    title: 'Privacy Policy | Bar Fridges For Sale',
    description: 'How Bar Fridges For Sale collects, uses and protects your personal information when you order or contact us.',
    h1: 'Privacy Policy',
    keyword: 'bar fridge'
  },
  terms: {
    title: 'Terms & Conditions | Bar Fridges For Sale',
    description: 'Terms and conditions for ordering bar fridges, outdoor fridges and bar freezers from Bar Fridges For Sale.',
    h1: 'Terms & Conditions',
    keyword: 'bar fridge'
  }
};

const HOME: SeoMeta = {
  title: 'Schmick, Rhino & Cub Bar Fridges | Free Shipping Australia',
  description:
    'Bar fridges from Schmick, Rhino and Cub: glass door, outdoor, under bench and commercial models, plus wine fridges and freezers. Free shipping, 2 year warranty.',
  canonical: abs('/'),
  image: abs(DEFAULT_IMAGE),
  robots: INDEX,
  ogType: 'website',
  h1: 'Schmick, Rhino & Cub Bar Fridges: Glass Door, Alfresco & Commercial Models',
  keyword: 'schmick bar fridges',
  lead:
    'Bar fridges from Schmick, Rhino and Cub for the home bar, the garage, the patio and the venue. Browse glass door and under bench fridges, tropical rated outdoor models, wine fridges and bar freezers, shipped free across Australia with a 2 year warranty.',
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE.name,
      url: abs('/')
    }
  ]
};

const SHOP: SeoMeta = {
  title: 'Bar Fridges For Sale Australia | Outdoor & Glass Door',
  description:
    'Bar fridges for sale in Australia: outdoor, glass door, under bench and commercial models, plus beer fridges and drinks fridges. Free shipping.',
  canonical: abs('/shop'),
  image: abs(DEFAULT_IMAGE),
  robots: INDEX,
  ogType: 'website',
  h1: 'Bar Fridges For Sale in Australia',
  keyword: 'bar fridges for sale',
  lead:
    'Bar fridges for sale across Australia: outdoor and alfresco models, glass door display fridges, under bench units, beer fridges and drinks fridges, plus bar freezers. Free nationwide shipping.',
  jsonLd: []
};

/** Free shipping across Australia, dispatched within 24 hours of confirmed payment, delivered in 2 to 9 business days by region. */
const OFFER_SHIPPING = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: 0, currency: REPLY.currency.code },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'AU' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 2, maxValue: 9, unitCode: 'DAY' }
  }
};

/** 30-day change of mind return window (see the returns page). Return shipping costs are not stated there, so none are declared. */
const OFFER_RETURNS = {
  '@type': 'MerchantReturnPolicy',
  applicableCountry: 'AU',
  returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
  merchantReturnDays: 30,
  returnMethod: 'https://schema.org/ReturnByMail',
  merchantReturnLink: abs('/refund')
};

const itemList = (products: typeof PRODUCTS) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: products.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    url: abs(`/${p.slug}`),
    name: p.name
  }))
});

export function seoForPath(pathname: string, search = ''): SeoMeta {
  const parts = pathname.split('/').filter(Boolean);
  const [first, second, third] = parts;
  const params = new URLSearchParams(search);

  if (first === 'admin' || first === 'order' || first === 'api') {
    return { ...HOME, title: `${SITE.name}`, canonical: abs(pathname), robots: NOINDEX, jsonLd: [] };
  }
  if (!first) return HOME;

  if (first === 'shop') {
    // Legacy /shop?category=x → point at the clean category URL.
    const cat = params.get('category');
    if (cat && CATEGORY_SEO[cat]) {
      const sub = params.get('subcategory');
      const c = CATEGORIES.find((x) => x.id === cat)!;
      const subName = sub && c.subcategories.find((s) => s === sub);
      return seoForPath(`/category/${cat}${subName ? '/' + slugify(subName) : ''}`);
    }
    return {
      ...SHOP,
      jsonLd: [
        crumbs([['Home', '/'], ['Bar Fridges For Sale', '/shop']]),
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          inLanguage: 'en-AU',
          name: SHOP.h1,
          url: SHOP.canonical,
          description: SHOP.description
        },
        itemList(PRODUCTS.slice(0, 12))
      ]
    };
  }

  if (first === 'category' && second && CATEGORY_SEO[second]) {
    const cat = CATEGORIES.find((c) => c.id === second)!;
    const plan = CATEGORY_SEO[second];
    const inCat = PRODUCTS.filter((p) => p.category === second);
    const sub = third ? cat.subcategories.find((s) => slugify(s) === third) : undefined;
    if (third && !sub) return seoForPath(`/category/${second}`);
    if (sub) {
      const subProducts = inCat.filter((p) => p.subcategory === sub);
      const path = `/category/${second}/${slugify(sub)}`;
      const SUB_OVERRIDE: Record<string, { h1: string; desc: string }> = {
        'Ice Boxes & Coolers': { h1: 'Ice Boxes & Coolers', desc: 'Heavy duty roto mould ice boxes and coolers in 35 and 42 litre sizes, with free shipping across Australia.' },
        'Bar Fridge With Freezer': { h1: 'Bar Fridge With Freezer', desc: 'A bar fridge with a mini freezer in one cabinet: compare capacity, dimensions and ratings, with free shipping across Australia.' }
      };
      const ov = SUB_OVERRIDE[sub];
      const h1 = `${sub} ${plan.keyword === 'wine fridge' ? 'Fridges' : 'Bar Fridges'}`.replace('Bar Fridges Bar Fridges', 'Bar Fridges');
      return {
        title: trim(`${sub} | ${cat.name}`, 60),
        description: ov
          ? ov.desc
          : trim(
              `${sub}: ${subProducts.length} ${plan.keyword} models in the ${cat.name} range. Compare sizes and prices with free shipping across Australia.`,
              158
            ),
        canonical: abs(path),
        image: abs(subProducts[0]?.image ?? DEFAULT_IMAGE),
        // thin lists (1-2 products) just duplicate the product pages: keep crawlable but out of the index
        robots: subProducts.length < 3 ? 'noindex, follow' : INDEX,
        ogType: 'website',
        h1: ov ? ov.h1 : h1,
        keyword: plan.keyword,
        lead: `${sub}: ${subProducts.length} models in our ${cat.name} range.`,
        jsonLd: [
          crumbs([['Home', '/'], ['Bar Fridges For Sale', '/shop'], [cat.name, `/category/${second}`], [sub, path]]),
          itemList(subProducts)
        ]
      };
    }
    return {
      title: plan.title,
      description: plan.description,
      canonical: abs(`/category/${second}`),
      image: abs(inCat[0]?.image ?? DEFAULT_IMAGE),
      robots: INDEX,
      ogType: 'website',
      h1: plan.h1,
      keyword: plan.keyword,
      lead: `${cat.description} ${inCat.length} models${cat.subcategories.length ? `: ${cat.subcategories.join(', ')}` : ''}.`,
      jsonLd: [
        crumbs([['Home', '/'], ['Bar Fridges For Sale', '/shop'], [cat.name, `/category/${second}`]]),
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          inLanguage: 'en-AU',
          name: plan.h1,
          url: abs(`/category/${second}`),
          description: plan.description
        },
        itemList(inCat),
        ...(CATEGORY_GUIDES[second]
          ? [
              {
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: CATEGORY_GUIDES[second].faqs.map((f) => ({
                  '@type': 'Question',
                  name: f.q,
                  acceptedAnswer: { '@type': 'Answer', text: f.a }
                }))
              }
            ]
          : [])
      ]
    };
  }

  if (first === 'blog' && !second) {
    return {
      title: 'Bar Fridge Guides & Buying Advice | Blog',
      description:
        'Bar fridge buying guides for Australia: choosing the best bar fridge, outdoor fridge tropical ratings, bar freezers and running costs.',
      canonical: abs('/blog'),
      image: abs(DEFAULT_IMAGE),
      robots: INDEX,
      ogType: 'website',
      h1: 'Bar Fridge Guides & Buying Advice',
      keyword: 'best bar fridge',
      lead: 'Buying guides and advice on choosing the best bar fridge for your home bar, alfresco kitchen or venue.',
      jsonLd: [crumbs([['Home', '/'], ['Blog', '/blog']])]
    };
  }

  // /{slug} (post-name permalinks) plus legacy /product/{slug} and /blog/{slug}
  const slug = first === 'product' || first === 'blog' ? second : first;
  const product = slug ? PRODUCTS.find((p) => p.slug === slug) : undefined;
  if (product && first !== 'blog') {
    const cat = CATEGORIES.find((c) => c.id === product.category)!;
    const url = abs(`/${product.slug}`);
    const pk = keywordFor(product.slug)!;
    const head = titleCase(pk.primary);
    const title = head.length + 23 <= 60 ? `${head} | Bar Fridges For Sale` : head.length <= 60 ? head : head.slice(0, 60).replace(/\s+\S*$/, '');
    const d = product.dimensions;
    // Facts only, all from the catalogue record: capacity, finish, size, can count, energy stars, then the standing offers.
    const cans = (product.specs['Gross Capacity'] || '').match(/\((\d+) cans/);
    const facts = [
      `${product.capacityLitres}L ${product.finish.replace(/ finish$/i, '').toLowerCase()}`,
      `${d.width}x${d.depth}x${d.height}mm`,
      cans ? `holds ${cans[1]} cans` : '',
      product.energyStars > 0 ? `${product.energyStars} star energy rating` : ''
    ].filter(Boolean);
    const tail = '. Free shipping Australia-wide, 2 year warranty.';
    // Drop the lowest priority facts (energy stars, then can count) rather than cutting a sentence off.
    const kept = facts.slice();
    while (kept.length > 2 && `${head}: ${kept.join(', ')}${tail}`.length > 158) kept.pop();
    const desc = trim(`${head}: ${kept.join(', ')}${tail}`, 158);
    const brand = product.name.split(' ')[0];
    return {
      title,
      description: desc,
      canonical: url,
      image: abs(product.image),
      robots: INDEX,
      ogType: 'product',
      h1: product.name,
      keyword: pk.keyword,
      lead: product.description,
      jsonLd: [
        crumbs([['Home', '/'], ['Bar Fridges For Sale', '/shop'], [cat.name, `/category/${product.category}`], [product.name, `/${product.slug}`]]),
        {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          sku: product.id,
          image: [product.image, ...product.galleryImages].filter(Boolean).map(abs),
          description: (() => {
            const long = longDescriptionFor(product.slug);
            return long ? `${product.description} ${richToText(long)}`.slice(0, 5000) : product.description;
          })(),
          brand: { '@type': 'Brand', name: brand },
          category: cat.name,
          offers: {
            '@type': 'Offer',
            url,
            priceCurrency: REPLY.currency.code,
            price: product.price.toFixed(2),
            availability: product.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
            itemCondition: 'https://schema.org/NewCondition',
            // Both blocks restate the published shipping and returns pages (/shipping, /refund); keep them in step.
            shippingDetails: OFFER_SHIPPING,
            hasMerchantReturnPolicy: OFFER_RETURNS
          }
        }
      ]
    };
  }

  const post = slug ? BLOG_POSTS.find((b) => b.slug === slug) : undefined;
  if (post) {
    const plan = BLOG_SEO[post.slug];
    const url = abs(`/${post.slug}`);
    const iso = new Date(`${post.date} UTC`);
    return {
      title: plan?.title ?? trim(post.title, 60),
      description: plan?.description ?? trim(post.excerpt, 158),
      canonical: url,
      image: abs(post.image),
      robots: INDEX,
      ogType: 'article',
      h1: post.title,
      keyword: plan?.keyword ?? 'bar fridge',
      lead: post.excerpt,
      jsonLd: [
        crumbs([['Home', '/'], ['Blog', '/blog'], [post.title, `/${post.slug}`]]),
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          inLanguage: 'en-AU',
          headline: trim(post.title, 110),
          description: plan?.description ?? post.excerpt,
          image: abs(post.image),
          author: { '@type': 'Person', name: post.author.replace(/\s*\(.*\)$/, '') },
          publisher: { '@type': 'Organization', name: SITE.name, url: ORIGIN },
          datePublished: isNaN(+iso) ? undefined : iso.toISOString().slice(0, 10),
          mainEntityOfPage: url
        }
      ]
    };
  }

  const st = STATIC[first];
  if (st) {
    const path = `/${first}`;
    return {
      title: st.title,
      description: st.description,
      canonical: abs(path),
      image: abs(DEFAULT_IMAGE),
      robots: INDEX,
      ogType: 'website',
      h1: st.h1,
      keyword: st.keyword,
      lead: st.description,
      jsonLd: [
        crumbs([['Home', '/'], [st.h1, path]]),
        ...(first === 'faq'
          ? [
              {
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: FAQS_DATA.map((f) => ({
                  '@type': 'Question',
                  name: f.question,
                  acceptedAnswer: { '@type': 'Answer', text: f.answer }
                }))
              }
            ]
          : [])
      ]
    };
  }

  // Unknown path: the SPA shows the home page; don't index it as a separate URL.
  return { ...HOME, canonical: abs('/'), robots: NOINDEX };
}

// Every indexable route, used by the prerender + sitemap.
export function allRoutes(): string[] {
  const routes = ['/', '/shop', '/blog', '/about', '/contact', '/faq', '/shipping', '/refund', '/privacy', '/terms'];
  for (const c of CATEGORIES) {
    routes.push(`/category/${c.id}`);
    for (const s of c.subcategories) routes.push(`/category/${c.id}/${slugify(s)}`);
  }
  PRODUCTS.forEach((p) => routes.push(`/${p.slug}`));
  BLOG_POSTS.forEach((b) => routes.push(`/${b.slug}`));
  return routes;
}
