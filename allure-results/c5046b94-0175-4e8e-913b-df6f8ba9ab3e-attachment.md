# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\tclogin.spec.js >> Login To TaxCaddy
- Location: tests\specs\tclogin.spec.js:5:1

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://consumer.taxcaddy.com/#/2025/overview"
Received: "https://consumer.taxcaddy.com/#/login"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    13 × locator resolved to <html lang="en" class="wf-allumistd-i6-active wf-allumistd-n3-active wf-allumistd-i3-active wf-allumistd-n6-active wf-active">…</html>
       - unexpected value "https://consumer.taxcaddy.com/#/login"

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
- heading "Sign In" [level=1]
- text: Email
- textbox "Email": niwtaxcaddy+270324.TP@gmail.com
- text: Password
- textbox "Password": Abcd@12345
- button "Toggle show password"
- button "SIGN IN" [disabled]:
  - progressbar:
    - img
- link "Send me a New Login Link":
  - /url: "#/forgot-password"
- link "Having trouble logging in?":
  - /url: "#/forgot-password"
- button "Hello, have a question? Let’s chat."
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | const { TaxCaddyLoginPage } = require('../pages/tclogin.po');
  3  | const { loginData, invalidLoginData } = require('../test-data/tclogin.data');
  4  | 
  5  | test('Login To TaxCaddy', async ({ page }) => {
  6  |     const loginPage = new TaxCaddyLoginPage(page);
  7  | 
  8  |     await loginPage.goto();
  9  |     await loginPage.login(loginData.email, loginData.password);
> 10 |     await expect(page).toHaveURL('https://consumer.taxcaddy.com/#/2025/overview');
     |                        ^ Error: expect(page).toHaveURL(expected) failed
  11 | });
  12 | 
  13 | test.skip('Login To TaxCaddy with Invalid Credentials', async ({ page }) => {
  14 |     const loginPage = new TaxCaddyLoginPage(page);
  15 |     await loginPage.goto();
  16 |     await loginPage.login(invalidLoginData.email, invalidLoginData.password);
  17 |     await loginPage.expectInvalidLogin();
  18 | });
```