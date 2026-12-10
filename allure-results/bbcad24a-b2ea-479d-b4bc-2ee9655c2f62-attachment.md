# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\documents.spec.js >> Documnet Page Test Cases >> Verify the Document page functionality
- Location: tests\specs\documents.spec.js:8:5

# Error details

```
ReferenceError: page is not defined
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e4]:
    - generic [ref=e5]:
      - banner [ref=e6]:
        - link "Skip to main content" [ref=e7] [cursor=pointer]
        - generic [ref=e8]:
          - link [ref=e9] [cursor=pointer]:
            - /url: "#/2025/overview"
            - img "TaxCaddy - Part of Thomson Reuters" [ref=e10]
          - generic [ref=e14]:
            - button "Open Notifications false" [ref=e16] [cursor=pointer]
            - button "N B NiwTaxCaddy BlankData Feedback" [ref=e21] [cursor=pointer]:
              - generic [ref=e22]: N B
              - generic [ref=e23]: NiwTaxCaddy BlankData
              - button "Feedback" [ref=e26]
      - navigation [ref=e28]:
        - generic [ref=e29]:
          - generic [ref=e31]:
            - tab "Overview" [ref=e32] [cursor=pointer]
            - tab "Documents" [ref=e37] [cursor=pointer]
            - tab "Messages" [ref=e43] [cursor=pointer]
            - tab "Tax Returns" [ref=e49] [cursor=pointer]
            - tab "Tax Payments" [ref=e55] [cursor=pointer]
            - tab "Invoices" [ref=e61] [cursor=pointer]
          - generic:
            - generic:
              - search "Sitewide":
                - generic [ref=e66]:
                  - generic [ref=e67]: "Search:"
                  - combobox "Search:" [ref=e68]
                - button "Open search" [ref=e69] [cursor=pointer]
                - generic [ref=e72]: When results are available use up and down arrow keys to navigate.
    - main [ref=e73]:
      - generic [ref=e77]:
        - generic [ref=e80]:
          - generic [ref=e82]:
            - link "Uploaded Documents" [ref=e84] [cursor=pointer]:
              - /url: "#/2025/tax-documents/uploaded"
            - generic [ref=e88]:
              - generic "POM" [ref=e89]
              - generic [ref=e90]: Uploaded on 10/15/2026 at 03:20 PM by NiwTaxCaddy BlankData
            - generic [ref=e93]:
              - generic [ref=e94]:
                - generic [ref=e95]: DOCUMENTS
                - combobox "DOCUMENTS" [ref=e98]: POM
              - img [aria-hidden] [ref=e99] [cursor=pointer]
          - generic [ref=e101]:
            - generic [ref=e102]:
              - progressbar [ref=e104]
              - status
              - iframe [ref=e108]
            - button "view document in full screenmode" [ref=e109] [cursor=pointer]
          - generic [ref=e113]:
            - generic [ref=e114]:
              - button "download document" [ref=e115] [cursor=pointer]:
                - generic [ref=e118]: download
              - button "move to" [ref=e119] [cursor=pointer]:
                - generic [ref=e122]: Move To
            - generic [ref=e123]:
              - generic [ref=e124]: Uploaded
              - button "Delete" [ref=e127] [cursor=pointer]
        - generic [ref=e132]:
          - generic [ref=e133]: Messages
          - generic [ref=e135]:
            - generic [ref=e137]:
              - generic [ref=e141]: You haven't sent any messages yet.
              - generic [ref=e142]: Send a message below if you have any questions about this document.
            - generic [ref=e145]:
              - generic [ref=e146]:
                - generic [ref=e147]: N B
                - generic [ref=e148]:
                  - generic: TYPE A MESSAGE...
                  - generic [ref=e149]:
                    - textbox [ref=e150]
                    - group [aria-hidden]:
                      - generic: TYPE A MESSAGE...
              - generic [ref=e152]:
                - generic "1000 characters remaining" [ref=e153]: "1000"
                - button "SEND" [disabled]
  - button "Hello, have a question? Let’s chat." [ref=e154] [cursor=pointer]
```

# Test source

```ts
  1  | 
  2  | const path = require('path');
  3  | 
  4  | const { expect } = require('@playwright/test');
  5  | 
  6  | class DocumentPage {
  7  |     constructor(page) {
  8  |         this.page = page;
  9  |         this.documentTab = page.getByRole('tab', { name: 'Documents' });
  10 |         this.taxYearDropdown = page.locator("#dropdown--tax-year");
  11 |         this.uploadTab = page.locator("#tab-id-1");
  12 |         this.dragDropMsg = page.getByText('Drag and drop or click to upload documents like W-2s, 1099s, 1098s, Schedule K-1s, etc.', { exact: true });
  13 |         this.noDataMsg = page.locator("//span[@class='no-data-title']");
  14 |         this.uploadDocumentBtn = page.locator('button:has-text("UPLOAD DOCUMENTS")');
  15 |         this.decideLater = page.getByRole('button', { name: 'Decide Later' });
  16 |         this.closeBtn = page.getByText('Close')
  17 | 
  18 |         // View Document method locator
  19 |         this.actionBtn = page.getByRole('button', { name: 'open document menu options for POM' });
  20 |         this.viewBtn = page.locator('li:has-text("View")');
  21 |         this.documentDetailsPage = page.getByRole('link', { name: 'Uploaded Documents' });
  22 |         this.docUploadedByText = page.getByTestId('docUploadedBy');
  23 |         
  24 |     }
  25 | 
  26 |     async documentPage() {
  27 |         await this.documentTab.click();
  28 |         await expect(this.page).toHaveURL('https://consumer.taxcaddy.com/#/2025/tax-documents/uploaded');
  29 |         //await this.taxYearDropdown.selectOption('2026');
  30 |     }
  31 |     async uploadDocument(fileName = 'test_document1.pdf') {
  32 |         const filePath = path.join(__dirname, '..', 'test-data', fileName);
  33 |         await this.uploadTab.click();
  34 |         //await this.page.pause();       
  35 |         const fileInput = this.page.locator('input[type="file"]').first();
  36 |         await fileInput.setInputFiles(filePath);
  37 |         await this.decideLater.click();
  38 |         await this.closeBtn.click();
  39 | 
  40 |         //await expect(this.dragDropMsg).not.toBeVisible();
  41 |     }
  42 | 
  43 |     async viewDocument() {
  44 |         await this.page.pause();
  45 |         await this.actionBtn.click();
  46 |         await this.viewBtn.click();
  47 |         await expect(this.documentDetailsPage).toHaveText('Uploaded Documents');
  48 |         await expect(this.docUploadedByText).toContainText('Uploaded on');
  49 |         //await expect(this.downloadBtn).toContainText('Download');
> 50 |         await expect(page.getByTestId('downloadBtn')).toContainText('download');
     |                      ^ ReferenceError: page is not defined
  51 |         await this.downloadBtn.click();
  52 |     }
  53 | }
  54 | 
  55 | // Backwards compatibility for the original typo'd name
  56 | DocumentPage.prototype.uplaodDocument = DocumentPage.prototype.uploadDocument;
  57 | 
  58 | module.exports = { DocumentPage };
  59 | 
  60 | 
```