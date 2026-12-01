const assert = require("node:assert/strict");
const fs = require("node:fs");
const Module = require("node:module");
const test = require("node:test");
const ts = require("typescript");

require.extensions[".ts"] = (module, filename) => {
  const source = fs.readFileSync(filename, "utf8");
  module._compile(ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText, filename);
};

const originalLoad = Module._load;
Module._load = function (request, parent, isMain) {
  if (request === "@/lib/meta-pixels") {
    return { getActivePixelIds: () => ["pixel-one", "pixel-two"] };
  }
  return originalLoad.call(this, request, parent, isMain);
};
const { trackLead, trackPurchase, markOrderSaved, dropPendingPurchase } = require("../src/lib/fb.ts");
Module._load = originalLoad;

test("one saved order sends Lead and Purchase once per pixel", () => {
  const calls = [];
  const requests = [];
  global.window = { location: { search: "", href: "https://example.test/" }, fbq: (...args) => calls.push(args) };
  global.document = { cookie: "" };
  global.fetch = (url, options) => {
    requests.push({ url, body: JSON.parse(options.body) });
    return Promise.resolve({ ok: true });
  };
  try {
    const data = { value: 10, order_id: "order-1" };
    trackLead("order-1", { phone: "0123456789" });
    trackPurchase(data, { phone: "0123456789" });
    trackLead("order-1");
    trackPurchase(data);
    assert.equal(calls.length, 0);
    assert.equal(requests.length, 0);
    markOrderSaved("order-1");
    trackPurchase(data);
    markOrderSaved("order-1");
    const leads = calls.filter((call) => call[0] === "trackSingle" && call[2] === "Lead");
    const purchases = calls.filter((call) => call[0] === "trackSingle" && call[2] === "Purchase");
    assert.equal(leads.length, 2);
    assert.equal(purchases.length, 2);
    assert.deepEqual(leads.map((call) => call[1]), ["pixel-one", "pixel-two"]);
    assert.deepEqual(purchases.map((call) => call[1]), ["pixel-one", "pixel-two"]);
    assert.equal(requests.length, 2);
    assert.deepEqual(requests.map((request) => request.body.event_name).sort(), ["Lead", "Purchase"]);
    assert.ok(requests.every((request) => request.body.event_id === "order-1"));
    assert.ok(requests.every((request) => request.body.user_data.phone === "0123456789"));

    trackLead("order-rejected");
    trackPurchase({ value: 10, order_id: "order-rejected" });
    dropPendingPurchase("order-rejected");
    assert.equal(requests.length, 2);
  } finally {
    delete global.window;
    delete global.document;
    delete global.fetch;
  }
});
