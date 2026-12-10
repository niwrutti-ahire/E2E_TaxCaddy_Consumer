const BASE_URL = 'https://consumer.taxcaddy.com';
const TAX_YEAR = '2025';

const URLS = {
    login: `${BASE_URL}/`,
    overview: `${BASE_URL}/#/${TAX_YEAR}/overview`,
    taxDocuments: `${BASE_URL}/#/${TAX_YEAR}/tax-documents/uploaded`,
};

module.exports = { BASE_URL, TAX_YEAR, URLS };
