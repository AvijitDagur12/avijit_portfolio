# Google Sheets Contact Form Integration Guide

This guide explains how to connect your portfolio's contact form to a Google Sheet using Google Apps Script. This setup is 100% free, requires no third-party subscription, and never exposes private credentials or service accounts in frontend code.

---

## What Gets Stored

Each submission saves a new row with:
1. **Timestamp** — When the message was submitted (e.g., `2026-10-12 14:30:15`)
2. **Full Name** — Sender's full name
3. **Email Address** — Validated email address
4. **Message** — Message text

---

## Step-by-Step Setup

### Step 1: Create a New Google Sheet
1. Visit [Google Sheets](https://sheets.new) in your browser.
2. Name the spreadsheet: **`Portfolio Inquiries`** (or whatever you prefer).

### Step 2: Open Google Apps Script
1. In the top menu of your Google Sheet, click **Extensions** > **Apps Script**.
2. A new tab will open with the Apps Script editor.
3. Rename the project from *Untitled project* to **`Portfolio Contact API`**.

### Step 3: Paste the Apps Script Code
1. Delete any boilerplate code inside `Code.gs`.
2. Open the file [`google-apps-script/Code.gs`](file:///c:/Users/User/OneDrive/Desktop/PortFolio/google-apps-script/Code.gs) in this repository.
3. Copy its entire contents and paste into `Code.gs` in the Google Apps Script editor.
4. Click the **Save** disk icon (or press `Ctrl + S`).

### Step 4: Deploy as a Web App
1. In the top-right corner of the Apps Script editor, click **Deploy** > **New deployment**.
2. Click the gear icon (**Select type**) on the left and choose **Web app**.
3. Fill in the fields:
   - **Description**: `Portfolio Contact Form API v1`
   - **Execute as**: `Me (your_email@gmail.com)` *(Important: do not choose "User accessing the web app")*
   - **Who has access**: `Anyone` *(Important: this allows the website form to submit inquiries without logging in)*
4. Click **Deploy**.
5. If Google requests authorization:
   - Click **Authorize access**.
   - Select your Google account.
   - Click **Advanced** > **Go to Portfolio Contact API (unsafe)**.
   - Click **Allow**.
6. Google will display your **Web app URL**. It looks like:
   ```text
   https://script.google.com/macros/s/AKfycbx.../exec
   ```
7. Copy this URL.

### Step 5: Configure the URL in your Portfolio Project
1. Create a `.env.local` or `.env` file in the root of the portfolio project (you can duplicate `.env.example`).
2. Add your copied URL:
   ```env
   VITE_GOOGLE_SHEETS_SCRIPT_URL=https://script.google.com/macros/s/AKfycbx.../exec
   ```
3. Restart your development server (`npm run dev`) or build (`npm run build`).

---

## Testing & Verifying
1. Fill out the contact form on your portfolio website with your name, email, and a test message.
2. Click **Submit Message**.
3. The button will show a loading state while transmitting.
4. Once recorded, the custom **Message Sent Successfully!** confirmation popup will appear with the green indicator.
5. Open your Google Sheet — your message and timestamp will appear as a new row!

---

## Safety & Security Note
- Your Google Sheet remains private in your Google Drive.
- The web app script only has permissions to write to that specific spreadsheet.
- No Google API keys, service account credentials, or passwords are baked into frontend JavaScript bundles.
