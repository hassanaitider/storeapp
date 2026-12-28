import { DEFAULT_CURRENCY_RATES } from "@/lib/currency";
import type { CountryCode, CurrencyCode } from "@/lib/types";

/**
 * Markets for the standalone socket-wrench landing page. Each market has its
 * own currency, language and the exact bundle prices (1 / 2 / 3 pieces) in
 * MARKET_DEFS below. Self-contained on purpose: it only needs the store's
 * CountryCode / CurrencyCode types and FX rates.
 *
 * Only countries enabled in the store whose real currency fits the price list.
 * Left out on purpose:
 *  - FR (EUR): enabled in the store, but no EUR price list has been set yet.
 *  - GN (GNF) and CD (CDF/USD): the CFA-franc prices do not apply to them;
 *    add them here once their own-currency prices are decided.
 */
export type MarketKey = string;
export type Lang = "fr" | "en" | "sw";

/** Product id used only when DRY_RUN is off (must exist in the catalog). */
export const SOCKET_WRENCH_ID = "multi-function-universal-socket-wrench-tool";

export interface Pack {
  quantity: number;
  price: number;
}

export interface Img {
  src: string;
  alt: string;
  /** Intrinsic size: gives the image its natural height (w-full h-auto). */
  width?: number;
  height?: number;
  /** Benefit-driven caption shown under the image. */
  title?: string;
  text?: string;
}

export interface Copy {
  htmlLang: string;
  imageAlt: string;
  hook: string;
  tagline: string;
  cta: string;
  benefitsTitle: string;
  problemTitle: string;
  problemText: string;
  /** [0] full width, the rest in a 2-column grid. */
  problemImages: Img[];
  solutionTitle: string;
  solutionImage: Img;
  /** The only animated file allowed on the page. */
  demo: Img;
  demoTitle: string;
  uses: Img;
  compareTitle: string;
  compareBefore: Img & { label: string };
  compareAfter: Img & { label: string };
  benefits: { title: string; text: string }[];
  orderTitle: string;
  choosePack: string;
  piece: (n: number) => string;
  save: (amount: string) => string;
  name: string;
  phone: string;
  city: string;
  fillAll: string;
  badPhone: string;
  error: string;
  sending: string;
  submit: (price: string) => string;
  thanks: (name: string, pack: string, price: string) => string;
  testMode: string;
}

export interface Market {
  key: MarketKey;
  country: CountryCode;
  currency: CurrencyCode;
  packs: Pack[];
}

const IMG = {
  problem1: { src: "/products/socket-wrench-problem-1-hd.webp", width: 800, height: 616 },
  problem2: { src: "/products/socket-wrench-problem-2-hd.webp", width: 800, height: 616 },
  problem3: { src: "/products/socket-wrench-problem-3-hd.webp", width: 800, height: 616 },
  solution1: { src: "/products/socket-wrench-solution-1-hd.webp", width: 800, height: 800 },
  solution2: { src: "/products/socket-wrench-solution-2-hd.webp", width: 800, height: 481 },
  demo: { src: "/products/socket-wrench-demo-hd.webp", width: 500, height: 650 },
  // Fixed-ratio frames (no intrinsic size needed).
  before: { src: "/products/socket-wrench-compare-before.webp" },
  after: { src: "/products/socket-wrench-compare-after.webp" },
};

