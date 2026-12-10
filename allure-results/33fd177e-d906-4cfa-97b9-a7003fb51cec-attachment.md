# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tclogin.spec.js >> sign in to TaxCaddy
- Location: tests\tclogin.spec.js:3:1

# Error details

```
Test timeout of 12000ms exceeded.
```

```
Error: locator.click: Test timeout of 12000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'SIGN IN' })
    - locator resolved to <button disabled tabindex="-1" type="submit" aria-busy="true" aria-disabled="true" aria-label="SIGN IN" class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-containedPrimary MuiButton-sizeMedium MuiButton-containedSizeMedium MuiButton-colorPrimary Mui-disabled MuiButton-root MuiButton-contained MuiButton-containedPrimary MuiButton-sizeMedium MuiButton-containedSizeMedium MuiButton-colorPrimary luSoQ VUVdg css-vrteni">…</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
      - waiting 100ms
    5 × waiting for element to be visible, enabled and stable
      - element is not enabled
    - retrying click action
      - waiting 500ms
    - waiting for element to be visible, enabled and stable
  - element was detached from the DOM, retrying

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
              - generic [ref=e102]:
                - button "Get Started Here close navigation guide modal You can get started by addressing the list of requests from your Tax Professional. Once you finish a request, return to the tasks panel and get started on the next one GOT IT" [expanded] [ref=e103] [cursor=pointer]:
                  - generic [ref=e105]:
                    - heading "GATHER & PREPARE" [level=2] [ref=e106]
                    - generic [ref=e107]:
                      - generic [ref=e108]: 14%
                      - progressbar [ref=e109]
                - region [ref=e117]:
                  - generic [ref=e118]:
                    - button "Sign - Medical Expenses completed" [ref=e120] [cursor=pointer]:
                      - generic [ref=e121]: Sign - Medical Expenses
                    - button "Sign - Sing_Tax_pdf not started" [ref=e127] [cursor=pointer]:
                      - generic [ref=e128]:
                        - generic [ref=e130]:
                          - progressbar [ref=e131]
                          - progressbar [ref=e134]
                        - generic [ref=e137]: Sign - Sing_Tax_pdf
                    - button "Review - Medical Expenses not started" [ref=e139] [cursor=pointer]:
                      - generic [ref=e140]:
                        - generic [ref=e142]:
                          - progressbar [ref=e143]
                          - progressbar [ref=e146]
                        - generic [ref=e149]: Review - Medical Expenses
                    - button "Confirm - Personal Information in progress" [ref=e151] [cursor=pointer]:
                      - generic [ref=e152]:
                        - generic [ref=e154]:
                          - progressbar [ref=e155]
                          - progressbar [ref=e158]
                        - generic [ref=e161]: Confirm - Personal Information
                    - button "2025 - Questionnaire - 0% not started" [ref=e163] [cursor=pointer]:
                      - generic [ref=e164]:
                        - generic [ref=e166]:
                          - progressbar [ref=e167]
                          - progressbar [ref=e170]
                        - generic [ref=e173]: 2025 - Questionnaire - 0%
                    - button "2025 Document Requests - 0 / 1 not started" [ref=e175] [cursor=pointer]:
                      - generic [ref=e176]:
                        - generic [ref=e178]:
                          - progressbar [ref=e179]
                          - progressbar [ref=e182]
                        - generic [ref=e185]: 2025 Document Requests - 0 / 1
              - generic [ref=e186]:
                - button [expanded] [ref=e187] [cursor=pointer]:
                  - heading "TAX RETURNS & PAYMENTS" [level=2] [ref=e190]
                - region [ref=e197]:
                  - generic [ref=e198]:
                    - generic [ref=e199]:
                      - button "100 0 E-file Sign Documents - 0/5" [expanded] [ref=e200] [cursor=pointer]:
                        - generic [ref=e202]:
                          - generic [ref=e203]:
                            - progressbar [ref=e204]
                            - progressbar "E-file Sign Documents" [ref=e207]
                          - generic [ref=e210]: E-file Sign Documents - 0/5
                      - region "100 0 E-file Sign Documents - 0/5" [ref=e217]:
                        - generic [ref=e218]:
                          - button "Sign - 1040 _ Taxpayer with Spouse _ E_File not started" [ref=e220] [cursor=pointer]:
                            - generic [ref=e221]:
                              - generic [ref=e223]:
                                - progressbar [ref=e224]
                                - progressbar "Sign - 1040 _ Taxpayer with Spouse _ E_File not started" [ref=e227]
                              - generic "Sign - 1040 _ Taxpayer with Spouse _ E_File" [ref=e230]
                          - button "Sign - BUS 3 _Joint_ not started" [ref=e232] [cursor=pointer]:
                            - generic [ref=e233]:
                              - generic [ref=e235]:
                                - progressbar [ref=e236]
                                - progressbar "Sign - BUS 3 _Joint_ not started" [ref=e239]
                              - generic [ref=e242]: Sign - BUS 3 _Joint_
                          - button "Sign - Tax Payments_msgs _ Copy _2_ not started" [ref=e244] [cursor=pointer]:
                            - generic [ref=e245]:
                              - generic [ref=e247]:
                                - progressbar [ref=e248]
                                - progressbar "Sign - Tax Payments_msgs _ Copy _2_ not started" [ref=e251]
                              - generic [ref=e254]: Sign - Tax Payments_msgs _ Copy _2_
                          - button "Sign - KBA _ Taxpayer Only not started" [ref=e256] [cursor=pointer]:
                            - generic [ref=e257]:
                              - generic [ref=e259]:
                                - progressbar [ref=e260]
                                - progressbar "Sign - KBA _ Taxpayer Only not started" [ref=e263]
                              - generic [ref=e266]: Sign - KBA _ Taxpayer Only
                          - button "Sign - Medical Expenses not started" [ref=e268] [cursor=pointer]:
                            - generic [ref=e269]:
                              - generic [ref=e271]:
                                - progressbar [ref=e272]
                                - progressbar "Sign - Medical Expenses not started" [ref=e275]
                              - generic [ref=e278]: Sign - Medical Expenses
                    - button "100 0 Pay - Tax Payment(s) Overdue" [ref=e280] [cursor=pointer]:
                      - generic [ref=e281]:
                        - generic [ref=e283]:
                          - progressbar [ref=e284]
                          - progressbar "Pay - Tax Payment(s)" [ref=e287]
                        - generic [ref=e290]: Pay - Tax Payment(s)
                      - generic "Overdue" [ref=e291]
                    - generic [ref=e294]:
                      - button "100 0 Invoices - 0/6" [expanded] [ref=e295] [cursor=pointer]:
                        - generic [ref=e297]:
                          - generic [ref=e298]:
                            - progressbar [ref=e299]
                            - progressbar "Invoices" [ref=e302]
                          - generic [ref=e305]: Invoices - 0/6
                      - region "100 0 Invoices - 0/6" [ref=e312]:
                        - generic [ref=e313]:
                          - button "Pay - 2025 f1040sa _5_ past due" [ref=e315] [cursor=pointer]:
                            - generic [ref=e316]:
                              - generic [ref=e318]:
                                - progressbar [ref=e319]
                                - progressbar "Pay - 2025 f1040sa _5_ past due" [ref=e322]
                              - generic [ref=e325]: Pay - 2025 f1040sa _5_
                            - generic "Overdue" [ref=e327]
                          - button "100 0 Pay - 2024 Review Dashbarod Split File" [ref=e331] [cursor=pointer]:
                            - generic [ref=e332]:
                              - generic [ref=e334]:
                                - progressbar [ref=e335]
                                - progressbar [ref=e338]
                              - generic [ref=e341]: Pay - 2024 Review Dashbarod Split File
                          - button "100 0 Pay - 2024 niwrutti & Ahire & Familly" [ref=e343] [cursor=pointer]:
                            - generic [ref=e344]:
                              - generic [ref=e346]:
                                - progressbar [ref=e347]
                                - progressbar [ref=e350]
                              - generic [ref=e353]: Pay - 2024 niwrutti & Ahire & Familly
                          - button "100 0 Pay - 2024 Well forg fillabld pdf--a" [ref=e355] [cursor=pointer]:
                            - generic [ref=e356]:
                              - generic [ref=e358]:
                                - progressbar [ref=e359]
                                - progressbar [ref=e362]
                              - generic [ref=e365]: Pay - 2024 Well forg fillabld pdf--a
                          - button "Pay - 2024 Fillable Form past due" [ref=e367] [cursor=pointer]:
                            - generic [ref=e368]:
                              - generic [ref=e370]:
                                - progressbar [ref=e371]
                                - progressbar "Pay - 2024 Fillable Form past due" [ref=e374]
                              - generic [ref=e377]: Pay - 2024 Fillable Form
                            - generic "Overdue" [ref=e379]
                          - button "Pay - 2024 Fillable past due" [ref=e383] [cursor=pointer]:
                            - generic [ref=e384]:
                              - generic [ref=e386]:
                                - progressbar [ref=e387]
                                - progressbar "Pay - 2024 Fillable past due" [ref=e390]
                              - generic [ref=e393]: Pay - 2024 Fillable
                            - generic "Overdue" [ref=e395]
            - button "UPLOAD A DOCUMENT" [ref=e400] [cursor=pointer]
        - heading "Quick access options:" [level=2] [ref=e404]
  - button "Hello, have a question? Let’s chat." [ref=e410] [cursor=pointer]
  - tooltip "Get Started Here close navigation guide modal You can get started by addressing the list of requests from your Tax Professional. Once you finish a request, return to the tasks panel and get started on the next one GOT IT" [ref=e415]:
    - generic [ref=e417]:
      - generic [ref=e418]:
        - heading "Get Started Here" [level=3] [ref=e419]
        - button "close navigation guide modal" [ref=e420] [cursor=pointer]
      - generic [ref=e423]: You can get started by addressing the list of requests from your Tax Professional. Once you finish a request, return to the tasks panel and get started on the next one
      - button "GOT IT" [ref=e425] [cursor=pointer]
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | 
  3  | test('sign in to TaxCaddy', async ({ page }) => {
  4  |     const email = 'niwtaxcaddy+270324.TP@gmail.com';
  5  |     const password = 'Abcd@12345';
  6  | 
  7  |     await page.goto('https://consumer.taxcaddy.com/#/login?action=loggedout');
  8  |     await page.locator('#email').fill(email);
  9  |     await page.locator('#password').fill(password);
  10 |     await page.getByRole('button', { name: 'SIGN IN' }).click();
  11 | 
> 12 |     await page.getByRole('button', { name: 'SIGN IN' }).click();
     |                                                         ^ Error: locator.click: Test timeout of 12000ms exceeded.
  13 | 
  14 |     await expect(page).toHaveURL(
  15 |         'https://consumer.taxcaddy.com/#/2025/overview',
  16 |         { timeout: 30_000 }
  17 |     );
  18 | });
```