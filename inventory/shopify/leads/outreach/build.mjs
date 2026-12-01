// Drafts only. Renders one Resend-ready email per lead (HTML in our layout + plain text).
// Nothing here sends. Run: node inventory/shopify/leads/outreach/build.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { layout, heading, para, link, rule, esc } from "../../../../src/email.js";

// One finding per shop, from audits/<domain>.md (27 Nov 2026). Real-user figures are Chrome UX Report p75 on phones.
const FIND = {
  "sweetsdirect.co.uk": "Your product page shows no express payment buttons, and Add to basket sits a screen and a half down the page.",
  "sitandsleep.co.uk": "Add to basket sits nearly three screens down a product page, below the long grid of fabric swatches.",
  "plasticendcaps.co.uk": "Your product page jumps around as it loads, which can move the button just as someone goes to tap it.",
  "thetrendywhippet.co.uk": "The cookie banner covers most of the checkout screen when a customer first lands on it.",
  "gainsnutrition.uk": "Google's own data from real visitors on phones puts the main content of your pages at 4.3 seconds to appear. Google counts anything over 2.5 seconds as slow.",
  "luxunique.co.uk": "Add to basket sits about four screens down a product page, and the cookie banner and WhatsApp button cover the screen around it.",
  "getstamped.co.uk": "Your product page spends most of a second busy running scripts before it responds properly to taps.",
  "tastely.co.uk": "Your product page downloads 8 MB, which is heavy for a shop with a dozen products.",
  "rapidscooter.co.uk": "A \"Have you visited us before?\" pop-up covers the product page as soon as it opens.",
  "achamilton.co.uk": "Add to basket sits nearly four screens down the page for a £949 instrument.",
  "broadwatersports.co.uk": "Add to basket sits below the personalisation field, more than a screen and a half down the page.",
  "fenori.co.uk": "Add to basket sits more than three screens down a product page, and the button is small.",
  "hpds.co.uk": "Your product page downloads about 17 MB, many times what a phone page usually needs.",
  "lofofficefurniture.co.uk": "Add to basket sits about four screens down a product page, and Google's data from real visitors puts the main content at 4.1 seconds to appear.",
  "cp-performance.co.uk": "When the product page first opens on a phone, the cookie box covers almost the whole screen, and the page downloads about 6 MB.",
  "socosy.co.uk": "Your product page downloads about 12 MB, which is heavy for a phone.",
  "resinstudio.co.uk": "Add to basket sits a screen and a half down a product page.",
  "vector-air.co.uk": "Google's own data from real visitors on phones puts your pages at 2.7 seconds to show their main content, just over the 2.5 seconds Google counts as good, and a product page downloads about 10 MB.",
};
const ORIGIN = "https://eazyaccess.org";
const OUT = new URL("./drafts/", import.meta.url);
mkdirSync(OUT, { recursive: true });

// What Shopify changes for each kind of problem. Only claims about how Shopify works.
const CHECKOUT = "Shopify's own figures put its checkout ahead of other platforms by 15% on average (shopify.com/uk/checkout).";
const UPKEEP = "Hosting, security and updates come with every Shopify plan. Shopify's comparison page counts 14+ reported vulnerabilities in WooCommerce and its extensions in 2024 alone (shopify.com/uk/compare/shopify-vs-woocommerce).";
const FIX = {
  wallet: "On Shopify the checkout is Shopify's own, with Apple Pay, Google Pay and PayPal built in, so there's no payment plugin to keep in step. " + CHECKOUT,
  cards: "On Shopify, Shopify runs the checkout and card payments itself, including the 3D Secure checks banks ask for, so there's no plugin or webhook on your side to break. " + CHECKOUT,
  webhook: "On Shopify, payments and the store's data sit in one system that Shopify runs, so there are no plugin webhooks in between to fail. " + UPKEEP,
  plugins: "On Shopify, a plugin update can't stop your settings saving, because Shopify hosts and maintains the store itself. " + UPKEEP,
  subs: "On Shopify, subscriptions run through Shopify's free Subscriptions app inside the normal checkout, with no extra plugin to fall out of step. " + CHECKOUT,
  fraud: "On Shopify, Shopify runs the checkout and its protection against card-testing bots, so you aren't patching it yourself. " + UPKEEP,
  tracking: "On Shopify, every order records where the customer came from, with no tracking plugin in between. Shopify lists 200+ real-time reports from its Basic plan up (shopify.com/uk/compare/shopify-vs-wix).",
  wix: "Shopify's comparison with Wix points to unlimited products with no listing fees, and changing theme without rebuilding the site (shopify.com/uk/compare/shopify-vs-wix).",
};

