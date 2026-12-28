import { currencyForCountry } from "./countries";
import { DEFAULT_CURRENCY_RATES } from "./currency";
import type { CountryCode, Product } from "./types";

const COD_EN =
  "<p>Cash on delivery is available at checkout.</p>";

const KENYA_ALARM_PRODUCTS: Product[] = [
  {
    id: "prod-safeguard-alarm-ke",
    slug: "safeguard-130db-personal-safety-alarm-ke",
    categoryId: "cat-KE",
    nameAr: "SafeGuard™ جهاز إنذار شخصي مع مصباح قابل للشحن",
    nameEn:
      "SafeGuard™ 130dB Personal Safety Alarm with Rechargeable LED Flashlight",
    nameFr:
      "Alarme personnelle SafeGuard™ 130 dB avec lampe LED rechargeable",
    descriptionAr:
      "<h3>إنذار صغير ومصباح عملي أينما ذهبت</h3><p>جهاز SafeGuard™ الشخصي يجمع بين صفارة إنذار تعمل بسحب الدبوس ومصباح LED قابل لإعادة الشحن عبر USB Type-C. ثبّته بمفاتيحك أو حقيبتك ليكون قريباً عند الحاجة.</p>",
    descriptionEn: `
<h3>Peace of mind that clips onto your everyday bag</h3>
<p>SafeGuard™ combines a pull-pin personal alarm with a rechargeable LED flashlight in a compact keychain design. Clip it to your keys, handbag, backpack or belt loop so it is easy to reach when you need to signal for help.</p>
<ul>
<li><strong>Pull-pin alarm:</strong> The supplier lists a 125–130 dB siren and up to one hour of continuous alarm operation.</li>
<li><strong>Built-in LED flashlight:</strong> A side button switches on the light, with up to five hours of use listed by the supplier.</li>
<li><strong>USB Type-C charging:</strong> Recharge the built-in battery and check the charging indicator.</li>
<li><strong>Compact and lightweight:</strong> Approx. 24 g with a built-in clip for quick access.</li>
<li><strong>Weather-resistant design:</strong> Rated IPX3; keep the device away from immersion or heavy water exposure.</li>
</ul>
<p><strong>How it works:</strong> Pull the pin to sound the alarm; reinsert it to stop. Use the side button to operate the flashlight.</p>
<p><strong>Please note:</strong> This alarm may help attract attention but cannot guarantee personal safety. Keep the siren away from ears and seek local emergency help when needed.</p>
${COD_EN}
`.trim(),
    detailsAr: [
      "صفارة إنذار شخصية تعمل بسحب الدبوس",
      "مصباح LED بزر جانبي مستقل",
      "شحن USB Type-C مع مؤشر شحن",
      "مشبك للتثبيت بالمفاتيح أو الحقيبة",
      "الوزن: حوالي 24 غراماً",
      "الأبعاد: 97 × 29 × 16 مم",
      "مقاومة رذاذ الماء وفق تصنيف IPX3",
    ],
    detailsEn: [
      "Pull-pin personal alarm",
      "LED flashlight with a separate side button",
      "USB Type-C rechargeable with charging indicator",
      "Built-in clip for keys, bags or a belt loop",
      "Weight: approximately 24 g",
      "Dimensions: 97 × 29 × 16 mm",
      "IPX3 water-resistance rating",
    ],
    detailsFr: [
      "Alarme personnelle à goupille",
      "Lampe LED avec bouton latéral séparé",
      "Rechargeable par USB Type-C avec indicateur de charge",
      "Clip intégré pour clés, sacs ou passant de ceinture",
      "Poids : environ 24 g",
      "Dimensions : 97 × 29 × 16 mm",
      "Indice de résistance à l'eau IPX3",
    ],
    priceUSD: 3899 / 129.5,
    marketPrices: { KE: 3899 },
    marketComparePrices: { KE: 5000 },
    availableIn: ["KE"],
    images: [
      "/products/safeguard-alarm-colors.webp",
      "/products/safeguard-alarm-bag.webp",
      "/products/safeguard-alarm-type-c.webp",
      "/products/safeguard-alarm-blue-front-back.webp",
      "/products/safeguard-alarm-specifications.webp",
      "/products/safeguard-alarm-woman-night.webp",
    ],
    colors: [
      {
        id: "pastel-blue",
        nameAr: "أزرق باستيل",
        nameEn: "Pastel Blue",
        nameFr: "Bleu pastel",
        hex: "#9BE2EB",
      },
      {
        id: "pastel-pink",
        nameAr: "وردي باستيل",
        nameEn: "Pastel Pink",
        nameFr: "Rose pastel",
        hex: "#F2C9D0",
      },
      {
        id: "matte-black",
        nameAr: "أسود مطفي",
        nameEn: "Matte Black",
        nameFr: "Noir mat",
        hex: "#252525",
      },
      {
        id: "pure-white",
        nameAr: "أبيض",
        nameEn: "Pure White",
        nameFr: "Blanc pur",
        hex: "#FFFFFF",
      },
    ],
    qtyOffers: [
      { quantity: 1, discountPercent: 0 },
      { quantity: 2, marketPrices: { KE: 7000 }, popular: true },
      { quantity: 3, marketPrices: { KE: 9350 } },
    ],
    customColorEnabled: false,
    inStock: true,
    featured: true,
    rating: 0,
    reviewCount: 0,
    createdAt: "2026-11-12T00:00:00.000Z",
    landing: {
      style: "pro",
      headlineAr: "إنذار شخصي ومصباح عملي… دائماً قريب منك",
      headlineEn: "A personal alarm and light, ready at your side",
      headlineFr: "Une alarme personnelle et une lampe, toujours à portée de main",
      introAr:
        "صمّم SafeGuard™ ليكون قريباً وسهل الاستخدام: اسحب الدبوس لتشغيل الإنذار، وأعده لإيقافه. استخدم الزر الجانبي لتشغيل مصباح LED. جهاز خفيف مع مشبك وشحن USB Type-C.",
      introEn:
        "Keep SafeGuard™ close and easy to reach. Pull the pin to sound the alarm, reinsert it to stop, and use the side button for the LED flashlight. The lightweight keychain design recharges via USB Type-C.",
      introFr:
        "Gardez SafeGuard™ près de vous, facile à atteindre. Tirez la goupille pour déclencher l'alarme, remettez-la pour l'arrêter, et utilisez le bouton latéral pour la lampe LED. Ce porte-clés léger se recharge par USB Type-C.",
      highlights: [
        {
          icon: "shield",
          titleAr: "إنذار يعمل بسحب الدبوس",
          titleEn: "Pull-pin personal alarm",
          titleFr: "Alarme personnelle à goupille",
        },
        {
          icon: "light",
          titleAr: "مصباح LED بزر مستقل",
          titleEn: "LED flashlight with side button",
          titleFr: "Lampe LED avec bouton latéral",
        },
        {
          icon: "battery",
          titleAr: "شحن USB Type-C",
          titleEn: "USB Type-C rechargeable",
          titleFr: "Rechargeable par USB Type-C",
        },
        {
          icon: "feather",
          titleAr: "خفيف مع مشبك عملي",
          titleEn: "Lightweight with built-in clip",
          titleFr: "Légère, avec clip intégré",
        },
      ],
      sections: [
        {
          titleAr: "إنذار سريع وسهل الاستخدام",
          titleEn: "A simple pull-pin alarm",
          titleFr: "Une alarme simple à goupille",
          bodyAr:
            "اسحب الدبوس من المشبك لتشغيل صفارة الإنذار. أعد إدخال الدبوس لإيقافها. مواصفات المورّد تذكر مستوى صوت يصل إلى 130 ديسيبل ومدة تشغيل متواصلة تصل إلى ساعة.",
          bodyEn:
            "Pull the pin from the clip to activate the siren, then reinsert it to stop. Supplier-listed specifications state up to 130 dB and up to one hour of continuous alarm operation.",
          bodyFr:
            "Retirez la goupille du clip pour activer la sirène, puis remettez-la pour l'arrêter. Selon les spécifications du fournisseur : jusqu'à 130 dB et jusqu'à une heure de fonctionnement continu de l'alarme.",
          image: "/products/safeguard-alarm-woman-night.webp",
        },
        {
          titleAr: "مصباح LED في الجهاز نفسه",
          titleEn: "A flashlight built into the alarm",
          titleFr: "Une lampe de poche intégrée à l'alarme",
          bodyAr:
            "استخدم الزر الجانبي لتشغيل مصباح LED عندما تحتاج إلى ضوء قريب. المورّد يذكر مدة إضاءة تصل إلى خمس ساعات.",
          bodyEn:
            "Use the side button to switch on the built-in LED when you need a close-up light. The supplier lists up to five hours of flashlight use.",
          bodyFr:
            "Utilisez le bouton latéral pour allumer la LED intégrée quand vous avez besoin d'un éclairage rapproché. Le fournisseur indique jusqu'à cinq heures d'utilisation de la lampe.",
          image: "/products/safeguard-alarm-specifications.webp",
        },
        {
          titleAr: "اشحنه عبر USB Type-C",
          titleEn: "Recharge with USB Type-C",
          titleFr: "Rechargez-la en USB Type-C",
          bodyAr:
            "البطارية مدمجة وقابلة لإعادة الشحن، مع مؤشر يوضح حالة الشحن. المورّد يذكر فترة استعداد تصل إلى 12 شهراً بين الشحنات، وقد تختلف حسب الاستخدام.",
          bodyEn:
            "The built-in battery recharges via USB Type-C and has a charging indicator. The supplier lists up to 12 months of standby time; actual battery life can vary with use.",
          bodyFr:
            "La batterie intégrée se recharge par USB Type-C et dispose d'un indicateur de charge. Le fournisseur indique jusqu'à 12 mois d'autonomie en veille ; l'autonomie réelle peut varier selon l'usage.",
          image: "/products/safeguard-alarm-type-c.webp",
        },
        {
          titleAr: "أربعة ألوان بتصميم محمول",
          titleEn: "Four colors in a compact design",
          titleFr: "Quatre coloris dans un format compact",
          bodyAr:
            "اختر الأزرق الباستيل أو الوردي الباستيل أو الأسود المطفي أو الأبيض. يزن الجهاز حوالي 24 غراماً ويأتي بمشبك للتثبيت بالمفاتيح أو الحقيبة.",
          bodyEn:
            "Choose pastel blue, pastel pink, matte black or pure white. At approximately 24 g, the device clips to keys, a handbag, backpack or belt loop.",
          bodyFr:
            "Choisissez bleu pastel, rose pastel, noir mat ou blanc pur. Avec environ 24 g, l'appareil se fixe aux clés, à un sac à main, à un sac à dos ou à un passant de ceinture.",
          image: "/products/safeguard-alarm-colors.webp",
        },
      ],
      benefitsAr: [
        "إنذار شخصي يعمل بسحب الدبوس",
        "مصباح LED بزر جانبي",
        "شحن USB Type-C",
        "أربع ألوان ومشبك مدمج",
        "حجم صغير ووزن حوالي 24 غراماً",
      ],
      benefitsEn: [
        "Pull-pin personal alarm",
        "LED flashlight with a side button",
        "USB Type-C rechargeable",
        "Four color options with a built-in clip",
        "Compact design weighing approximately 24 g",
      ],
      benefitsFr: [
        "Alarme personnelle à goupille",
        "Lampe LED avec bouton latéral",
        "Rechargeable par USB Type-C",
        "Quatre coloris avec clip intégré",
        "Format compact d'environ 24 g",
      ],
      faq: [
        {
          questionAr: "كيف أشغل الإنذار؟",
          questionEn: "How do I activate the alarm?",
          questionFr: "Comment activer l'alarme ?",
          answerAr:
            "اسحب الدبوس من المشبك لتشغيل الصفارة. أعد إدخال الدبوس لإيقافها.",
          answerEn:
            "Pull the pin from the clip to sound the siren. Reinsert the pin to stop it.",
          answerFr:
            "Retirez la goupille du clip pour déclencher la sirène. Remettez la goupille pour l'arrêter.",
        },
        {
          questionAr: "كيف أشغل المصباح؟",
          questionEn: "How do I use the flashlight?",
          questionFr: "Comment utiliser la lampe de poche ?",
          answerAr:
            "استخدم الزر الجانبي لتشغيل مصباح LED أو إيقافه.",
          answerEn:
            "Use the side button to switch the LED flashlight on or off.",
          answerFr:
            "Utilisez le bouton latéral pour allumer ou éteindre la lampe LED.",
        },
        {
          questionAr: "كيف أشحن الجهاز؟",
          questionEn: "How do I recharge it?",
          questionFr: "Comment la recharger ?",
          answerAr:
            "اشحنه عبر منفذ USB Type-C وتابع مؤشر الشحن. مواصفات البطارية المذكورة من المورّد تقديرية وقد تختلف حسب الاستخدام.",
          answerEn:
            "Recharge it through the USB Type-C port and check the charging indicator. Supplier-listed battery life is an estimate and can vary with use.",
          answerFr:
            "Rechargez-la par le port USB Type-C et vérifiez l'indicateur de charge. L'autonomie indiquée par le fournisseur est une estimation et peut varier selon l'usage.",
        },
      ],
    },
  },
];

