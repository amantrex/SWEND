// =================== CONFIGURATION ===================
const UNSUBSCRIBE_SHEET_NAME = 'Unsubscribes';
const DAILY_LIMIT = 100;
const STATUS_COLUMN_NAME = 'Status';
const NOTIFICATION_EMAIL = 'info@swapglobalventures.com';

// --- Column Name Mapping ---
const REQUIRED_COLUMNS = {
  companyName: "Company Name",
  name: "Name",
  emailAddress: "Email"
};
const OPTIONAL_COLUMNS = {
  address: "Address",
  city: "City",
  state: "State",
  zip: "Zip"
};
// =====================================================

// --- GetEmailBody Function ---
function getEmailBody(name, companyName, address, city, state, zip, unsubscribeLink, currentDate) {
  name = name || 'Dear Client';
  companyName = companyName || '';
  address = address || '';
  city = city || '';
  state = state || '';
  zip = zip || '';
  
  const companyProfileLink = "https://drive.google.com/file/d/1SG1F3v-aGssgPFki0Z9ODJDhsEb02nIo/view?usp=drive_link";
  
  const emailBody = `
  <div style="font-family: Arial, sans-serif; font-size: 14px; color: #333;">
    <p style="text-align: center;"><img src="https://drive.google.com/uc?id=1Fcbl8hIAw-59Ytfdz9MZtYh6V9MNcxN8" alt="Company Logo" style="max-width: 200px; margin: 0 auto;"></p>
    <p>${companyName}<br>${address}<br>${city}, ${state} ${zip}</p>
    <p>${currentDate}</p>
    <p>Dear ${name},</p>
    <p>Through this letter, our company SWAP Global Ventures extends its warmest greetings and presents their portfolio.</p>
    <p>We are an established company in India, successfully providing offshore outsourcing services to many companies in the USA and India. We specialize in <strong>end-to-end Fed/SLEd bidding</strong> process, and targeting the most appropriate bids for your business. With a 10 percent bid-winning rate, we have been satisfying our clients for over a decade now.</p>
    <ul style="list-style-type: disc; padding-left: 20px;">
      <li>Cost-effective, as the laborious work of searching for appropriate bids can be completed in <strong>1/3rd the costs</strong></li>
      <li>Benefit out of our time zone, as <strong>India is 10.5 hours ahead of EST</strong> which implies that as soon as the bids are released, we’d able to process it and send them to you before your day begins</li>
      <li>Access to highly trained and <strong>skilled professionals 24/7</strong> with expertise in range of applications like <strong>QuickBooks, Magento, Zoho</strong>, among others</li>
      <li>We can help you <strong>double up your orders</strong> by targeting <strong>lead notification subscriptions of appropriate Fed/SLEd bid</strong> opportunities and reduce the pressure on your everyday working</li>
      <li>We have credible experience for <strong>GSA Schedule management, NASA SEWP TR & QR, proposal writing, bid pricing, and accounting</strong></li>
      <li>We offer services for <strong>partnering with SDVOSB and HubZone</strong> certified companies, along with <strong>lending licenses of major IT/networking corporations</strong></li>
      <li>Additionally, we provide <strong>database creation, digital marketing, website designing & development</strong> services</li>
      <li>We are an ideal offshore outsourcing partner capable of providing skilled <strong>English-speaking resources</strong> in the multiples of 10 for <strong>as low as $500</strong> and take care of all your repetitive back-office work and much more</li>
      <li>Maintenance of <strong>confidentiality</strong></li>
    </ul>
    <p>We would like to apply to your company to let us assist you in targeting bids that suit your business type. To help you understand our working better, we would like to <strong>offer you our services for free with a trial period of 1 week</strong>.</p>
    <p>For more information, please refer to the company profile available at the link below:</p>
    <p><a href="${companyProfileLink}" style="color: #1a73e8; text-decoration: none;">View Company Profile</a></p>
    <p>We would be happy to serve you and answer all your questions.</p>
    <br><p>Sincerely,</p>
    <table border="0" cellpadding="0" cellspacing="0" style="border-collapse: collapse; font-family: Arial, sans-serif;">
      <tr>
        <td style="vertical-align: middle; padding-right: 20px;"><img src="https://ci3.googleusercontent.com/proxy/CUyLCjpmsC8CxQxtYuUp78thkr87PkujuAgd-K-kmsLMhNQ2p8PEgM5y2n-v9MQ0zNwKH1loEtCH5cL7Tnf7PS-IoLNGOy6_Ur_-6zZyvRHzzfpeB_e0hnLMQj4krTRimujQ2TojkzuKcQMx08LaxVZjII5gwRxHB1CjdnhN3KMKDjZiaLcQcAhg3cTmfXrN4C-4VR9PprHLvQmgnA=s0-d-e1-ft#https://docs.google.com/uc?export=download&id=1R9bhBFpbfHEpmSLKjSlYx-O7yCVk6yZL&revid=0Bxs8edngfdrhQ1RhR0dNZmZoL0krN0grUVhaZXRtbzBJU0JzPQ" alt="SWAP Global Ventures" style="width: 150px;"></td>
        <td style="vertical-align: middle; border-left: 1px solid #cccccc; padding-left: 20px; font-size: 13px; color: #333;">
          <p style="margin: 0; font-weight: bold; color: #666666; font-size: 16px;">Rashi Surana</p>
          <p style="margin: 0; color: #666666;">Chief Marketing Officer</p>
          <p style="margin: 0; color: #666666;">Nagpur, India</p>
          <p style="margin: 0; color: #666666;">USA: +1 442 222 1304 | IN: +91 97655 56959</p>
          <p style="margin: 0;"><a href="mailto:rashi@swapglobalventures.com" style="color: #007bff; text-decoration: none;">rashi@swapglobalventures.com</a></p>
          <p style="margin: 0;"><a href="http://swapglobalventures.com" style="color: #007bff; text-decoration: none;">swapglobalventures.com</a></p>
          <p style="margin: 0;">
            <a href="https://www.linkedin.com/company/swap-global-ventures/" style="text-decoration: none;"><img src="https://drive.google.com/uc?id=19iLmz-hTotbHgv2nhTRi7e3Ezl7Ra8uN" alt="LinkedIn" style="width:24px; height:24px; vertical-align: middle;"></a>
            <a href="https://x.com/Outsource2SWAP" style="text-decoration: none;"><img src="https://drive.google.com/uc?id=1C1zhKnXzXUMN2TkV3_QCAkMAiLjMXC_S" alt="X" style="width:24px; height:24px; vertical-align: middle;"></a>
            <a href="https://www.facebook.com/swapglobalventures" style="text-decoration: none;"><img src="https://drive.google.com/uc?id=1K_R0BHG4s9axdruCmVmIZDzWFtJxxWrB" alt="Facebook" style="width:24px; height:24px; vertical-align: middle;"></a>
          </p>
        </td>
      </tr>
    </table><br><br><br><br><br><br><br><br>
    <img src="https://lh3.googleusercontent.com/d/1sdlEirg2D_j7AXsbyDhBAF13k2nDc7Jm" alt="leaf" style="vertical-align: middle; margin-right: 5px;">
    <hr style="border: 0; border-top: 1px solid #dddddd; margin: 15px 0;">
    <p style="font-size: 10px; color: #888888; text-align: left; word-wrap: break-word; white-space: pre-wrap;">Disclaimer : This e-mail is confidential and may also contain privileged information. If you are not the intended recipient, please notify the sender immediately, delete it from your system and do not copy. Disseminating, distributing or disclosing any information contained therein in any manner is strictly prohibited and actionable in law.</p>
    <p style="font-size: 10px; color: #888888; text-align: left;">SWAP Global Ventures Private Limited, 1st Floor, VCA Complex, Civil Lines, Nagpur-01, India | <a href="http://www.swapglobalventures.com/kpo_division/" style="color: #888888;">www.swapglobalventures.com/kpo_division/</a></p>
    <br>
    <p style="font-size: 10px; color: #888888;">If you no longer wish to receive these emails, you can <a href="${unsubscribeLink}" style="color: #888888;">unsubscribe here</a>.</p>
  </div>
  `;
  return emailBody;
}