const FR: Copy = {
  htmlLang: "fr",
  imageAlt: "Clé universelle multifonction pour perceuse",
  hook: "Vis rouillée ou arrondie ? Dévissez-la en quelques secondes.",
  tagline:
    "Une clé universelle pour votre perceuse. Gagnez du temps, sans effort. Paiement à la livraison.",
  cta: "Commander maintenant",
  benefitsTitle: "Pourquoi l'adopter",
  problemTitle: "Ça vous dit quelque chose ?",
  problemText: "La clé glisse, le boulon s'arrondit, et le temps file.",
  problemImages: [
    {
      ...IMG.problem1,
      alt: "Un mécanicien frustré qui peine à desserrer un boulon dans un moteur",
      title: "Coincé dans le moteur, à bout de patience",
      text: "Dans un espace étroit, une clé classique ne trouve pas la prise et vous fait perdre un temps précieux.",
    },
    {
      ...IMG.problem2,
      alt: "Une clé plate qui glisse sur un boulon rouillé",
      title: "La clé patine sur la rouille",
      text: "Sur un boulon rouillé, la clé plate glisse, arrondit les angles et rend le démontage encore plus difficile.",
    },
    {
      ...IMG.problem3,
      alt: "Une pièce métallique abîmée par une clé qui a dérapé",
      title: "Pièce abîmée, travail à refaire",
      text: "Un seul dérapage suffit à marquer le métal : la pièce est à remplacer et la réparation s'éternise.",
    },
  ],
  solutionTitle: "La solution : une clé, tous les boulons",
  solutionImage: {
    ...IMG.solution1,
    alt: "La clé universelle qui serre fermement un écrou",
    title: "Une prise ferme sur chaque écrou",
    text: "Ses mâchoires intérieures enserrent l'écrou de tous les côtés pour mordre là où une clé classique glisse, même sur un angle usé.",
  },
  demoTitle: "Voyez-la en action",
  demo: {
    ...IMG.demo,
    alt: "La clé universelle en action, vue de près",
    title: "Le mécanisme de près",
    text: "Le manchon moleté assure une bonne prise en main et les mâchoires s'adaptent à l'écrou : plus besoin de chercher la bonne taille.",
  },
  uses: {
    ...IMG.solution2,
    alt: "La clé montée sur une perceuse et sur un cliquet, pour la voiture et le vélo",
    title: "Perceuse ou cliquet : vous choisissez",
    text: "Montez-la sur une perceuse pour aller vite, ou sur un cliquet pour les endroits serrés : moteur de voiture, pédalier de vélo, petites réparations de la maison.",
  },
  compareTitle: "Une pièce au lieu d'une caisse à outils",
  compareBefore: {
    ...IMG.before,
    alt: "Une caisse à outils encombrée de douilles de toutes tailles",
    label: "Avant : caisse pleine",
    text: "Des douilles de chaque taille à trier, chercher et transporter.",
  },
  compareAfter: {
    ...IMG.after,
    alt: "La clé universelle compacte, une seule pièce pour toutes les tailles",
    label: "Après : une seule clé",
    text: "Une seule clé compacte, prête pour tous vos boulons.",
  },
  benefits: [
    {
      title: "Vis rouillées ou abîmées",
      text: "Elle agrippe là où les autres glissent.",
    },
    { title: "Se monte sur la perceuse", text: "Dévissez sans effort." },
    {
      title: "Une clé, toutes les tailles",
      text: "Plus besoin de caisse à outils.",
    },
    { title: "Robuste et compacte", text: "Elle se range partout." },
  ],
  orderTitle: "Livraison rapide · Paiement à la livraison",
  choosePack: "Choisissez votre pack",
  piece: (n) => `${n} pièce${n > 1 ? "s" : ""}`,
  save: (a) => `Économisez ${a}`,
  name: "Nom complet",
  phone: "Téléphone",
  city: "Ville",
  fillAll: "Veuillez remplir tous les champs.",
  badPhone: "Numéro de téléphone invalide.",
  error: "Une erreur est survenue. Réessayez.",
  sending: "Envoi…",
  submit: (p) => `Commander · ${p}`,
  thanks: (n, pack, p) =>
    `Merci ${n} ! Commande de ${pack} (${p}). Nous vous appellerons pour confirmer.`,
  testMode: "(Mode test : aucune commande envoyée)",
};