const OTHER_ENGLISH_MARKETS: CountryCode[] = ["UG", "TZ", "ZM", "CM", "GH", "SS", "ZA", "ZW"];

function convertKenyaPrice(amount: number, country: CountryCode): number {
  const currency = currencyForCountry(country);
  return Math.round((amount / DEFAULT_CURRENCY_RATES.KES) * DEFAULT_CURRENCY_RATES[currency]);
}

export const SAFEGUARD_ALARM_PRODUCTS: Product[] = [
  ...KENYA_ALARM_PRODUCTS,
  ...OTHER_ENGLISH_MARKETS.map((country) => {
    const suffix = country.toLowerCase();
    return {
      ...KENYA_ALARM_PRODUCTS[0],
      id: `prod-safeguard-alarm-${suffix}`,
      slug: `safeguard-130db-personal-safety-alarm-${suffix}`,
      categoryId: `cat-${country}`,
      availableIn: [country],
      marketPrices: {
        [country]:
          country === "UG" ? 130000 : country === "CM" ? 19900 : convertKenyaPrice(3899, country),
      },
      marketComparePrices: { [country]: convertKenyaPrice(5000, country) },
      qtyOffers:
        country === "UG"
          ? [
              // Uganda: 1 piece 130,000; 2 pieces -10%; 3 pieces -20%.
              { quantity: 1, discountPercent: 0 },
              { quantity: 2, discountPercent: 10, popular: true },
              { quantity: 3, discountPercent: 20 },
            ]
          : [
              { quantity: 1, discountPercent: 0 },
              {
                quantity: 2,
                marketPrices: { [country]: country === "CM" ? 35820 : convertKenyaPrice(7000, country) },
                popular: true,
              },
              {
                quantity: 3,
                marketPrices: { [country]: country === "CM" ? 47760 : convertKenyaPrice(9350, country) },
              },
            ],
    };
  }),
];
