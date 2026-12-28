import type { CountryCode, CurrencyCode, Locale } from "./types";

export interface CountryInfo {
  code: CountryCode;
  nameAr: string;
  nameEn: string;
  nameEs?: string;
  nameFr?: string;
  currency: CurrencyCode;
  flag: string;
  /** Phone dial hint for checkout */
  dial: string;
  /** Quick COD form asks for the city only — the city doubles as the delivery address */
  cityOnlyAddress?: boolean;
}

export const COUNTRIES: CountryInfo[] = [
  {
    code: "MA",
    nameAr: "المغرب",
    nameEn: "Morocco",
    nameEs: "Marruecos",
    currency: "MAD",
    flag: "🇲🇦",
    dial: "+212",
    cityOnlyAddress: true,
  },
  {
    code: "TN",
    nameAr: "تونس",
    nameEn: "Tunisia",
    nameEs: "Túnez",
    currency: "TND",
    flag: "🇹🇳",
    dial: "+216",
    cityOnlyAddress: true,
  },
  {
    code: "MR",
    nameAr: "موريتانيا",
    nameEn: "Mauritania",
    nameEs: "Mauritania",
    currency: "MRU",
    flag: "🇲🇷",
    dial: "+222",
    cityOnlyAddress: true,
  },
  {
    code: "SA",
    nameAr: "السعودية",
    nameEn: "Saudi Arabia",
    nameEs: "Arabia Saudita",
    currency: "SAR",
    flag: "🇸🇦",
    dial: "+966",
  },
  {
    code: "AE",
    nameAr: "الإمارات",
    nameEn: "United Arab Emirates",
    nameEs: "Emiratos Árabes Unidos",
    currency: "AED",
    flag: "🇦🇪",
    dial: "+971",
  },
  {
    code: "OM",
    nameAr: "عُمان",
    nameEn: "Oman",
    nameEs: "Omán",
    currency: "OMR",
    flag: "🇴🇲",
    dial: "+968",
  },
  {
    code: "IQ",
    nameAr: "العراق",
    nameEn: "Iraq",
    nameEs: "Irak",
    currency: "IQD",
    flag: "🇮🇶",
    dial: "+964",
  },
  {
    code: "LY",
    nameAr: "ليبيا",
    nameEn: "Libya",
    nameEs: "Libia",
    currency: "LYD",
    flag: "🇱🇾",
    dial: "+218",
  },
  {
    code: "LB",
    nameAr: "لبنان",
    nameEn: "Lebanon",
    nameEs: "Líbano",
    currency: "USD",
    flag: "🇱🇧",
    dial: "+961",
  },
  {
    code: "MX",
    nameAr: "المكسيك",
    nameEn: "Mexico",
    nameEs: "México",
    currency: "MXN",
    flag: "🇲🇽",
    dial: "+52",
  },
  {
    code: "AR",
    nameAr: "الأرجنتين",
    nameEn: "Argentina",
    nameEs: "Argentina",
    currency: "ARS",
    flag: "🇦🇷",
    dial: "+54",
  },
  {
    code: "CR",
    nameAr: "كوستاريكا",
    nameEn: "Costa Rica",
    nameEs: "Costa Rica",
    currency: "CRC",
    flag: "🇨🇷",
    dial: "+506",
  },
  {
    code: "EC",
    nameAr: "الإكوادور",
    nameEn: "Ecuador",
    nameEs: "Ecuador",
    // Ecuador uses the US dollar
    currency: "USD",
    flag: "🇪🇨",
    dial: "+593",
  },
  {
    code: "GT",
    nameAr: "غواتيمالا",
    nameEn: "Guatemala",
    nameEs: "Guatemala",
    currency: "GTQ",
    flag: "🇬🇹",
    dial: "+502",
  },
  {
    code: "HN",
    nameAr: "هندوراس",
    nameEn: "Honduras",
    nameEs: "Honduras",
    currency: "HNL",
    flag: "🇭🇳",
    dial: "+504",
  },
  {
    code: "SV",
    nameAr: "السلفادور",
    nameEn: "El Salvador",
    nameEs: "El Salvador",
    // El Salvador uses the US dollar
    currency: "USD",
    flag: "🇸🇻",
    dial: "+503",
  },
  {
    code: "NI",
    nameAr: "نيكاراغوا",
    nameEn: "Nicaragua",
    nameEs: "Nicaragua",
    currency: "NIO",
    flag: "🇳🇮",
    dial: "+505",
  },
  {
    code: "DO",
    nameAr: "الدومينيكان",
    nameEn: "Dominican Republic",
    nameEs: "República Dominicana",
    currency: "DOP",
    flag: "🇩🇴",
    dial: "+1809",
  },
  {
    code: "KW",
    nameAr: "الكويت",
    nameEn: "Kuwait",
    currency: "KWD",
    flag: "🇰🇼",
    dial: "+965",
  },
  {
    code: "BH",
    nameAr: "البحرين",
    nameEn: "Bahrain",
    currency: "BHD",
    flag: "🇧🇭",
    dial: "+973",
  },
  {
    code: "QA",
    nameAr: "قطر",
    nameEn: "Qatar",
    currency: "QAR",
    flag: "🇶🇦",
    dial: "+974",
  },
  {
    code: "EG",
    nameAr: "مصر",
    nameEn: "Egypt",
    currency: "EGP",
    flag: "🇪🇬",
    dial: "+20",
  },
  {
    code: "US",
    nameAr: "الولايات المتحدة",
    nameEn: "United States",
    currency: "USD",
    flag: "🇺🇸",
    dial: "+1",
  },
  {
    code: "KE",
    nameAr: "كينيا",
    nameEn: "Kenya",
    currency: "KES",
    flag: "🇰🇪",
    dial: "+254",
  },
  {
    code: "UG",
    nameAr: "أوغندا",
    nameEn: "Uganda",
    currency: "UGX",
    flag: "🇺🇬",
    dial: "+256",
  },
  {
    code: "TZ",
    nameAr: "تنزانيا",
    nameEn: "Tanzania",
    currency: "TZS",
    flag: "🇹🇿",
    dial: "+255",
  },
  {
    code: "ZM",
    nameAr: "زامبيا",
    nameEn: "Zambia",
    currency: "ZMW",
    flag: "🇿🇲",
    dial: "+260",
  },
  {
    code: "CM",
    nameAr: "الكاميرون",
    nameEn: "Cameroon",
    currency: "XOF",
    flag: "🇨🇲",
    dial: "+237",
  },
  {
    code: "SN",
    nameAr: "السنغال",
    nameEn: "Senegal",
    nameFr: "Sénégal",
    currency: "XOF",
    flag: "🇸🇳",
    dial: "+221",
  },
  {
    code: "ML",
    nameAr: "مالي",
    nameEn: "Mali",
    nameFr: "Mali",
    currency: "XOF",
    flag: "🇲🇱",
    dial: "+223",
  },
  {
    code: "GN",
    nameAr: "غينيا",
    nameEn: "Guinea",
    nameFr: "Guinée",
    currency: "GNF",
    flag: "🇬🇳",
    dial: "+224",
  },
  {
    code: "CI",
    nameAr: "ساحل العاج",
    nameEn: "Côte d’Ivoire",
    nameFr: "Côte d’Ivoire",
    currency: "XOF",
    flag: "🇨🇮",
    dial: "+225",
  },
  {
    code: "CD",
    nameAr: "الكونغو الديمقراطية",
    nameEn: "Democratic Republic of the Congo",
    nameFr: "République démocratique du Congo",
    currency: "USD",
    flag: "🇨🇩",
    dial: "+243",
  },
  {
    code: "CG",
    nameAr: "جمهورية الكونغو",
    nameEn: "Republic of the Congo",
    nameFr: "République du Congo",
    currency: "XOF",
    flag: "🇨🇬",
    dial: "+242",
  },
  {
    code: "ZA",
    nameAr: "جنوب أفريقيا",
    nameEn: "South Africa",
    nameFr: "Afrique du Sud",
    currency: "ZAR",
    flag: "🇿🇦",
    dial: "+27",
  },
  {
    code: "ZW",
    nameAr: "زيمبابوي",
    nameEn: "Zimbabwe",
    nameFr: "Zimbabwe",
    currency: "USD",
    flag: "🇿🇼",
    dial: "+263",
  },
  {
    code: "GH",
    nameAr: "غانا",
    nameEn: "Ghana",
    currency: "GHS",
    flag: "🇬🇭",
    dial: "+233",
  },
  {
    code: "SS",
    nameAr: "جنوب السودان",
    nameEn: "South Sudan",
    currency: "SSP",
    flag: "🇸🇸",
    dial: "+211",
  },
  {
    code: "BF",
    nameAr: "بوركينا فاسو",
    nameEn: "Burkina Faso",
    nameFr: "Burkina Faso",
    currency: "XOF",
    flag: "🇧🇫",
    dial: "+226",
  },
  {
    code: "TG",
    nameAr: "توغو",
    nameEn: "Togo",
    nameFr: "Togo",
    currency: "XOF",
    flag: "🇹🇬",
    dial: "+228",
  },
  {
    code: "GA",
    nameAr: "الغابون",
    nameEn: "Gabon",
    nameFr: "Gabon",
    currency: "XAF",
    flag: "🇬🇦",
    dial: "+241",
  },
  {
    code: "BJ",
    nameAr: "بنين",
    nameEn: "Benin",
    nameFr: "Bénin",
    currency: "XOF",
    flag: "🇧🇯",
    dial: "+229",
  },
  {
    code: "FR",
    nameAr: "فرنسا",
    nameEn: "France",
    nameFr: "France",
    currency: "EUR",
    flag: "🇫🇷",
    dial: "+33",
  },
];

