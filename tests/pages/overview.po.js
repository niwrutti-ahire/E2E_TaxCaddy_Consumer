const { expect } = require('@playwright/test');
const { URLS } = require('../utils/constants');

const NAV_TABS = ['Overview', 'Documents', 'Messages', 'Tax Returns', 'Tax Payments', 'Invoices'];

class OverviewPage {
    constructor(page) {
        this.page = page;

        // ---------- Locators ----------
        this.overviewTab = page.getByRole('tab', { name: 'Overview' });
        this.primaryNavigationTabs = NAV_TABS.map((name) => page.getByRole('tab', { name }));
        this.taskIntroduction = page.getByRole('heading', { name: /please complete your tasks below:/i });
        this.quickAccessHeading = page.getByRole('heading', { name: 'Quick access options:', exact: true });
    }

    // ---------- Actions ----------

    async goto() {
        await this.page.goto(URLS.overview);
    }

    // ---------- Assertions ----------

    async expectLoaded() {
        await expect(this.page).toHaveURL(URLS.overview);
        await expect(this.overviewTab).toBeVisible();
    }

    async expectOverviewContent() {
        await expect(this.taskIntroduction).toBeVisible();
        await expect(this.quickAccessHeading).toBeVisible();
    }

    async expectPrimaryNavigation() {
        for (const tab of this.primaryNavigationTabs) {
            await expect(tab).toBeVisible();
        }
    }
}

module.exports = { OverviewPage };
