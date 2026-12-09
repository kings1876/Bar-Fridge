import { BlogPost } from "../types";

// Informational post from the 2026 blog plan (docs/seo-blog-plan.md): what a bev fridge is, how it differs from a bar, mini and
// wine fridge, and how to choose one.
// Standing rules: primary keyword from the informational bank (KD under 15), supporting keywords from the banks, the post points
// mostly at product category pages and the shop page (three /shop links minimum), and the post carries a hero image plus inline
// product images ("![alt](/images/...)" lines, each under 100 KB). Every size, price, capacity, noise, temperature and rating
// figure below is taken from the catalogue data, and delivery wording comes from the shipping FAQ (metro areas 2 to 3 business
// days). No sale or discount is claimed beyond the real offers: free shipping across Australia, 10% off with cryptocurrency, and
// a 2 years parts and labour warranty.
// Markup: "## h2", "### h3", "- bullet", "[label](/internal-path)", "![alt text](/image-path)", "> quick answer", "| table |".
const AUTHOR = "Bar Fridges For Sale Team";
const DATE = "9 December 2026";

export const PLAN_POSTS_21: BlogPost[] = [
  {
    id: "bev-fridge-guide",
    slug: "bev-fridge-guide",
    title: "Bev Fridge: What It Is and How to Choose One",
    excerpt:
      "What is a bev fridge, and how is it different from a bar fridge, mini fridge or wine fridge? Real temperatures, sizes and prices from $297, with a simple way to choose.",
    author: AUTHOR,
    date: DATE,
    readTime: "8 min read",
    category: "Buying Guides",
    image: "/images/products/schmick-hus-sc70-b-1.webp",
    tags: ["Bev Fridge", "Beverage Fridge", "Glass Door", "Buying Guide"],
    content: [
      "> Quick answer: a bev fridge is short for beverage fridge, a compact fridge made to hold drinks rather than food. Ours keep drinks at 1°C to 10°C, outdoor models at 0°C to 8°C, and dual zone wine and beer models run two zones, 1°C to 10°C and 5°C to 18°C. Choose by space, heat, door type and how many cans you need. Prices start at $297 and shipping is free across Australia.",
      "A bev fridge is the everyday name for a beverage fridge: a small, drinks-only fridge with adjustable shelves and, usually, a glass door. People also call it a drinks fridge, a bar fridge or a beverage cooler, and the names overlap so much that shopping can be confusing. This guide explains what a bev fridge is, how it differs from a mini fridge, a bar fridge and a wine fridge, and how to choose one for your home, garage, patio or venue. Every figure comes from the real specifications of the 200 models we sell, from $297, all shipped free across Australia with a 2 years parts and labour warranty. You can order any model online, or send the free quote request at the bottom of the page. Browse the [single door bar fridges](/category/single-door), or open the [shop](/shop).",
      "## What is a bev fridge?",
      "A bev fridge keeps drinks cold and on show. Compared with a household fridge, it is smaller, runs at a narrower, drink-friendly temperature range, and is laid out for cans and bottles. Typical features are adjustable shelves, an interior light and a glass door, and many models are quiet enough for a lounge. Our [drink fridge guide](/drink-fridge-guide) covers the everyday uses, and our [beer fridge guide](/beer-fridge-guide) covers the temperatures.",
      "## Bev fridge, bar fridge, mini fridge or wine fridge?",
      "The names describe size and purpose, not a different machine. This table shows how our range splits:",
      "| Type | Typical use | Temperature | Example | Price |",
      "| Compact bev fridge, up to 50 litres | Desk, bedroom, small bar | 1°C to 10°C | Schmick RF-42, 62 cans | $297 |",
      "| Standard bev fridge, 60 to 130 litres | Home bar, lounge, garage | 1°C to 10°C | Schmick HUS-SC70-B, 85 cans | $577 |",
      "| Twin door bev fridge, 208 litres and up | Big bar, venue | 1°C to 10°C | Schmick SK206-SD, 264 cans | $1,717 |",
      "| Outdoor bev fridge | Patio, alfresco kitchen | 0°C to 8°C | Rhino GSP1H-SS, 140 cans | $2,057 |",
      "| Dual zone wine and beer fridge | Wine and beer together | 1°C to 10°C and 5°C to 18°C | Schmick JC132D, 122 litres | $800 |",
      "| Bar freezer | Ice, frozen mixers | -15°C to -18°C | Schmick BD36, 36 litres | $427 |",
      "A mini fridge is simply a small bev fridge, and a bar fridge is a bev fridge in a bar setting. A wine fridge is the one that really differs, because it has a warmer second zone. Our [dual zone wine and beverage fridge guide](/dual-zone-wine-and-beverage-fridge-guide) explains how zones work.",
      "## Fridge with glass door or solid door",
      "The biggest everyday choice is the door. A fridge with glass door lets you see what is inside without opening it, which is why 69 of our single door models and 17 twin door models use glass. A see through fridge also works as a display, so it suits a bar, shop or games room. A solid door hides the contents and looks plain and sleek, and we have 8 solid stainless steel door models from $567. Our [bar fridge glass door guide](/bar-fridge-glass-door-guide) explains heated and triple glazed glass, and our [drinks fridge glass door guide](/drinks-fridge-glass-door-guide) compares sizes.",
      "![Schmick HUS-SC70-B 70 litre double glazed glass door bev fridge holding 85 cans](/images/products/schmick-hus-sc70-b-1.webp)",
      "![Schmick SK126R-SD 132 litre solid stainless door bev fridge holding 121 cans](/images/products/schmick-sk126r-sd-1.webp)",
      "## Beverage fridge benefits",
      "The beverage fridge benefits are practical:",
      "- Space: drinks leave your household fridge, so it has room for food.",
      "- Capacity: a 70 litre model holds 85 cans, and a 164 litre model holds up to 175.",
      "- Quiet running: our models run at 38 to 46 dB, so most suit a lounge.",
      "- Energy: ratings run from 2 to 10 stars, so check the stars to keep running costs down.",
      "- Security: four models have a lockable door, from $417.",
      "- Heat tolerance: 141 of our fridges and freezers are tropical rated, which suits a garage or covered patio.",
      "Our [quiet bar fridge guide](/quiet-bar-fridge-guide) and [energy efficiency guide](/energy-efficiency-bar-fridge-power-bills) cover noise and running costs.",
      "## A drinks refrigerator for the patio or garage",
      "A drinks refrigerator that sits outside needs to cope with heat. Choose a tropical rated model, keep it under cover and out of direct sun, and leave the ventilation clearance listed on the product page. The [Schmick HUS-SC88-SS](/schmick-hus-sc88-ss-98l) is a 98 litre lockable glass door model with triple glazed low-E glass and LED lighting, holding 115 cans at 40 dB and rated 10 stars, for $857. For a true outdoor fridge, see the [alfresco and outdoor range](/category/alfresco-outdoor). Our [tropical rated bar fridge guide](/why-tropical-rated-bar-fridges-matter) explains the climate classes.",
      "![Schmick HUS-SC88-SS 98 litre lockable triple glazed glass door bev fridge with LED lighting](/images/products/schmick-hus-sc88-ss-1.webp)",
      "## A bev fridge for wine and beer together",
      "If you drink both, the [Schmick JC132D](/schmick-jc132d-122l) is a 122 litre under bench dual zone fridge, 595 x 595 x 800 mm, with triple glazed glass, running at 40 dB and rated 10 stars for $800. The [Schmick JC165](/schmick-jc165-165l) is 165 litres and holds 90 cans or 30 wine bottles for $1,437. Both are indoor models. Browse the [wine and dual zone range](/category/wine-dual-zone).",
      "![Schmick JC132D 122 litre under bench dual zone beer and wine bev fridge](/images/products/schmick-jc132d-1.webp)",
      "![Schmick JC165 165 litre under bench dual zone fridge holding 90 cans or 30 wine bottles](/images/products/schmick-jc165-1.webp)",
      "## How to choose a bev fridge",
      "- Measure the space, including width, depth and height, and add the ventilation clearance. Our [bar fridge dimensions guide](/bar-fridge-dimensions-guide) lists real sizes.",
      "- Count your drinks, then choose the can count: 38 cans for a 46 litre fridge, 85 for 70 litres, 144 for a 160 litre upright.",
      "- Choose the room: indoor models for the lounge, tropical rated for a garage or patio.",
      "- Choose the door: glass to show drinks, solid for a plain look, and a lock if the fridge is shared.",
      "- Check the noise and the stars on the product page.",
      "- Plan the delivery: a tailgate courier brings the fridge to the driveway or kerb, so arrange help to move it inside.",
      "If you are unsure, send the free quote form with your space and budget, and we will recommend a model.",
      "## Delivery and warranty",
      "Orders are dispatched within 24 hours of confirmed payment from our nearest distribution centre. Metro areas receive them in 2 to 3 business days, and regional and remote WA addresses take 4 to 7 business days. Every model carries a 2 years parts and labour warranty. Our [shipping page](/shipping) has the full terms, and you can sort every size by price in the [shop](/shop).",
      "## Pay with crypto and take 10% off",
      "Paying with a cryptocurrency takes 10% off the price. On the models above, that works out as follows:",
      "- Schmick HUS-SC70-B: $577 becomes $519.30.",
      "- Schmick HUS-SC88-SS: $857 becomes $771.30.",
      "- Schmick JC132D: $800 becomes $720.00.",
      "- Schmick SK126R-SD: $1,167 becomes $1,050.30.",
      "Our [crypto discount article](/save-10-percent-bar-fridges-with-crypto) explains how to pay, and bank transfer, PayID and Osko are available at the full price.",
      "## Shop the range by category",
      "Every category page lists each model with its size, rating and price, and shipping is free across Australia:",
      "- [Single door bar fridges](/category/single-door): 145 models for every space.",
      "- [Glass door display fridges](/category/single-door/glass-door-display): 69 models from $377.",
      "- [Solid stainless steel door fridges](/category/single-door/solid-stainless-steel-door): a plain, sleek look.",
      "- [Skinny upright fridges](/category/single-door/skinny-upright): tall, narrow models.",
      "- [Double and triple door fridges](/category/double-triple-door): 29 models for bigger bars.",
      "- [Alfresco and outdoor fridges](/category/alfresco-outdoor): 11 models for patios.",
      "- [Wine and dual zone fridges](/category/wine-dual-zone): 8 models from $800.",
      "- [Bar freezers](/category/bar-freezers): 7 models from $427.",
      "Not sure where to start? Open the [shop](/shop), or send the free quote request below.",
      "## Bev fridge questions",
      "### Is a bev fridge the same as a bar fridge?",
      "In practice, yes. Both are drinks fridges. A bev fridge usually means a smaller one, with a glass door, and a bar fridge is the same machine in a bar or entertaining area.",
      "### What temperature does a bev fridge run at?",
      "Our single and twin door models run at 1°C to 10°C, the outdoor range at 0°C to 8°C, and dual zone models keep one zone at 1°C to 10°C and the other at 5°C to 18°C.",
      "### Can a bev fridge go outside?",
      "Only if it is listed for indoor or alfresco use, and even then keep it under cover and out of direct sun. Many are tropical rated, but check the suitability line on each product page.",
      "### How many cans does a bev fridge hold?",
      "From 20 cans in a 23 litre model to 600 in the largest. A 70 litre fridge holds about 85 cans.",
      "### Is delivery free?",
      "Yes. Shipping is free across Australia, and metro areas receive their order in 2 to 3 business days."
    ]
  }
];
