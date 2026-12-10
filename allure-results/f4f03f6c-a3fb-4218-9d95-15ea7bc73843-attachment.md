# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\tclogin.spec.js >> Login To TaxCaddy with Invalid Credentials
- Location: tests\specs\tclogin.spec.js:12:1

# Error details

```
ReferenceError: page is not defined
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e4]:
    - generic [ref=e6]:
      - generic [ref=e7]:
        - img "Working in comfort" [ref=e8]
        - generic [ref=e48]: EASY TO USE
      - generic [ref=e49]:
        - img "Saved time" [ref=e50]
        - generic [ref=e93]: SAVES TIME
      - generic [ref=e94]:
        - img "Relaxing on the beach" [ref=e95]
        - generic [ref=e127]: REDUCES TAXSEASON STRESS
    - generic [ref=e129]:
      - button [ref=e130] [cursor=pointer]
      - generic [ref=e134]: Login Assistance
      - generic [ref=e136]: Enter your email address below and we'll help you get back on track.
      - generic [ref=e137]:
        - generic [ref=e142]:
          - generic: Email
          - textbox "Email" [ref=e144]
        - generic [ref=e145]:
          - button "SEND" [disabled]
      - link "Help Center" [ref=e146] [cursor=pointer]:
        - /url: https://www.thomsonreuters.com/en-us/help/taxcaddy-for-taxpayers
        - text: Need help?
  - button "Hello, have a question? Let’s chat." [ref=e147] [cursor=pointer]
```

# Test source

```ts
  1  | ﻿const { expect } = require('@playwright/test');
  2  | 
  3  | class TaxCaddyLoginPage {
  4  |     constructor(page) {
  5  |         this.page = page;
  6  |         this.emailInput = page.locator('#email');
  7  |         this.passwordInput = page.locator('#password');
  8  |         this.signInButton = page.getByRole('button', { name: 'SIGN IN' });
  9  |         this.newLoginLink = page.getByRole('link', { name: 'Send me a New Login Link' });
  10 |         this.havingtroubleLink = page.getByText('Having trouble logging in?', { exact: true });
  11 |     }
  12 | 
  13 |     async goto() {
  14 |         await this.page.goto('https://consumer.taxcaddy.com/');
  15 |     }
  16 | 
  17 |     async login(email, password) {
  18 |         await this.emailInput.fill(email);
  19 |         await this.passwordInput.fill(password);
  20 |         await this.signInButton.click();
  21 |     }
  22 | 
  23 |     async expectSuccessfulLogin() {
  24 |         await expect(this.page).toHaveURL('https://consumer.taxcaddy.com/#/2025/overview', { timeout: 30000 });
  25 |     }
  26 | 
  27 |     async expectInvalidLogin() {
  28 |         // Still on the login page after failed sign-in
  29 |         await expect(this.page).toHaveURL('https://consumer.taxcaddy.com/#/login', { timeout: 30000 });
  30 |         await expect(this.emailInput).toBeVisible();
  31 |         await expect(this.passwordInput).toBeVisible();
  32 |         await expect(this.signInButton).toBeVisible();
  33 |         await expect(this.newLoginLink).toBeVisible();
  34 |         await this.newLoginLink.click();
> 35 |         await page.goBack();
     |         ^ ReferenceError: page is not defined
  36 |         await expect(this.newLoginLink).toBeVisible();
  37 |         await expect(page).toHaveURL('https://consumer.taxcaddy.com/#/login', { timeout: 30000 });
  38 |         await expect(this.havingtroubleLink).toBeVisible();
  39 |         await this.havingtroubleLink.click();
  40 |         await page.goBack();
  41 |         await expect(this.havingtroubleLink).toBeVisible();
  42 |         await expect(page).toHaveURL('https://consumer.taxcaddy.com/#/login', { timeout: 30000 });
  43 |     }
  44 | }
  45 | 
  46 | module.exports = { TaxCaddyLoginPage };
  47 | 
```