const EN: Copy = {
  htmlLang: "en",
  imageAlt: "Multi-function universal wrench for drills",
  hook: "Rusty or rounded bolt? Loosen it in seconds.",
  tagline:
    "One universal wrench for your drill. Save time and effort. Pay on delivery.",
  cta: "Order now",
  benefitsTitle: "Why you'll love it",
  problemTitle: "Sound familiar?",
  problemText: "The wrench slips, the bolt rounds off, and time flies.",
  problemImages: [
    {
      ...IMG.problem1,
      alt: "A frustrated mechanic struggling to loosen a bolt inside an engine",
      title: "Stuck in the engine, out of patience",
      text: "In a tight space, a regular wrench can't find a grip and costs you precious time.",
    },
    {
      ...IMG.problem2,
      alt: "A flat wrench slipping on a rusty bolt",
      title: "The wrench slips on rust",
      text: "On a rusty bolt, a flat wrench slides, rounds off the corners and makes the job even harder.",
    },
    {
      ...IMG.problem3,
      alt: "A metal part damaged by a wrench that slipped",
      title: "Damaged part, job to redo",
      text: "One slip is enough to scar the metal: the part needs replacing and the repair drags on.",
    },
  ],
  solutionTitle: "The fix: one wrench, every bolt",
  solutionImage: {
    ...IMG.solution1,
    alt: "The universal wrench gripping a nut firmly",
    title: "A firm grip on every nut",
    text: "Its inner jaws close around the nut on all sides, biting where a regular wrench slips, even on a worn corner.",
  },
  demoTitle: "See it in action",
  demo: {
    ...IMG.demo,
    alt: "The universal wrench in action, close up",
    title: "The mechanism up close",
    text: "The knurled sleeve gives a secure hold and the jaws adapt to the nut, so you never hunt for the right size.",
  },
  uses: {
    ...IMG.solution2,
    alt: "The wrench fitted on a drill and on a ratchet, for the car and the bike",
    title: "Drill or ratchet: your choice",
    text: "Fit it on a drill for speed, or on a ratchet for tight spots: car engines, bike cranks, small repairs around the house.",
  },
  compareTitle: "One piece instead of a toolbox",
  compareBefore: {
    ...IMG.before,
    alt: "A cluttered toolbox full of sockets of every size",
    label: "Before: a full box",
    text: "Sockets of every size to sort, search and carry.",
  },
  compareAfter: {
    ...IMG.after,
    alt: "The compact universal wrench, one piece for every size",
    label: "After: one wrench",
    text: "One compact wrench, ready for all your bolts.",
  },
  benefits: [
    { title: "Rusty or damaged bolts", text: "Grips where others slip." },
    { title: "Fits on your drill", text: "Loosen with no effort." },
    { title: "One wrench, all sizes", text: "No toolbox needed." },
    { title: "Tough and compact", text: "Stores anywhere." },
  ],
  orderTitle: "Fast delivery · Pay on delivery",
  choosePack: "Choose your pack",
  piece: (n) => `${n} piece${n > 1 ? "s" : ""}`,
  save: (a) => `Save ${a}`,
  name: "Full name",
  phone: "Phone number",
  city: "Town / City",
  fillAll: "Please fill in all fields.",
  badPhone: "Invalid phone number.",
  error: "Something went wrong. Please try again.",
  sending: "Sending…",
  submit: (p) => `Order · ${p}`,
  thanks: (n, pack, p) =>
    `Thank you ${n}! Your order of ${pack} (${p}) is noted. We'll call you to confirm.`,
  testMode: "(Test mode: no order was sent)",
};

