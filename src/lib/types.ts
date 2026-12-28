export type Locale = "ar" | "en" | "es" | "fr";

export type CountryCode =
  | "MA"
  | "TN"
  | "MR"
  | "SA"
  | "AE"
  | "OM"
  | "IQ"
  | "LY"
  | "LB"
  | "KW"
  | "BH"
  | "QA"
  | "EG"
  | "US"
  | "MX"
  | "AR"
  | "CR"
  | "EC"
  | "GT"
  | "HN"
  | "SV"
  | "NI"
  | "DO"
  | "PA"
  | "CO"
  | "BR"
  | "PE"
  | "CL"
  | "BO"
  | "PR"
  | "KE"
  | "UG"
  | "TZ"
  | "ZM"
  | "CM"
  | "SN"
  | "ML"
  | "GN"
  | "CI"
  | "CD"
  | "CG"
  | "GH"
  | "SS"
  | "ZA"
  | "ZW"
  | "BF"
  | "TG"
  | "GA"
  | "BJ"
  | "FR";

export type CurrencyCode =
  | "SAR"
  | "AED"
  | "KWD"
  | "BHD"
  | "OMR"
  | "QAR"
  | "IQD"
  | "LYD"
  | "LBP"
  | "EGP"
  | "MAD"
  | "TND"
  | "MRU"
  | "USD"
  | "MXN"
  | "ARS"
  | "CRC"
  | "GTQ"
  | "HNL"
  | "NIO"
  | "DOP"
  | "COP"
  | "BRL"
  | "PEN"
  | "CLP"
  | "BOB"
  | "KES"
  | "UGX"
  | "TZS"
  | "ZMW"
  | "XAF"
  | "XOF"
  | "GNF"
  | "CDF"
  | "GHS"
  | "SSP"
  | "ZAR"
  | "EUR";

export interface Category {
  id: string;
  slug: string;
  nameAr: string;
  nameEn: string;
  nameEs?: string;
  nameFr?: string;
  descriptionAr: string;
  descriptionEn: string;
  descriptionEs?: string;
  descriptionFr?: string;
  image: string;
  createdAt: string;
  /** If set, this is a country-market category */
  country?: CountryCode;
  availableIn?: CountryCode[];
}

export interface ProductLandingSection {
  titleAr: string;
  titleEn: string;
  titleEs?: string;
  titleFr?: string;
  bodyAr: string;
  bodyEn: string;
  bodyEs?: string;
  bodyFr?: string;
  /** Swahili caption, only filled for Swahili-speaking markets (KE, TZ) */
  titleSw?: string;
  bodySw?: string;
  image?: string;
}

export interface ProductLandingFaq {
  questionAr: string;
  questionEn: string;
  questionEs?: string;
  questionFr?: string;
  answerAr: string;
  answerEn: string;
  answerEs?: string;
  answerFr?: string;
}

export interface ProductLanding {
  headlineAr: string;
  headlineEn: string;
  headlineEs?: string;
  headlineFr?: string;
  introAr: string;
  introEn: string;
  introEs?: string;
  introFr?: string;
  sections: ProductLandingSection[];
  benefitsAr: string[];
  benefitsEn: string[];
  benefitsEs?: string[];
  benefitsFr?: string[];
  faq: ProductLandingFaq[];
  reviews?: ProductBuyerReview[];
  /** Landscape product clip shown at the top of the description */
  video?: { src: string; poster: string };
  /** "pro" renders the landing-page layout (icon highlights, alternating blocks, CTA bands) */
  style?: "pro";
  /** Icon cards under the intro — icon is a key of PRO_ICONS in ProLanding */
  highlights?: ProductLandingHighlight[];
  /** Pain point the buyer recognizes — rendered with `solution` as a problem/solution block */
  problemAr?: string;
  problemEn?: string;
  problemEs?: string;
  solutionAr?: string;
  solutionEn?: string;
  solutionEs?: string;
  /** Before / after photo pair shown side by side */
  beforeImage?: string;
  afterImage?: string;
}

export interface ProductLandingHighlight {
  icon: string;
  titleAr: string;
  titleEn: string;
  titleEs?: string;
  titleFr?: string;
}

/** Real buyer reviews of the same model, masked name as shown at the source */
export interface ProductBuyerReview {
  name: string;
  countryAr?: string;
  countryEn?: string;
  countryFr?: string;
  /** Omit when the source text was copied without a star rating */
  stars?: number;
  /** Omit when the buyer left stars only */
  textAr?: string;
  textEn?: string;
  textEs?: string;
  textFr?: string;
}

