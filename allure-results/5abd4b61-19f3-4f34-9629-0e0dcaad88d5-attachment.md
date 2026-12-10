# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\overview.spec.js >> Overview Tab >> Loads the authenticated Overview page
- Location: tests\specs\overview.spec.js:10:5

# Error details

```
Test timeout of 12000ms exceeded.
```

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Quick access options:')
Expected: visible
Error: strict mode violation: getByText('Quick access options:') resolved to 2 elements:
    1) <h2 class="BqPNL" id="quickOptionsList">Quick access options:</h2> aka getByText('Quick access options:').first()
    2) <h2 class="BqPNL" id="quickOptionsList">Quick access options:</h2> aka getByRole('heading', { name: 'Quick access options:' })

Call log:
  - Expect "toBeVisible" getByText('Quick access options:') with timeout 5000ms
  - waiting for getByText('Quick access options:')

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
            - generic [ref=e428]:
              - button "Upload 2025 Tax Documents Drag & drop or click" [ref=e430] [cursor=pointer]:
                - generic [ref=e516]: Upload 2025 Tax Documents
                - generic [ref=e517]: Drag & drop or click
              - button "Previous Upload" [ref=e518] [cursor=pointer]
            - generic [ref=e522]:
              - button "Upload 2026 Tax Documents Drag & drop or click" [ref=e524] [cursor=pointer]:
                - generic [ref=e590]: Upload 2026 Tax Documents
                - generic [ref=e591]: Drag & drop or click
              - button "Previous Upload" [ref=e592] [cursor=pointer]
            - link "View 2025 Tax Returns You don't have a return yet" [ref=e596] [cursor=pointer]:
              - /url: "#/2025/tax-returns"
              - generic [ref=e597]:
                - generic [ref=e646]: View 2025 Tax Returns
                - generic [ref=e647]: You don't have a return yet
            - 'link "View Upcoming Tax Payments Due NEXT DUE: 11/29/2025" [ref=e649] [cursor=pointer]':
              - /url: "#/2025/tax-payments/1041/24795/1005392344?taxPaymentId=1133849"
              - generic [ref=e697]: View Upcoming Tax Payments Due
              - generic [ref=e698]: "NEXT DUE: 11/29/2025"
  - button "Hello, have a question? Let’s chat." [ref=e700] [cursor=pointer]
  - tooltip "Get Started Here close navigation guide modal You can get started by addressing the list of requests from your Tax Professional. Once you finish a request, return to the tasks panel and get started on the next one GOT IT" [ref=e705]:
    - generic [ref=e707]:
      - generic [ref=e708]:
        - heading "Get Started Here" [level=3] [ref=e709]
        - button "close navigation guide modal" [ref=e710] [cursor=pointer]
      - generic [ref=e713]: You can get started by addressing the list of requests from your Tax Professional. Once you finish a request, return to the tasks panel and get started on the next one
      - button "GOT IT" [ref=e715] [cursor=pointer]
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
  18 |         this.quickAccessHeading = page.getByText('Quick access options:');
  19 |         this.quickAccessOptions = [
  20 |             'Upload 2025 Tax Documents',
  21 |             'Upload 2026 Tax Documents',
  22 |             'View 2025 Tax Returns',
  23 |             'View Upcoming Tax Payments Due',
  24 |         ].map((name) => page.getByText(name, { exact: true }));
  25 |     }
  26 | 
  27 |     async goto() {
  28 |         await this.page.goto('https://consumer.taxcaddy.com/#/2025/overview');
  29 |     }
  30 | 
  31 |     async expectLoaded() {
  32 |         await expect(this.page).toHaveURL('https://consumer.taxcaddy.com/#/2025/overview');
  33 |         await expect(this.overviewTab).toBeVisible();
  34 |         await expect(this.overviewTab).toHaveAttribute('aria-selected', 'true');
  35 |     }
  36 | 
  37 |     async expectOverviewContent() {
  38 |         await expect(this.taskIntroduction).toBeVisible();
> 39 |         await expect(this.quickAccessHeading).toBeVisible();
     |                                               ^ Error: expect(locator).toBeVisible() failed
  40 | 
  41 |         for (const option of this.quickAccessOptions) {
  42 |             await expect(option).toBeVisible();
  43 |         }
  44 |     }
  45 | 
  46 |     async expectPrimaryNavigation() {
  47 |         for (const tab of this.primaryNavigationTabs) {
  48 |             await expect(tab).toBeVisible();
  49 |         }
  50 |     }
  51 | }
  52 | 
  53 | module.exports = { OverviewPage };
  54 | 
```