// --- Unsubscribe handler ---
const SCRIPT_PROPS = PropertiesService.getScriptProperties();
function doGet(e) {
  try {
    const emailToUnsubscribe = e.parameter.email;
    if (!emailToUnsubscribe) return HtmlService.createHtmlOutput("Unsubscribe failed: No email address provided.");

    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    let unsubSheet = spreadsheet.getSheetByName(UNSUBSCRIBE_SHEET_NAME);
    if (!unsubSheet) {
      unsubSheet = spreadsheet.insertSheet(UNSUBSCRIBE_SHEET_NAME);
      unsubSheet.appendRow(["Email", "Date"]);
    }
    unsubSheet.appendRow([emailToUnsubscribe, new Date()]);

    // Search all sheets for the email and update status
    const allSheets = spreadsheet.getSheets();
    allSheets.forEach(sheet => {
      if (sheet.getName() !== UNSUBSCRIBE_SHEET_NAME) {
        try {
          const columnMap = createColumnMap(sheet);
          if (columnMap.emailAddress === undefined) return; // Skip sheets without an email column

          const statusColumn = getOrCreateStatusColumn(sheet);
          const emailColumn = columnMap.emailAddress + 1;
          const emailData = sheet.getRange(2, emailColumn, sheet.getLastRow() - 1, 1).getValues().flat();
          
          const rowIndex = emailData.findIndex(email => email.toString().trim() === emailToUnsubscribe);

          if (rowIndex !== -1) {
            sheet.getRange(rowIndex + 2, statusColumn).setValue("Unsubscribed");
            Logger.log(`Marked ${emailToUnsubscribe} as Unsubscribed in sheet: ${sheet.getName()}`);
          }
        } catch (err) {
          // This will catch errors from createColumnMap if a required column is missing, effectively skipping the sheet.
          Logger.log(`Could not process sheet "${sheet.getName()}" for unsubscribe update: ${err.message}`);
        }
      }
    });

    const confirmationPage = `<html><body style="font-family: sans-serif; text-align: center; padding-top: 50px;"><h2>Unsubscribe Successful</h2><p>The email address <strong>${emailToUnsubscribe}</strong> has been removed from our mailing list.</p></body></html>`;
    return HtmlService.createHtmlOutput(confirmationPage);
  } catch (error) { 
    Logger.log(`CRITICAL ERROR in doGet: ${error.stack}`);
    return HtmlService.createHtmlOutput("An error occurred during the unsubscribe process. Please try again later.");
  }
}

