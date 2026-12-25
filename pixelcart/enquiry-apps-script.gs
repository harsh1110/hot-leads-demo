// PixelCart enquiry receiver.
// One-time setup (about 2 minutes, in the browser):
// 1. Open the PixelCart Enquiries sheet:
//    https://docs.google.com/spreadsheets/d/1gx8O7O-vRw7FA4Y6151CBoaxnOUZIjmLlkog5-Qe6cc/edit
// 2. Extensions, then Apps Script. Delete any code there and paste this file.
// 3. Deploy, then New deployment, type: Web app.
//    Execute as: Me. Who has access: Anyone.
// 4. Copy the web app URL and paste it into ENQUIRY_ENDPOINT in
//    pixelcart/src/main.jsx, then push. The site form then stores every
//    enquiry as a new row in the Enquiries tab of the sheet.
function doPost(e) {
  var sheet = SpreadsheetApp.openById('1gx8O7O-vRw7FA4Y6151CBoaxnOUZIjmLlkog5-Qe6cc').getSheetByName('Enquiries');
  var p = e.parameter || {};
  sheet.appendRow([
    new Date(),
    p.name || '',
    p.phone || '',
    p.business || '',
    p.type || '',
    p.need || '',
    p.message || '',
    p.source || 'PixelCart website',
    'New'
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService.createTextOutput('PixelCart enquiry endpoint is live.');
}
