/**
 * Cargolf TANZANIA orders -> "upload_orders_template TZ" sheet (Apps Script Web App).
 *
 * Open the Tanzania sheet > Extensions > Apps Script, paste this, then
 * Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 * Put the /exec URL in GOOGLE_SHEETS_WEBHOOK_URL_TZ (Vercel, Production).
 *
 * Only Tanzania orders are accepted; any other country is ignored.
 * Columns of the "orders" tab: Order ID (always empty), Product Skus (always "SAC 2 9603"),
 * Customer name, Phone number, City, Address, quantities (number only), Total prices, Store.
 */

var TAB = "orders";
var TZ_SKU = "SAC 2 9603"; // Product Skus: same SKU on every Tanzania order
var HEADERS = ["Order ID", "Product Skus", "Customer name", "Phone number", "City",
               "Address", "quantities", "Total prices", "Store"];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var data = JSON.parse(e.postData.contents);
    if (String(data.country).toUpperCase() !== "TZ") {
      return json_({ status: "ignored", message: "Tanzania orders only" });
    }
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(TAB) || ss.insertSheet(TAB);
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
    var lastRow = sheet.getLastRow() + 1;
    // Phone column as plain text so the leading + / zeros survive.
    sheet.getRange(lastRow, 4).setNumberFormat("@");
    var safe = function (v) {
      return typeof v === "string" && /^[=+\-@]/.test(v) && v !== data.phone ? "'" + v : v;
    };
    sheet.getRange(lastRow, 1, 1, HEADERS.length).setValues([[
      "", // Order ID: left empty
      TZ_SKU,
      safe(data.customerName || ""),
      data.phone || "",
      safe(data.city || ""),
      safe(data.address || ""),
      Number(data.quantity) || "",
      data.totalPrice || "",
      data.store || "cargolf.net"
    ]]);
    return json_({ status: "success" });
  } catch (err) {
    return json_({ status: "error", message: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function doGet() {
  return json_({ status: "success", message: "Cargolf Tanzania orders webhook is running" });
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
