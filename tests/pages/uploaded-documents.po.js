const { expect } = require('@playwright/test');
const { DocumentPage } = require('./document.po');

class UploadedDocumentsPage extends DocumentPage {
    constructor(page) {
        super(page);
        this.page = page;
        this.taxYearSelect = page.getByLabel('TAX YEAR', { exact: true });
        this.uploadedDocumentsTab = page.getByRole('tab', { name: /Uploaded Documents \(\d+\)/ });
        this.requestedItemsTab = page.getByRole('tab', { name: /Requested Items \(\d+\)/ });
        this.downloadButton = page.getByRole('button', { name: 'DOWNLOAD' });
    }

    async openDocuments() {
        await this.page.getByRole('tab', { name: 'Documents' }).click();
    }

    async expectUploadedDocumentsLoaded(year) {
        await expect(this.page).toHaveURL(new RegExp(`#/${year}/tax-documents/uploaded$`));
        await expect(this.page.getByRole('heading', { name: 'Uploaded Documents' })).toBeVisible();
        await expect(this.uploadedDocumentsTab).toBeVisible();
        await expect(this.taxYearSelect).toHaveValue(String(year));
    }

    async expectEmptyUploadedDocuments(year) {
        await this.expectUploadedDocumentsLoaded(year);
        await expect(this.page.getByText("You don't have any uploaded documents yet.")).toBeVisible();
        await expect(this.downloadButton).toBeDisabled();
        await expect(this.page.getByText("You don't have any activity yet.")).toBeVisible();
    }

    async openRequestedItems(year) {
        await this.requestedItemsTab.click();
        await expect(this.page).toHaveURL(new RegExp(`#/${year}/tax-documents/requests$`));
        await expect(this.page.getByText("You don't have any requested items yet.")).toBeVisible();
    }

    async returnToUploadedDocuments(year) {
        await this.uploadedDocumentsTab.click();
        await this.expectUploadedDocumentsLoaded(year);
    }

    async selectTaxYear(year) {
        await this.taxYearSelect.selectOption(String(year));
        await this.expectUploadedDocumentsLoaded(year);
    }
}

module.exports = { UploadedDocumentsPage };
