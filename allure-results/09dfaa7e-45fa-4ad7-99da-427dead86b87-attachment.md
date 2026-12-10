# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\documents.spec.js >> Document Page Test Cases >> should navigate to the Documents page
- Location: tests\specs\documents.spec.js:26:5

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
  13  |         // ---------- Navigation ----------
  14  |         this.documentTab = page.getByRole('tab', { name: 'Documents' });
  15  |         this.taxYearDropdown = page.locator('#dropdown--tax-year');
  16  | 
  17  |         // ---------- Upload ----------
  18  |         this.uploadTab = page.locator('#tab-id-1');
  19  |         this.dragDropArea = page.getByRole('button', {
  20  |             name: 'Drag and drop or click to upload documents like W-2s, 1099s, 1098s, Schedule K-1s, etc.',
  21  |         });
  22  |         this.fileInput = page.locator('input[type="file"]').first(); // one input per tab panel; strict mode requires .first()
  23  |         this.decideLaterBtn = page.getByRole('button', { name: 'Decide Later' });
  24  |         this.closeBtn = page.getByRole('button', { name: 'Close' });
  25  |         this.uploadSuccessToast = page.getByText('Document uploaded successfully');
  26  | 
  27  |         // ---------- Document list (parameterized by document display name) ----------
  28  |         this.docRow = (docName) => page.getByRole('row', { name: new RegExp(docName) });
  29  |         this.docActionBtn = (docName) =>
  30  |             page.getByRole('button', { name: `open document menu options for ${docName}` });
  31  | 
  32  |         // ---------- Context menu / document details ----------
  33  |         this.viewMenuItem = page.getByRole('menuitem', { name: 'View' });
  34  |         this.documentDetailsPage = page.getByRole('link', { name: 'Uploaded Documents' });
  35  |         this.docUploadedByText = page.getByTestId('docUploadedBy');
  36  |         this.downloadBtn = page.getByTestId('downloadBtn');
  37  |         this.moveToBtn = page.getByRole('button', { name: 'move to' });
  38  |         this.deleteMenuItem = page.getByRole('menuitem', { name: 'Delete' });
  39  |         this.deleteBtn = page.getByRole('button', { name: 'Delete' });
  40  |         this.modalCloseBtn = page.getByTestId('modalCloseButton');
  41  |         this.yesBtn = page.getByRole('button', { name: 'Yes' });
  42  |         this.noBtn = page.getByRole('button', { name: 'No' });
  43  |         this.undoBtn = page.getByRole('button', { name: 'Undo last action' }).first();
  44  |         this.mainContent = page.locator('#mainContent');
  45  | 
  46  |         // ---------- Activity feed ----------
  47  |         this.activityFeedEntry = (text) => page.locator(`p:has-text("${text}")`).first();
  48  |     }
  49  | 
  50  |     // ================= Navigation =================
  51  | 
  52  |     async goto() {
  53  |         await this.page.goto(`${BASE_URL}/#/${TAX_YEAR}/tax-documents/uploaded`);
  54  |     }
  55  | 
  56  |     async open() {
> 57  |         await this.documentTab.click();
      |                                ^ Error: locator.click: Test timeout of 30000ms exceeded.
  58  |         await this.expectLoaded();
  59  |     }
  60  | 
  61  |     async expectLoaded() {
  62  |         await expect(this.page).toHaveURL(`${BASE_URL}/#/${TAX_YEAR}/tax-documents/uploaded`);
  63  |         await expect(this.documentTab).toBeVisible();
  64  |         await expect(this.dragDropArea).toBeVisible();
  65  |     }
  66  | 
  67  |     // ================= Upload =================
  68  | 
  69  |     async uploadDocument(fileName = DEFAULT_UPLOAD_FILE) {
  70  |         const filePath = path.join(__dirname, '..', 'test-data', fileName);
  71  |         if (!fs.existsSync(filePath)) {
  72  |             throw new Error(`Test fixture not found: ${filePath}. Add it to tests/test-data/`);
  73  |         }
  74  |         await this.uploadTab.click();
  75  |         await this.fileInput.setInputFiles(filePath);
  76  |         await this.decideLaterBtn.click();
  77  |         await this.closeBtn.click();
  78  |     }
  79  | 
  80  |     async expectUploadSuccess(docName) {
  81  |         await expect(this.uploadSuccessToast).toBeVisible();
  82  |         await expect(this.docRow(docName)).toBeVisible();
  83  |     }
  84  | 
  85  |     // ================= View / Download =================
  86  | 
  87  |     async openDocumentMenu(docName) {
  88  |         await this.docActionBtn(docName).click();
  89  |     }
  90  | 
  91  |     async viewDocument(docName) {
  92  |         await this.openDocumentMenu(docName);
  93  |         await this.viewMenuItem.click();
  94  |     }
  95  | 
  96  |     async expectDocumentDetailsLoaded() {
  97  |         await expect(this.documentDetailsPage).toBeVisible();
  98  |         await expect(this.docUploadedByText).toContainText('Uploaded on');
  99  |         await expect(this.downloadBtn).toContainText('download');
  100 |         await expect(this.moveToBtn).toContainText('Move To');
  101 |         await expect(this.deleteBtn).toContainText('Delete');
  102 |     }
  103 | 
  104 |     async downloadDocument() {
  105 |         await this.downloadBtn.click();
  106 |     }
  107 | 
  108 |     // ================= Move / Delete / Undo =================
  109 | 
  110 |     async interactWithMoveModal() {
  111 |         await this.moveToBtn.click();
  112 |         await this.modalCloseBtn.click();
  113 |         await this.mainContent.click();
  114 |     }
  115 | 
  116 |     async deleteDocument(docName, confirm = true) {
  117 |         await this.openDocumentMenu(docName);
  118 |         await this.deleteMenuItem.click();
  119 |         await (confirm ? this.yesBtn : this.noBtn).click();
  120 |     }
  121 | 
  122 |     async undoLastAction() {
  123 |         await this.undoBtn.click();
  124 |     }
  125 | 
  126 |     // ================= Activity feed =================
  127 | 
  128 |     async expectActivityFeedContains(text) {
  129 |         await expect(this.activityFeedEntry(text)).toBeVisible();
  130 |     }
  131 | }
  132 | 
  133 | module.exports = { DocumentPage, BASE_URL, TAX_YEAR };
  134 | 
```