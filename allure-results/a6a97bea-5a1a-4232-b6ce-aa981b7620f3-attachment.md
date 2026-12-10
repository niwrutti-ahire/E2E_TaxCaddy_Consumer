# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\tclogin1.spec.js >> TaxCaddy Login Page Functionality >> TaxCaddy Login with Valid Details with wrong assertion @Smoke
- Location: tests\specs\tclogin1.spec.js:15:5

# Error details

```
TypeError: expect(...).textContent is not a function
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
    - generic [ref=e130]:
      - generic [ref=e132]:
        - generic [ref=e133]: WELCOME TO
        - generic [ref=e138]:
          - text: Don't have an account?
          - link "Sign Up" [ref=e139] [cursor=pointer]:
            - /url: "#/enrollment"
      - heading "Sign In" [level=1] [ref=e141]
      - generic [ref=e143]:
        - generic [ref=e148]:
          - generic [ref=e149]: Email
          - textbox "Email" [ref=e151]: niwtaxcaddy+270324.TP@gmail.com
        - generic [ref=e152]:
          - generic [ref=e156]:
            - generic [ref=e157]: Password
            - textbox "Password" [ref=e159]: Abcd@12345
          - button "Toggle show password" [ref=e163] [cursor=pointer]
        - generic [ref=e166]:
          - button "SIGN IN" [disabled]:
            - generic:
              - generic:
                - progressbar
        - link "Send me a New Login Link" [ref=e168] [cursor=pointer]:
          - /url: "#/forgot-password"
        - link "Having trouble logging in?" [ref=e170] [cursor=pointer]:
          - /url: "#/forgot-password"
  - button "Hello, have a question? Let’s chat." [ref=e171] [cursor=pointer]
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | 
  3  | test.describe('TaxCaddy Login Page Functionality', async () => {
  4  |     test('TaxCaddy Login with Valid Details', async ({ page }) => {
  5  |         let email = "//input[@id='email']";
  6  |         let password = "#password";
  7  |         let signInBtn = "//button[@type='submit']";
  8  |         await page.goto('https://consumer.taxcaddy.com/');
  9  |         await page.locator(email).fill('niwtaxcaddy+270324.TP@gmail.com');
  10 |         await page.locator(password).fill('Abcd@12345');
  11 |         await page.locator(signInBtn).click();
  12 |         await expect(page).toHaveURL(/.*overview.*/);
  13 |     });
  14 | 
  15 |     test('TaxCaddy Login with Valid Details with wrong assertion @Smoke', async ({ page }) => {
  16 |         let email = "//input[@id='email']";
  17 |         let password = "#password";
  18 |         let signInBtn = "//button[@type='submit']";
  19 |         let newLoginLink = "//a[text()='Send me a New Login Link']";
  20 |         await page.goto('https://consumer.taxcaddy.com/');
  21 |         await page.locator(email).fill('niwtaxcaddy+270324.TP@gmail.com');
  22 |         await page.locator(password).fill('Abcd@12345');
  23 |         await page.locator(signInBtn).click();
> 24 |         await expect(page).textContent(newLoginLink).toContain('Send me a New Login Link');
     |                            ^ TypeError: expect(...).textContent is not a function
  25 |         await expect(page).href('#/forgot-password');
  26 |         await expect(page).toHaveURL(/.*overviewsss.*/);
  27 |     });
  28 | 
  29 | 
  30 | });
  31 | 
```