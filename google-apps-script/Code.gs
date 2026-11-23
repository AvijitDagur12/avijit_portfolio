
/**
 * Portfolio Contact Form - Google Apps Script Backend
 */

var SPREADSHEET_ID = "1N5473imE9RsRTpa5WJReIr61sIQTaq1BLwaKZlGodAs";

function doPost(e) {
  var lock = LockService.getScriptLock();
  var lockAcquired = false;

  try {
    lock.waitLock(30000);
    lockAcquired = true;

    // Open the spreadsheet directly by its ID
    var spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    var sheet = spreadsheet.getSheets()[0];

    // Create headers if the sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Timestamp",
        "Full Name",
        "Email Address",
        "Message"
      ]);

      sheet.getRange(1, 1, 1, 4)
        .setFontWeight("bold")
        .setBackground("#111827")
        .setFontColor("#FFFFFF");

      sheet.setFrozenRows(1);
    }

    // Read the submitted data
    var payload = {};

    if (e && e.postData && e.postData.contents) {
      try {
        payload = JSON.parse(e.postData.contents);
      } catch (parseError) {
        payload = e.parameter || {};
      }
    } else if (e && e.parameter) {
      payload = e.parameter;
    }

    var fullName = String(
      payload.fullName || payload.name || ""
    ).trim();

    var email = String(payload.email || "").trim();
    var message = String(payload.message || "").trim();

    // Validate required fields
    if (!fullName || !email || !message) {
      return jsonResponse({
        result: "error",
        error: "Name, email, and message are required."
      });
    }

    // Validate field lengths
    if (
      fullName.length > 100 ||
      email.length > 254 ||
      message.length > 5000
    ) {
      return jsonResponse({
        result: "error",
        error: "One or more fields exceed the allowed length."
      });
    }

    // Validate email
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return jsonResponse({
        result: "error",
        error: "Please enter a valid email address."
      });
    }

    // Prevent submitted text from being treated as spreadsheet formulas
    function safeCell(value) {
      return /^[=+\-@]/.test(value) ? "'" + value : value;
    }

    var timestamp = Utilities.formatDate(
      new Date(),
      Session.getScriptTimeZone(),
      "yyyy-MM-dd HH:mm:ss"
    );

    // Save the inquiry
    sheet.appendRow([
      timestamp,
      safeCell(fullName),
      safeCell(email),
      safeCell(message)
    ]);

    var lastRow = sheet.getLastRow();

    sheet.getRange(lastRow, 1, 1, 4)
      .setVerticalAlignment("top")
      .setWrap(true);

    return jsonResponse({
      result: "success",
      message: "Message saved successfully."
    });

  } catch (error) {
    console.error(error);

    return jsonResponse({
      result: "error",
      error: "Unable to save the message. Please try again."
    });

  } finally {
    if (lockAcquired) {
      lock.releaseLock();
    }
  }
}

function doGet() {
  return jsonResponse({
    status: "online",
    service: "Portfolio Contact Form API"
  });
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
