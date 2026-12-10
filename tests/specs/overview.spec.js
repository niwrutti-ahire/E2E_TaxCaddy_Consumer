// `test` comes from the custom auth fixture (adds `authedPage`)
const { test } = require('../utils/auth');
const { OverviewPage } = require('../pages/overview.po');

// Login happens exactly ONCE per worker via the `authedPage` fixture
// (tests/utils/auth.js); every test starts already authenticated.
test.describe.serial('Overview Page Test Cases', () => {
    let overviewPage;

    test.beforeEach(async ({ authedPage }) => {
        overviewPage = new OverviewPage(authedPage);
    });

    test('should load the Overview page after login', async () => {
        await test.step('Navigate to the Overview page', async () => {
            await overviewPage.goto();
        });

        await test.step('Verify the page URL and Overview tab', async () => {
            await overviewPage.expectLoaded();
        });
    });

    test('should display Overview content and primary navigation', async () => {
        await test.step('Navigate to the Overview page', async () => {
            await overviewPage.goto();
            await overviewPage.expectLoaded();
        });

        await test.step('Verify Overview content', async () => {
            await overviewPage.expectOverviewContent();
        });

        await test.step('Verify all primary navigation tabs are visible', async () => {
            await overviewPage.expectPrimaryNavigation();
        });
    });
});
