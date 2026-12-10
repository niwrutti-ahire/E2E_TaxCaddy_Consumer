# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\documents.spec.js >> Documnet Page Test Cases >> Verify the Document page functionality
- Location: tests\specs\documents.spec.js:8:5

# Error details

```
ReferenceError: documentTab is not defined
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
            - tab "Overview" [selected] [ref=e32] [cursor=pointer]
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
      - generic [ref=e76]:
        - generic [ref=e79]:
          - heading "Hi NiwTaxCaddy, please complete your tasks below:" [level=1] [ref=e82]
          - generic [ref=e83]:
            - generic [ref=e84]:
              - generic [ref=e85]:
                - button "Get Started Here close navigation guide modal You can get started by addressing the list of requests from your Tax Professional. Once you finish a request, return to the tasks panel and get started on the next one GOT IT" [expanded] [ref=e86] [cursor=pointer]:
                  - generic [ref=e88]:
                    - heading "GATHER & PREPARE" [level=2] [ref=e89]
                    - generic [ref=e90]:
                      - generic [ref=e91]: 0%
                      - progressbar [ref=e92]
                - region [ref=e100]:
                  - generic [ref=e101]: You have no tasks at this time
              - generic [ref=e110]:
                - button [expanded] [ref=e111] [cursor=pointer]:
                  - heading "TAX RETURNS & PAYMENTS" [level=2] [ref=e114]
                - region [ref=e121]:
                  - generic [ref=e122]: You have no tasks at this time
            - button "UPLOAD A DOCUMENT" [ref=e133] [cursor=pointer]
        - generic [ref=e136]:
          - heading "Quick access options:" [level=2] [ref=e137]
          - generic [ref=e138]:
            - generic [ref=e140]:
              - generic [ref=e142]:
                - button "Upload 2025 Tax Documents Drag & drop or click" [ref=e144] [cursor=pointer]:
                  - generic [ref=e230]: Upload 2025 Tax Documents
                  - generic [ref=e231]: Drag & drop or click
                - button "Previous Upload" [ref=e232] [cursor=pointer]
              - generic [ref=e238]:
                - generic [ref=e239]: Want to automatically retrieve documents using Smart Links?
                - generic [ref=e240]:
                  - button "dismiss" [ref=e242] [cursor=pointer]: DISMISS
                  - button "try smart links" [ref=e243] [cursor=pointer]:
                    - generic [ref=e244]: TRY SMART LINKS
            - generic [ref=e246]:
              - button "Upload 2026 Tax Documents Drag & drop or click" [ref=e248] [cursor=pointer]:
                - generic [ref=e314]: Upload 2026 Tax Documents
                - generic [ref=e315]: Drag & drop or click
              - button "Previous Upload" [ref=e316] [cursor=pointer]
            - link "View 2025 Tax Returns You don't have a return yet" [ref=e320] [cursor=pointer]:
              - /url: "#/2025/tax-returns"
              - generic [ref=e321]:
                - generic [ref=e370]: View 2025 Tax Returns
                - generic [ref=e371]: You don't have a return yet
            - link "View Upcoming Tax Payments Due There are currently no payments due" [ref=e373] [cursor=pointer]:
              - /url: "#/2025/tax-payments"
              - generic [ref=e421]: View Upcoming Tax Payments Due
              - generic [ref=e422]: There are currently no payments due
  - button "Hello, have a question? Let’s chat." [ref=e423] [cursor=pointer]
  - tooltip "Get Started Here close navigation guide modal You can get started by addressing the list of requests from your Tax Professional. Once you finish a request, return to the tasks panel and get started on the next one GOT IT" [ref=e428]:
    - generic [ref=e430]:
      - generic [ref=e431]:
        - heading "Get Started Here" [level=3] [ref=e432]
        - button "close navigation guide modal" [ref=e433] [cursor=pointer]
      - generic [ref=e436]: You can get started by addressing the list of requests from your Tax Professional. Once you finish a request, return to the tasks panel and get started on the next one
      - button "GOT IT" [ref=e438] [cursor=pointer]
```

# Test source

```ts
  1  | const { expect } = require('@playwright/test');
  2  | 
  3  | class DocumentPage {
  4  |     constructor(page) {
  5  |         this.page = page;
  6  |         this.documentTab = page.getByText('Documents', { exact: true });
  7  |         this.taxYearDropdown = page.locator("(//select[@id='dropdown--tax-year'])");
  8  |     }
  9  | 
  10 |     async documentPage() {
> 11 |         await documentTab.click();
     |         ^ ReferenceError: documentTab is not defined
  12 |         await expect(page).toHaveURL('https://consumer.taxcaddy.com/#/2025/documents');
  13 |         await taxyearDropdown.click();
  14 |         await taxYearDropdown.selectOption('2026');
  15 |     }
  16 | }
  17 | 
  18 | module.exports = {DocumentPage}
  19 | 
```