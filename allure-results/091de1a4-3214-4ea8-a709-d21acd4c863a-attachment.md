# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\documents.spec.js >> Document Page Test Cases >> should navigate to the Documents page
- Location: tests\specs\documents.spec.js:29:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://consumer.taxcaddy.com/#/2025/tax-documents/uploaded"
Received: "https://consumer.taxcaddy.com/#/login"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    13 × locator resolved to <html lang="en" class="wf-allumistd-n3-active wf-allumistd-i3-active wf-allumistd-n6-active wf-allumistd-i6-active wf-active">…</html>
       - unexpected value "https://consumer.taxcaddy.com/#/login"

```

```yaml
- img "Working in comfort"
- text: EASY TO USE
- img "Saved time"
- text: SAVES TIME
- img "Relaxing on the beach"
- text: REDUCES TAX SEASON STRESS WELCOME TO
- img
- text: Don't have an account?
- link "Sign Up":
  - /url: "#/enrollment"
- heading "Sign In" [level=1]
- text: Email
- textbox "Email"
- text: Password
- textbox "Password"
- button "Toggle show password"
- button "SIGN IN"
- link "Send me a New Login Link":
  - /url: "#/forgot-password"
- link "Having trouble logging in?":
  - /url: "#/forgot-password"
- button "Hello, have a question? Let’s chat."
```

# Test source

```ts
  1   | const path = require('path');
  2   | const fs = require('fs');
  3   | const { expect } = require('@playwright/test');
  4   | const { URLS } = require('../utils/constants');
  5   | 
  6   | const DEFAULT_UPLOAD_FILE = 'test_document1.pdf';
  7   | 
  8   | class DocumentPage {
  9   |     constructor(page) {
  10  |         this.page = page;
  11  | 
  12  |         // ---------- Navigation ----------
  13  |         this.documentTab = page.getByRole('tab', { name: 'Documents' });
  14  |         this.taxYearDropdown = page.locator('#dropdown--tax-year');
  15  | 
  16  |         // ---------- Upload ----------
  17  |         this.uploadTab = page.locator('#tab-id-1');
  18  |         this.dragDropArea = page.getByRole('button', {
  19  |             name: 'Drag and drop or click to upload documents like W-2s, 1099s, 1098s, Schedule K-1s, etc.',
  20  |         });
  21  |         this.fileInput = page.locator('input[type="file"]').first(); // one input per tab panel; strict mode requires .first()
  22  |         this.decideLaterBtn = page.getByRole('button', { name: 'Decide Later' });
  23  |         this.closeBtn = page.getByRole('button', { name: 'Close' });
  24  |         this.uploadSuccessToast = page.getByText('Document uploaded successfully');
  25  | 
  26  |         // ---------- Document list (parameterized by document display name) ----------
  27  |         this.docRow = (docName) => page.getByRole('row', { name: new RegExp(docName) });
  28  |         this.docActionBtn = (docName) =>
  29  |             page.getByRole('button', { name: `open document menu options for ${docName}` });
  30  | 
  31  |         // ---------- Context menu / document details ----------
  32  |         this.viewMenuItem = page.getByRole('menuitem', { name: 'View' });
  33  |         this.documentDetailsPage = page.getByRole('link', { name: 'Uploaded Documents' });
  34  |         this.docUploadedByText = page.getByTestId('docUploadedBy');
  35  |         this.downloadBtn = page.getByTestId('downloadBtn');
  36  |         this.moveToBtn = page.getByRole('button', { name: 'move to' });
  37  |         this.deleteMenuItem = page.getByRole('menuitem', { name: 'Delete' });
  38  |         this.deleteBtn = page.getByRole('button', { name: 'Delete' });
  39  |         this.modalCloseBtn = page.getByTestId('modalCloseButton');
  40  |         this.yesBtn = page.getByRole('button', { name: 'Yes' });
  41  |         this.noBtn = page.getByRole('button', { name: 'No' });
  42  |         this.undoBtn = page.getByRole('button', { name: 'Undo last action' }).first();
  43  |         this.mainContent = page.locator('#mainContent');
  44  | 
  45  |         // ---------- Activity feed ----------
  46  |         this.activityFeedEntry = (text) => page.locator(`p:has-text("${text}")`).first();
  47  |     }
  48  | 
  49  |     // ================= Navigation =================
  50  | 
  51  |     async goto() {
  52  |         await this.page.goto(URLS.taxDocuments);
  53  |     }
  54  | 
  55  |     async open() {
  56  |         await this.documentTab.click();
  57  |         await this.expectLoaded();
  58  |     }
  59  | 
  60  |     async expectLoaded() {
> 61  |         await expect(this.page).toHaveURL(URLS.taxDocuments);
      |                                 ^ Error: expect(page).toHaveURL(expected) failed
  62  |         await expect(this.documentTab).toBeVisible();
  63  |         await expect(this.dragDropArea).toBeVisible();
  64  |     }
  65  | 
  66  |     // ================= Upload =================
  67  | 
  68  |     async uploadDocument(fileName = DEFAULT_UPLOAD_FILE) {
  69  |         const filePath = path.join(__dirname, '..', 'test-data', fileName);
  70  |         if (!fs.existsSync(filePath)) {
  71  |             throw new Error(`Test fixture not found: ${filePath}. Add it to tests/test-data/`);
  72  |         }
  73  |         await this.uploadTab.click();
  74  |         await this.fileInput.setInputFiles(filePath);
  75  |         await this.decideLaterBtn.click();
  76  |         await this.closeBtn.click();
  77  |     }
  78  | 
  79  |     async expectUploadSuccess(docName) {
  80  |         await expect(this.uploadSuccessToast).toBeVisible();
  81  |         await expect(this.docRow(docName)).toBeVisible();
  82  |     }
  83  | 
  84  |     // ================= View / Download =================
  85  | 
  86  |     async openDocumentMenu(docName) {
  87  |         await this.docActionBtn(docName).click();
  88  |     }
  89  | 
  90  |     async viewDocument(docName) {
  91  |         await this.openDocumentMenu(docName);
  92  |         await this.viewMenuItem.click();
  93  |     }
  94  | 
  95  |     async expectDocumentDetailsLoaded() {
  96  |         await expect(this.documentDetailsPage).toBeVisible();
  97  |         await expect(this.docUploadedByText).toContainText('Uploaded on');
  98  |         await expect(this.downloadBtn).toContainText('download');
  99  |         await expect(this.moveToBtn).toContainText('Move To');
  100 |         await expect(this.deleteBtn).toContainText('Delete');
  101 |     }
  102 | 
  103 |     async downloadDocument() {
  104 |         await this.downloadBtn.click();
  105 |     }
  106 | 
  107 |     // ================= Move / Delete / Undo =================
  108 | 
  109 |     async interactWithMoveModal() {
  110 |         await this.moveToBtn.click();
  111 |         await this.modalCloseBtn.click();
  112 |         await this.mainContent.click();
  113 |     }
  114 | 
  115 |     async deleteDocument(docName, confirm = true) {
  116 |         await this.openDocumentMenu(docName);
  117 |         await this.deleteMenuItem.click();
  118 |         await (confirm ? this.yesBtn : this.noBtn).click();
  119 |     }
  120 | 
  121 |     async undoLastAction() {
  122 |         await this.undoBtn.click();
  123 |     }
  124 | 
  125 |     // ================= Activity feed =================
  126 | 
  127 |     async expectActivityFeedContains(text) {
  128 |         await expect(this.activityFeedEntry(text)).toBeVisible();
  129 |     }
  130 | }
  131 | 
  132 | module.exports = { DocumentPage };
  133 | 
```