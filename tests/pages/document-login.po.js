const { expect } = require('@playwright/test');
const { TaxCaddyLoginPage } = require('./tclogin.po');

class DocumentLoginPage extends TaxCaddyLoginPage {
    async signInForTaxYear(email, password, taxYear) {
        await this.page.goto('https://consumer.taxcaddy.com/#/login');
        await this.page.getByRole('textbox', { name: 'Email' }).fill(email);
        await this.page.getByRole('textbox', { name: 'Password' }).fill(password);
        await this.page.getByRole('button', { name: 'SIGN IN' }).click();
        await expect(this.page).toHaveURL(new RegExp(`#/${taxYear}/overview$`), { timeout: 30000 });
    }
}

module.exports = { DocumentLoginPage };
