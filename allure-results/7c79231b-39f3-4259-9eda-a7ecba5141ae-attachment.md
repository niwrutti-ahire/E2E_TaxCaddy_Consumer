# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\documents.spec.js >> Document Page Test Cases >> should navigate to the Documents page
- Location: tests\specs\documents.spec.js:25:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('tab', { name: 'Documents' })
Expected: visible
Error: strict mode violation: getByRole('tab', { name: 'Documents' }) resolved to 2 elements:
    1) <a role="tab" tabindex="0" aria-selected="true" href="#/2025/tax-documents" class="MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textSecondary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-colorSecondary MuiButton-root MuiButton-text MuiButton-textSecondary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-colorSecondary jIfHd CiQ32 css-19q2jls">…</a> aka getByRole('tab', { name: 'Documents', exact: true })
    2) <button role="tab" tabindex="0" type="button" id="tab-id-1" value="uploaded" aria-pressed="true" aria-selected="true" aria-controls="Uploaded Documents (9)" class="MuiButtonBase-root MuiToggleButtonGroup-grouped MuiToggleButtonGroup-groupedHorizontal MuiToggleButton-root Mui-selected MuiToggleButton-sizeMedium MuiToggleButton-primary MuiToggleButtonGroup-grouped MuiToggleButtonGroup-groupedHorizontal MuiToggleButtonGroup-lastButton css-zm3efk">…</button> aka getByRole('tab', { name: 'Uploaded Documents (9)' })