export const DEFAULT_COUNTRY: CountryCode = "MA";

/** Active store markets — these categories appear in the shop */
export const STORE_MARKET_CODES: CountryCode[] = [
  "MA",
  "LB",
  "MX",
  "AR",
  "CR",
  "EC",
  "GT",
  "HN",
  "SV",
  "NI",
  "DO",
  "KE",
  "UG",
  "TZ",
  "ZM",
  "CM",
  "SN",
  "ML",
  "GN",
  "CI",
  "CD",
  "CG",
  "GH",
  "SS",
  "ZA",
  "ZW",
  "BF",
  "TG",
  "GA",
  "BJ",
  "FR",
];

export const AFRICAN_STORE_MARKET_CODES: CountryCode[] = [
  "MA",
  "KE",
  "UG",
  "TZ",
  "ZM",
  "CM",
  "SN",
  "ML",
  "GN",
  "CI",
  "CD",
  "CG",
  "GH",
  "SS",
  "ZA",
  "ZW",
  "BF",
  "TG",
  "GA",
  "BJ",
];

/** Markets that open in English unless the shopper has chosen a language. */
export const ENGLISH_MARKET_CODES: CountryCode[] = [
  "KE",
  "UG",
  "TZ",
  "ZM",
  "GH",
  "SS",
  "ZA",
  "ZW",
];

