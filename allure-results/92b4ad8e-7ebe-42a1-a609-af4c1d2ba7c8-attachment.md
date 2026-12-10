# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\overview.spec.js >> Overview Tab >> Loads the authenticated Overview page
- Location: tests\specs\overview.spec.js:10:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Upload 2025 Tax Documents', { exact: true })
Expected: visible
Error: strict mode violation: getByText('Upload 2025 Tax Documents', { exact: true }) resolved to 2 elements:
    1) <span class="y2oeW" data-testid="uploadTileHeader-2025">Upload 2025 Tax Documents</span> aka getByTestId('uploadTileHeader-2025').first()
    2) <span class="y2oeW" data-testid="uploadTileHeader-2025">Upload 2025 Tax Documents</span> aka getByRole('button', { name: 'Upload 2025 Tax Documents' })

Call log:
  - Expect "toBeVisible" getByText('Upload 2025 Tax Documents', { exact: true }) with timeout 5000ms
  - waiting for getByText('Upload 2025 Tax Documents', { exact: true })
    4 × locator resolved to <span class="y2oeW" data-testid="uploadTileHeader-2025">Upload 2025 Tax Documents</span>
      - unexpected value "hidden"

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
            - button "N T Niwrutti Taxpayer Feedback" [ref=e21] [cursor=pointer]:
              - generic [ref=e22]: N T
              - generic [ref=e23]: Niwrutti Taxpayer
              - button "Feedback" [ref=e26]
      - navigation [ref=e28]:
        - generic [ref=e29]:
          - generic [ref=e31]:
            - tab "Overview" [selected] [ref=e32] [cursor=pointer]
            - tab "Documents" [ref=e37] [cursor=pointer]
            - tab "Messages" [ref=e43] [cursor=pointer]
            - tab "Tax Returns" [ref=e50] [cursor=pointer]
            - tab "Tax Payments" [ref=e56] [cursor=pointer]
            - tab "Invoices" [ref=e62] [cursor=pointer]
          - generic:
            - generic:
              - search "Sitewide":
                - generic [ref=e67]:
                  - generic [ref=e68]: "Search:"
                  - combobox "Search:" [ref=e69]
                - button "Open search" [ref=e70] [cursor=pointer]
                - generic [ref=e73]: When results are available use up and down arrow keys to navigate.
    - main [ref=e74]:
      - generic [ref=e77]:
        - generic [ref=e80]:
          - button "SWITCH TAX RETURN All" [ref=e82] [cursor=pointer]:
            - generic [ref=e91]:
              - generic [ref=e92]: SWITCH TAX RETURN
              - generic [ref=e93]: All
          - heading "Hi Niwrutti, please complete your tasks below:" [level=1] [ref=e99]
          - generic [ref=e100]:
            - generic [ref=e101]:
              - button "You have (3) unread messages!" [ref=e102] [cursor=pointer]
              - generic [ref=e121]:
                - button "Get Started Here close navigation guide modal You can get started by addressing the list of requests from your Tax Professional. Once you finish a request, return to the tasks panel and get started on the next one GOT IT" [expanded] [ref=e122] [cursor=pointer]:
                  - generic [ref=e124]:
                    - heading "GATHER & PREPARE" [level=2] [ref=e125]
                    - generic [ref=e126]:
                      - generic [ref=e127]: 14%
                      - progressbar [ref=e128]
                - region [ref=e136]:
                  - generic [ref=e137]:
                    - button "Sign - Medical Expenses completed" [ref=e139] [cursor=pointer]:
                      - generic [ref=e140]: Sign - Medical Expenses
                    - button "Sign - Sing_Tax_pdf not started" [ref=e146] [cursor=pointer]:
                      - generic [ref=e147]:
                        - generic [ref=e149]:
                          - progressbar [ref=e150]
                          - progressbar [ref=e153]
                        - generic [ref=e156]: Sign - Sing_Tax_pdf
                    - button "Review - Medical Expenses not started" [ref=e158] [cursor=pointer]:
                      - generic [ref=e159]:
                        - generic [ref=e161]:
                          - progressbar [ref=e162]
                          - progressbar [ref=e165]
                        - generic [ref=e168]: Review - Medical Expenses
                    - button "Confirm - Personal Information in progress" [ref=e170] [cursor=pointer]:
                      - generic [ref=e171]:
                        - generic [ref=e173]:
                          - progressbar [ref=e174]
                          - progressbar [ref=e177]
                        - generic [ref=e180]: Confirm - Personal Information
                    - button "2025 - Questionnaire - 0% not started" [ref=e182] [cursor=pointer]:
                      - generic [ref=e183]:
                        - generic [ref=e185]:
                          - progressbar [ref=e186]
                          - progressbar [ref=e189]
                        - generic [ref=e192]: 2025 - Questionnaire - 0%
                    - button "2025 Document Requests - 0 / 1 not started" [ref=e194] [cursor=pointer]:
                      - generic [ref=e195]:
                        - generic [ref=e197]:
                          - progressbar [ref=e198]
                          - progressbar [ref=e201]
                        - generic [ref=e204]: 2025 Document Requests - 0 / 1
              - generic [ref=e205]:
                - button [expanded] [ref=e206] [cursor=pointer]:
                  - heading "TAX RETURNS & PAYMENTS" [level=2] [ref=e209]
                - region [ref=e216]:
                  - generic [ref=e217]:
                    - generic [ref=e218]:
                      - button "100 0 E-file Sign Documents - 0/5" [expanded] [ref=e219] [cursor=pointer]:
                        - generic [ref=e221]:
                          - generic [ref=e222]:
                            - progressbar [ref=e223]
                            - progressbar "E-file Sign Documents" [ref=e226]
                          - generic [ref=e229]: E-file Sign Documents - 0/5
                      - region "100 0 E-file Sign Documents - 0/5" [ref=e236]:
                        - generic [ref=e237]:
                          - button "Sign - 1040 _ Taxpayer with Spouse _ E_File not started" [ref=e239] [cursor=pointer]:
                            - generic [ref=e240]:
                              - generic [ref=e242]:
                                - progressbar [ref=e243]
                                - progressbar "Sign - 1040 _ Taxpayer with Spouse _ E_File not started" [ref=e246]
                              - generic "Sign - 1040 _ Taxpayer with Spouse _ E_File" [ref=e249]
                          - button "Sign - BUS 3 _Joint_ not started" [ref=e251] [cursor=pointer]:
                            - generic [ref=e252]:
                              - generic [ref=e254]:
                                - progressbar [ref=e255]
                                - progressbar "Sign - BUS 3 _Joint_ not started" [ref=e258]
                              - generic [ref=e261]: Sign - BUS 3 _Joint_
                          - button "Sign - Tax Payments_msgs _ Copy _2_ not started" [ref=e263] [cursor=pointer]:
                            - generic [ref=e264]:
                              - generic [ref=e266]:
                                - progressbar [ref=e267]
                                - progressbar "Sign - Tax Payments_msgs _ Copy _2_ not started" [ref=e270]
                              - generic [ref=e273]: Sign - Tax Payments_msgs _ Copy _2_
                          - button "Sign - KBA _ Taxpayer Only not started" [ref=e275] [cursor=pointer]:
                            - generic [ref=e276]:
                              - generic [ref=e278]:
                                - progressbar [ref=e279]
                                - progressbar "Sign - KBA _ Taxpayer Only not started" [ref=e282]
                              - generic [ref=e285]: Sign - KBA _ Taxpayer Only
                          - button "Sign - Medical Expenses not started" [ref=e287] [cursor=pointer]:
                            - generic [ref=e288]:
                              - generic [ref=e290]:
                                - progressbar [ref=e291]
                                - progressbar "Sign - Medical Expenses not started" [ref=e294]
                              - generic [ref=e297]: Sign - Medical Expenses
                    - button "100 0 Pay - Tax Payment(s) Overdue" [ref=e299] [cursor=pointer]:
                      - generic [ref=e300]:
                        - generic [ref=e302]:
                          - progressbar [ref=e303]
                          - progressbar "Pay - Tax Payment(s)" [ref=e306]
                        - generic [ref=e309]: Pay - Tax Payment(s)
                      - generic "Overdue" [ref=e310]
                    - generic [ref=e313]:
                      - button "100 0 Invoices - 0/6" [expanded] [ref=e314] [cursor=pointer]:
                        - generic [ref=e316]:
                          - generic [ref=e317]:
                            - progressbar [ref=e318]
                            - progressbar "Invoices" [ref=e321]
                          - generic [ref=e324]: Invoices - 0/6
                      - region "100 0 Invoices - 0/6" [ref=e331]:
                        - generic [ref=e332]:
                          - button "Pay - 2025 f1040sa _5_ past due" [ref=e334] [cursor=pointer]:
                            - generic [ref=e335]:
                              - generic [ref=e337]:
                                - progressbar [ref=e338]
                                - progressbar "Pay - 2025 f1040sa _5_ past due" [ref=e341]
                              - generic [ref=e344]: Pay - 2025 f1040sa _5_
                            - generic "Overdue" [ref=e346]
                          - button "100 0 Pay - 2024 Review Dashbarod Split File" [ref=e350] [cursor=pointer]:
                            - generic [ref=e351]:
                              - generic [ref=e353]:
                                - progressbar [ref=e354]
                                - progressbar [ref=e357]
                              - generic [ref=e360]: Pay - 2024 Review Dashbarod Split File
                          - button "100 0 Pay - 2024 niwrutti & Ahire & Familly" [ref=e362] [cursor=pointer]:
                            - generic [ref=e363]:
                              - generic [ref=e365]:
                                - progressbar [ref=e366]
                                - progressbar [ref=e369]
                              - generic [ref=e372]: Pay - 2024 niwrutti & Ahire & Familly
                          - button "100 0 Pay - 2024 Well forg fillabld pdf--a" [ref=e374] [cursor=pointer]:
                            - generic [ref=e375]:
                              - generic [ref=e377]:
                                - progressbar [ref=e378]
                                - progressbar [ref=e381]
                              - generic [ref=e384]: Pay - 2024 Well forg fillabld pdf--a
                          - button "Pay - 2024 Fillable Form past due" [ref=e386] [cursor=pointer]:
                            - generic [ref=e387]:
                              - generic [ref=e389]:
                                - progressbar [ref=e390]
                                - progressbar "Pay - 2024 Fillable Form past due" [ref=e393]
                              - generic [ref=e396]: Pay - 2024 Fillable Form
                            - generic "Overdue" [ref=e398]
                          - button "Pay - 2024 Fillable past due" [ref=e402] [cursor=pointer]:
                            - generic [ref=e403]:
                              - generic [ref=e405]:
                                - progressbar [ref=e406]
                                - progressbar "Pay - 2024 Fillable past due" [ref=e409]
                              - generic [ref=e412]: Pay - 2024 Fillable
                            - generic "Overdue" [ref=e414]
            - button "UPLOAD A DOCUMENT" [ref=e419] [cursor=pointer]
        - generic [ref=e422]:
          - heading "Quick access options:" [level=2] [ref=e423]
          - generic [ref=e424]:
            - generic [ref=e426]:
              - generic [ref=e428]:
                - button "Upload 2025 Tax Documents Drag & drop or click" [ref=e430] [cursor=pointer]:
                  - generic [ref=e516]: Upload 2025 Tax Documents
                  - generic [ref=e517]: Drag & drop or click
                - button "Previous Upload" [ref=e518] [cursor=pointer]
              - generic [ref=e524]:
                - generic [ref=e525]: Want to automatically retrieve documents using Smart Links?
                - generic [ref=e526]:
                  - button "dismiss" [ref=e528] [cursor=pointer]: DISMISS
                  - button "try smart links" [ref=e529] [cursor=pointer]:
                    - generic [ref=e530]: TRY SMART LINKS
            - generic [ref=e532]:
              - button "Upload 2026 Tax Documents Drag & drop or click" [ref=e534] [cursor=pointer]:
                - generic [ref=e600]: Upload 2026 Tax Documents
                - generic [ref=e601]: Drag & drop or click
              - button "Previous Upload" [ref=e602] [cursor=pointer]
            - link "View 2025 Tax Returns You don't have a return yet" [ref=e606] [cursor=pointer]:
              - /url: "#/2025/tax-returns"
              - generic [ref=e607]:
                - generic [ref=e656]: View 2025 Tax Returns
                - generic [ref=e657]: You don't have a return yet
            - 'link "View Upcoming Tax Payments Due NEXT DUE: 11/29/2025" [ref=e659] [cursor=pointer]':
              - /url: "#/2025/tax-payments/1041/24795/1005392344?taxPaymentId=1133849"
              - generic [ref=e707]: View Upcoming Tax Payments Due
              - generic [ref=e708]: "NEXT DUE: 11/29/2025"
  - button "Hello, have a question? Let’s chat." [ref=e710] [cursor=pointer]
  - tooltip "Get Started Here close navigation guide modal You can get started by addressing the list of requests from your Tax Professional. Once you finish a request, return to the tasks panel and get started on the next one GOT IT" [ref=e715]:
    - generic [ref=e717]:
      - generic [ref=e718]:
        - heading "Get Started Here" [level=3] [ref=e719]
        - button "close navigation guide modal" [ref=e720] [cursor=pointer]
      - generic [ref=e723]: You can get started by addressing the list of requests from your Tax Professional. Once you finish a request, return to the tasks panel and get started on the next one
      - button "GOT IT" [ref=e725] [cursor=pointer]
