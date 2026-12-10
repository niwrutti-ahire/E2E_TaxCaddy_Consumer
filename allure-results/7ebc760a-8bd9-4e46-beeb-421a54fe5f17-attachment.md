# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\documents.spec.js >> Document Page Test Cases >> should upload a document
- Location: tests\specs\documents.spec.js:31:5

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Close' }) resolved to 2 elements:
    1) <button tabindex="0" type="button" aria-label="Close" data-testid="modalCloseButton" class="MuiButtonBase-root MuiIconButton-root MuiIconButton-colorInherit MuiIconButton-sizeLarge css-bdz3il">…</button> aka getByTestId('modalCloseButton')
    2) <button tabindex="0" type="button" class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-containedPrimary MuiButton-sizeMedium MuiButton-containedSizeMedium MuiButton-colorPrimary MuiButton-root MuiButton-contained MuiButton-containedPrimary MuiButton-sizeMedium MuiButton-containedSizeMedium MuiButton-colorPrimary luSoQ css-iqwo39">…</button> aka getByText('Close')

Call log:
  - waiting for getByRole('button', { name: 'Close' })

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
            - generic [ref=e83]:
              - button [ref=e84] [cursor=pointer]: done uploading
              - button [ref=e85] [cursor=pointer]:
                - generic [ref=e89]: Smart Links
          - generic [ref=e90]: "Phase: Gather & Prepare"
        - generic [ref=e94]:
          - generic [ref=e95]:
            - heading [level=1] [ref=e96]: View Requested Items and Manage Your Documents
            - generic [ref=e97]:
              - generic [ref=e98]:
                - heading [level=2] [ref=e99]: Uploaded Documents
                - tablist [ref=e100]:
                  - tab [ref=e101] [cursor=pointer]: Requested Items (0)
                  - tab [selected] [ref=e102] [cursor=pointer]: Uploaded Documents (9)
                - alert [ref=e103]:
                  - button [disabled]:
                    - generic: DOWNLOAD
              - button [ref=e105] [cursor=pointer]:
                - generic [ref=e108]: Drag and drop or click to upload documents like W-2s, 1099s, 1098s, Schedule K-1s, etc.
              - generic [ref=e109]:
                - generic [ref=e111] [cursor=pointer]:
                  - checkbox [ref=e113]
                  - generic [ref=e116]: Select All
                - table [ref=e118]:
                  - heading [level=3] [ref=e119]:
                    - generic [ref=e120]: Uncategorized
                    - generic [ref=e121]: (9)
                  - rowgroup [ref=e122]:
                    - row [ref=e123]:
                      - columnheader [ref=e124]:
                        - checkbox [ref=e126] [cursor=pointer]
                      - columnheader [ref=e129]: Type
                      - columnheader [ref=e130]: Document Name
                      - columnheader [ref=e131]: Uploaded On
                      - columnheader [ref=e132]: Document Request
                      - columnheader [ref=e133]: Categorization
                      - columnheader [ref=e134]: Actions
                  - rowgroup [ref=e136]:
                    - row [ref=e137] [cursor=pointer]:
                      - cell [ref=e139]:
                        - checkbox [ref=e141]
                      - cell [ref=e144]
                      - cell [ref=e148]:
                        - generic [ref=e150]:
                          - generic [ref=e151]: 2025 - Uncategorized
                          - generic [ref=e152]: POM
                      - cell [ref=e153]: 10/15/2026 - 03:20 PM
                      - cell [ref=e154]: "No"
                      - cell [ref=e155]:
                        - button [ref=e156]
                    - row [ref=e159] [cursor=pointer]:
                      - cell [ref=e161]:
                        - checkbox [ref=e163]
                      - cell [ref=e166]
                      - cell [ref=e170]:
                        - generic [ref=e172]:
                          - generic [ref=e173]: 2025 - Uncategorized
                          - generic [ref=e174]: test_document1
                      - cell [ref=e175]: 10/15/2026 - 03:42 PM
                      - cell [ref=e176]: "No"
                      - cell [ref=e177]:
                        - button [ref=e178]
                    - row [ref=e181] [cursor=pointer]:
                      - cell [ref=e183]:
                        - checkbox [ref=e185]
                      - cell [ref=e188]
                      - cell [ref=e192]:
                        - generic [ref=e194]:
                          - generic [ref=e195]: 2025 - Uncategorized
                          - generic [ref=e196]: test_document1
                      - cell [ref=e197]: 10/15/2026 - 03:45 PM
                      - cell [ref=e198]: "No"
                      - cell [ref=e199]:
                        - button [ref=e200]
                    - row [ref=e203] [cursor=pointer]:
                      - cell [ref=e205]:
                        - checkbox [ref=e207]
                      - cell [ref=e210]
                      - cell [ref=e214]:
                        - generic [ref=e216]:
                          - generic [ref=e217]: 2025 - Uncategorized
                          - generic [ref=e218]: test_document1
                      - cell [ref=e219]: 10/15/2026 - 03:49 PM
                      - cell [ref=e220]: "No"
                      - cell [ref=e221]:
                        - button [ref=e222]
                    - row [ref=e225] [cursor=pointer]:
                      - cell [ref=e227]:
                        - checkbox [ref=e229]
                      - cell [ref=e232]
                      - cell [ref=e236]:
                        - generic [ref=e238]:
                          - generic [ref=e239]: 2025 - Uncategorized
                          - generic [ref=e240]: test_document1
                      - cell [ref=e241]: 10/15/2026 - 03:50 PM
                      - cell [ref=e242]: "No"
                      - cell [ref=e243]:
                        - button [ref=e244]
                    - row [ref=e247] [cursor=pointer]:
                      - cell [ref=e249]:
                        - checkbox [ref=e251]
                      - cell [ref=e254]
                      - cell [ref=e258]:
                        - generic [ref=e260]:
                          - generic [ref=e261]: 2025 - Uncategorized
                          - generic [ref=e262]: test_document1
                      - cell [ref=e263]: 10/15/2026 - 03:57 PM
                      - cell [ref=e264]: "No"
                      - cell [ref=e265]:
                        - button [ref=e266]
                    - row [ref=e269] [cursor=pointer]:
                      - cell [ref=e271]:
                        - checkbox [ref=e273]
                      - cell [ref=e276]
                      - cell [ref=e280]:
                        - generic [ref=e282]:
                          - generic [ref=e283]: 2025 - Uncategorized
                          - generic [ref=e284]: test_document1
                      - cell [ref=e285]: 10/15/2026 - 03:59 PM
                      - cell [ref=e286]: "No"
                      - cell [ref=e287]:
                        - button [ref=e288]
                    - row [ref=e291] [cursor=pointer]:
                      - cell [ref=e293]:
                        - checkbox [ref=e295]
                      - cell [ref=e298]
                      - cell [ref=e302]:
                        - generic [ref=e304]:
                          - generic [ref=e305]: 2025 - Uncategorized
                          - generic [ref=e306]: test_document1
                      - cell [ref=e307]: 10/15/2026 - 04:50 PM
                      - cell [ref=e308]: "No"
                      - cell [ref=e309]:
                        - button [ref=e310]
                    - row [ref=e313] [cursor=pointer]:
                      - cell [ref=e315]:
                        - checkbox [ref=e317]
                      - cell [ref=e320]
                      - cell [ref=e324]:
                        - generic [ref=e326]:
                          - generic [ref=e327]: 2025 - Uncategorized
                          - generic [ref=e328]: test_document1
                      - cell [ref=e329]: 10/15/2026 - 04:51 PM
                      - cell [ref=e330]: "No"
                      - cell [ref=e331]:
                        - button [ref=e332]
          - generic [ref=e336]:
            - heading [level=2] [ref=e337]: Activity Feed
            - generic [ref=e341]:
              - generic [ref=e342]:
                - generic [ref=e344]:
                  - generic [ref=e345]: Today
                  - generic [ref=e346]: Today
                - generic [ref=e348]:
                  - generic [ref=e349]: N B
                  - generic [ref=e351]:
                    - generic [ref=e352]: NiwTaxCaddy BlankData
                    - generic [ref=e353]: 2 hours ago
                    - paragraph [ref=e360]: has restored POM.pdf.
                  - link [ref=e361] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676070?workflow=view"
                    - generic [ref=e362]: VIEW
                - generic [ref=e366]:
                  - generic [ref=e367]: N B
                  - generic [ref=e369]:
                    - generic [ref=e370]: NiwTaxCaddy BlankData
                    - generic [ref=e371]: 2 hours ago
                    - paragraph [ref=e378]: has deleted POM.pdf.
                - generic [ref=e380]:
                  - generic [ref=e381]: N B
                  - generic [ref=e383]:
                    - generic [ref=e384]: NiwTaxCaddy BlankData
                    - generic [ref=e385]: 2 hours ago
                    - paragraph [ref=e392]: has uploaded test_document1.pdf.
                  - link [ref=e393] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676356?workflow=view"
                    - generic [ref=e394]: VIEW
                - generic [ref=e398]:
                  - generic [ref=e399]: N B
                  - generic [ref=e401]:
                    - generic [ref=e402]: NiwTaxCaddy BlankData
                    - generic [ref=e403]: 2 hours ago
                    - paragraph [ref=e410]: has uploaded test_document1.pdf.
                  - link [ref=e411] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676354?workflow=view"
                    - generic [ref=e412]: VIEW
                - generic [ref=e416]:
                  - generic [ref=e417]: N B
                  - generic [ref=e419]:
                    - generic [ref=e420]: NiwTaxCaddy BlankData
                    - generic [ref=e421]: 3 hours ago
                    - paragraph [ref=e428]: has restored POM.pdf.
                  - link [ref=e429] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676070?workflow=view"
                    - generic [ref=e430]: VIEW
                - generic [ref=e434]:
                  - generic [ref=e435]: N B
                  - generic [ref=e437]:
                    - generic [ref=e438]: NiwTaxCaddy BlankData
                    - generic [ref=e439]: 3 hours ago
                    - paragraph [ref=e446]: has deleted POM.pdf.
                - generic [ref=e448]:
                  - generic [ref=e449]: N B
                  - generic [ref=e451]:
                    - generic [ref=e452]: NiwTaxCaddy BlankData
                    - generic [ref=e453]: 3 hours ago
                    - paragraph [ref=e460]: has uploaded test_document1.pdf.
                  - link [ref=e461] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676241?workflow=view"
                    - generic [ref=e462]: VIEW
                - generic [ref=e466]:
                  - generic [ref=e467]: N B
                  - generic [ref=e469]:
                    - generic [ref=e470]: NiwTaxCaddy BlankData
                    - generic [ref=e471]: 3 hours ago
                    - paragraph [ref=e478]: has uploaded test_document1.pdf.
                  - link [ref=e479] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676233?workflow=view"
                    - generic [ref=e480]: VIEW
                - generic [ref=e484]:
                  - generic [ref=e485]: N B
                  - generic [ref=e487]:
                    - generic [ref=e488]: NiwTaxCaddy BlankData
                    - generic [ref=e489]: 3 hours ago
                    - paragraph [ref=e496]: has restored POM.pdf.
                  - link [ref=e497] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676070?workflow=view"
                    - generic [ref=e498]: VIEW
                - generic [ref=e502]:
                  - generic [ref=e503]: N B
                  - generic [ref=e505]:
                    - generic [ref=e506]: NiwTaxCaddy BlankData
                    - generic [ref=e507]: 3 hours ago
                    - paragraph [ref=e514]: has deleted POM.pdf.
                - generic [ref=e516]:
                  - generic [ref=e517]: N B
                  - generic [ref=e519]:
                    - generic [ref=e520]: NiwTaxCaddy BlankData
                    - generic [ref=e521]: 3 hours ago
                    - paragraph [ref=e528]: has uploaded test_document1.pdf.
                  - link [ref=e529] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676141?workflow=view"
                    - generic [ref=e530]: VIEW
                - generic [ref=e534]:
                  - generic [ref=e535]: N B
                  - generic [ref=e537]:
                    - generic [ref=e538]: NiwTaxCaddy BlankData
                    - generic [ref=e539]: 3 hours ago
                    - paragraph [ref=e546]: has uploaded test_document1.pdf.
                  - link [ref=e547] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676126?workflow=view"
                    - generic [ref=e548]: VIEW
                - generic [ref=e552]:
                  - generic [ref=e553]: N B
                  - generic [ref=e555]:
                    - generic [ref=e556]: NiwTaxCaddy BlankData
                    - generic [ref=e557]: 3 hours ago
                    - paragraph [ref=e564]: has uploaded test_document1.pdf.
                  - link [ref=e565] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676116?workflow=view"
                    - generic [ref=e566]: VIEW
                - generic [ref=e570]:
                  - generic [ref=e571]: N B
                  - generic [ref=e573]:
                    - generic [ref=e574]: NiwTaxCaddy BlankData
                    - generic [ref=e575]: 3 hours ago
                    - paragraph [ref=e582]: has uploaded test_document1.pdf.
                  - link [ref=e583] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676112?workflow=view"
                    - generic [ref=e584]: VIEW
                - generic [ref=e588]:
                  - generic [ref=e589]: N B
                  - generic [ref=e591]:
                    - generic [ref=e592]: NiwTaxCaddy BlankData
                    - generic [ref=e593]: 4 hours ago
                    - paragraph [ref=e600]: has uploaded POM.pdf.
                  - link [ref=e601] [cursor=pointer]:
                    - /url: "#/2025/tax-document/1010676070?workflow=view"
                    - generic [ref=e602]: VIEW
                - generic [ref=e606]:
                  - generic [ref=e607]: N B
                  - generic [ref=e609]:
                    - generic [ref=e610]: NiwTaxCaddy BlankData
                    - generic [ref=e611]: 4 hours ago
                    - paragraph [ref=e618]: has deleted test_document1.pdf.
                  - button [ref=e619] [cursor=pointer]:
                    - generic [ref=e620]: UNDO
                - generic [ref=e625]:
                  - generic [ref=e626]: N B
                  - generic [ref=e628]:
                    - generic [ref=e629]: NiwTaxCaddy BlankData
                    - generic [ref=e630]: 4 hours ago
                    - paragraph [ref=e637]: has deleted test_document1.pdf.
                  - button [ref=e638] [cursor=pointer]:
                    - generic [ref=e639]: UNDO
                - generic [ref=e644]:
                  - generic [ref=e645]: N B
                  - generic [ref=e647]:
                    - generic [ref=e648]: NiwTaxCaddy BlankData
                    - generic [ref=e649]: 4 hours ago
                    - paragraph [ref=e656]: has deleted test_document1.pdf.
                  - button [ref=e657] [cursor=pointer]:
                    - generic [ref=e658]: UNDO
                - generic [ref=e663]:
                  - generic [ref=e664]: N B
                  - generic [ref=e666]:
                    - generic [ref=e667]: NiwTaxCaddy BlankData
                    - generic [ref=e668]: 4 hours ago
                    - paragraph [ref=e675]: has deleted test_document1.pdf.
                  - button [ref=e676] [cursor=pointer]:
                    - generic [ref=e677]: UNDO
                - generic [ref=e682]:
                  - generic [ref=e683]: N B
                  - generic [ref=e685]:
                    - generic [ref=e686]: NiwTaxCaddy BlankData
                    - generic [ref=e687]: 4 hours ago
                    - paragraph [ref=e694]: has uploaded test_document1.pdf.
                - generic [ref=e696]:
                  - generic [ref=e697]: N B
                  - generic [ref=e699]:
                    - generic [ref=e700]: NiwTaxCaddy BlankData
                    - generic [ref=e701]: 4 hours ago
                    - paragraph [ref=e708]: has uploaded test_document1.pdf.
                - generic [ref=e710]:
                  - generic [ref=e711]: N B
                  - generic [ref=e713]:
                    - generic [ref=e714]: NiwTaxCaddy BlankData
                    - generic [ref=e715]: 4 hours ago
                    - paragraph [ref=e722]: has uploaded test_document1.pdf.
                - generic [ref=e724]:
                  - generic [ref=e725]: N B
                  - generic [ref=e727]:
                    - generic [ref=e728]: NiwTaxCaddy BlankData
                    - generic [ref=e729]: 4 hours ago
                    - paragraph [ref=e736]: has renamed test_document1.pdf to test_document1.pdf.
                - generic [ref=e738]:
                  - generic [ref=e739]: N B
                  - generic [ref=e741]:
                    - generic [ref=e742]: NiwTaxCaddy BlankData
                    - generic [ref=e743]: 4 hours ago
                    - paragraph [ref=e750]: has uploaded test_document1.pdf.
              - generic [ref=e751]:
                - generic [ref=e753]:
                  - generic [ref=e754]: Wednesday, October 14, 2026
                  - generic [ref=e755]: Wednesday, October 14, 2026
                - generic [ref=e757]:
                  - generic [ref=e758]: N B
                  - generic [ref=e760]:
                    - generic [ref=e761]: NiwTaxCaddy BlankData
                    - generic [ref=e762]: 3:27 PM
                    - paragraph [ref=e771]: has accepted TCprod-TR-03's Connection Request.
                - generic [ref=e773]:
                  - generic [ref=e774]: N F
                  - generic [ref=e776]:
                    - generic [ref=e777]: Niwritti FSA
                    - generic [ref=e778]: 3:27 PM
                    - paragraph [ref=e785]: has sent a Connection Request.
            - link [ref=e786] [cursor=pointer]:
              - /url: "#/2025/full-activity-feed"
              - button [ref=e787]: View Full History
  - button [ref=e790] [cursor=pointer]
  - dialog [ref=e797]:
    - heading "Upload Documents" [level=2] [ref=e798]
    - button "Close" [ref=e799] [cursor=pointer]
    - generic [ref=e802]:
      - generic [ref=e803]: Uploading files. You can assign a category later under the Uploaded Documents tab.
      - generic [ref=e804]:
        - button "Drag and drop or click to upload documents" [ref=e806] [cursor=pointer]
        - paragraph [ref=e810]: "Accepted file formats are: .pdf, .doc, .docx, .xls, .xlsx"
        - status [ref=e811]: "Files Uploaded: (0)"
    - button "Close" [active] [ref=e813] [cursor=pointer]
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
  27  |         this.docRow = (docName) => page.getByRole('row', { name: new RegExp(docName) });
  28  |         this.docActionBtn = (docName) =>
  29  |             page.getByRole('button', { name: `open document menu options for ${docName}` });
  30  | 
  31  |         // ---------- Context menu / document details ----------
  32  |         this.viewMenuItem = page.getByRole('menuitem', { name: 'View' });
  33  |         this.documentDetailsPage = page.getByRole('link', { name: 'Uploaded Documents' });
  34  |         this.docUploadedByText = page.getByTestId('docUploadedBy');
  35  |         this.downloadBtn = page.getByTestId('downloadBtn');
  36  |         this.moveToBtn = page.getByRole('button', { name: 'move to' });
  37  |         this.deleteMenuItem = page.getByRole('menuitem', { name: 'Delete' });
  38  |         this.deleteBtn = page.getByRole('button', { name: 'Delete' });
  39  |         this.modalCloseBtn = page.getByTestId('modalCloseButton');
  40  |         this.yesBtn = page.getByRole('button', { name: 'Yes' });
  41  |         this.noBtn = page.getByRole('button', { name: 'No' });
  42  |         this.undoBtn = page.getByRole('button', { name: 'Undo last action' }).first();
  43  |         this.mainContent = page.locator('#mainContent');
  44  | 
  45  |         // ---------- Activity feed ----------
  46  |         this.activityFeedEntry = (text) => page.locator(`p:has-text("${text}")`).first();
  47  |     }
  48  | 
  49  |     // ================= Navigation =================
  50  | 
  51  |     async goto() {
  52  |         await this.page.goto(URLS.taxDocuments);
  53  |     }
  54  | 
  55  |     async open() {
  56  |         await this.documentTab.click();
  57  |         await this.expectLoaded();
  58  |     }
  59  | 
  60  |     async expectLoaded() {
  61  |         await expect(this.page).toHaveURL(URLS.taxDocuments);
  62  |         await expect(this.documentTab).toBeVisible();
  63  |         await expect(this.dragDropArea).toBeVisible();
  64  |     }
  65  | 
  66  |     // ================= Upload =================
  67  | 
  68  |     async uploadDocument(fileName = DEFAULT_UPLOAD_FILE) {
  69  |         const filePath = path.join(__dirname, '..', 'test-data', fileName);
  70  |         if (!fs.existsSync(filePath)) {
  71  |             throw new Error(`Test fixture not found: ${filePath}. Add it to tests/test-data/`);
  72  |         }
  73  |         await this.uploadTab.click();
  74  |         await this.fileInput.setInputFiles(filePath);
  75  |         await this.decideLaterBtn.click();
> 76  |         await this.closeBtn.click();
      |                             ^ Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'Close' }) resolved to 2 elements:
  77  |     }
  78  | 
  79  |     async expectUploadSuccess(docName) {
  80  |         await expect(this.uploadSuccessToast).toBeVisible();
  81  |         await expect(this.docRow(docName)).toBeVisible();
  82  |     }
  83  | 
  84  |     // ================= View / Download =================
  85  | 
  86  |     async openDocumentMenu(docName) {
  87  |         await this.docActionBtn(docName).click();
  88  |     }
  89  | 
  90  |     async viewDocument(docName) {
  91  |         await this.openDocumentMenu(docName);
  92  |         await this.viewMenuItem.click();
  93  |     }
  94  | 
  95  |     async expectDocumentDetailsLoaded() {
  96  |         await expect(this.documentDetailsPage).toBeVisible();
  97  |         await expect(this.docUploadedByText).toContainText('Uploaded on');
  98  |         await expect(this.downloadBtn).toContainText('download');
  99  |         await expect(this.moveToBtn).toContainText('Move To');
  100 |         await expect(this.deleteBtn).toContainText('Delete');
  101 |     }
  102 | 
  103 |     async downloadDocument() {
  104 |         await this.downloadBtn.click();
  105 |     }
  106 | 
  107 |     // ================= Move / Delete / Undo =================
  108 | 
  109 |     async interactWithMoveModal() {
  110 |         await this.moveToBtn.click();
  111 |         await this.modalCloseBtn.click();
  112 |         await this.mainContent.click();
  113 |     }
  114 | 
  115 |     async deleteDocument(docName, confirm = true) {
  116 |         await this.openDocumentMenu(docName);
  117 |         await this.deleteMenuItem.click();
  118 |         await (confirm ? this.yesBtn : this.noBtn).click();
  119 |     }
  120 | 
  121 |     async undoLastAction() {
  122 |         await this.undoBtn.click();
  123 |     }
  124 | 
  125 |     // ================= Activity feed =================
  126 | 
  127 |     async expectActivityFeedContains(text) {
  128 |         await expect(this.activityFeedEntry(text)).toBeVisible();
  129 |     }
  130 | }
  131 | 
  132 | module.exports = { DocumentPage };
  133 | 
```