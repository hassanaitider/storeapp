/**
 * Cargolf orders -> Google Sheet (Apps Script Web App).
 *
 * Paste in the spreadsheet: Extensions > Apps Script. Deploy > New deployment >
 * Web app, Execute as: Me, Who has access: Anyone. Copy the /exec URL into
 * GOOGLE_SHEETS_WEBHOOK_URL.
 *
 * Each order goes to its country tab ("SN - Senegal"...) and to "All orders".
 * Without a country it goes to "Orders". Tabs and headers are created on demand.
 */

var DEFAULT_TAB = "Orders";
var ALL_TAB = "All orders";
var HEADERS = [
  "Timestamp", "Order ID", "Country", "Product Name", "Quantity / Bundle",
  "Total Price", "Currency", "Customer Name", "Phone Number", "City", "Full Address"
];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var data = JSON.parse(e.postData.contents);
    var row = [
      data.timestamp || new Date().toISOString(),
      data.orderId || "",
      data.countryName || data.country || "",
      data.productName || "",
      data.quantity || "",
      data.totalPrice || "",
      data.currency || "",
      data.customerName || "",
      data.phone || "",
      data.city || "",
      data.address || ""
    ];
    // Stop spreadsheet formulas typed by customers (=, +, -, @) from running.
    row = row.map(function (v) {
      return typeof v === "string" && /^[=+\-@]/.test(v) ? "'" + v : v;
    });
    var hasCountry = !!(data.tab || data.country);
    appendTo_(hasCountry ? (data.tab || data.country) : DEFAULT_TAB, row);
    if (hasCountry) appendTo_(data.allOrdersTab || ALL_TAB, row);
    return json_({ status: "success" });
  } catch (err) {
    return json_({ status: "error", message: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

// Open the /exec URL in a browser to check the deployment.
function doGet() {
  return json_({ status: "success", message: "Cargolf orders webhook is running" });
}

function appendTo_(name, row) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(name) || ss.insertSheet(String(name).slice(0, 100));
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  sheet.appendRow(row);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
