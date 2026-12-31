/**
 * Google Apps Script — New Year 2027 Surprise (Afreen / Dr. Feenu PT)
 *
 * Automatically:
 * 1. Creates (or reuses) a folder in Google Drive: "New Year 2027 - Afreen Answers"
 * 2. Creates (or reuses) a Google Sheet inside that folder: "Afreen 2027 Quiz Responses"
 * 3. Writes quiz answers and updates "5 Jan Manifested" in the same row using Session ID
 *
 * You can download the sheet as Microsoft Excel (.xlsx) anytime from Google Sheets:
 * File -> Download -> Microsoft Excel (.xlsx)
 */

var FOLDER_NAME = 'New Year 2027 - Afreen Answers';
var SHEET_FILE_NAME = 'Afreen 2027 Quiz Responses';
var TAB_NAME = 'Responses';

var HEADERS = [
  'Timestamp (IST)',
  'Session ID',
  'Name',
  'Nickname',
  'Event',
  'Q1 - Conversations',
  'Q2 - 5 Jan Meeting',
  'Q3 - 2027 Goal',
  'Q3 - Custom Goal Text',
  'Q4 - Want More Of',
  'Q5 - Make 5 Jan Happen?',
  '5 Jan Button Clicked',
];

function sanitizeCell(value) {
  if (value === null || value === undefined) return '';
  var str = String(value).trim();
  // Prevent accidental spreadsheet formula execution
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function getOrCreateFolder() {
  var folders = DriveApp.getFoldersByName(FOLDER_NAME);
  if (folders.hasNext()) {
    return folders.next();
  }
  return DriveApp.createFolder(FOLDER_NAME);
}

function getOrCreateSheet() {
  var folder = getOrCreateFolder();
  var files = folder.getFilesByName(SHEET_FILE_NAME);
  var spreadsheet;

  if (files.hasNext()) {
    spreadsheet = SpreadsheetApp.open(files.next());
  } else {
    spreadsheet = SpreadsheetApp.create(SHEET_FILE_NAME);
    var file = DriveApp.getFileById(spreadsheet.getId());
    file.moveTo(folder);
  }

  var sheet = spreadsheet.getSheetByName(TAB_NAME);
  if (!sheet) {
    sheet = spreadsheet.getSheets()[0];
    sheet.setName(TAB_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#e9d5ff');
    headerRange.setFontColor('#2b194c');
    sheet.setFrozenRows(1);
    sheet.setColumnWidths(1, 1, 165);
    sheet.setColumnWidths(2, 1, 150);
    sheet.setColumnWidths(6, 6, 220);
    sheet.setColumnWidths(12, 1, 150);
  }

  return sheet;
}

function formatIST(date) {
  return Utilities.formatDate(date, 'Asia/Kolkata', 'dd MMM yyyy, hh:mm:ss a');
}

function findRowBySessionId(sheet, sessionId) {
  if (!sessionId || sheet.getLastRow() < 2) return -1;
  var values = sheet.getRange(2, 2, sheet.getLastRow() - 1, 1).getValues();
  for (var i = values.length - 1; i >= 0; i--) {
    if (String(values[i][0]) === String(sessionId)) {
      return i + 2;
    }
  }
  return -1;
}

function doGet() {
  return ContentService.createTextOutput(
    'New Year 2027 Surprise webhook is live and ready!'
  ).setMimeType(ContentService.MimeType.TEXT);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    var raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var data = JSON.parse(raw);
    var sheet = getOrCreateSheet();

    var timestamp = formatIST(new Date());
    var sessionId = sanitizeCell(data.sessionId || 'session-' + Date.now());
    var name = sanitizeCell(data.name || 'Afreen');
    var nickname = sanitizeCell(data.nickname || 'Dr. Feenu PT');
    var event = sanitizeCell(data.event || 'quiz_completed');
    var answers = data.answers || {};

    var formatAns = function (qKey) {
      var ans = answers[qKey];
      if (!ans) return '';
      return sanitizeCell(ans.optionId + '. ' + ans.label);
    };

    var q3Custom =
      answers['3'] && answers['3'].customText
        ? sanitizeCell(answers['3'].customText)
        : '';

    var manifestedText = data.manifestedDate ? 'YES - Manifested ✨' : 'Not yet';

    var existingRow = findRowBySessionId(sheet, sessionId);

    if (existingRow !== -1) {
      // Update the existing row so each run stays on one clean row
      sheet.getRange(existingRow, 1).setValue(timestamp);
      sheet.getRange(existingRow, 5).setValue(event);
      if (Object.keys(answers).length > 0) {
        sheet.getRange(existingRow, 6, 1, 6).setValues([[
          formatAns('1'),
          formatAns('2'),
          formatAns('3'),
          q3Custom,
          formatAns('4'),
          formatAns('5'),
        ]]);
      }
      if (data.manifestedDate) {
        sheet.getRange(existingRow, 12).setValue(manifestedText);
      }
    } else {
      sheet.appendRow([
        timestamp,
        sessionId,
        name,
        nickname,
        event,
        formatAns('1'),
        formatAns('2'),
        formatAns('3'),
        q3Custom,
        formatAns('4'),
        formatAns('5'),
        manifestedText,
      ]);
    }

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

/**
 * Optional: Run this function ONCE inside the Apps Script editor
 * to grant Google Drive & Sheets permissions and create the folder + sheet right away!
 */
function setupDriveFolderNow() {
  var sheet = getOrCreateSheet();
  Logger.log('Created/verified folder "' + FOLDER_NAME + '" and sheet: ' + sheet.getParent().getUrl());
}