const SW: Copy = {
  htmlLang: "sw",
  imageAlt: "Spana ya kila ukubwa kwa ajili ya drili",
  hook: "Boliti yenye kutu au iliyoharibika? Ilegeze kwa sekunde chache.",
  tagline:
    "Spana moja ya kila ukubwa kwa drili yako. Okoa muda na nguvu. Lipa ukipokea.",
  cta: "Agiza sasa",
  benefitsTitle: "Kwa nini utaipenda",
  problemTitle: "Unaijua hali hii?",
  problemText: "Spana inateleza, boliti inaharibika, na muda unapotea.",
  problemImages: [
    {
      ...IMG.problem1,
      alt: "Fundi aliyekasirika akihangaika kulegeza boliti ndani ya injini",
      title: "Umekwama kwenye injini, subira imeisha",
      text: "Kwenye nafasi finyu, spana ya kawaida haipati pa kushika na inakupotezea muda wa thamani.",
    },
    {
      ...IMG.problem2,
      alt: "Spana ya kawaida ikiteleza kwenye boliti yenye kutu",
      title: "Spana inateleza kwenye kutu",
      text: "Kwenye boliti yenye kutu, spana bapa inateleza, inaharibu pembe na kazi inakuwa ngumu zaidi.",
    },
    {
      ...IMG.problem3,
      alt: "Kipande cha chuma kilichoharibiwa na spana iliyoteleza",
      title: "Kipande kimeharibika, kazi irudiwe",
      text: "Kuteleza mara moja kunatosha kuharibu chuma: kipande kinahitaji kubadilishwa na ukarabati unachelewa.",
    },
  ],
  solutionTitle: "Suluhisho: spana moja, boliti zote",
  solutionImage: {
    ...IMG.solution1,
    alt: "Spana ya kila ukubwa ikishika nati kwa nguvu",
    title: "Ushikaji imara kwenye kila nati",
    text: "Taya zake za ndani zinabana nati pande zote na kushika pale spana ya kawaida inapoteleza, hata kwenye pembe zilizochakaa.",
  },
  demoTitle: "Iangalie ikifanya kazi",
  demo: {
    ...IMG.demo,
    alt: "Spana ya kila ukubwa ikifanya kazi, kwa karibu",
    title: "Utaratibu kwa karibu",
    text: "Ganda lenye mistari linakupa ushikaji salama na taya zinajirekebisha kulingana na nati, huhitaji kutafuta ukubwa sahihi.",
  },
  uses: {
    ...IMG.solution2,
    alt: "Spana ikiwa kwenye drili na kwenye ratchet, kwa gari na baiskeli",
    title: "Drili au ratchet: chagua unachotaka",
    text: "Iweke kwenye drili kwa kasi, au kwenye ratchet kwa sehemu finyu: injini za gari, pedali za baiskeli, ukarabati mdogo nyumbani.",
  },
  compareTitle: "Kipande kimoja badala ya kisanduku cha zana",
  compareBefore: {
    ...IMG.before,
    alt: "Kisanduku cha zana kilichojaa soketi za kila ukubwa",
    label: "Kabla: kisanduku kizima",
    text: "Soketi za kila ukubwa za kupanga, kutafuta na kubeba.",
  },
  compareAfter: {
    ...IMG.after,
    alt: "Spana ndogo ya kila ukubwa, kipande kimoja kwa saizi zote",
    label: "Baada: spana moja",
    text: "Spana moja ndogo, tayari kwa boliti zako zote.",
  },
  benefits: [
    {
      title: "Boliti zenye kutu au zilizoharibika",
      text: "Inashika pale zingine zinapoteleza.",
    },
    { title: "Inawekwa kwenye drili", text: "Legeza bila juhudi." },
    {
      title: "Spana moja, ukubwa wote",
      text: "Huhitaji kisanduku cha zana.",
    },
    { title: "Imara na ndogo", text: "Inahifadhika popote." },
  ],
  orderTitle: "Uwasilishaji wa haraka · Lipa ukipokea",
  choosePack: "Chagua kifurushi chako",
  piece: (n) => (n > 1 ? `Vipande ${n}` : "Kipande 1"),
  save: (a) => `Okoa ${a}`,
  name: "Jina kamili",
  phone: "Namba ya simu",
  city: "Mji / Jiji",
  fillAll: "Tafadhali jaza sehemu zote.",
  badPhone: "Namba ya simu si sahihi.",
  error: "Hitilafu imetokea. Tafadhali jaribu tena.",
  sending: "Inatuma…",
  submit: (p) => `Agiza · ${p}`,
  thanks: (n, pack, p) =>
    `Asante ${n}! Oda yako ya ${pack} (${p}) imepokelewa. Tutakupigia kuthibitisha.`,
  testMode: "(Hali ya majaribio: hakuna oda iliyotumwa)",
};

