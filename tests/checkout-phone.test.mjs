import assert from "node:assert/strict";
import test from "node:test";
import { isValidCheckoutPhone } from "../src/lib/checkout-phone.ts";

test("only Morocco enforces a ten-digit phone number", () => {
  assert.equal(isValidCheckoutPhone("0612345678", "MA"), true);
  assert.equal(isValidCheckoutPhone("061234567", "MA"), false);
  assert.equal(isValidCheckoutPhone("06123456789", "MA"), false);

  for (const country of [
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
    "MX",
    "SA",
  ]) {
    assert.equal(isValidCheckoutPhone("0712345678", country), true, country);
    assert.equal(isValidCheckoutPhone("+254 712 345 678", country), true, country);
    assert.equal(isValidCheckoutPhone("123", country), true, country);
    assert.equal(isValidCheckoutPhone("  ", country), false, country);
  }
});