// --- Pre-flight Check ---
function runPreFlightCheck() {
  const checks = [];
  let allChecksPassed = true;

  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];

    // Check for required columns
    for (const key in REQUIRED_COLUMNS) {
      const colName = REQUIRED_COLUMNS[key];
      if (headers.indexOf(colName) === -1) {
        checks.push({ status: 'error', message: `Required: "${colName}" not found.` });
        allChecksPassed = false;
      } else {
        checks.push({ status: 'success', message: `Column "${colName}" found.` });
      }
    }

    // Check for optional columns
    for (const key in OPTIONAL_COLUMNS) {
      const colName = OPTIONAL_COLUMNS[key];
      if (headers.indexOf(colName) === -1) {
        checks.push({ status: 'info', message: `Optional: "${colName}" not found.` });
      } else {
        checks.push({ status: 'success', message: `Column "${colName}" found.` });
      }
    }

    const unsubSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(UNSUBSCRIBE_SHEET_NAME);
    if (!unsubSheet) {
      checks.push({ status: 'info', message: `"${UNSUBSCRIBE_SHEET_NAME}" sheet will be created.` });
    } else {
      checks.push({ status: 'success', message: `Sheet "${UNSUBSCRIBE_SHEET_NAME}" found.` });
    }

  } catch (e) {
    checks.push({ status: 'error', message: `An unexpected error occurred: ${e.message}` });
    allChecksPassed = false;
  }

  return { checks, allChecksPassed };
}

// --- Campaign Progress Functions ---
function startCampaign(batchSize, delayInMinutes) {
  const scriptProperties = PropertiesService.getScriptProperties();
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const sheetId = sheet.getSheetId().toString();

  if (sheet.getLastRow() < 2) {
    SpreadsheetApp.getUi().alert("The sheet has no data to process. Please add contact rows below the header.");
    return;
  }

  const statusColumn = getOrCreateStatusColumn(sheet);
  const statusColData = sheet.getRange(2, statusColumn, sheet.getLastRow() - 1, 1).getValues().flat();
  const totalToSend = statusColData.filter(s => !s).length;

  if (totalToSend === 0) {
    SpreadsheetApp.getUi().alert("No new emails to send. All contacts in the sheet have already been processed. Reset the process to send again.");
    return;
  }

  scriptProperties.setProperties({
    'batchSize': batchSize,
    'delayInMinutes': delayInMinutes,
    'totalCampaignEmails': totalToSend,
    'sentCampaignEmails': 0,
    'campaignSheetId': sheetId
  });

  sendThrottledEmails();
}

