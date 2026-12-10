# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\documents.spec.js >> Document Page Test Cases >> should navigate to the Documents page
- Location: tests\specs\documents.spec.js:24:5

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('tab', { name: 'Documents' })

```

# Test source

```ts
  1   | const path = require('path');
  2   | const fs = require('fs');
  3   | const { expect } = require('@playwright/test');
  4   | 
  5   | const BASE_URL = 'https://consumer.taxcaddy.com';
  6   | const TAX_YEAR = '2025';
  7   | const DEFAULT_UPLOAD_FILE = 'test_document1.pdf';
  8   | 
  9   | class DocumentPage {
  10  |     constructor(page) {
  11  |         this.page = page;
  12  | 
  13  |         // --- Navigation ---
  14  |         this.documentTab = page.getByRole('tab', { name: 'Documents' });
  15  |         this.taxYearDropdown = page.locator('#dropdown--tax-year');
  16  | 
  17  |         // --- Upload ---
  18  |         this.uploadTab = page.locator('#tab-id-1');
  19  |         this.dragDropArea = page.getByRole('button', {
  20  |             name: 'Drag and drop or click to upload documents like W-2s, 1099s, 1098s, Schedule K-1s, etc.',
  21  |         });
  22  |         this.decideLaterBtn = page.getByRole('button', { name: 'Decide Later' });
  23  |         this.closeBtn = page.getByRole('button', { name: 'Close' });
  24  | 
  25  |         // --- Document list (parameterized by document display name) ---
  26  |         this.docRow = (docName) => page.getByRole('row', { name: new RegExp(docName) });
  27  |         this.docActionBtn = (docName) =>
  28  |             page.getByRole('button', { name: `open document menu options for ${docName}` });
  29  |         this.uploadSuccessToast = page.getByText('Document uploaded successfully');
  30  | 
  31  |         // --- Context menu / document details ---
  32  |         this.viewMenuItem = page.getByRole('menuitem', { name: 'View' });
  33  |         this.downloadMenuItem = page.getByRole('menuitem', { name: 'Download' });
  34  |         this.documentDetailsPage = page.getByRole('link', { name: 'Uploaded Documents' });
  35  |         this.docUploadedByText = page.getByTestId('docUploadedBy');
  36  |         this.downloadBtn = page.getByTestId('downloadBtn');
  37  |         this.moveToBtn = page.getByRole('button', { name: 'move to' });
  38  |         this.deleteBtn = page.getByRole('button', { name: 'Delete' });
  39  |         this.modalCloseBtn = page.getByTestId('modalCloseButton');
  40  |         this.yesBtn = page.getByRole('button', { name: 'Yes' });
  41  |         this.noBtn = page.getByRole('button', { name: 'No' });
  42  |         this.undoBtn = page.getByRole('button', { name: 'Undo last action' }).first();
  43  |         this.mainContent = page.locator('#mainContent');
  44  | 
  45  |         // --- Activity feed ---
  46  |         this.activityFeedEntry = (text) => page.locator(`p:has-text("${text}")`);
  47  |     }
  48  | 
  49  |     // ---------- Navigation ----------
  50  | 
  51  |     async goto() {
  52  |         await this.page.goto(`${BASE_URL}/#/${TAX_YEAR}/tax-documents/uploaded`);
  53  |     }
  54  | 
  55  |     async open() {
> 56  |         await this.documentTab.click();
      |                                ^ Error: locator.click: Test timeout of 30000ms exceeded.
  57  |         await this.expectLoaded();
  58  |     }
  59  | 
  60  |     async expectLoaded() {
  61  |         await expect(this.page).toHaveURL(`${BASE_URL}/#/${TAX_YEAR}/tax-documents/uploaded`);
  62  |         await expect(this.documentTab).toBeVisible();
  63  |         await expect(this.dragDropArea).toBeVisible();
  64  |     }
  65  | 
  66  |     // ---------- Upload ----------
  67  | 
  68  |     async uploadDocument(fileName = DEFAULT_UPLOAD_FILE) {
  69  |         const filePath = path.join(__dirname, '..', 'test-data', fileName);
  70  |         if (!fs.existsSync(filePath)) {
  71  |             throw new Error(`Test fixture not found: ${filePath}. Add it to tests/test-data/`);
  72  |         }
  73  |         await this.uploadTab.click();
  74  |         // Two identical hidden file inputs exist (one per tab panel); strict
  75  |         // mode requires narrowing to the first (active) one
  76  |         const fileInput = this.page.locator('input[type="file"]').first();
  77  |         await fileInput.setInputFiles(filePath);
  78  |         await this.decideLaterBtn.click();
  79  |         await this.closeBtn.click();
  80  |     }
  81  | 
  82  |     async expectUploadSuccess(docName) {
  83  |         await expect(this.uploadSuccessToast).toBeVisible();
  84  |         await expect(this.docRow(docName)).toBeVisible();
  85  |     }
  86  | 
  87  |     // ---------- View / Download ----------
  88  | 
  89  |     async openDocumentMenu(docName) {
  90  |         await this.docActionBtn(docName).click();
  91  |     }
  92  | 
  93  |     async viewDocument(docName) {
  94  |         await this.openDocumentMenu(docName);
  95  |         await this.viewMenuItem.click();
  96  |     }
  97  | 
  98  |     async downloadDocument() {
  99  |         await this.downloadBtn.click();
  100 |     }
  101 | 
  102 |     async expectDocumentDetailsLoaded() {
  103 |         await expect(this.documentDetailsPage).toBeVisible();
  104 |         await expect(this.docUploadedByText).toContainText('Uploaded on');
  105 |         await expect(this.downloadBtn).toContainText('download');
  106 |     }
  107 | 
  108 |     // ---------- Move / Delete / Undo ----------
  109 | 
  110 |     async interactWithMoveModal() {
  111 |         await this.moveToBtn.click();
  112 |         await this.modalCloseBtn.click();
  113 |         await this.mainContent.click();
  114 |     }
  115 | 
  116 |     async deleteDocument(docName, confirm = true) {
  117 |         await this.openDocumentMenu(docName);
  118 |         await this.deleteBtn.click();
  119 |         await (confirm ? this.yesBtn : this.noBtn).click();
  120 |     }
  121 | 
  122 |     async undoLastAction() {
  123 |         await this.undoBtn.click();
  124 |     }
  125 | 
  126 |     // ---------- Activity feed ----------
  127 | 
  128 |     async expectActivityFeedContains(text) {
  129 |         await expect(this.activityFeedEntry(text).first()).toBeVisible();
  130 |     }
  131 | }
  132 | 
  133 | module.exports = { DocumentPage, BASE_URL, TAX_YEAR };
  134 | 
```