/** Markets where the storefront defaults to Spanish */
export const SPANISH_MARKET_CODES: CountryCode[] = [
  "MX",
  "AR",
  "CR",
  "EC",
  "GT",
  "HN",
  "SV",
  "NI",
  "DO",
];

/** Markets where the storefront defaults to French */
export const FRENCH_MARKET_CODES: CountryCode[] = [
  "SN",
  "ML",
  "GN",
  "CI",
  "CD",
  "CG",
  "CM",
  "BF",
  "TG",
  "GA",
  "BJ",
  "FR",
];

/**
 * South America Spanish markets in this store (Argentina, Ecuador).
 */
export const SOUTH_AMERICA_MARKET_CODES: CountryCode[] = ["AR", "EC"];

/**
 * Latam Spanish markets where COD checkout shows 3 quantity packs (1/2/3).
 * Matches every SPANISH store market (MX, Central America, Caribbean, South America).
 */
export const LATAM_THREE_PACK_MARKET_CODES: CountryCode[] =
  SPANISH_MARKET_CODES;

export function isSpanishMarket(code: string): boolean {
  return SPANISH_MARKET_CODES.includes(code.toUpperCase() as CountryCode);
}

export function isSouthAmericaMarket(code: string): boolean {
  return SOUTH_AMERICA_MARKET_CODES.includes(
    code.toUpperCase() as CountryCode
  );
}

/** COD upsell: Latam Spanish markets get 3 packs; others keep 2. */
export function usesLatamThreeQtyPacks(code: string): boolean {
  return LATAM_THREE_PACK_MARKET_CODES.includes(
    code.toUpperCase() as CountryCode
  );
}

/** Language a market opens in before the visitor picks one themselves */
/** French-speaking markets always render in French: no manual or browser-language override. */
export function isFrenchMarket(code: CountryCode | null | undefined): boolean {
  return !!code && FRENCH_MARKET_CODES.includes(code);
}

export function localeForCountry(code: CountryCode): Locale {
  if (ENGLISH_MARKET_CODES.includes(code)) return "en";
  if (FRENCH_MARKET_CODES.includes(code)) return "fr";
  return isSpanishMarket(code) ? "es" : "ar";
}

export const STORE_MARKETS: CountryInfo[] = COUNTRIES.filter((c) =>
  STORE_MARKET_CODES.includes(c.code)
);

export function getCountry(code: string): CountryInfo {
  return (
    COUNTRIES.find((c) => c.code === code.toUpperCase()) ??
    COUNTRIES.find((c) => c.code === DEFAULT_COUNTRY)!
  );
}

export function currencyForCountry(code: CountryCode): CurrencyCode {
  return getCountry(code).currency;
}

export function isValidCountry(code: string): code is CountryCode {
  return COUNTRIES.some((c) => c.code === code.toUpperCase());
}

export function isStoreMarket(code: string): boolean {
  return STORE_MARKET_CODES.includes(code.toUpperCase() as CountryCode);
}

export function usesCityOnlyAddress(code: string): boolean {
  return Boolean(
    COUNTRIES.find((c) => c.code === code.toUpperCase())?.cityOnlyAddress
  );
}

/**
 * Infer store market from browser timezone / locale when IP geo is unavailable
 * (common on localhost / home networks).
 */