function getCampaignProgress() {
  const scriptProperties = PropertiesService.getScriptProperties();
  const total = parseInt(scriptProperties.getProperty('totalCampaignEmails') || '0', 10);
  const sent = parseInt(scriptProperties.getProperty('sentCampaignEmails') || '0', 10);
  return { total, sent };
}

// --- Main Function ---
function sendThrottledEmails() {
  try {
    deleteTriggers();
    const scriptProperties = PropertiesService.getScriptProperties();
    const properties = scriptProperties.getProperties();
    const batchSize = parseInt(properties.batchSize, 10);
    const delayInMinutes = parseInt(properties.delayInMinutes, 10);
    const campaignSheetId = properties.campaignSheetId;

    if (isNaN(batchSize) || isNaN(delayInMinutes)) {
      Logger.log("Error: Could not retrieve campaign settings. Stopping.");
      return;
    }

    if (!campaignSheetId) {
      Logger.log("Error: Campaign sheet ID not found. Stopping campaign.");
      return;
    }

    const webAppUrl = scriptProperties.getProperty('webAppUrl');
    if (!webAppUrl) { 
      Logger.log('ERROR: Web App not deployed. Please follow instructions.'); 
      return; 
    }
    
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = getSheetById(spreadsheet, campaignSheetId);

    if (!sheet) {
      Logger.log("Error: Campaign sheet not found. It may have been deleted. Stopping campaign.");
      resetDailyProcess();
      return;
    }

    if (sheet.getLastRow() < 2) {
      Logger.log("Sheet has no data, stopping campaign.");
      return;
    }

    const columnMap = createColumnMap(sheet);
    if (columnMap.emailAddress === undefined || columnMap.companyName === undefined || columnMap.name === undefined) {
      Logger.log("Error: Missing one or more required columns (Email, Company Name, Name). Please validate the sheet. Stopping campaign.");
      return;
    }

    const statusColumn = getOrCreateStatusColumn(sheet);
    let unsubSheet = spreadsheet.getSheetByName(UNSUBSCRIBE_SHEET_NAME);
    if (!unsubSheet) {
        unsubSheet = spreadsheet.insertSheet(UNSUBSCRIBE_SHEET_NAME).appendRow(["Email", "Date"]);
    }

    const totalSentToday = parseInt(scriptProperties.getProperty('totalSentToday') || '0');
    if (totalSentToday >= DAILY_LIMIT) {
      Logger.log('Daily email limit reached. Stopping.');
      return;
    }

    const dataRange = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn());
    const data = dataRange.getValues();
    const statusColData = sheet.getRange(2, statusColumn, sheet.getLastRow() - 1, 1).getValues().flat();
    
    let unsubscribeSet = new Set();
    if (unsubSheet.getLastRow() > 1) { 
      unsubscribeSet = new Set(unsubSheet.getRange(2, 1, unsubSheet.getLastRow() - 1, 1).getValues().flat().map(e => e.toString().trim().toLowerCase()));
    }

    let emailsSentInThisBatch = 0;
    let allContactsProcessed = true;

    for (let i = 0; i < data.length; i++) {
      const currentRow = i + 2;
      const emailSentStatus = statusColData[i];
      
      if (!emailSentStatus) {
        allContactsProcessed = false;
        if (emailsSentInThisBatch >= batchSize || (totalSentToday + emailsSentInThisBatch) >= DAILY_LIMIT) {
          break;
        }

        const row = data[i];
        const emailAddress = row[columnMap.emailAddress] ? row[columnMap.emailAddress].toString().trim() : '';
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        if (emailAddress && emailRegex.test(emailAddress) && !unsubscribeSet.has(emailAddress.toLowerCase())) {
          const companyName = row[columnMap.companyName] || '';
          const address = columnMap.address !== undefined ? row[columnMap.address] || '' : '';
          const city = columnMap.city !== undefined ? row[columnMap.city] || '' : '';
          const state = columnMap.state !== undefined ? row[columnMap.state] || '' : '';
          const zip = columnMap.zip !== undefined ? row[columnMap.zip] || '' : '';
          const name = row[columnMap.name] || '';
          const subject = "Outsourcing your bidding process";
          const unsubscribeLink = `${webAppUrl}?email=${encodeURIComponent(emailAddress)}`;
          const formattedDate = Utilities.formatDate(new Date(), spreadsheet.getSpreadsheetTimeZone(), "MMMM dd, yyyy");
          const htmlBody = getEmailBody(name, companyName, address, city, state, zip, unsubscribeLink, formattedDate);
          
          try {
            GmailApp.sendEmail(emailAddress, subject, "", { htmlBody: htmlBody, name: 'SWAP Global Ventures', from: "info@swapglobalventures.com", replyTo: 'info@swapglobalventures.com' });
            const sentTimestamp = `Sent at ${Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss')}`;
            sheet.getRange(currentRow, statusColumn).setValue(sentTimestamp);
            Logger.log(`SUCCESS: Email sent to ${emailAddress}`);
            const newSentCount = parseInt(scriptProperties.getProperty('sentCampaignEmails') || '0', 10) + 1;
            scriptProperties.setProperty('sentCampaignEmails', newSentCount.toString());
            emailsSentInThisBatch++;
            Utilities.sleep(100);
          } catch (e) {
            const errorMsg = `ERROR: ${e.toString()}`;
            sheet.getRange(currentRow, statusColumn).setValue(errorMsg);
            Logger.log(`ERROR sending email to ${emailAddress}: ${e.toString()}`);
          }
        }
      }
    }

    const newTotalSent = totalSentToday + emailsSentInThisBatch;
    scriptProperties.setProperty('totalSentToday', newTotalSent.toString());
    Logger.log(`--- Batch Finished. Sent ${emailsSentInThisBatch} emails. Total today: ${newTotalSent}. ---`);

    if (!allContactsProcessed && newTotalSent < DAILY_LIMIT) {
      ScriptApp.newTrigger('sendThrottledEmails').timeBased().after(delayInMinutes * 60 * 1000).create();
      Logger.log(`Scheduled next batch in ${delayInMinutes} minutes.`);
    } else if (allContactsProcessed) {
      sendCompletionEmail();
      Logger.log('Campaign complete. All contacts processed.');
    } else {
      Logger.log('Daily limit reached. Will resume tomorrow if needed.');
    }

  } catch (error) { 
    Logger.log(`CRITICAL ERROR in sendThrottledEmails: ${error.stack}`);
    SpreadsheetApp.getUi().alert(`An error occurred: ${error.message}`);
  }
}

