const assert = require("node:assert/strict");
const fs = require("node:fs");
const test = require("node:test");
const ts = require("typescript");

require.extensions[".ts"] = (module, filename) => {
  const source = fs.readFileSync(filename, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  });
  module._compile(output.outputText, filename);
};

const {
  DEFAULT_COUNTRY,
  STORE_MARKET_CODES,
  countryFromLocationSettings,
  currencyForCountry,
  isStoreMarket,
  localeForCountry,
} = require("../src/lib/countries.ts");
const { formatLocalAmount, isCurrencyCode } = require("../src/lib/currency.ts");
const { pickText } = require("../src/lib/localized.ts");
const { getDictionary } = require("../src/lib/i18n.ts");
const {
  TEST_ORGANIZER_PRODUCTS,
} = require("../src/lib/seed-test-organizer.ts");
const {
  ELECTRIC_VEGETABLE_CHOPPER_PRODUCTS,
} = require("../src/lib/seed-electric-vegetable-chopper.ts");
const { getProductQtyOffers } = require("../src/lib/qty-upsell.ts");

test("only Morocco and Lebanon remain active among the Arab markets", () => {
  for (const country of ["TN", "MR", "SA", "AE", "OM", "IQ", "LY"]) {
    assert.equal(isStoreMarket(country), false, `${country} should be inactive`);
  }

  for (const country of [
    "MA",
    "LB",
    "MX",
    "AR",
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
  ]) {
    assert.equal(isStoreMarket(country), true, `${country} should remain active`);
  }

  assert.equal(DEFAULT_COUNTRY, "MA");
  assert.deepEqual(STORE_MARKET_CODES.slice(0, 2), ["MA", "LB"]);
});

test("French-speaking African markets use French and supported local currencies", () => {
  const expectedCurrencies = {
    SN: "XOF",
    ML: "XOF",
    GN: "GNF",
    CI: "XOF",
    CD: "USD",
    CG: "XOF",
  };

  for (const [country, currency] of Object.entries(expectedCurrencies)) {
    assert.equal(localeForCountry(country), "fr", country);
    assert.equal(currencyForCountry(country), currency, country);
    assert.equal(isCurrencyCode(currency), true, currency);
  }

  assert.equal(currencyForCountry("CM"), "XOF");
  assert.equal(countryFromLocationSettings("Africa/Dakar"), "SN");
  assert.equal(countryFromLocationSettings(undefined, ["fr-CI"]), "CI");
  assert.equal(
    pickText({ nameFr: "Sénégal", nameEn: "Senegal" }, "name", "fr"),
    "Sénégal"
  );
  assert.match(formatLocalAmount(1500, "XOF", "fr"), /XOF/);
  assert.match(formatLocalAmount(1500, "XAF", "fr"), /XAF/);
  assert.equal(getDictionary("fr").common.language, "Langue");
});

test("CFA organizer markets price bundles at 2/4/6 pieces", () => {
  for (const country of ["CM", "ML", "CI", "CG", "SN"]) {
    const product = TEST_ORGANIZER_PRODUCTS.find((item) =>
      item.availableIn?.includes(country)
    );
    assert.ok(product, `${country} organizer should exist`);
    assert.equal(product.marketPrices?.[country], 11000, country);
    const offers = getProductQtyOffers(product, country, "fr");
    assert.deepEqual(
      offers.map((offer) => [offer.quantity, offer.totalLocal]),
      [
        [2, 22000],
        [4, 39600],
        [6, 52800],
      ],
      country
    );
    assert.equal(offers[0].popular, true, country);
  }
});

test("Guinea organizer prices bundles at 2/4/6 pieces", () => {
  const product = TEST_ORGANIZER_PRODUCTS.find((item) =>
    item.availableIn?.includes("GN")
  );
  assert.ok(product, "GN organizer should exist");
  const offers = getProductQtyOffers(product, "GN", "fr");
  assert.deepEqual(
    offers.map((offer) => [offer.quantity, offer.totalLocal]),
    [
      [2, 360000],
      [4, 648000],
      [6, 864000],
    ]
  );
});

test("4-in-1 chopper has localized pages and local pricing across African English and French markets", () => {
  const expectedPrices = {
    KE: 2600,
    UG: 74000,
    TZ: 53000,
    ZM: 549,
    CM: 12000,
    SN: 12000,
    ML: 12000,
    GN: 172000,
    CI: 12000,
    CD: 20,
    CG: 12000,
  };

  for (const [country, price] of Object.entries(expectedPrices)) {
    const locale = localeForCountry(country);
    const product = ELECTRIC_VEGETABLE_CHOPPER_PRODUCTS.find((item) =>
      item.availableIn?.includes(country)
    );
    assert.ok(product, `${country} chopper should exist`);
    assert.equal(product.categoryId, `cat-${country}`);
    assert.equal(product.slug, `electric-vegetable-chopper-${country.toLowerCase()}`);
    assert.equal(product.marketPrices?.[country], price, country);
    assert.equal(
      pickText(product, "name", locale),
      locale === "fr" ? "Hachoir électrique 4-en-1" : "4-in-1 Electric Vegetable Chopper"
    );
    assert.equal(pickText(product.landing, "intro", locale).includes("MAD"), false);
    assert.equal(pickText(product.landing, "intro", locale).includes("Morocco"), false);

    const offers = getProductQtyOffers(product, country, locale);
    assert.deepEqual(
      offers.map((offer) => offer.quantity),
      [1, 2, 3],
      country
    );
    assert.deepEqual(
      offers.map((offer) => offer.totalLocal),
      product.qtyOffers.map((offer) => offer.marketPrices[country]),
      country
    );
    assert.equal(offers[0].labelFr, "1 hachoir");
  }
});
