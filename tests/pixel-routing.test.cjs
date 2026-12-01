const assert = require("node:assert/strict");
const fs = require("node:fs");
const Module = require("node:module");
const path = require("node:path");
const test = require("node:test");
const ts = require("typescript");

require.extensions[".ts"] = (module, filename) => {
  const source = fs.readFileSync(filename, "utf8");
  module._compile(ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText, filename);
};
const originalResolve = Module._resolveFilename;
Module._resolveFilename = function (request, parent, ...args) {
  if (request.startsWith("@/")) request = path.join(__dirname, "..", "src", request.slice(2));
  return originalResolve.call(this, request, parent, ...args);
};
const { pixelIdsForCountry, setActivePixelCountry } = require("../src/lib/meta-pixels.ts");
const { trackBoth, trackPurchase, markOrderSaved } = require("../src/lib/fb.ts");
Module._resolveFilename = originalResolve;

test("African storefronts include all three pixels for browser and server events", () => {
  const moroccoPixel = "964436486676478";
  const arabPixel = "2098415630739868";
  const englishPixel = "1564586642139980";
  const expectedAfrican = [moroccoPixel, arabPixel, englishPixel];
  const expectedOther = [moroccoPixel, arabPixel];
  for (const country of ["MA", "KE", "UG", "TZ", "ZM", "CM", "SN", "ML", "GN", "CI", "CD", "CG"]) {
    assert.deepEqual(pixelIdsForCountry(country), expectedAfrican, country);
  }
  assert.deepEqual(pixelIdsForCountry("MX"), expectedOther);

  const calls = [];
  const requests = [];
  global.window = { location: { search: "", href: "https://example.test/" }, fbq: (...args) => calls.push(args) };
  global.document = { cookie: "" };
  global.fetch = (url, options) => {
    requests.push(JSON.parse(options.body));
    return Promise.resolve({ ok: true });
  };
  try {
    for (const [country, expected] of [["KE", expectedAfrican], ["MX", expectedOther]]) {
      setActivePixelCountry(country);
      for (const event of ["PageView", "ViewContent", "AddToCart", "InitiateCheckout"]) {
        calls.length = 0;
        requests.length = 0;
        trackBoth(event);
        assert.deepEqual(calls.filter((call) => call[0] === "trackSingle").map((call) => call[1]), expected);
        assert.deepEqual(requests[0].pixel_ids, expected);
      }
      calls.length = 0;
      requests.length = 0;
      const orderId = `test-${country}`;
      trackPurchase({ value: 10, order_id: orderId });
      setActivePixelCountry(country === "KE" ? "MA" : "KE");
      markOrderSaved(orderId);
      assert.deepEqual(calls.filter((call) => call[0] === "trackSingle").map((call) => call[1]), expected);
      assert.deepEqual(requests[0].pixel_ids, expected);
    }
  } finally {
    delete global.window;
    delete global.document;
    delete global.fetch;
  }
});