const LEADS = [
  ["Sweets Direct", "sweetsdirect.co.uk", "WooCommerce", "the express checkout buttons loading slowly", "wallet"],
  ["Sit and Sleep", "sitandsleep.co.uk", "WooCommerce", "Stripe webhooks failing on the live shop", "webhook"],
  ["Plastic End Caps", "plasticendcaps.co.uk", "WooCommerce", "Barclays card payments being declined at checkout", "cards"],
  ["The Trendy Whippet", "thetrendywhippet.co.uk", "WooCommerce", "Apple Pay and Google Pay failing unless a country is picked first", "wallet"],
  ["Gains Nutrition", "gainsnutrition.uk", "WooCommerce", "subscriptions not working after the plugin install", "subs"],
  ["LuxUnique", "luxunique.co.uk", "WooCommerce", "Stripe's card authentication failing at checkout", "cards"],
  ["Get Stamped", "getstamped.co.uk", "WooCommerce", "the PayPal error on pay-for-order", "wallet"],
  ["Tastely", "tastely.co.uk", "WooCommerce", "the product-created webhook returning a REST API error", "webhook"],
  ["Rapid Scooter", "rapidscooter.co.uk", "WooCommerce", "plugin settings refusing to save", "plugins"],
  ["A&C Hamilton", "achamilton.co.uk", "WooCommerce", "the rise in card-testing attacks on your checkout", "fraud"],
  ["Broadwater Sports", "broadwatersports.co.uk", "WooCommerce", "Apple Pay domain validation failing through PayPal", "wallet"],
  ["Fenori", "fenori.co.uk", "WooCommerce", "the PayPal window opening and closing without taking payment", "wallet"],
  ["HPD Suppliers", "hpds.co.uk", "WooCommerce", "the Apple Pay button not working", "wallet"],
  ["LOF Office Furniture", "lofofficefurniture.co.uk", "WooCommerce", "orders showing up with an unknown source", "tracking"],
  ["CP Performance", "cp-performance.co.uk", "WooCommerce", "Stripe's express payment buttons shifting the product page as it loads", "wallet"],
  ["So Cosy", "socosy.co.uk", "WooCommerce", "Facebook product descriptions refusing to save", "plugins"],
  ["Resin Studio", "resinstudio.co.uk", "WooCommerce", "the \"ApplePaySession is not defined\" error stopping checkout", "wallet"],
  ["Vector Air", "vector-air.co.uk", "Wix", "how far a Wix store can go on size, speed and search", "wix"],
];

const OFFER = "Shopify's migration page gives three ways to move: do it yourself, use an app, or have someone in its Partner Program do it for you. That's me: eazy/access is a one-person studio in the UK. Your products, customers and past orders come across, and your old page addresses redirect to the new ones, so existing links still land on the right page. I build it in a Shopify store I hold while I work, then transfer it to you before launch, and from then on the store and every login are yours. Each stage has a fixed price, and we agree the launch date before any work starts.";
const DESIGN = "The move is also a chance to redesign: the shop gets its own look built around your brand, not a stock template.";
const ASK = "I have screenshots of what I found, and they're yours free if you reply. If you're weighing up a move, I can also write a migration plan for your shop: what comes across, what changes, a fixed price for each stage and a launch date. The plan costs £240, and that comes off the build if you go ahead. If neither is useful, no problem: I won't email again.";

const index = [];
for (const [name, domain, platform, issue, kind] of LEADS) {
  const forum = platform === "Wix" ? "the Wix forum" : "the WordPress.org support forum";
  const opener = `I looked at ${domain} on a phone this week. ${FIND[domain]} I also saw your post on ${forum} about ${issue}.`;
  const subject = platform === "Wix" ? `Moving ${domain} off Wix` : `${domain} on Shopify`;
  const slug = domain.replace(/\W+/g, "-");

  const text = [`Hello ${name},`, opener, FIX[kind], OFFER, DESIGN, ASK, "eazy/access\nhttps://eazyaccess.org", "EAZY ACCESS LTD, registered in England and Wales, company number 13205428. Registered office: 71–75 Shelton Street, Covent Garden, London WC2H 9JQ. Reply \"no thanks\" and we won't contact you again."].join("\n\n");

  const body = heading("Moving your shop to", "Shopify") + para(`Hello ${esc(name)},`) + para(esc(opener)) + para(esc(FIX[kind])) + para(esc(OFFER)) + para(esc(DESIGN)) + para(esc(ASK)) + rule + para(`eazy/access · ${link(ORIGIN, "eazyaccess.org")}`) + para(`<span style="font-size:13px">Reply "no thanks" and we won't contact you again.</span>`);
  const html = layout({ origin: ORIGIN, preheader: `About ${issue} on ${domain}`, body });

  writeFileSync(new URL(`${slug}.html`, OUT), html);
  writeFileSync(new URL(`${slug}.txt`, OUT), `Subject: ${subject}\n\n${text}\n`);
  index.push(`| ${name} | ${subject} | drafts/${slug}.html |`);
}
writeFileSync(new URL("./README.md", import.meta.url), `# Shopify migration outreach drafts (not sent)\n\nFrom: the studio's Resend sender. To: the address on each shop's contact page (not collected here).\n\n| Lead | Subject | Draft |\n|---|---|---|\n${index.join("\n")}\n`);
console.log(`${LEADS.length} drafts written`);