export function countryFromLocationSettings(
  timeZone?: string,
  languages?: readonly string[]
): CountryCode | null {
  const tz = (timeZone || "").toLowerCase();

  if (
    tz.includes("casablanca") ||
    tz === "africa/casablanca" ||
    tz.includes("el_aaiun")
  ) {
    return "MA";
  }
  if (tz.includes("tunis") || tz === "africa/tunis") return "TN";
  if (tz.includes("nouakchott") || tz === "africa/nouakchott") return "MR";
  if (tz.includes("tripoli") || tz === "africa/tripoli") return "LY";
  if (tz.includes("riyadh") || tz === "asia/riyadh") return "SA";
  if (tz.includes("dubai") || tz === "asia/dubai") return "AE";
  if (tz.includes("muscat") || tz === "asia/muscat") return "OM";
  if (tz.includes("baghdad") || tz === "asia/baghdad") return "IQ";
  if (tz.includes("beirut") || tz === "asia/beirut") return "LB";
  if (tz === "africa/nairobi") return "KE";
  if (tz === "africa/kampala") return "UG";
  if (tz === "africa/dar_es_salaam") return "TZ";
  if (tz === "africa/lusaka") return "ZM";
  if (tz === "africa/douala") return "CM";
  if (tz === "africa/dakar") return "SN";
  if (tz === "africa/bamako") return "ML";
  if (tz === "africa/conakry") return "GN";
  if (tz === "africa/abidjan") return "CI";
  if (tz === "africa/kinshasa") return "CD";
  if (tz === "africa/brazzaville") return "CG";
  if (tz === "africa/ouagadougou") return "BF";
  if (tz === "africa/lome") return "TG";
  if (tz === "africa/libreville") return "GA";
  if (tz === "africa/porto-novo") return "BJ";
  if (tz === "europe/paris") return "FR";
  if (tz === "africa/accra") return "GH";
  if (tz === "africa/juba") return "SS";
  if (tz === "africa/johannesburg") return "ZA";
  if (tz === "africa/harare") return "ZW";

  if (tz.includes("mexico_city") || tz.includes("monterrey") || tz.includes("cancun")) {
    return "MX";
  }
  if (tz.includes("argentina") || tz.includes("buenos_aires")) return "AR";
  if (tz.includes("costa_rica")) return "CR";
  if (tz.includes("guayaquil") || tz.includes("galapagos")) return "EC";
  if (tz.includes("guatemala")) return "GT";
  if (tz.includes("tegucigalpa")) return "HN";
  if (tz.includes("el_salvador")) return "SV";
  if (tz.includes("managua")) return "NI";
  if (tz.includes("santo_domingo")) return "DO";

  const langs = languages ?? [];
  for (const lang of langs) {
    const l = lang.toLowerCase();
    if (l === "ar-ma" || l.endsWith("-ma") || l.includes("ma-")) return "MA";
    if (l === "ar-tn" || l === "fr-tn" || l.endsWith("-tn")) return "TN";
    if (l === "ar-mr" || l === "fr-mr" || l.endsWith("-mr")) return "MR";
    if (l === "ar-sa" || l.endsWith("-sa")) return "SA";
    if (l === "ar-ae" || l.endsWith("-ae")) return "AE";
    if (l === "ar-om" || l.endsWith("-om")) return "OM";
    if (l === "ar-iq" || l.endsWith("-iq")) return "IQ";
    if (l === "ar-ly" || l.endsWith("-ly")) return "LY";
    if (l === "ar-lb" || l.endsWith("-lb")) return "LB";
    if (l.endsWith("-ke")) return "KE";
    if (l.endsWith("-ug")) return "UG";
    if (l.endsWith("-tz")) return "TZ";
    if (l.endsWith("-zm")) return "ZM";
    if (l.endsWith("-cm")) return "CM";
    if (l.endsWith("-sn")) return "SN";
    if (l.endsWith("-ml")) return "ML";
    if (l.endsWith("-gn")) return "GN";
    if (l.endsWith("-ci")) return "CI";
    if (l.endsWith("-cd")) return "CD";
    if (l.endsWith("-cg")) return "CG";
    if (l.endsWith("-gh")) return "GH";
    if (l.endsWith("-ss")) return "SS";
    if (l.endsWith("-za")) return "ZA";
    if (l.endsWith("-zw")) return "ZW";
    if (l === "es-mx") return "MX";
    if (l === "es-ar") return "AR";
    if (l === "es-cr") return "CR";
    if (l === "es-ec") return "EC";
    if (l === "es-gt") return "GT";
    if (l === "es-hn") return "HN";
    if (l === "es-sv") return "SV";
    if (l === "es-ni") return "NI";
    if (l === "es-do") return "DO";
  }

  return null;
}
