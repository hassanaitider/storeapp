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

const sheets = require("../src/lib/google-sheets.ts");

const order = {
  id: "ord-test-1",
  items: [{ productId: "prod-test-organizer-ci", quantity: 2 }],
  customer: {
    name: "Awa Koné",
    phone: "+22507000000",
    city: "Abidjan",
    address: "=HYPERLINK(\"http://x\")",
  },
  country: "CI",
  currency: "XOF",
  locale: "fr",
  paymentMethod: "cod",
  totalUSD: 36.67,
  createdAt: "2026-12-02T10:00:00.000Z",
  status: "pending",
};

test("webhook url is read from env, https only", () => {
  assert.equal(sheets.readWebhookUrl({}), null);
  assert.equal(sheets.readWebhookUrl({ GOOGLE_SHEETS_WEBHOOK_URL: "http://x" }), null);
  assert.equal(
    sheets.readWebhookUrl({ GOOGLE_SHEETS_WEBHOOK_URL: " https://script.google.com/macros/s/abc/exec " }),
    "https://script.google.com/macros/s/abc/exec"
  );
});

test("a country with its own webhook uses it instead of the general one", () => {
  const env = {
    GOOGLE_SHEETS_WEBHOOK_URL: "https://script.google.com/macros/s/all/exec",
    GOOGLE_SHEETS_WEBHOOK_URL_TZ: "https://script.google.com/macros/s/tz/exec",
  };
  assert.equal(sheets.readWebhookUrl(env, "TZ"), "https://script.google.com/macros/s/tz/exec");
  assert.equal(sheets.readWebhookUrl(env, "KE"), "https://script.google.com/macros/s/all/exec");
  assert.equal(
    sheets.readWebhookUrl({ GOOGLE_SHEETS_WEBHOOK_URL_TZ: env.GOOGLE_SHEETS_WEBHOOK_URL_TZ }, "KE"),
    null
  );
});

test("Côte d'Ivoire orders use GOOGLE_SHEETS_WEBHOOK_URL_CIV", () => {
  const env = {
    GOOGLE_SHEETS_WEBHOOK_URL: "https://script.google.com/macros/s/all/exec",
    GOOGLE_SHEETS_WEBHOOK_URL_CIV: "https://script.google.com/macros/s/civ/exec",
  };
  assert.equal(sheets.readWebhookUrl(env, "CI"), "https://script.google.com/macros/s/civ/exec");
  assert.equal(sheets.readWebhookUrl(env, "SN"), "https://script.google.com/macros/s/all/exec");
});

test("Côte d'Ivoire organizer is never sent as the test product", async () => {
  process.env.GOOGLE_SHEETS_WEBHOOK_URL_CIV = "https://script.google.com/macros/s/civ/exec";
  let body;
  const realFetch = global.fetch;
  global.fetch = async (url, init = {}) => {
    body = JSON.parse(init.body);
    return new Response(JSON.stringify({ status: "success" }));
  };
  try {
    await sheets.appendOrderToSheet(order);
  } finally {
    global.fetch = realFetch;
    delete process.env.GOOGLE_SHEETS_WEBHOOK_URL_CIV;
  }
  assert.equal(body.product_reference, "TRA-YLIB");
  assert.equal(sheets.orderToRow(order)[12], "Transparent Organizer Bag × 2");
});

test("tab names are per country and valid for Google Sheets", () => {
  assert.equal(sheets.tabNameForCountry("CI"), "CI - Côte d’Ivoire");
  assert.equal(sheets.tabNameForCountry("CD").includes(":"), false);
  assert.ok(sheets.tabNameForCountry("SN").length <= 100);
});

test("row has one value per header and the order data", () => {
  const row = sheets.orderToRow(order, () => "Organizer");
  assert.equal(row.length, sheets.ORDER_SHEET_HEADERS.length);
  assert.equal(row[1], "ord-test-1");
  assert.equal(row[2], "CI");
  assert.equal(row[12], "Organizer × 2");
  assert.equal(row[13], 2);
  assert.equal(row[15], "XOF");
});

test("Tanzania transparent bag is named Bag transparent in the sheet", () => {
  const tz = { ...order, country: "TZ", currency: "TZS", items: [{ productId: "prod-storage-organizer-tz", quantity: 1 }] };
  assert.equal(sheets.orderToRow(tz)[12], "Bag transparent × 1");
});

test("order is posted as JSON to the webhook", async () => {
  process.env.GOOGLE_SHEETS_WEBHOOK_URL = "https://script.google.com/macros/s/abc/exec";
  const calls = [];
  const realFetch = global.fetch;
  global.fetch = async (url, init = {}) => {
    calls.push({ url: String(url), init });
    return new Response(JSON.stringify({ status: "success" }));
  };
  let ok;
  try {
    ok = await sheets.appendOrderToSheet({ ...order, country: "SN", currency: "XOF" });
  } finally {
    global.fetch = realFetch;
    delete process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  }
  assert.equal(ok, true);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].init.method, "POST");
  const body = JSON.parse(calls[0].init.body);
  assert.equal(body.orderId, "ord-test-1");
  assert.equal(body.country, "SN");
  assert.equal(body.tab, "SN - Senegal");
  assert.equal(body.quantity, 2);
  assert.equal(body.customerName, "Awa Koné");

  assert.equal(body.city, "Abidjan");
});