// --- Preview Function ---
function getPreviewEmail() {
  try {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = spreadsheet.getActiveSheet();
    const columnMap = createColumnMap(sheet);
    const statusColumn = getOrCreateStatusColumn(sheet);
    const dataRange = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn());
    const data = dataRange.getValues();
    const statusColData = sheet.getRange(2, statusColumn, sheet.getLastRow() - 1, 1).getValues().flat();

    let previewRow = -1;
    for (let i = 0; i < data.length; i++) {
      if (!statusColData[i]) { // Find first unsent row
        previewRow = i;
        break;
      }
    }

    if (previewRow === -1) {
      return { error: "No unsent contacts found to generate a preview." };
    }

    const row = data[previewRow];
    const emailAddress = row[columnMap.emailAddress] ? row[columnMap.emailAddress].toString().trim() : '';
    if (!emailAddress) {
      return { error: "The first unsent contact has no email address." };
    }

    const companyName = row[columnMap.companyName] || '[Company Name]';
    const address = columnMap.address !== undefined ? row[columnMap.address] || '[Address]' : '';
    const city = columnMap.city !== undefined ? row[columnMap.city] || '[City]' : '';
    const state = columnMap.state !== undefined ? row[columnMap.state] || '[State]' : '';
    const zip = columnMap.zip !== undefined ? row[columnMap.zip] || '[Zip]' : '';
    const name = row[columnMap.name] || '[Name]';
    const subject = "Outsourcing your bidding process";
    const webAppUrl = PropertiesService.getScriptProperties().getProperty('webAppUrl') || "#";
    const unsubscribeLink = `${webAppUrl}?email=${encodeURIComponent(emailAddress)}`;
    const formattedDate = Utilities.formatDate(new Date(), spreadsheet.getSpreadsheetTimeZone(), "MMMM dd, yyyy");
    const body = getEmailBody(name, companyName, address, city, state, zip, unsubscribeLink, formattedDate);

    return { subject, body };

  } catch (e) {
    Logger.log(`ERROR in getPreviewEmail: ${e.stack}`);
    return { error: e.message };
  }
}

// --- Helper Functions ---
function getSheetById(spreadsheet, sheetId) {
  const sheets = spreadsheet.getSheets();
  for (let i = 0; i < sheets.length; i++) {
    if (sheets[i].getSheetId() == sheetId) {
      return sheets[i];
    }
  }
  return null;
}

