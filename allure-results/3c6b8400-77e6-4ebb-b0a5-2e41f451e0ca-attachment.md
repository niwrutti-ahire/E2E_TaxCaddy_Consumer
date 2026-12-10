# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\documents.spec.js >> Document Page Test Cases >> Verify the Document page functionality and lifecycle
- Location: tests\specs\documents.spec.js:8:5

# Error details

```
Error: ENOENT: no such file or directory, stat 'D:\niwrutti\automation\NIWAUTO\E2E_TaxCaddy_Consumer\tests\test-data\POM.pdf'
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
            - generic [ref=e83]:
              - button "Indicate you have provided all your documents for this tax year. You will still be able to upload documents." [ref=e84] [cursor=pointer]: done uploading
              - button "Smart Links" [ref=e85] [cursor=pointer]
          - generic [ref=e90]: "Phase: Gather & Prepare"
        - generic [ref=e94]:
          - generic [ref=e95]:
            - heading "View Requested Items and Manage Your Documents" [level=1] [ref=e96]
            - generic [ref=e97]:
              - generic [ref=e98]:
                - heading "Uploaded Documents" [level=2] [ref=e99]
                - tablist [ref=e100]:
                  - tab "Requested Items (0)" [ref=e101] [cursor=pointer]
                  - tab "Uploaded Documents (7)" [active] [selected] [ref=e102] [cursor=pointer]
                - alert [ref=e103]:
                  - button "DOWNLOAD" [disabled]
              - button "Drag and drop or click to upload documents like W-2s, 1099s, 1098s, Schedule K-1s, etc." [ref=e105] [cursor=pointer]
              - generic [ref=e109]:
                - generic [ref=e111] [cursor=pointer]:
                  - checkbox "Select All" [ref=e113]
                  - generic [ref=e116]: Select All
                - table "Uncategorized" [ref=e118]:
                  - heading "Uncategorized (7)" [level=3] [ref=e119]:
                    - generic "Uncategorized" [ref=e120]
                    - generic [ref=e121]: (7)
                  - rowgroup [ref=e122]:
                    - row [ref=e123]:
                      - columnheader [ref=e124]:
                        - generic "Select all in Uncategorized" [ref=e125] [cursor=pointer]:
                          - checkbox [ref=e126]
                      - columnheader "Type" [ref=e129]
                      - columnheader "Document Name" [ref=e130]
                      - columnheader "Uploaded On" [ref=e131]
                      - columnheader "Document Request" [ref=e132]
                      - columnheader "Categorization" [ref=e133]
                      - columnheader "Actions" [ref=e134]
                  - rowgroup [ref=e136]:
                    - row [ref=e137] [cursor=pointer]:
                      - cell [ref=e139]:
                        - checkbox "Document 2025 - Uncategorized - POM" [ref=e141]
                      - cell [ref=e144]:
                        - generic "Document Type Icon" [ref=e145]:
                          - img "Document Type - PDF" [ref=e146]
                      - cell "2025 - Uncategorized POM" [ref=e148]:
                        - generic [ref=e150]:
                          - generic [ref=e151]: 2025 - Uncategorized
                          - generic [ref=e152]: POM
                      - cell "10/15/2026 - 03:20 PM" [ref=e153]
                      - cell "No" [ref=e154]
                      - cell
                      - cell [ref=e155]:
                        - button "open document menu options for POM" [ref=e156]
                    - row [ref=e159] [cursor=pointer]:
                      - cell [ref=e161]:
                        - checkbox "Document 2025 - Uncategorized - test_document1" [ref=e163]
                      - cell [ref=e166]:
                        - generic "Document Type Icon" [ref=e167]:
                          - img "Document Type - PDF" [ref=e168]
                      - cell "2025 - Uncategorized test_document1" [ref=e170]:
                        - generic [ref=e172]:
                          - generic [ref=e173]: 2025 - Uncategorized
                          - generic [ref=e174]: test_document1
                      - cell "10/15/2026 - 03:42 PM" [ref=e175]
                      - cell "No" [ref=e176]
                      - cell
                      - cell [ref=e177]:
                        - button "open document menu options for test_document1" [ref=e178]
                    - row [ref=e181] [cursor=pointer]:
                      - cell [ref=e183]:
                        - checkbox "Document 2025 - Uncategorized - test_document1" [ref=e185]
                      - cell [ref=e188]:
                        - generic "Document Type Icon" [ref=e189]:
                          - img "Document Type - PDF" [ref=e190]
                      - cell "2025 - Uncategorized test_document1" [ref=e192]:
                        - generic [ref=e194]:
                          - generic [ref=e195]: 2025 - Uncategorized
                          - generic [ref=e196]: test_document1
                      - cell "10/15/2026 - 03:45 PM" [ref=e197]
                      - cell "No" [ref=e198]
                      - cell
                      - cell [ref=e199]:
                        - button "open document menu options for test_document1" [ref=e200]
                    - row [ref=e203] [cursor=pointer]:
                      - cell [ref=e205]:
                        - checkbox "Document 2025 - Uncategorized - test_document1" [ref=e207]
                      - cell [ref=e210]:
                        - generic "Document Type Icon" [ref=e211]:
                          - img "Document Type - PDF" [ref=e212]
                      - cell "2025 - Uncategorized test_document1" [ref=e214]:
                        - generic [ref=e216]:
                          - generic [ref=e217]: 2025 - Uncategorized
                          - generic [ref=e218]: test_document1
                      - cell "10/15/2026 - 03:49 PM" [ref=e219]
                      - cell "No" [ref=e220]
                      - cell
                      - cell [ref=e221]:
                        - button "open document menu options for test_document1" [ref=e222]
                    - row [ref=e225] [cursor=pointer]:
                      - cell [ref=e227]:
                        - checkbox "Document 2025 - Uncategorized - test_document1" [ref=e229]
                      - cell [ref=e232]:
                        - generic "Document Type Icon" [ref=e233]:
                          - img "Document Type - PDF" [ref=e234]
                      - cell "2025 - Uncategorized test_document1" [ref=e236]:
                        - generic [ref=e238]:
                          - generic [ref=e239]: 2025 - Uncategorized
                          - generic [ref=e240]: test_document1
                      - cell "10/15/2026 - 03:50 PM" [ref=e241]
                      - cell "No" [ref=e242]
                      - cell
                      - cell [ref=e243]:
                        - button "open document menu options for test_document1" [ref=e244]
                    - row [ref=e247] [cursor=pointer]:
                      - cell [ref=e249]:
                        - checkbox "Document 2025 - Uncategorized - test_document1" [ref=e251]
                      - cell [ref=e254]:
                        - generic "Document Type Icon" [ref=e255]:
                          - img "Document Type - PDF" [ref=e256]
                      - cell "2025 - Uncategorized test_document1" [ref=e258]:
                        - generic [ref=e260]:
                          - generic [ref=e261]: 2025 - Uncategorized
                          - generic [ref=e262]: test_document1
                      - cell "10/15/2026 - 03:57 PM" [ref=e263]
                      - cell "No" [ref=e264]
                      - cell
                      - cell [ref=e265]:
                        - button "open document menu options for test_document1" [ref=e266]
                    - row [ref=e269] [cursor=pointer]:
                      - cell [ref=e271]:
                        - checkbox "Document 2025 - Uncategorized - test_document1" [ref=e273]
                      - cell [ref=e276]:
                        - generic "Document Type Icon" [ref=e277]:
                          - img "Document Type - PDF" [ref=e278]
                      - cell "2025 - Uncategorized test_document1" [ref=e280]:
                        - generic [ref=e282]:
                          - generic [ref=e283]: 2025 - Uncategorized
                          - generic [ref=e284]: test_document1
                      - cell "10/15/2026 - 03:59 PM" [ref=e285]
                      - cell "No" [ref=e286]
                      - cell
                      - cell [ref=e287]:
                        - button "open document menu options for test_document1" [ref=e288]
          - generic [ref=e292]:
            - heading "Activity Feed" [level=2] [ref=e293]
            - generic [ref=e297]:
              - generic [ref=e298]:
                - generic [ref=e300]:
                  - generic [ref=e301]: Today
                  - generic [ref=e302]: Today
                - generic [ref=e304]:
                  - generic [ref=e305]: N B
                  - generic [ref=e307]:
                    - generic "NiwTaxCaddy BlankData" [ref=e308]
                    - generic [ref=e309]: an hour ago
                    - paragraph [ref=e316]: has restored POM.pdf.
                  - link "View POM document" [ref=e317] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676070?workflow=view"
                    - generic [ref=e318]: VIEW
                - generic [ref=e322]:
                  - generic [ref=e323]: N B
                  - generic [ref=e325]:
                    - generic "NiwTaxCaddy BlankData" [ref=e326]
                    - generic [ref=e327]: an hour ago
                    - paragraph [ref=e334]: has deleted POM.pdf.
                - generic [ref=e336]:
                  - generic [ref=e337]: N B
                  - generic [ref=e339]:
                    - generic "NiwTaxCaddy BlankData" [ref=e340]
                    - generic [ref=e341]: an hour ago
                    - paragraph [ref=e348]: has uploaded test_document1.pdf.
                  - link "View test_document1 document" [ref=e349] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676241?workflow=view"
                    - generic [ref=e350]: VIEW
                - generic [ref=e354]:
                  - generic [ref=e355]: N B
                  - generic [ref=e357]:
                    - generic "NiwTaxCaddy BlankData" [ref=e358]
                    - generic [ref=e359]: an hour ago
                    - paragraph [ref=e366]: has uploaded test_document1.pdf.
                  - link "View test_document1 document" [ref=e367] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676233?workflow=view"
                    - generic [ref=e368]: VIEW
                - generic [ref=e372]:
                  - generic [ref=e373]: N B
                  - generic [ref=e375]:
                    - generic "NiwTaxCaddy BlankData" [ref=e376]
                    - generic [ref=e377]: an hour ago
                    - paragraph [ref=e384]: has restored POM.pdf.
                  - link "View POM document" [ref=e385] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676070?workflow=view"
                    - generic [ref=e386]: VIEW
                - generic [ref=e390]:
                  - generic [ref=e391]: N B
                  - generic [ref=e393]:
                    - generic "NiwTaxCaddy BlankData" [ref=e394]
                    - generic [ref=e395]: an hour ago
                    - paragraph [ref=e402]: has deleted POM.pdf.
                - generic [ref=e404]:
                  - generic [ref=e405]: N B
                  - generic [ref=e407]:
                    - generic "NiwTaxCaddy BlankData" [ref=e408]
                    - generic [ref=e409]: an hour ago
                    - paragraph [ref=e416]: has uploaded test_document1.pdf.
                  - link "View test_document1 document" [ref=e417] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676141?workflow=view"
                    - generic [ref=e418]: VIEW
                - generic [ref=e422]:
                  - generic [ref=e423]: N B
                  - generic [ref=e425]:
                    - generic "NiwTaxCaddy BlankData" [ref=e426]
                    - generic [ref=e427]: an hour ago
                    - paragraph [ref=e434]: has uploaded test_document1.pdf.
                  - link "View test_document1 document" [ref=e435] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676126?workflow=view"
                    - generic [ref=e436]: VIEW
                - generic [ref=e440]:
                  - generic [ref=e441]: N B
                  - generic [ref=e443]:
                    - generic "NiwTaxCaddy BlankData" [ref=e444]
                    - generic [ref=e445]: an hour ago
                    - paragraph [ref=e452]: has uploaded test_document1.pdf.
                  - link "View test_document1 document" [ref=e453] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676116?workflow=view"
                    - generic [ref=e454]: VIEW
                - generic [ref=e458]:
                  - generic [ref=e459]: N B
                  - generic [ref=e461]:
                    - generic "NiwTaxCaddy BlankData" [ref=e462]
                    - generic [ref=e463]: an hour ago
                    - paragraph [ref=e470]: has uploaded test_document1.pdf.
                  - link "View test_document1 document" [ref=e471] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676112?workflow=view"
                    - generic [ref=e472]: VIEW
                - generic [ref=e476]:
                  - generic [ref=e477]: N B
                  - generic [ref=e479]:
                    - generic "NiwTaxCaddy BlankData" [ref=e480]
                    - generic [ref=e481]: an hour ago
                    - paragraph [ref=e488]: has uploaded POM.pdf.
                  - link "View POM document" [ref=e489] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676070?workflow=view"
                    - generic [ref=e490]: VIEW
                - generic [ref=e494]:
                  - generic [ref=e495]: N B
                  - generic [ref=e497]:
                    - generic "NiwTaxCaddy BlankData" [ref=e498]
                    - generic [ref=e499]: an hour ago
                    - paragraph [ref=e506]: has deleted test_document1.pdf.
                  - button "Undo last action" [ref=e507] [cursor=pointer]:
                    - generic [ref=e508]: UNDO
                - generic [ref=e513]:
                  - generic [ref=e514]: N B
                  - generic [ref=e516]:
                    - generic "NiwTaxCaddy BlankData" [ref=e517]
                    - generic [ref=e518]: an hour ago
                    - paragraph [ref=e525]: has deleted test_document1.pdf.
                  - button "Undo last action" [ref=e526] [cursor=pointer]:
                    - generic [ref=e527]: UNDO
                - generic [ref=e532]:
                  - generic [ref=e533]: N B
                  - generic [ref=e535]:
                    - generic "NiwTaxCaddy BlankData" [ref=e536]
                    - generic [ref=e537]: an hour ago
                    - paragraph [ref=e544]: has deleted test_document1.pdf.
                  - button "Undo last action" [ref=e545] [cursor=pointer]:
                    - generic [ref=e546]: UNDO
                - generic [ref=e551]:
                  - generic [ref=e552]: N B
                  - generic [ref=e554]:
                    - generic "NiwTaxCaddy BlankData" [ref=e555]
                    - generic [ref=e556]: an hour ago
                    - paragraph [ref=e563]: has deleted test_document1.pdf.
                  - button "Undo last action" [ref=e564] [cursor=pointer]:
                    - generic [ref=e565]: UNDO
                - generic [ref=e570]:
                  - generic [ref=e571]: N B
                  - generic [ref=e573]:
                    - generic "NiwTaxCaddy BlankData" [ref=e574]
                    - generic [ref=e575]: 2 hours ago
                    - paragraph [ref=e582]: has uploaded test_document1.pdf.
                - generic [ref=e584]:
                  - generic [ref=e585]: N B
                  - generic [ref=e587]:
                    - generic "NiwTaxCaddy BlankData" [ref=e588]
                    - generic [ref=e589]: 2 hours ago
                    - paragraph [ref=e596]: has uploaded test_document1.pdf.
                - generic [ref=e598]:
                  - generic [ref=e599]: N B
                  - generic [ref=e601]:
                    - generic "NiwTaxCaddy BlankData" [ref=e602]
                    - generic [ref=e603]: 2 hours ago
                    - paragraph [ref=e610]: has uploaded test_document1.pdf.
                - generic [ref=e612]:
                  - generic [ref=e613]: N B
                  - generic [ref=e615]:
                    - generic "NiwTaxCaddy BlankData" [ref=e616]
                    - generic [ref=e617]: 2 hours ago
                    - paragraph [ref=e624]: has renamed test_document1.pdf to test_document1.pdf.
                - generic [ref=e626]:
                  - generic [ref=e627]: N B
                  - generic [ref=e629]:
                    - generic "NiwTaxCaddy BlankData" [ref=e630]
                    - generic [ref=e631]: 2 hours ago
                    - paragraph [ref=e638]: has uploaded test_document1.pdf.
              - generic [ref=e639]:
                - generic [ref=e641]:
                  - generic [ref=e642]: Wednesday, October 14, 2026
                  - generic [ref=e643]: Wednesday, October 14, 2026
                - generic [ref=e645]:
                  - generic [ref=e646]: N B
                  - generic [ref=e648]:
                    - generic "NiwTaxCaddy BlankData" [ref=e649]
                    - generic [ref=e650]: 3:27 PM
                    - paragraph [ref=e659]: has accepted TCprod-TR-03's Connection Request.
                - generic [ref=e661]:
                  - generic [ref=e662]: N F
                  - generic [ref=e664]:
                    - generic "Niwritti FSA" [ref=e665]
                    - generic [ref=e666]: 3:27 PM
                    - paragraph [ref=e673]: has sent a Connection Request.
            - link [ref=e674] [cursor=pointer]:
              - /url: "#/2025/full-activity-feed"
              - button "View Full History" [ref=e675]
  - button "Hello, have a question? Let’s chat." [ref=e678] [cursor=pointer]
```