Call log:
  - Expect "toBeVisible" getByRole('tab', { name: 'Documents' }) with timeout 5000ms
  - waiting for getByRole('tab', { name: 'Documents' })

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
                  - tab "Uploaded Documents (9)" [selected] [ref=e102] [cursor=pointer]
                - alert [ref=e103]:
                  - button "DOWNLOAD" [disabled]
              - button "Drag and drop or click to upload documents like W-2s, 1099s, 1098s, Schedule K-1s, etc." [ref=e105] [cursor=pointer]
              - generic [ref=e109]:
                - generic [ref=e111] [cursor=pointer]:
                  - checkbox "Select All" [ref=e113]
                  - generic [ref=e116]: Select All
                - table "Uncategorized" [ref=e118]:
                  - heading "Uncategorized (9)" [level=3] [ref=e119]:
                    - generic "Uncategorized" [ref=e120]
                    - generic [ref=e121]: (9)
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
                    - row [ref=e291] [cursor=pointer]:
                      - cell [ref=e293]:
                        - checkbox "Document 2025 - Uncategorized - test_document1" [ref=e295]
                      - cell [ref=e298]:
                        - generic "Document Type Icon" [ref=e299]:
                          - img "Document Type - PDF" [ref=e300]
                      - cell "2025 - Uncategorized test_document1" [ref=e302]:
                        - generic [ref=e304]:
                          - generic [ref=e305]: 2025 - Uncategorized
                          - generic [ref=e306]: test_document1
                      - cell "10/15/2026 - 04:50 PM" [ref=e307]
                      - cell "No" [ref=e308]
                      - cell
                      - cell [ref=e309]:
                        - button "open document menu options for test_document1" [ref=e310]
                    - row [ref=e313] [cursor=pointer]:
                      - cell [ref=e315]:
                        - checkbox "Document 2025 - Uncategorized - test_document1" [ref=e317]
                      - cell [ref=e320]:
                        - generic "Document Type Icon" [ref=e321]:
                          - img "Document Type - PDF" [ref=e322]
                      - cell "2025 - Uncategorized test_document1" [ref=e324]:
                        - generic [ref=e326]:
                          - generic [ref=e327]: 2025 - Uncategorized
                          - generic [ref=e328]: test_document1
                      - cell "10/15/2026 - 04:51 PM" [ref=e329]
                      - cell "No" [ref=e330]
                      - cell
                      - cell [ref=e331]:
                        - button "open document menu options for test_document1" [ref=e332]
          - generic [ref=e336]:
            - heading "Activity Feed" [level=2] [ref=e337]
            - generic [ref=e341]:
              - generic [ref=e342]:
                - generic [ref=e344]:
                  - generic [ref=e345]: Today
                  - generic [ref=e346]: Today
                - generic [ref=e348]:
                  - generic [ref=e349]: N B
                  - generic [ref=e351]:
                    - generic "NiwTaxCaddy BlankData" [ref=e352]
                    - generic [ref=e353]: 2 hours ago
                    - paragraph [ref=e360]: has restored POM.pdf.
                  - link "View POM document" [ref=e361] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676070?workflow=view"
                    - generic [ref=e362]: VIEW
                - generic [ref=e366]:
                  - generic [ref=e367]: N B
                  - generic [ref=e369]:
                    - generic "NiwTaxCaddy BlankData" [ref=e370]
                    - generic [ref=e371]: 2 hours ago
                    - paragraph [ref=e378]: has deleted POM.pdf.
                - generic [ref=e380]:
                  - generic [ref=e381]: N B
                  - generic [ref=e383]:
                    - generic "NiwTaxCaddy BlankData" [ref=e384]
                    - generic [ref=e385]: 2 hours ago
                    - paragraph [ref=e392]: has uploaded test_document1.pdf.
                  - link "View test_document1 document" [ref=e393] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676356?workflow=view"
                    - generic [ref=e394]: VIEW
                - generic [ref=e398]:
                  - generic [ref=e399]: N B
                  - generic [ref=e401]:
                    - generic "NiwTaxCaddy BlankData" [ref=e402]
                    - generic [ref=e403]: 2 hours ago
                    - paragraph [ref=e410]: has uploaded test_document1.pdf.
                  - link "View test_document1 document" [ref=e411] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676354?workflow=view"
                    - generic [ref=e412]: VIEW
                - generic [ref=e416]:
                  - generic [ref=e417]: N B
                  - generic [ref=e419]:
                    - generic "NiwTaxCaddy BlankData" [ref=e420]
                    - generic [ref=e421]: 3 hours ago
                    - paragraph [ref=e428]: has restored POM.pdf.
                  - link "View POM document" [ref=e429] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676070?workflow=view"
                    - generic [ref=e430]: VIEW
                - generic [ref=e434]:
                  - generic [ref=e435]: N B
                  - generic [ref=e437]:
                    - generic "NiwTaxCaddy BlankData" [ref=e438]
                    - generic [ref=e439]: 3 hours ago
                    - paragraph [ref=e446]: has deleted POM.pdf.
                - generic [ref=e448]:
                  - generic [ref=e449]: N B
                  - generic [ref=e451]:
                    - generic "NiwTaxCaddy BlankData" [ref=e452]
                    - generic [ref=e453]: 3 hours ago
                    - paragraph [ref=e460]: has uploaded test_document1.pdf.
                  - link "View test_document1 document" [ref=e461] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676241?workflow=view"
                    - generic [ref=e462]: VIEW
                - generic [ref=e466]:
                  - generic [ref=e467]: N B
                  - generic [ref=e469]:
                    - generic "NiwTaxCaddy BlankData" [ref=e470]
                    - generic [ref=e471]: 3 hours ago
                    - paragraph [ref=e478]: has uploaded test_document1.pdf.
                  - link "View test_document1 document" [ref=e479] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676233?workflow=view"
                    - generic [ref=e480]: VIEW
                - generic [ref=e484]:
                  - generic [ref=e485]: N B
                  - generic [ref=e487]:
                    - generic "NiwTaxCaddy BlankData" [ref=e488]
                    - generic [ref=e489]: 3 hours ago
                    - paragraph [ref=e496]: has restored POM.pdf.
                  - link "View POM document" [ref=e497] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676070?workflow=view"
                    - generic [ref=e498]: VIEW
                - generic [ref=e502]:
                  - generic [ref=e503]: N B
                  - generic [ref=e505]:
                    - generic "NiwTaxCaddy BlankData" [ref=e506]
                    - generic [ref=e507]: 3 hours ago
                    - paragraph [ref=e514]: has deleted POM.pdf.
                - generic [ref=e516]:
                  - generic [ref=e517]: N B
                  - generic [ref=e519]:
                    - generic "NiwTaxCaddy BlankData" [ref=e520]
                    - generic [ref=e521]: 3 hours ago
                    - paragraph [ref=e528]: has uploaded test_document1.pdf.
                  - link "View test_document1 document" [ref=e529] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676141?workflow=view"
                    - generic [ref=e530]: VIEW
                - generic [ref=e534]:
                  - generic [ref=e535]: N B
                  - generic [ref=e537]:
                    - generic "NiwTaxCaddy BlankData" [ref=e538]
                    - generic [ref=e539]: 3 hours ago
                    - paragraph [ref=e546]: has uploaded test_document1.pdf.
                  - link "View test_document1 document" [ref=e547] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676126?workflow=view"
                    - generic [ref=e548]: VIEW
                - generic [ref=e552]:
                  - generic [ref=e553]: N B
                  - generic [ref=e555]:
                    - generic "NiwTaxCaddy BlankData" [ref=e556]
                    - generic [ref=e557]: 3 hours ago
                    - paragraph [ref=e564]: has uploaded test_document1.pdf.
                  - link "View test_document1 document" [ref=e565] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676116?workflow=view"
                    - generic [ref=e566]: VIEW
                - generic [ref=e570]:
                  - generic [ref=e571]: N B
                  - generic [ref=e573]:
                    - generic "NiwTaxCaddy BlankData" [ref=e574]
                    - generic [ref=e575]: 3 hours ago
                    - paragraph [ref=e582]: has uploaded test_document1.pdf.
                  - link "View test_document1 document" [ref=e583] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676112?workflow=view"
                    - generic [ref=e584]: VIEW
                - generic [ref=e588]:
                  - generic [ref=e589]: N B
                  - generic [ref=e591]:
                    - generic "NiwTaxCaddy BlankData" [ref=e592]
                    - generic [ref=e593]: 4 hours ago
                    - paragraph [ref=e600]: has uploaded POM.pdf.
                  - link "View POM document" [ref=e601] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676070?workflow=view"
                    - generic [ref=e602]: VIEW
                - generic [ref=e606]:
                  - generic [ref=e607]: N B
                  - generic [ref=e609]:
                    - generic "NiwTaxCaddy BlankData" [ref=e610]
                    - generic [ref=e611]: 4 hours ago
                    - paragraph [ref=e618]: has deleted test_document1.pdf.
                  - button "Undo last action" [ref=e619] [cursor=pointer]:
                    - generic [ref=e620]: UNDO
                - generic [ref=e625]:
                  - generic [ref=e626]: N B
                  - generic [ref=e628]:
                    - generic "NiwTaxCaddy BlankData" [ref=e629]
                    - generic [ref=e630]: 4 hours ago
                    - paragraph [ref=e637]: has deleted test_document1.pdf.
                  - button "Undo last action" [ref=e638] [cursor=pointer]:
                    - generic [ref=e639]: UNDO
                - generic [ref=e644]:
                  - generic [ref=e645]: N B
                  - generic [ref=e647]:
                    - generic "NiwTaxCaddy BlankData" [ref=e648]
                    - generic [ref=e649]: 4 hours ago
                    - paragraph [ref=e656]: has deleted test_document1.pdf.
                  - button "Undo last action" [ref=e657] [cursor=pointer]:
                    - generic [ref=e658]: UNDO
                - generic [ref=e663]:
                  - generic [ref=e664]: N B
                  - generic [ref=e666]:
                    - generic "NiwTaxCaddy BlankData" [ref=e667]
                    - generic [ref=e668]: 4 hours ago
                    - paragraph [ref=e675]: has deleted test_document1.pdf.
                  - button "Undo last action" [ref=e676] [cursor=pointer]:
                    - generic [ref=e677]: UNDO
                - generic [ref=e682]:
                  - generic [ref=e683]: N B
                  - generic [ref=e685]:
                    - generic "NiwTaxCaddy BlankData" [ref=e686]
                    - generic [ref=e687]: 4 hours ago
                    - paragraph [ref=e694]: has uploaded test_document1.pdf.
                - generic [ref=e696]:
                  - generic [ref=e697]: N B
                  - generic [ref=e699]:
                    - generic "NiwTaxCaddy BlankData" [ref=e700]
                    - generic [ref=e701]: 4 hours ago
                    - paragraph [ref=e708]: has uploaded test_document1.pdf.
                - generic [ref=e710]:
                  - generic [ref=e711]: N B
                  - generic [ref=e713]:
                    - generic "NiwTaxCaddy BlankData" [ref=e714]
                    - generic [ref=e715]: 4 hours ago
                    - paragraph [ref=e722]: has uploaded test_document1.pdf.
                - generic [ref=e724]:
                  - generic [ref=e725]: N B
                  - generic [ref=e727]:
                    - generic "NiwTaxCaddy BlankData" [ref=e728]
                    - generic [ref=e729]: 4 hours ago
                    - paragraph [ref=e736]: has renamed test_document1.pdf to test_document1.pdf.
                - generic [ref=e738]:
                  - generic [ref=e739]: N B
                  - generic [ref=e741]:
                    - generic "NiwTaxCaddy BlankData" [ref=e742]
                    - generic [ref=e743]: 4 hours ago
                    - paragraph [ref=e750]: has uploaded test_document1.pdf.
              - generic [ref=e751]:
                - generic [ref=e753]:
                  - generic [ref=e754]: Wednesday, October 14, 2026
                  - generic [ref=e755]: Wednesday, October 14, 2026
                - generic [ref=e757]:
                  - generic [ref=e758]: N B
                  - generic [ref=e760]:
                    - generic "NiwTaxCaddy BlankData" [ref=e761]
                    - generic [ref=e762]: 3:27 PM
                    - paragraph [ref=e771]: has accepted TCprod-TR-03's Connection Request.
                - generic [ref=e773]:
                  - generic [ref=e774]: N F
                  - generic [ref=e776]:
                    - generic "Niwritti FSA" [ref=e777]
                    - generic [ref=e778]: 3:27 PM
                    - paragraph [ref=e785]: has sent a Connection Request.
            - link [ref=e786] [cursor=pointer]:
              - /url: "#/2025/full-activity-feed"
              - button "View Full History" [ref=e787]
  - button "Hello, have a question? Let’s chat." [ref=e790] [cursor=pointer]
