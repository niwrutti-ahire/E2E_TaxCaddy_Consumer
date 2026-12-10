# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\documents.spec.js >> Documnet Page Test Cases >> Verify the Document page functionality
- Location: tests\specs\documents.spec.js:8:5

# Error details

```
Error: toBeVisible can be only used with Locator object, was called with //span[@class='no-data-title']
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
                - generic [ref=e127]: Today
                - generic [ref=e128]: Today
              - generic [ref=e130]:
                - generic [ref=e131]: N B
                - generic [ref=e133]:
                  - generic "NiwTaxCaddy BlankData" [ref=e134]
                  - generic [ref=e135]: 2 hours ago
                  - paragraph [ref=e144]: has accepted TCprod-TR-03's Connection Request.
              - generic [ref=e146]:
                - generic [ref=e147]: N F
                - generic [ref=e149]:
                  - generic "Niwritti FSA" [ref=e150]
                  - generic [ref=e151]: 2 hours ago
                  - paragraph [ref=e158]: has sent a Connection Request.
            - link [ref=e159] [cursor=pointer]:
              - /url: "#/2025/full-activity-feed"
              - button "View Full History" [ref=e160]
  - button "Hello, have a question? Let’s chat." [ref=e163] [cursor=pointer]
```

# Test source

```ts
  1  | // const { expect } = require('@playwright/test');
  2  | 
  3  | // class DocumentPage {
  4  | //     constructor(page) {
  5  | //         this.page = page;
  6  | //         this.documentTab = page.getByText('Documents', { exact: true });
  7  | //         this.taxYearDropdown = page.locator("(//select[@id='dropdown--tax-year'])");
  8  | //     }
  9  | 
  10 | //     async documentPage() {
  11 | //         await documentTab.click();
  12 | //         await expect(page).toHaveURL('https://consumer.taxcaddy.com/#/2025/documents');
  13 | //         await taxyearDropdown.click();
  14 | //         await taxYearDropdown.selectOption('2026');
  15 | //     }
  16 | // }
  17 | 
  18 | // module.exports = {DocumentPage}
  19 | 
  20 | const { expect } = require('@playwright/test');
  21 | 
  22 | class DocumentPage {
  23 |     constructor(page) {
  24 |         this.page = page;
  25 |         this.documentTab = page.getByRole('tab', { name: 'Documents' });
  26 |         this.taxYearDropdown = page.locator("#dropdown--tax-year");
  27 |         this.uploadTab = page.locator("#tab-id-1");
  28 |         this.dragDropMsg = page.getByText('Drag and drop or click to upload documents like W-2s, 1099s, 1098s, Schedule K-1s, etc.', { exact: true });
  29 |         this.noDataMsg = "//span[@class='no-data-title']"
  30 |     }
  31 | 
  32 |     async documentPage() {
  33 |         await this.documentTab.click();
  34 |         await expect(this.page).toHaveURL('https://consumer.taxcaddy.com/#/2025/tax-documents/uploaded');
  35 |         //await this.taxYearDropdown.selectOption('2026');
  36 |     }
  37 |     async uplaodDocument()
  38 |     {
  39 |         await this.uploadTab.click();
  40 |         await expect(this.dragDropMsg).toBeVisible();
> 41 |         await expect(this.noDataMsg).toBeVisible();
     |                                      ^ Error: toBeVisible can be only used with Locator object, was called with //span[@class='no-data-title']
  42 |     }
  43 | }
  44 | 
  45 | module.exports = { DocumentPage };
  46 | 
  47 | 
```