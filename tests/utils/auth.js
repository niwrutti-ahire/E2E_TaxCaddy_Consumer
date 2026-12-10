const { test: baseTest } = require('@playwright/test');
const { TaxCaddyLoginPage } = require('../pages/tclogin.po');
const { loginData } = require('../test-data/tclogin.data');

// TaxCaddy keeps its session in sessionStorage, which storageState cannot
// persist across browser contexts. So instead of the setup-project +
// storageState pattern, we log in ONCE per worker into a shared context and
// hand an authenticated page to every test that requests `authedPage`.
// Use together with test.describe.serial so the lifecycle tests that
// share state run in order within that single context.
const test = baseTest.extend({
    authedPage: [async ({ browser }, use) => {
        const context = await browser.newContext(); // logged-in context, reused by all tests
        const page = await context.newPage();
        const loginPage = new TaxCaddyLoginPage(page);

        await loginPage.goto();
        await loginPage.login(loginData.email, loginData.password);
        await loginPage.expectSuccessfulLogin();

        await use(page);
        await context.close();
    }, { scope: 'worker' }],
});

module.exports = { test };