```

# Test source

```ts
  1  | // `test` comes from the custom auth fixture (adds `authedPage`)
  2  | const { test } = require('../utils/auth');
  3  | const { expect } = require('@playwright/test');
  4  | const { DocumentPage } = require('../pages/document.po');
  5  | 
  6  | // Test data
  7  | const UPLOAD_FILE = 'test_document1.pdf';
  8  | const UPLOAD_DOC_NAME = 'test_document1'; // display name in the documents table (no extension)
  9  | const EXISTING_DOC_NAME = 'POM';          // document already present in the account
  10 | 
  11 | // Login happens exactly ONCE per worker via the `authedPage` fixture
  12 | // (tests/utils/auth.js); every test below reuses that authenticated page.
  13 | // Serial mode: lifecycle tests share state -> run in order, stop on failure.
  14 | test.describe.serial('Document Page Test Cases', () => {
  15 |     let documentPage;
  16 | 
  17 |     test.beforeEach(async ({ authedPage }) => {
  18 |         documentPage = new DocumentPage(authedPage);
  19 |         await test.step('Navigate to the Documents page', async () => {
  20 |             await documentPage.goto();
  21 |             await documentPage.expectLoaded();
  22 |         });
  23 |     });
  24 | 
  25 |     test('should navigate to the Documents page', async () => {
  26 |         // Load assertions are covered by goto() / expectLoaded() in beforeEach
> 27 |         await expect(documentPage.documentTab).toBeVisible("documents");
     |                                                ^ Error: expect(locator).toBeVisible() failed
  28 |     });
  29 | 
  30 |     test('should upload a document', async () => {
  31 |         await test.step('Upload a PDF via the upload tab', async () => {
  32 |             await documentPage.uploadDocument(UPLOAD_FILE);
  33 |         });
  34 | 
  35 |         await test.step('Verify success toast and the document appears in the list', async () => {
  36 |             await documentPage.expectUploadSuccess(UPLOAD_DOC_NAME);
  37 |         });
  38 |     });
  39 | 
  40 |     test('should view a document and verify the details page', async () => {
  41 |         await test.step('Open the document details view', async () => {
  42 |             await documentPage.viewDocument(EXISTING_DOC_NAME);
  43 |         });
  44 | 
  45 |         await test.step('Verify document details and available actions', async () => {
  46 |             await documentPage.expectDocumentDetailsLoaded();
  47 |         });
  48 |     });
  49 | 
  50 |     test('should verify the Move To modal can be opened and closed', async () => {
  51 |         await documentPage.interactWithMoveModal();
  52 |         await expect(documentPage.mainContent).toContainText('Uploaded');
  53 |     });
  54 | 
  55 |     test('should verify the document lifecycle: delete then undo', async () => {
  56 |         await test.step('Delete the document with confirmation', async () => {
  57 |             await documentPage.deleteDocument(UPLOAD_DOC_NAME, true);
  58 |         });
  59 | 
  60 |         await test.step('Undo the deletion', async () => {
  61 |             await documentPage.undoLastAction();
  62 |         });
  63 | 
  64 |         await test.step('Verify the restore event appears in the activity feed', async () => {
  65 |             await documentPage.expectActivityFeedContains('has restored');
  66 |         });
  67 |     });
  68 | });
  69 | 
```