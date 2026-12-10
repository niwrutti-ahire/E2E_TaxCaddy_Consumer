const { expect } = require('@playwright/test');
const { URLS } = require('../utils/constants');

class TaxCaddyLoginPage {
    constructor(page) {
        this.page = page;

        // ---------- Locators ----------
        this.emailInput = page.locator('#email');
        this.passwordInput = page.locator('#password');
        this.signInButton = page.getByRole('button', { name: 'SIGN IN' });
        this.newLoginLink = page.getByRole('link', { name: 'Send me a New Login Link' });
        this.havingTroubleLink = page.getByText('Having trouble logging in?', { exact: true });
    }

    // ---------- Actions ----------

    async goto() {
        await this.page.goto(URLS.login);
    }

    async login(email, password) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.signInButton.click();
    }

    // ---------- Assertions ----------

    async expectLoaded() {
        await expect(this.emailInput).toBeVisible();
        await expect(this.passwordInput).toBeVisible();
        await expect(this.signInButton).toBeVisible();
    }

    async expectSuccessfulLogin() {
        await expect(this.page).toHaveURL(URLS.overview, { timeout: 30000 });
    }

    async expectInvalidLogin() {
        // Still on the login page after a failed sign-in
        await expect(this.page).toHaveURL(URLS.login + '#/login', { timeout: 30000 });
        await this.expectLoaded();
    }

    async expectTroubleLinksVisible() {
        await expect(this.newLoginLink).toBeVisible();
        await expect(this.havingTroubleLink).toBeVisible();
    }
}

module.exports = { TaxCaddyLoginPage };
