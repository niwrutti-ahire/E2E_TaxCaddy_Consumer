# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\tclogin.spec.js >> TaxCaddy Login Test Cases >> should log in with valid credentials
- Location: tests\specs\tclogin.spec.js:9:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://consumer.taxcaddy.com/#/2025/overview"
Received: "https://consumer.taxcaddy.com/#/2026/overview"

Call log:
  - Expect "toHaveURL" with timeout 30000ms
    11 × locator resolved to <html lang="en" class="wf-allumistd-i3-active wf-allumistd-n3-active wf-allumistd-i6-active wf-allumistd-n6-active wf-active">…</html>
       - unexpected value "https://consumer.taxcaddy.com/#/login"
    43 × locator resolved to <html lang="en" class="wf-allumistd-i3-active wf-allumistd-n3-active wf-allumistd-i6-active wf-allumistd-n6-active wf-active">…</html>
       - unexpected value "https://consumer.taxcaddy.com/#/2026/overview"
  - Test timeout of 30000ms exceeded.

```

```yaml
- banner:
  - link "Skip to main content"
  - link "TaxCaddy - Part of Thomson Reuters":
    - /url: "#/2026/overview"
    - img "TaxCaddy - Part of Thomson Reuters"
  - button "Open Notifications false"
  - button "N B NiwTaxCaddy BlankData Feedback":
    - text: N B NiwTaxCaddy BlankData
    - button "Feedback"
- navigation:
  - tab "Overview" [selected]
  - tab "Documents"
  - tab "Messages"
  - tab "Tax Returns"
  - tab "Tax Payments"
  - tab "Invoices"
  - search "Sitewide":
    - text: "Search:"
    - combobox "Search:"
    - button "Open search"
    - text: When results are available use up and down arrow keys to navigate.
- main:
  - heading "Hi NiwTaxCaddy, please complete your tasks below:" [level=1]
  - button "Get Started Here close navigation guide modal You can get started by addressing the list of requests from your Tax Professional. Once you finish a request, return to the tasks panel and get started on the next one GOT IT" [expanded]:
    - heading "GATHER & PREPARE" [level=2]
    - text: 0%
    - progressbar
  - region: You have no tasks at this time
  - button "TAX RETURNS & PAYMENTS" [expanded]:
    - heading "TAX RETURNS & PAYMENTS" [level=2]
  - region: You have no tasks at this time
  - button "UPLOAD A DOCUMENT"
  - heading "Quick access options:" [level=2]
  - button "Upload 2025 Tax Documents Drag & drop or click"
  - button "Previous Upload"
  - text: Want to automatically retrieve documents using Smart Links?
  - button "dismiss": DISMISS
  - button "try smart links": TRY SMART LINKS
  - button "Upload 2026 Tax Documents Drag & drop or click"
  - button "Previous Upload"
  - link "View 2025 Tax Returns You don't have a return yet":
    - /url: "#/2025/tax-returns"
  - link "View Upcoming Tax Payments Due There are currently no payments due":
    - /url: "#/2025/tax-payments"
- button "Hello, have a question? Let’s chat."
- tooltip "Get Started Here close navigation guide modal You can get started by addressing the list of requests from your Tax Professional. Once you finish a request, return to the tasks panel and get started on the next one GOT IT":
  - heading "Get Started Here" [level=3]
  - button "close navigation guide modal"
  - text: You can get started by addressing the list of requests from your Tax Professional. Once you finish a request, return to the tasks panel and get started on the next one
  - button "GOT IT"
```

# Test source

```ts
  1  | const { expect } = require('@playwright/test');
  2  | const { URLS } = require('../utils/constants');
  3  | 
  4  | class TaxCaddyLoginPage {
  5  |     constructor(page) {
  6  |         this.page = page;
  7  | 
  8  |         // ---------- Locators ----------
  9  |         this.emailInput = page.locator('#email');
  10 |         this.passwordInput = page.locator('#password');
  11 |         this.signInButton = page.getByRole('button', { name: 'SIGN IN' });
  12 |         this.newLoginLink = page.getByRole('link', { name: 'Send me a New Login Link' });
  13 |         this.havingTroubleLink = page.getByText('Having trouble logging in?', { exact: true });
  14 |     }
  15 | 
  16 |     // ---------- Actions ----------
  17 | 
  18 |     async goto() {
  19 |         await this.page.goto(URLS.login);
  20 |     }
  21 | 
  22 |     async login(email, password) {
  23 |         await this.emailInput.fill(email);
  24 |         await this.passwordInput.fill(password);
  25 |         await this.signInButton.click();
  26 |     }
  27 | 
  28 |     // ---------- Assertions ----------
  29 | 
  30 |     async expectLoaded() {
  31 |         await expect(this.emailInput).toBeVisible();
  32 |         await expect(this.passwordInput).toBeVisible();
  33 |         await expect(this.signInButton).toBeVisible();
  34 |     }
  35 | 
  36 |     async expectSuccessfulLogin() {
> 37 |         await expect(this.page).toHaveURL(URLS.overview, { timeout: 30000 });
     |                                 ^ Error: expect(page).toHaveURL(expected) failed
  38 |     }
  39 | 
  40 |     async expectInvalidLogin() {
  41 |         // Still on the login page after a failed sign-in
  42 |         await expect(this.page).toHaveURL(URLS.login + '#/login', { timeout: 30000 });
  43 |         await this.expectLoaded();
  44 |     }
  45 | 
  46 |     async expectTroubleLinksVisible() {
  47 |         await expect(this.newLoginLink).toBeVisible();
  48 |         await expect(this.havingTroubleLink).toBeVisible();
  49 |     }
  50 | }
  51 | 
  52 | module.exports = { TaxCaddyLoginPage };
  53 | 
```