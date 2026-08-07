/*  Stellar — Receipts database (Google Apps Script)
 *  Paste this into the Apps Script editor of the Google Sheet you want to use,
 *  then deploy it as a Web App (see the setup steps your developer gave you).
 *  It creates one tab per month ("August 2026", etc.), writes a color-coded row
 *  for every booking whose deposit was sent, and updates that row when the client
 *  pays in full or when revisions are logged.
 */

// Soft fills per project category (edit to taste)
var CATEGORY_COLORS = {
  "Photography":      "#FDE2E4", // pink
  "Videography":      "#DCE7FF", // blue
  "Video Editing":    "#DCF7E3", // green
  "Graphic Design":   "#FFF1CF", // amber
  "Motion Design":    "#EBE0FF", // purple
  "Website Design":   "#D2F4EE", // teal
  "Content Services": "#FFE3CE", // orange
  "Start Small":      "#ECECEC"  // grey
};

// Payment-status fills
var STATUS_COLORS = {
  "Deposit received": "#FFF0BE", // amber  = 50% deposit in
  "Paid in full":     "#C7EECD", // green  = 100% complete
  "Monthly plan":     "#D9E7FF"  // blue   = retainer / care plan
};

var REV_OVER_COLOR = "#FBD0C6"; // red-ish = paid for extra revisions

var HEADERS = ["Date", "Client", "Category", "Service / Package", "Expenses",
  "Revisions Used", "Free Included", "Extra Revisions", "Extra Revision $",
  "Project Total", "Deposit Paid", "Balance Due", "Status", "Booking ID"];

var ID_COL = HEADERS.length;        // 14
var CAT_COL = 3, EXTRA_COST_COL = 9, STATUS_COL = 13;

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(30000);
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = getMonthSheet(ss, data.month);
    if (data.action === "update") updateRow(sheet, data);
    else appendRow(sheet, data);
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Lets you open the URL in a browser to confirm it's live
function doGet() {
  return json({ ok: true, msg: "Stellar receipts endpoint is live." });
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function getMonthSheet(ss, month) {
  month = month || Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "MMMM yyyy");
  var sh = ss.getSheetByName(month);
  if (sh) return sh;
  sh = ss.insertSheet(month);
  sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS])
    .setFontWeight("bold").setBackground("#1A1240").setFontColor("#FFFFFF");
  sh.setFrozenRows(1);
  var widths = [95, 150, 130, 210, 220, 105, 105, 105, 120, 105, 105, 105, 140, 120];
  for (var i = 0; i < widths.length; i++) sh.setColumnWidth(i + 1, widths[i]);
  sh.hideColumns(ID_COL); // hide the Booking ID helper column
  return sh;
}

function num(n) { return typeof n === "number" ? n : (parseFloat(n) || 0); }

function appendRow(sheet, d) {
  var row = [
    d.date || "", d.name || "", d.category || "", d.service || "", d.expenses || "",
    num(d.revUsed), num(d.freeRev) || 2, num(d.extraRev), num(d.revCost),
    num(d.total), num(d.deposit), num(d.balance),
    d.status || "Deposit received", String(d.id || "")
  ];
  sheet.appendRow(row);
  styleRow(sheet, sheet.getLastRow(), d);
}

function updateRow(sheet, d) {
  var last = sheet.getLastRow();
  if (last >= 2) {
    var ids = sheet.getRange(2, ID_COL, last - 1, 1).getValues();
    for (var i = 0; i < ids.length; i++) {
      if (String(ids[i][0]) === String(d.id)) {
        var r = i + 2;
        sheet.getRange(r, 6).setValue(num(d.revUsed));
        sheet.getRange(r, 8).setValue(num(d.extraRev));
        sheet.getRange(r, 9).setValue(num(d.revCost));
        if (d.status) sheet.getRange(r, STATUS_COL).setValue(d.status);
        styleRow(sheet, r, d);
        return;
      }
    }
  }
  appendRow(sheet, d); // id not found — add it
}

function styleRow(sheet, r, d) {
  sheet.getRange(r, CAT_COL).setBackground(CATEGORY_COLORS[d.category] || "#ECECEC");
  var st = d.isPlan ? "Monthly plan" : (d.status || "Deposit received");
  sheet.getRange(r, STATUS_COL).setValue(st).setBackground(STATUS_COLORS[st] || "#FFFFFF").setFontWeight("bold");
  sheet.getRange(r, EXTRA_COST_COL).setBackground(num(d.revCost) > 0 ? REV_OVER_COLOR : "#FFFFFF");
  sheet.getRange(r, EXTRA_COST_COL).setNumberFormat("$#,##0");
  sheet.getRange(r, 10, 1, 3).setNumberFormat("$#,##0"); // total / deposit / balance
}
