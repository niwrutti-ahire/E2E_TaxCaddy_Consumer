# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\documents.spec.js >> Documnet Page Test Cases >> Verify the Document page functionality
- Location: tests\specs\documents.spec.js:8:5

# Error details

```
Error: expect(locator).not.toBeVisible() failed

Locator:  getByText('Drag and drop or click to upload documents like W-2s, 1099s, 1098s, Schedule K-1s, etc.', { exact: true })
Expected: not visible
Received: visible
Timeout:  5000ms

Call log:
  - Expect "not toBeVisible" getByText('Drag and drop or click to upload documents like W-2s, 1099s, 1098s, Schedule K-1s, etc.', { exact: true }) with timeout 5000ms
  - waiting for getByText('Drag and drop or click to upload documents like W-2s, 1099s, 1098s, Schedule K-1s, etc.', { exact: true })
    13 × locator resolved to <span sx="[object Object]">Drag and drop or click to upload documents like W…</span>
       - unexpected value "visible"

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e4]:
    - generic [ref=e5]:
      - banner [ref=e6]:
        - link [ref=e7] [cursor=pointer]: Skip to main content
        - generic [ref=e8]:
          - link [ref=e9] [cursor=pointer]:
            - /url: "#/2025/overview"
          - generic [ref=e14]:
            - button [ref=e16] [cursor=pointer]
            - button [ref=e21] [cursor=pointer]:
              - generic [ref=e22]: N B
              - generic [ref=e23]: NiwTaxCaddy BlankData
              - button [ref=e26]:
                - generic [ref=e27]: Feedback
      - navigation [ref=e28]:
        - generic [ref=e29]:
          - generic [ref=e31]:
            - tab [ref=e32] [cursor=pointer]:
              - generic [ref=e36]: Overview
            - tab [selected] [ref=e37] [cursor=pointer]:
              - generic [ref=e42]: Documents
            - tab [ref=e43] [cursor=pointer]:
              - generic [ref=e48]: Messages
            - tab [ref=e49] [cursor=pointer]:
              - generic [ref=e54]: Tax Returns
            - tab [ref=e55] [cursor=pointer]:
              - generic [ref=e60]: Tax Payments
            - tab [ref=e61] [cursor=pointer]:
              - generic [ref=e65]: Invoices
          - generic [ref=e66]:
            - generic [ref=e67]: "Search:"
            - combobox [ref=e68]
          - button [ref=e69] [cursor=pointer]
          - generic [ref=e72]: When results are available use up and down arrow keys to navigate.
    - main [ref=e73]:
      - generic [ref=e75]:
        - generic [ref=e76]:
          - generic [ref=e77]:
            - generic [ref=e79]:
              - generic [ref=e80]: TAX YEAR
              - combobox [ref=e82] [cursor=pointer]
            - button [ref=e84] [cursor=pointer]:
              - generic [ref=e88]: Smart Links
          - generic [ref=e89]: "Phase: Gather & Prepare"
        - generic [ref=e93]:
          - generic [ref=e94]:
            - heading [level=1] [ref=e95]: View Requested Items and Manage Your Documents
            - generic [ref=e96]:
              - generic [ref=e97]:
                - heading [level=2] [ref=e98]: Uploaded Documents
                - tablist [ref=e99]:
                  - tab [ref=e100] [cursor=pointer]: Requested Items (0)
                  - tab [selected] [ref=e101] [cursor=pointer]: Uploaded Documents (0)
                - alert [ref=e102]:
                  - button [disabled]:
                    - generic: DOWNLOAD
              - button [ref=e104] [cursor=pointer]:
                - generic [ref=e107]: Drag and drop or click to upload documents like W-2s, 1099s, 1098s, Schedule K-1s, etc.
              - generic [ref=e110]:
                - generic [ref=e113]: You don't have any uploaded documents yet.
                - button [ref=e116] [cursor=pointer]: Upload Documents
          - generic [ref=e118]:
            - heading [level=2] [ref=e119]: Activity Feed
            - generic [ref=e124]:
              - generic [ref=e126]:
                - generic [ref=e127]: Wednesday, October 14, 2026
                - generic [ref=e128]: Wednesday, October 14, 2026
              - generic [ref=e130]:
                - generic [ref=e131]: N B
                - generic [ref=e133]:
                  - generic [ref=e134]: NiwTaxCaddy BlankData
                  - generic [ref=e135]: 3:27 PM
                  - paragraph [ref=e144]: has accepted TCprod-TR-03's Connection Request.
              - generic [ref=e146]:
                - generic [ref=e147]: N F
                - generic [ref=e149]:
                  - generic [ref=e150]: Niwritti FSA
                  - generic [ref=e151]: 3:27 PM
                  - paragraph [ref=e158]: has sent a Connection Request.
            - link [ref=e159] [cursor=pointer]:
              - /url: "#/2025/full-activity-feed"
              - button [ref=e160]: View Full History
  - button [ref=e163] [cursor=pointer]
  - dialog [ref=e170]:
    - heading "Upload Documents" [level=2] [ref=e171]
    - button "Close" [ref=e172] [cursor=pointer]
    - generic [ref=e175]:
      - generic [ref=e176]: Select the year and return you would like the document to be uploaded to, and if you would like the document auto-categorized.
      - generic [ref=e177]:
        - generic [ref=e179]:
          - generic [ref=e180]: TAX YEAR
          - combobox [ref=e182] [cursor=pointer]:
            - option "2025" [selected]
            - option "2026"
        - generic [ref=e183]:
          - img "Powered by AI" [ref=e184]
          - generic [ref=e186] [cursor=pointer]:
            - switch "Auto-Categorize" [ref=e189]
            - generic [ref=e193]: Auto-Categorize
      - generic [ref=e194]:
        - generic [ref=e195]: Files to Upload (1)
        - generic [ref=e197]:
          - generic [ref=e198]: test_document1.pdf
          - button "Remove file test_document1.pdf" [ref=e199]
        - button "Drag and drop or click to upload documents" [ref=e204] [cursor=pointer]
      - generic [ref=e208]:
        - generic [ref=e209]: Category
        - generic [ref=e212]:
          - generic: SEARCH A CATEGORY
          - generic [ref=e213]:
            - textbox "SEARCH A CATEGORY" [ref=e214]
            - group [aria-hidden]:
              - generic: SEARCH A CATEGORY
        - tablist [ref=e217]:
          - tab "Show Popular" [selected] [ref=e218] [cursor=pointer]
          - tab "Show All" [ref=e219] [cursor=pointer]
        - generic [ref=e221] [cursor=pointer]:
          - button "W-2 (Wages)" [ref=e222]
          - button "1099s (Banks and Brokerages)" [ref=e227]
          - button "1099-R (Retirement)" [ref=e232]
          - button "Schedule K-1s" [ref=e237]
          - button "1099-SSA (Social Security Benefits)" [ref=e242]
          - button "1099-G (Tax Refund)" [ref=e247]
          - button "1099-MISC (Misc. Income)" [ref=e252]
          - button "1099 NEC (Nonemployee Compensation)" [ref=e257]
          - button "1099-Q (Qualified Education Payments)" [ref=e262]
          - button "Child Income" [ref=e267]
          - button "W-2G (Gambling Winnings)" [ref=e272]
          - button "Other Gains and Losses" [ref=e277]
          - button "Settlement Statements" [ref=e282]
          - button "Form 5498 (IRA Contribution)" [ref=e287]
          - button "Form 5498 SA (HSA or MSA Contribution)" [ref=e292]
          - button "Other Adjustments" [ref=e297]
          - button "Moving Expenses" [ref=e302]
          - button "Alimony Paid" [ref=e307]
          - button "Educator Expenses" [ref=e312]
          - button "1099-SA (HSA or MSA)" [ref=e317]
          - button "1098-E (Student Loan Interest)" [ref=e322]
          - button "Medical Expenses" [ref=e327]
          - button "Personal Business Expenses" [ref=e332]
          - button "Other Deductible Expenses" [ref=e337]
          - button "Vehicle Expenses" [ref=e342]
          - button "Business Use of Home" [ref=e347]
          - button "W-2 (Household Employee)" [ref=e352]
          - button "1095-A (Health Insurance)" [ref=e357]
          - button "1095-B (Health Coverage)" [ref=e362]
          - button "1095-C (Employer-Provided Health Coverage)" [ref=e367]
          - button "Other Credits" [ref=e372]
          - button "Child Care Expenses" [ref=e377]
          - button "1098-T (Education Credits)" [ref=e382]
          - button "Credit for Sick and Family Leave" [ref=e387]
          - button "Tax Payments" [ref=e392]
          - button "Foreign Information" [ref=e397]
          - button "Foreign Earned Income" [ref=e402]
          - button "Passive Foreign Investment Company" [ref=e407]
          - button "Foreign Disregarded Entities" [ref=e412]
          - button "State Information" [ref=e417]
          - button "Prior Year" [ref=e422]
          - button "Letters" [ref=e427]
          - button "IRS Notices" [ref=e432]
          - button "Other" [ref=e437]
          - button "Questionnaire" [ref=e442]
          - button "Messages" [ref=e447]
          - button "Personal Information" [ref=e452]
          - button "Vehicle Expenses" [ref=e457]
          - button "2016 category" [ref=e462]
          - button "New Cat1-Test33" [ref=e467]
          - button "New Sub Category 1" [ref=e472]
          - button "Pratik - Category" [ref=e477]
          - button "pratik support - change" [ref=e482]
          - button "Production Test" [ref=e487]
          - button "PRT 031121" [ref=e492]
          - button "sahil support 03" [ref=e497]
          - button "Sch. E (Rents and Royalties)" [ref=e502]
          - button "Specific Return Category" [ref=e507]
          - button "Tax Return" [ref=e512]
          - button "TCpro category1" [ref=e517]
          - button "Test 2 Category" [ref=e522]
          - button "Test 20" [ref=e527]
          - button "Test DRL 29012020" [ref=e532]
          - button "Test Production Question 2019" [ref=e537]
          - button "Testing API" [ref=e542]
          - button "TestNew category" [ref=e547]
          - button "vishnusupport03" [ref=e552]
          - button "xyzzpty" [ref=e557]
          - button "Sign With KBA Spouse" [ref=e562]
          - button "RishabhTest" [ref=e567]
          - button "Sunil-Taxpayment" [ref=e572]
          - button "Estimated Tax Payments" [ref=e577]
          - button "Alternative Technology Vehicle Invoice(s)" [ref=e582]
          - button "Residential Alternative Energy Invoice(s)" [ref=e587]
          - button "1099-LTC" [ref=e592]
          - button "1099-DA" [ref=e597]
          - button "CP01A Notice (IP PIN)" [ref=e602]
          - button "1099-R and 5498" [ref=e607]
          - button "Home Settlement Statements" [ref=e612]
          - button "1099-MA (MSA)" [ref=e617]
          - button "Investment Real Estate Closing Statements" [ref=e622]
          - button "Energy Efficient Home Improvement Invoice(s)" [ref=e627]
    - generic [ref=e632]:
      - button "Cancel" [ref=e633] [cursor=pointer]
      - button "Decide Later" [ref=e634] [cursor=pointer]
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
  23 |         const filePath = path.join(__dirname, '..', 'test-data', fileName);
  24 |         await this.uploadTab.click();
  25 |         await expect(this.dragDropMsg).toBeVisible();
  26 |         await expect(this.noDataMsg).toBeVisible();
  27 |         // Two identical hidden file inputs exist (one per tab panel), so strict
  28 |         // mode requires narrowing: the active upload panel's input is the first
  29 |         const fileInput = this.page.locator('input[type="file"]').first();
  30 |         await fileInput.setInputFiles(filePath);
> 31 |         await expect(this.dragDropMsg).not.toBeVisible();
     |                                            ^ Error: expect(locator).not.toBeVisible() failed
  32 |     }
  33 | }
  34 | 
  35 | // Backwards compatibility for the original typo'd name
  36 | DocumentPage.prototype.uplaodDocument = DocumentPage.prototype.uploadDocument;
  37 | 
  38 | module.exports = { DocumentPage };
  39 | 
  40 | 
```