function createColumnMap(sheet) {
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  const columnMap = {};
  const allColumns = {...REQUIRED_COLUMNS, ...OPTIONAL_COLUMNS};
  for (const key in allColumns) {
    const colIndex = headers.indexOf(allColumns[key]);
    if (colIndex !== -1) columnMap[key] = colIndex;
  }
  return columnMap;
}

function getOrCreateStatusColumn(sheet) {
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  let statusCol = headers.indexOf(STATUS_COLUMN_NAME) + 1;
  if (statusCol === 0) {
    statusCol = sheet.getLastColumn() + 1;
    sheet.getRange(1, statusCol).setValue(STATUS_COLUMN_NAME);
  }
  return statusCol;
}

function sendCompletionEmail(){
  const scriptProperties = PropertiesService.getScriptProperties();
  const completionSent = scriptProperties.getProperty('completionEmailSent');
  if (completionSent !== 'true') {
    const subject = "Email campaign completed";
    const body = "All emails were sent from this list. Please run SWAP Send on a fresh sheet of contacts for your email marketing campaign.";
    GmailApp.sendEmail(NOTIFICATION_EMAIL, subject, body);
    scriptProperties.setProperty('completionEmailSent', 'true');
    Logger.log('Campaign completion email sent.');
  }
}

function resetDailyProcess() { 
  try { 
    deleteTriggers(); 
    const scriptProperties = PropertiesService.getScriptProperties();
    scriptProperties.deleteProperty('totalSentToday'); 
    scriptProperties.deleteProperty('completionEmailSent');
    scriptProperties.deleteProperty('batchSize');
    scriptProperties.deleteProperty('delayInMinutes');
    scriptProperties.deleteProperty('totalCampaignEmails');
    scriptProperties.deleteProperty('sentCampaignEmails');
    scriptProperties.deleteProperty('campaignSheetId');
    Logger.log('Campaign paused or reset.'); 
  } catch (error) { 
    Logger.log(`ERROR in resetDailyProcess: ${error.toString()}`); 
  } 
}

function deleteTriggers() { 
  try { 
    const allTriggers = ScriptApp.getProjectTriggers(); 
    for (const trigger of allTriggers) {
      if (trigger.getHandlerFunction() === 'sendThrottledEmails') { 
        ScriptApp.deleteTrigger(trigger); 
      }
    } 
  } catch (error) { 
    Logger.log(`ERROR deleting triggers: ${error.toString()}`); 
  } 
}

function showUnsubscribeSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let unsubSheet = spreadsheet.getSheetByName(UNSUBSCRIBE_SHEET_NAME);
  if (!unsubSheet) {
    unsubSheet = spreadsheet.insertSheet(UNSUBSCRIBE_SHEET_NAME);
    unsubSheet.appendRow(["Email", "Date"]);
  }
  spreadsheet.setActiveSheet(unsubSheet);
}

function onOpen() {
  SpreadsheetApp.getUi()
      .createMenu('SWAP Send')
      .addItem('Open SWAP Send', 'showDialog')
      .addToUi();
}

function showDialog() {
  const html = HtmlService.createHtmlOutputFromFile('sidebar')
      .setWidth(400)
      .setHeight(600);
  SpreadsheetApp.getUi().showModalDialog(html, 'SWAP Send');
}

function sendTestEmail() {
  try {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = spreadsheet.getActiveSheet();
    const columnMap = createColumnMap(sheet);
    const testEmail = "aj.amanjain1993@gmail.com";
    const subject = "Test: Outsourcing your bidding process";
    const webAppUrl = PropertiesService.getScriptProperties().getProperty('webAppUrl');
    if (!webAppUrl) { SpreadsheetApp.getUi().alert("Please deploy the web app first and set the URL."); return; }
    const unsubscribeLink = `${webAppUrl}?email=${encodeURIComponent(testEmail)}`;
    const currentDate = Utilities.formatDate(new Date(), spreadsheet.getSpreadsheetTimeZone(), "MMMM dd, yyyy");
    const htmlBody = getEmailBody("Test User", "Test Company", "123 Test St", "Test City", "TS", "12345", unsubscribeLink, currentDate);
    GmailApp.sendEmail(testEmail, subject, "", { htmlBody: htmlBody, name: 'Rashi Surana', from: "info@swapglobalventures.com", replyTo: 'rashi@swapglobalventures.com' });
    Logger.log(`Test email sent successfully to ${testEmail}`);
  } catch (error) { 
    Logger.log(`ERROR sending test email: ${error.toString()}`);
    SpreadsheetApp.getUi().alert(`An error occurred during test email: ${error.message}`);
  }
}