# Test source

```ts
  1  | const path = require('path');
  2  | const { expect } = require('@playwright/test');
  3  | 
  4  | class DocumentPage {
  5  |     constructor(page) {
  6  |         this.page = page;
  7  |         
  8  |         // Navigation & Upload Locators
  9  |         this.documentTab = page.getByRole('tab', { name: 'Documents' });
  10 |         this.taxYearDropdown = page.locator("#dropdown--tax-year");
  11 |         this.uploadTab = page.locator("#tab-id-1");
  12 |         this.dragDropMsg = page.getByText('Drag and drop or click to upload documents like W-2s, 1099s, 1098s, Schedule K-1s, etc.', { exact: true });
  13 |         this.noDataMsg = page.locator("//span[@class='no-data-title']");
  14 |         this.uploadDocumentBtn = page.locator('button:has-text("UPLOAD DOCUMENTS")');
  15 |         this.decideLater = page.getByRole('button', { name: 'Decide Later' });
  16 |         this.closeBtn = page.getByText('Close');
  17 | 
  18 |         // Document Action Locators
  19 |         this.actionBtn = page.getByRole('button', { name: 'open document menu options for POM' });
  20 |         this.viewBtn = page.locator('li:has-text("View")');
  21 |         this.documentDetailsPage = page.getByRole('link', { name: 'Uploaded Documents' });
  22 |         this.docUploadedByText = page.getByTestId('docUploadedBy');
  23 |         this.downloadBtn = page.getByTestId('downloadBtn');
  24 |         
  25 |         // Modal & Management Locators
  26 |         this.moveToBtn = page.getByRole('button', { name: 'move to' });
  27 |         this.deleteBtn = page.getByRole('button', { name: 'Delete' });
  28 |         this.modalCloseBtn = page.getByTestId('modalCloseButton');
  29 |         this.yesBtn = page.getByRole('button', { name: 'Yes' });
  30 |         this.noBtn = page.getByRole('button', { name: 'No' });
  31 |         this.undoBtn = page.getByRole('button', { name: 'Undo last action' }).first();
  32 |         this.mainContent = page.locator('#mainContent');
  33 |     }
  34 | 
  35 |     async navigateToDocuments() {
  36 |         await this.documentTab.click();
  37 |         await expect(this.page).toHaveURL('https://consumer.taxcaddy.com/#/2025/tax-documents/uploaded');
  38 |     }
  39 | 
  40 |     async uploadDocument(fileName = 'test_document1.pdf') {
  41 |         const filePath = path.join(__dirname, '..', 'test-data', fileName);
  42 |         await this.uploadTab.click();      
  43 |         const fileInput = this.page.locator('input[type="file"]').first();
> 44 |         await fileInput.setInputFiles(filePath);
     |         ^ Error: ENOENT: no such file or directory, stat 'D:\niwrutti\automation\NIWAUTO\E2E_TaxCaddy_Consumer\tests\test-data\POM.pdf'
  45 |         await this.decideLater.click();
  46 |         await this.closeBtn.click();
  47 |     }
  48 | 
  49 |     async viewDocument() {
  50 |         await this.actionBtn.click();
  51 |         await this.viewBtn.click();
  52 |     }
  53 | 
  54 |     async downloadDocument() {
  55 |         await this.downloadBtn.click();
  56 |     }
  57 | 
  58 |     async interactWithMoveModal() {
  59 |         await this.moveToBtn.click();
  60 |         await this.modalCloseBtn.click();
  61 |         await this.mainContent.click();
  62 |     }
  63 | 
  64 |     async deleteDocument(confirm = true) {
  65 |         await this.deleteBtn.click();
  66 |         if (confirm) {
  67 |             await this.yesBtn.click();
  68 |         } else {
  69 |             await this.noBtn.click();
  70 |         }
  71 |     }
  72 | 
  73 |     async undoLastAction() {
  74 |         await this.undoBtn.click();
  75 |     }
  76 | 
  77 |     async restoreDocumentFromMenu() {
  78 |         // Fallback dropdown option selection if menu re-opens
  79 |         await this.page.locator('div').filter({ hasText: 'ViewDownloadEdit Document' }).nth(1).click();
  80 |         await this.mainContent.click();
  81 |     }
  82 | }
  83 | 
  84 | // Backwards compatibility for the typo'd method name
  85 | DocumentPage.prototype.uplaodDocument = DocumentPage.prototype.uploadDocument;
  86 | 
  87 | module.exports = { DocumentPage };
```