const COPY: Record<Lang, Copy> = { fr: FR, en: EN, sw: SW };

export function getCopy(lang: Lang): Copy {
  return COPY[lang];
}

/* ---------------------------- Markets & prices ---------------------------- */

interface MarketDef {
  currency: CurrencyCode;
  lang: Lang;
  /** Exact prices for 1 / 2 / 3 pieces, in the local currency. */
  prices: [number, number, number];
}

const FR_XOF: [number, number, number] = [25500, 45999, 61300];

const MARKET_DEFS: Record<string, MarketDef> = {
  // English-speaking
  TZ: { currency: "TZS", lang: "en", prices: [60600, 108999, 145300] },
  ZM: { currency: "ZMW", lang: "en", prices: [770, 1389, 1850] },
  KE: { currency: "KES", lang: "en", prices: [4700, 8300, 11100] },
  UG: { currency: "UGX", lang: "en", prices: [157500, 283500, 378000] },
  // Kenya prices at the store rate: ZAR 18.5, USD 1 per 129.5 KES
  ZA: { currency: "ZAR", lang: "en", prices: [671, 1186, 1586] },
  ZW: { currency: "USD", lang: "en", prices: [36, 64, 86] },
  // Francophone countries that really use the CFA franc (same price, 1 XAF = 1 XOF)
  SN: { currency: "XOF", lang: "fr", prices: FR_XOF },
  CI: { currency: "XOF", lang: "fr", prices: FR_XOF },
  ML: { currency: "XOF", lang: "fr", prices: FR_XOF },
  CM: { currency: "XAF", lang: "fr", prices: FR_XOF },
  CG: { currency: "XAF", lang: "fr", prices: FR_XOF },
  GA: { currency: "XAF", lang: "fr", prices: FR_XOF },
  BF: { currency: "XOF", lang: "fr", prices: FR_XOF },
  TG: { currency: "XOF", lang: "fr", prices: FR_XOF },
  BJ: { currency: "XOF", lang: "fr", prices: FR_XOF },
};

export const DEFAULT_MARKET: MarketKey = "SN";

export const MARKETS: Record<string, Market> = Object.fromEntries(
  Object.entries(MARKET_DEFS).map(([code, d]) => [
    code,
    {
      key: code,
      country: code as CountryCode,
      currency: d.currency,
      packs: d.prices.map((price, i) => ({ quantity: i + 1, price })),
    } satisfies Market,
  ]),
);

export function isSupportedCountry(code: string | undefined | null): boolean {
  return Boolean(code) && (code as string).toUpperCase() in MARKETS;
}

export function resolveMarket(code: string | undefined | null): Market {
  const c = code?.toUpperCase();
  return c && c in MARKETS ? MARKETS[c] : MARKETS[DEFAULT_MARKET];
}

/** Each market opens in its own language (English or French). */
export function defaultLang(country: CountryCode): Lang {
  return MARKET_DEFS[country]?.lang ?? "fr";
}

/** The shopper's chosen site language wins when we have it; otherwise the market's. */
export function pageLang(
  locale: string | undefined | null,
  country: CountryCode,
): Lang {
  return locale === "en" || locale === "fr" ? locale : defaultLang(country);
}

/** "25 999 XOF" (fr) / "25,999 XOF" (en): amount + ISO code, no decimals. */
export function formatMoney(amount: number, market: Market, lang: Lang): string {
  const n = new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US", {
    maximumFractionDigits: 0,
  }).format(amount);
  return `${n} ${market.currency}`;
}

export function packSavings(market: Market, pack: Pack): number {
  return market.packs[0].price * pack.quantity - pack.price;
}

export function priceUSD(market: Market, amount: number): number {
  const rate = DEFAULT_CURRENCY_RATES[market.currency] || 1;
  return Math.round((amount / rate) * 100) / 100;
}
