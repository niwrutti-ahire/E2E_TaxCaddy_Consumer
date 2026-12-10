# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\tclogin.spec.js >> Login To TaxCaddy with Invalid Credentials
- Location: tests\specs\tclogin.spec.js:14:1

# Error details

```
Test timeout of 12000ms exceeded.
```

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://consumer.taxcaddy.com/#/2025/overview"
Received: "https://consumer.taxcaddy.com/#/login"

Call log:
  - Expect "toHaveURL" with timeout 30000ms
    16 × locator resolved to <html lang="en" class="wf-allumistd-n3-active wf-allumistd-i6-active wf-allumistd-n6-active wf-allumistd-i3-active wf-active">…</html>
       - unexpected value "https://consumer.taxcaddy.com/#/login"
  - Test timeout of 12000ms exceeded.

```

```yaml
- img "Working in comfort"
- text: EASY TO USE
- img "Saved time"
- text: SAVES TIME
- img "Relaxing on the beach"
- text: REDUCES TAX SEASON STRESS WELCOME TO
- img
- text: Don't have an account?
- link "Sign Up":
  - /url: "#/enrollment"
- alert:
  - paragraph: Hmm, that didn't work. Please try again or use one of the links below.
- heading "Sign In" [level=1]
- text: Email
- textbox "Email": niwtaxcaddy+270324XXX@gmail.com
- text: Password
- textbox "Password"
- button "Toggle show password"
- button "SIGN IN"
- link "Send me a New Login Link":
  - /url: "#/forgot-password"
- link "Having trouble logging in?":
  - /url: "#/forgot-password"
- button "Hello, have a question? Let’s chat."
```

# Test source

```ts
  1  | const { expect } = require('@playwright/test');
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
> 21 |         await expect(this.page).toHaveURL('https://consumer.taxcaddy.com/#/2025/overview', { timeout: 30000 });
     |                                 ^ Error: expect(page).toHaveURL(expected) failed
  22 |             }
  23 | 
  24 |     async expectInvalidLogin() {
  25 |         await expect(this.emailInput).toBeVisible();
  26 |         await expect(this.passwordInput).toBeVisible();
  27 |         await expect(this.signInButton).toBeVisible();
  28 |         await expect(this.newLoginLink).toBeVisible().click().back();  
  29 |         await expect(this.havingtroubleLink).toBeVisible().click().back();
  30 |         // await expect(this.page).not.toHaveURL(
  31 |         //     'https://consumer.taxcaddy.com/#/2025/overview'
  32 |         // );
  33 |        
  34 |     }
  35 | }
  36 | 
  37 | module.exports = { TaxCaddyLoginPage };
```