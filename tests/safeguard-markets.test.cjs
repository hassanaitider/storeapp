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

const { SAFEGUARD_ALARM_PRODUCTS } = require("../src/lib/seed-safeguard-alarm.ts");
const { getProductLocalPrice, getProductCompareLocalPrice, isProductAvailableIn } =
  require("../src/lib/pricing.ts");
const { getProductQtyOffers, lineTotalUSDForQty } = require("../src/lib/qty-upsell.ts");
const { currencyForCountry } = require("../src/lib/countries.ts");
const { convertFromUSD } = require("../src/lib/currency.ts");

test("SafeGuard is priced and isolated correctly in all five markets", () => {
  const expected = {
    KE: [3899, 5000, 7000, 9350],
    UG: [130000, 142857, 200000, 267143],
    TZ: [79786, 102317, 143243, 191332],
    ZM: [828, 1062, 1486, 1986],
    CM: [19900, 23166, 35820, 47760],
    GH: [361, 463, 649, 866],
    SS: [135486, 173745, 243243, 324903],
  };
  assert.equal(SAFEGUARD_ALARM_PRODUCTS.length, 7);
  for (const [country, prices] of Object.entries(expected)) {
    const product = SAFEGUARD_ALARM_PRODUCTS.find((p) => p.availableIn.includes(country));
    assert.ok(product, country);
    assert.equal(product.categoryId, `cat-${country}`);
    assert.equal(product.slug, `safeguard-130db-personal-safety-alarm-${country.toLowerCase()}`);
    assert.equal(getProductLocalPrice(product, country), prices[0]);
    assert.equal(getProductCompareLocalPrice(product, country), prices[1]);
    assert.deepEqual(getProductQtyOffers(product, country, "en").map((offer) => offer.totalLocal), [prices[0], prices[2], prices[3]]);
    for (const [index, quantity] of [1, 2, 3].entries()) {
      const local = convertFromUSD(lineTotalUSDForQty(product, country, quantity), currencyForCountry(country));
      assert.ok(Math.abs(local - [prices[0], prices[2], prices[3]][index]) < 0.001);
    }
    for (const other of Object.keys(expected).filter((code) => code !== country)) {
      assert.equal(isProductAvailableIn(product, other), false);
    }
  }
});
