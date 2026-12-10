# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\documents.spec.js >> Documnet Page Test Cases >> Verify the Document page functionality
- Location: tests\specs\documents.spec.js:8:5

# Error details

```
Error: ENOENT: no such file or directory, stat 'D:\niwrutti\automation\NIWAUTO\E2E_TaxCaddy_Consumer\tests\pages\test-data\test_document1.pdf'
```

# Page snapshot

```yaml
- generic [ref=e1]:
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
            - tab "Documents" [selected] [ref=e37] [cursor=pointer]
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
      - generic [ref=e75]:
        - generic [ref=e76]:
          - generic [ref=e77]:
            - generic [ref=e79]:
              - generic [ref=e80]: TAX YEAR
              - combobox "TAX YEAR" [ref=e82] [cursor=pointer]:
                - option "2025" [selected]
                - option "2026"
            - button "Smart Links" [ref=e84] [cursor=pointer]
          - generic [ref=e89]: "Phase: Gather & Prepare"
        - generic [ref=e93]:
          - generic [ref=e94]:
            - heading "View Requested Items and Manage Your Documents" [level=1] [ref=e95]
            - generic [ref=e96]:
              - generic [ref=e97]:
                - heading "Uploaded Documents" [level=2] [ref=e98]
                - tablist [ref=e99]:
                  - tab "Requested Items (0)" [ref=e100] [cursor=pointer]
                  - tab "Uploaded Documents (0)" [active] [selected] [ref=e101] [cursor=pointer]
                - alert [ref=e102]:
                  - button "DOWNLOAD" [disabled]
              - button "Drag and drop or click to upload documents like W-2s, 1099s, 1098s, Schedule K-1s, etc." [ref=e104] [cursor=pointer]
              - generic [ref=e110]:
                - generic [ref=e113]: You don't have any uploaded documents yet.
                - button "Upload Documents" [ref=e116] [cursor=pointer]
          - generic [ref=e118]:
            - heading "Activity Feed" [level=2] [ref=e119]
            - generic [ref=e124]:
              - generic [ref=e126]:
                - generic [ref=e127]: Wednesday, October 14, 2026
                - generic [ref=e128]: Wednesday, October 14, 2026
              - generic [ref=e130]:
                - generic [ref=e131]: N B
                - generic [ref=e133]:
                  - generic "NiwTaxCaddy BlankData" [ref=e134]
                  - generic [ref=e135]: 3:27 PM
                  - paragraph [ref=e144]: has accepted TCprod-TR-03's Connection Request.
              - generic [ref=e146]:
                - generic [ref=e147]: N F
                - generic [ref=e149]:
                  - generic "Niwritti FSA" [ref=e150]
                  - generic [ref=e151]: 3:27 PM
                  - paragraph [ref=e158]: has sent a Connection Request.
            - link [ref=e159] [cursor=pointer]:
              - /url: "#/2025/full-activity-feed"
              - button "View Full History" [ref=e160]
  - button "Hello, have a question? Let’s chat." [ref=e163] [cursor=pointer]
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
  15 |     }
  16 | 
  17 |     async documentPage() {
  18 |         await this.documentTab.click();
  19 |         await expect(this.page).toHaveURL('https://consumer.taxcaddy.com/#/2025/tax-documents/uploaded');
  20 |         //await this.taxYearDropdown.selectOption('2026');
  21 |     }
  22 |     async uploadDocument(fileName = 'test_document1.pdf') {
  23 |         const filePath = path.join(__dirname, 'test-data', fileName);
  24 |         await this.uploadTab.click();
  25 |         await expect(this.dragDropMsg).toBeVisible();
  26 |         await expect(this.noDataMsg).toBeVisible();
  27 |         // Upload the PDF via the hidden file input (do NOT click the button,
  28 |         // as that opens a native OS file dialog that Playwright cannot control)
> 29 |         await this.page.locator('input[type="file"]').setInputFiles(filePath);
     |         ^ Error: ENOENT: no such file or directory, stat 'D:\niwrutti\automation\NIWAUTO\E2E_TaxCaddy_Consumer\tests\pages\test-data\test_document1.pdf'
  30 |         await expect(this.dragDropMsg).not.toBeVisible();
  31 |     }
  32 | }
  33 | 
  34 | // Backwards compatibility for the original typo'd name
  35 | DocumentPage.prototype.uplaodDocument = DocumentPage.prototype.uploadDocument;
  36 | 
  37 | module.exports = { DocumentPage };
  38 | 
  39 | 
```