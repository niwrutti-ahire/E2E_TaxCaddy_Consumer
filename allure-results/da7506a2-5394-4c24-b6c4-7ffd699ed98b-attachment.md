# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\documents.spec.js >> Documnet Page Test Cases >> Verify the Document page functionality
- Location: tests\specs\documents.spec.js:8:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://consumer.taxcaddy.com/#/2025/overview"
Received: "https://consumer.taxcaddy.com/#/login"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    13 × locator resolved to <html lang="en" class="wf-allumistd-i6-active wf-allumistd-n6-active wf-allumistd-n3-active wf-allumistd-i3-active wf-active">…</html>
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
- textbox "Email"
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
> 35 |         await expect(this.page).toHaveURL('https://consumer.taxcaddy.com/#/2025/overview');
     |                                 ^ Error: expect(page).toHaveURL(expected) failed
  36 |         await expect(this.overviewTab).toBeVisible();
  37 |         //await expect(this.overviewTab).toHaveAttribute('aria-selected', 'true');
  38 |     }
  39 | 
  40 |     async expectOverviewContent() {
  41 |         await expect(this.taskIntroduction).toBeVisible();
  42 |         await expect(this.quickAccessHeading).toBeVisible();
  43 | 
  44 |         // for (const option of this.quickAccessOptions) {
  45 |         //     await expect(option).toBeVisible();
  46 |         // }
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