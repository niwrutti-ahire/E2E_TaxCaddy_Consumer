const { test } = require('@playwright/test');
const { TaxCaddyLoginPage } = require('../pages/tclogin.po');
const { loginData, invalidLoginData } = require('../test-data/tclogin.data');

// Login tests exercise the authentication flow itself; they use a plain,
// unauthenticated context (as created by the default page fixture).

test.describe('TaxCaddy Login Test Cases', () => {
    test('should log in with valid credentials', async ({ page }) => {
        const loginPage = new TaxCaddyLoginPage(page);

        await test.step('Navigate to the TaxCaddy login page', async () => {
            await loginPage.goto();
            await loginPage.expectLoaded();
        });

        await test.step('Log in with valid credentials', async () => {
            await loginPage.login(loginData.email, loginData.password);
        });

        await test.step('Verify redirection to the Overview page', async () => {
            await loginPage.expectSuccessfulLogin();
        });
    });

    test('should reject invalid credentials', async ({ page }) => {
        const loginPage = new TaxCaddyLoginPage(page);

        await test.step('Navigate to the TaxCaddy login page', async () => {
            await loginPage.goto();
            await loginPage.expectLoaded();
        });

        await test.step('Attempt login with invalid credentials', async () => {
            await loginPage.login(invalidLoginData.email, invalidLoginData.password);
        });

        await test.step('Verify the user stays on the login page', async () => {
            await loginPage.expectInvalidLogin();
        });
    });

    test('should show the self-service help links', async ({ page }) => {
        const loginPage = new TaxCaddyLoginPage(page);

        await test.step('Navigate to the TaxCaddy login page', async () => {
            await loginPage.goto();
        });

        await test.step('Verify "New Login Link" and "Having trouble" links are visible', async () => {
            await loginPage.expectTroubleLinksVisible();
        });
    });
});