/** Color option shown on the product page swatches */
export interface ProductColor {
  id: string;
  nameAr: string;
  nameEn: string;
  nameFr?: string;
  /** CSS color value, e.g. #1f3d36 */
  hex: string;
  /** Optional second tone (e.g. bag side panel) */
  accentHex?: string;
  /** Visual swatch shape — bag silhouette for two-tone bags */
  swatchShape?: "circle" | "bag";
}

/** Quantity-based upsell tiers on the same product page */
export interface ProductQtyOffer {
  quantity: number;
  /** Cart quantity when this offer represents a bundle rather than multiple products */
  cartQuantity?: number;
  /** Total price for this quantity in local currency */
  marketPrices?: Partial<Record<CountryCode, number>>;
  /** Discount off qty × unit price when marketPrices not set */
  discountPercent?: number;
  labelAr?: string;
  labelEn?: string;
  labelEs?: string;
  labelFr?: string;
  /** Overrides the generic "Compra N" line in the LATAM COD pack picker */
  codLabelEs?: string;
  /** Highlight as recommended tier */
  popular?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  categoryId: string;
  nameAr: string;
  nameEn: string;
  nameFr?: string;
  nameEs?: string;
  descriptionAr: string;
  descriptionEn: string;
  descriptionEs?: string;
  descriptionFr?: string;
  detailsAr: string[];
  detailsEn: string[];
  detailsEs?: string[];
  detailsFr?: string[];
  /** Base catalog price in USD (fallback) */
  priceUSD: number;
  compareAtUSD?: number;
  /**
   * Local market prices keyed by country (in that country's currency).
   * Example: { MA: 499, SA: 189, AE: 179 }
   */
  marketPrices?: Partial<Record<CountryCode, number>>;
  marketComparePrices?: Partial<Record<CountryCode, number>>;
  /** Fixed "Ahorra N%" badge; overrides the percent computed from compare prices */
  discountBadgePercent?: number;
  /** If set, product only appears in these markets */
  availableIn?: CountryCode[];
  images: string[];
  /** Optional shop/home card image — when set, gallery[0] can differ from the card */
  coverImage?: string;
  /** @deprecated Preset swatches removed — kept optional for old data */
  colors?: ProductColor[];
  /** When true, customer can type their preferred color on the product page */
  customColorEnabled?: boolean;
  /** Clothing / belt sizes shown as required buttons on the product page */
  sizes?: string[];
  /** When true, 1/2/3 quantity offers show on the product page */
  qtyUpsellEnabled?: boolean;
  qtyOfferTitleAr?: string;
  qtyOfferTitleEn?: string;
  qtyOfferTitleFr?: string;
  qtyOfferHintAr?: string;
  qtyOfferHintEn?: string;
  qtyOfferHintFr?: string;
  /**
   * When true, qtyUpsellEnabled is an explicit merchant choice.
   * Legacy catalogs wrote false on every product and hid LATAM packs —
   * without this lock those products stay on.
   */
  qtyUpsellLocked?: boolean;
  inStock: boolean;
  featured: boolean;
  rating: number;
  reviewCount: number;
  /** Suppress template fallback reviews when this product has no verified reviews */
  hideReviews?: boolean;
  /** Hide the single price under the title: shoppers see the offer prices only */
  hideMainPrice?: boolean;
  /** Listed in the admin only: never shown or reachable in the public storefront */
  storeHidden?: boolean;
  createdAt: string;
  landing?: ProductLanding;
  /** Same-product quantity upsell tiers (1 / 2 / 3 pcs…) */
  qtyOffers?: ProductQtyOffer[];
}

export interface CartItem {
  productId: string;
  quantity: number;
  /** Override line total in USD when qty-tier pricing applies */
  lineTotalUSD?: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  customer: {
    name: string;
    phone: string;
    city: string;
    address: string;
    notes?: string;
    state?: string;
    neighborhood?: string;
    district?: string;
    postalCode?: string;
    nationalId?: string;
  };
  country: CountryCode;
  currency: CurrencyCode;
  locale: Locale;
  paymentMethod: "cod";
  totalUSD: number;
  createdAt: string;
  status: "pending" | "confirmed" | "shipped" | "delivered";
  /** Set while the order sits in the admin trash */
  deletedAt?: string;
}

export interface CurrencyInfo {
  code: CurrencyCode;
  nameAr: string;
  nameEn: string;
  nameEs?: string;
  nameFr?: string;
  symbol: string;
  /** Multiply USD price by this to get local amount */
  rate: number;
  region: "gulf" | "morocco" | "mena" | "usa" | "latam" | "africa" | "europe";
}