```

# Test source

```ts
  1  | const { expect } = require('@playwright/test');
  2  | 
  3  | class OverviewPage {
  4  |     constructor(page) {
  5  |         this.page = page;
  6  |         this.overviewTab = page.getByRole('tab', { name: 'Overview' });
  7  |         this.primaryNavigationTabs = [
  8  |             'Overview',
  9  |             'Documents',
  10 |             'Messages',
  11 |             'Tax Returns',
  12 |             'Tax Payments',
  13 |             'Invoices',
  14 |         ].map((name) => page.getByRole('tab', { name }));
  15 |         this.taskIntroduction = page.getByRole('heading', {
  16 |             name: /please complete your tasks below:/i,
  17 |         });
  18 |         this.quickAccessHeading = page.getByRole('heading', {
  19 |             name: 'Quick access options:',
  20 |             exact: true,
  21 |         });
  22 |         this.quickAccessOptions = [
  23 |             'Upload 2025 Tax Documents',
  24 |             'Upload 2026 Tax Documents',
  25 |             'View 2025 Tax Returns',
  26 |             'View Upcoming Tax Payments Due',
  27 |         ].map((name) => page.getByText(name, { exact: true }));
  28 |     }
  29 | 
  30 |     async goto() {
  31 |         await this.page.goto('https://consumer.taxcaddy.com/#/2025/overview');
  32 |     }
  33 | 
  34 |     async expectLoaded() {
  35 |         await expect(this.page).toHaveURL('https://consumer.taxcaddy.com/#/2025/overview');
  36 |         await expect(this.overviewTab).toBeVisible();
  37 |         await expect(this.overviewTab).toHaveAttribute('aria-selected', 'true');
  38 |     }
  39 | 
  40 |     async expectOverviewContent() {
  41 |         await expect(this.taskIntroduction).toBeVisible();
  42 |         await expect(this.quickAccessHeading).toBeVisible();
  43 | 
  44 |         for (const option of this.quickAccessOptions) {
> 45 |             await expect(option).toBeVisible();
     |                                  ^ Error: expect(locator).toBeVisible() failed
  46 |         }
  47 |     }
  48 | 
  49 |     async expectPrimaryNavigation() {
  50 |         for (const tab of this.primaryNavigationTabs) {
  51 |             await expect(tab).toBeVisible();
  52 |         }
  53 |     }
  54 | }
  55 | 
  56 | module.exports = { OverviewPage };
  57 | 
```