test("Côte d'Ivoire orders are posted with exactly the ColiSwift keys", async () => {
  process.env.GOOGLE_SHEETS_WEBHOOK_URL_CIV = "https://script.google.com/macros/s/civ/exec";
  let call;
  const realFetch = global.fetch;
  global.fetch = async (url, init = {}) => {
    call = { url: String(url), body: JSON.parse(init.body) };
    return new Response(JSON.stringify({ status: "success" }));
  };
  try {
    assert.equal(await sheets.appendOrderToSheet(order), true);
  } finally {
    global.fetch = realFetch;
    delete process.env.GOOGLE_SHEETS_WEBHOOK_URL_CIV;
  }
  assert.equal(call.url, "https://script.google.com/macros/s/civ/exec");
  // ColiSwift CIV template A→K, in this exact order.
  assert.deepEqual(Object.keys(call.body), [
    "external_id", "product_reference", "customer_name", "customer_phone", "customer_address",
    "price", "country", "quantity", "variant", "variants_sku", "status",
  ]);
  assert.equal(call.body.external_id, "ord-test-1");
  assert.equal(call.body.customer_name, "Awa Koné");
  assert.equal(call.body.quantity, 2);
  assert.equal(Number.isInteger(call.body.price), true);
  assert.equal(call.body.product_reference, "TRA-YLIB");
  assert.equal(call.body.country, "Côte d'Ivoire");
  assert.equal(call.body.variant, "");
  assert.equal(call.body.variants_sku, "");
  assert.equal(call.body.status, "Sent");
});

test("Zambia orders use GOOGLE_SHEETS_WEBHOOK_URL_ZMB with the 8 keys, others unaffected", async () => {
  const env = {
    GOOGLE_SHEETS_WEBHOOK_URL_ZMB: "https://script.google.com/macros/s/zmb/exec",
    GOOGLE_SHEETS_WEBHOOK_URL_CIV: "https://script.google.com/macros/s/civ/exec",
    GOOGLE_SHEETS_WEBHOOK_URL_TZ: "https://script.google.com/macros/s/tz/exec",
  };
  assert.equal(sheets.readWebhookUrl(env, "ZM"), "https://script.google.com/macros/s/zmb/exec");
  assert.equal(sheets.readWebhookUrl(env, "CI"), "https://script.google.com/macros/s/civ/exec");
  assert.equal(sheets.readWebhookUrl(env, "TZ"), "https://script.google.com/macros/s/tz/exec");
  assert.equal(sheets.readWebhookUrl(env, "KE"), null);

  process.env.GOOGLE_SHEETS_WEBHOOK_URL_ZMB = env.GOOGLE_SHEETS_WEBHOOK_URL_ZMB;
  let call;
  const realFetch = global.fetch;
  global.fetch = async (url, init = {}) => {
    call = { url: String(url), body: JSON.parse(init.body) };
    return new Response(JSON.stringify({ status: "success" }));
  };
  try {
    assert.equal(await sheets.appendOrderToSheet({ ...order, country: "ZM", currency: "ZMW" }), true);
  } finally {
    global.fetch = realFetch;
    delete process.env.GOOGLE_SHEETS_WEBHOOK_URL_ZMB;
  }
  assert.equal(call.url, env.GOOGLE_SHEETS_WEBHOOK_URL_ZMB);
  assert.deepEqual(Object.keys(call.body).sort(), [
    "address", "city", "customer_name", "order_id", "phone", "price", "product_sku", "quantity",
  ]);
});

test("Zambia: a script error is retried once with coliswift_sent false", async () => {
  process.env.GOOGLE_SHEETS_WEBHOOK_URL_ZMB = "https://script.google.com/macros/s/zmb/exec";
  const bodies = [];
  const realFetch = global.fetch;
  const realLog = console.log;
  console.log = () => {};
  global.fetch = async (url, init = {}) => {
    bodies.push(JSON.parse(init.body));
    return new Response(JSON.stringify({ status: bodies.length === 1 ? "error" : "success" }));
  };
  let ok;
  try {
    ok = await sheets.appendOrderToSheet({ ...order, country: "ZM", currency: "ZMW" });
  } finally {
    global.fetch = realFetch;
    console.log = realLog;
    delete process.env.GOOGLE_SHEETS_WEBHOOK_URL_ZMB;
  }
  assert.equal(ok, true);
  assert.equal(bodies.length, 2);
  assert.equal("coliswift_sent" in bodies[0], false);
  assert.equal(bodies[1].coliswift_sent, false);
});

test("a failing webhook never throws", async () => {
  process.env.GOOGLE_SHEETS_WEBHOOK_URL = "https://script.google.com/macros/s/abc/exec";
  const realFetch = global.fetch;
  const realError = console.error;
  console.error = () => {};
  global.fetch = async () => new Response("boom", { status: 500 });
  try {
    assert.equal(await sheets.appendOrderToSheet(order), false);
  } finally {
    global.fetch = realFetch;
    console.error = realError;
    delete process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  }
});

test("nothing is sent and nothing throws without configuration", async () => {
  delete process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  const realFetch = global.fetch;
  let called = false;
  global.fetch = async () => {
    called = true;
    return Response.json({});
  };
  try {
    assert.equal(await sheets.appendOrderToSheet(order), false);
  } finally {
    global.fetch = realFetch;
  }
  assert.equal(called, false);
});
