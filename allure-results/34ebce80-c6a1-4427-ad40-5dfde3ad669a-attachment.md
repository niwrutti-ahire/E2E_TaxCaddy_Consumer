# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\documents.spec.js >> Document Page Test Cases >> Verify the user is navigating to the Documents page
- Location: tests\specs\documents.spec.js:27:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('tab', { name: 'Documents', exact: true })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('tab', { name: 'Documents', exact: true }) with timeout 5000ms
  - waiting for getByRole('tab', { name: 'Documents', exact: true })

```

```yaml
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
  13  |         this.documentTab = page.getByRole('tab', { name: 'Documents', exact: true });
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
  27  |         //this.docRow = (docName) => page.getByRole('row', { name: new RegExp(docName) });
  28  |         // Update the row locator in your constructor to be more specific or target the last added row
  29  |         this.docRow = (docName) => page.getByTestId('documentRow').filter({ hasText: docName }).last();
  30  |         this.docActionBtn = (docName) =>
  31  |             this.docRow(docName).getByRole('button', { name: `open document menu options for ${docName}` });
  32  | 
  33  |         // ---------- Context menu / document details ----------
  34  |         this.viewMenuItem = page.getByRole('menuitem', { name: 'View' });
  35  |         this.documentDetailsPage = page.getByRole('link', { name: 'Uploaded Documents' });
  36  |         this.docUploadedByText = page.getByTestId('docUploadedBy');
  37  |         this.downloadBtn = page.getByTestId('downloadBtn');
  38  |         this.moveToBtn = page.getByRole('button', { name: 'move to' });
  39  |         this.deleteMenuItem = page.getByRole('menuitem', { name: 'Delete' });
  40  |         this.deleteBtn = page.getByRole('button', { name: 'Delete' });
  41  |         //this.modalCloseBtn = page.getByTestId('modalCloseButton');
  42  |         this.closeBtn = page.getByTestId('modalCloseButton');
  43  |         this.yesBtn = page.getByRole('button', { name: 'Yes' });
  44  |         this.noBtn = page.getByRole('button', { name: 'No' });
  45  |         this.undoBtn = page.getByRole('button', { name: 'Undo last action' }).first();
  46  |         this.mainContent = page.locator('#mainContent');
  47  | 
  48  |         // ---------- Activity feed ----------
  49  |         this.activityFeedEntry = (text) => page.locator(`p:has-text("${text}")`).first();
  50  |     }
  51  | 
  52  |     // ================= Navigation =================
  53  | 
  54  |     async goto() {
  55  |         await this.page.goto(URLS.taxDocuments);
  56  |     }
  57  | 
  58  |     async open() {
  59  |         await this.documentTab.click();
  60  |         await this.expectLoaded();
  61  |     }
  62  | 
  63  |     async expectLoaded() {
  64  |         await expect(this.page).toHaveURL(URLS.taxDocuments);
> 65  |         await expect(this.documentTab).toBeVisible();
      |                                        ^ Error: expect(locator).toBeVisible() failed
  66  |         await expect(this.dragDropArea).toBeVisible();
  67  |     }
  68  | 
  69  |     // ================= Upload =================
  70  | 
  71  |     async uploadDocument(fileName = DEFAULT_UPLOAD_FILE) {
  72  |         const filePath = path.join(__dirname, '..', 'test-data', fileName);
  73  |         if (!fs.existsSync(filePath)) {
  74  |             throw new Error(`Test fixture not found: ${filePath}. Add it to tests/test-data/`);
  75  |         }
  76  |         await this.uploadTab.click();
  77  |         await this.fileInput.setInputFiles(filePath);
  78  |         await this.decideLaterBtn.click();
  79  |         await this.closeBtn.click();
  80  |     }
  81  | 
  82  |     async expectUploadSuccess(docName) {
  83  |         await expect(this.uploadSuccessToast).toBeVisible();
  84  |         await expect(this.docRow(docName)).toBeVisible();
  85  |         // Update the row locator in your constructor to be more specific or target the last added row
  86  |         this.docRow = (docName) => page.getByTestId('documentRow').filter({ hasText: docName }).last();
  87  |     }
  88  | 
  89  |     // ================= View / Download =================
  90  | 
  91  |     async openDocumentMenu(docName) {
  92  |         await this.docActionBtn(docName).click();
  93  |     }
  94  | 
  95  |     async viewDocument(docName) {
  96  |         await this.openDocumentMenu(docName);
  97  |         await this.viewMenuItem.click();
  98  |     }
  99  | 
  100 |     async expectDocumentDetailsLoaded() {
  101 |         await expect(this.documentDetailsPage).toBeVisible();
  102 |         await expect(this.docUploadedByText).toContainText('Uploaded on');
  103 |         await expect(this.downloadBtn).toContainText('download');
  104 |         await expect(this.moveToBtn).toContainText('Move To');
  105 |         await expect(this.deleteBtn).toContainText('Delete');
  106 |     }
  107 | 
  108 |     async downloadDocument() {
  109 |         await this.downloadBtn.click();
  110 |     }
  111 | 
  112 |     // ================= Move / Delete / Undo =================
  113 | 
  114 |     async interactWithMoveModal() {
  115 |         await this.moveToBtn.click();
  116 |         await this.modalCloseBtn.click();
  117 |         await this.mainContent.click();
  118 |     }
  119 | 
  120 |     async deleteDocument(docName, confirm = true) {
  121 |         await this.openDocumentMenu(docName);
  122 |         await this.deleteMenuItem.click();
  123 |         await (confirm ? this.yesBtn : this.noBtn).click();
  124 |     }
  125 | 
  126 |     async undoLastAction() {
  127 |         await this.undoBtn.click();
  128 |     }
  129 | 
  130 |     // ================= Activity feed =================
  131 | 
  132 |     async expectActivityFeedContains(text) {
  133 |         await expect(this.activityFeedEntry(text)).toBeVisible();
  134 |     }
  135 | }
  136 | 
  137 | module.exports = { DocumentPage };
  138 | 
```