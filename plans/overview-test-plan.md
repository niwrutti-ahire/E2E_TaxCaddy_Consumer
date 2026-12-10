# TaxCaddy Overview Tab Test Plan

## Application Overview

Functional test scenarios for the authenticated TaxCaddy 2025 Overview page shown in the supplied screenshot. The plan covers overview content, task panel, navigation, quick-access cards, unread messages, search, profile/feedback, and responsive/error states. Each test assumes a valid test account is authenticated and begins at the Overview route; account-specific counts and dates should be asserted only when controlled by test data.

## Test Scenarios

### 1. Overview Tab

**Seed:** `tests/seed.spec.ts`

#### 1.1. Loads the authenticated Overview page

**File:** `tests/specs/overview-loads.spec.js`

**Steps:**
  1. Start from a fresh authenticated session and navigate to https://consumer.taxcaddy.com/#/2025/overview.
    - expect: The Overview route loads without redirecting to Sign In.
    - expect: The application header, primary navigation, and main content area are visible.
  2. Inspect the primary navigation and the page heading.
    - expect: Overview is selected in the primary navigation.
    - expect: The Overview page heading or personalized task introduction is visible.
  3. Wait for the overview content to finish rendering.
    - expect: The task panel and Quick access options render without a loading indicator persisting indefinitely.
    - expect: No blocking error alert or uncaught page error is shown.

#### 1.2. Navigates between primary tabs from Overview

**File:** `tests/specs/overview-navigation.spec.js`

**Steps:**
  1. Open the Overview page in a fresh authenticated session.
    - expect: Overview is shown as the selected tab.
  2. Select Documents from the primary navigation, then return to Overview.
    - expect: The Documents view opens when selected.
    - expect: The Overview tab and its content are restored when Overview is selected.
  3. Repeat the navigation check for Messages, Tax Returns, Tax Payments, and Invoices; return to Overview after each destination.
    - expect: Each selected tab opens its corresponding view without an error.
    - expect: The Overview tab remains navigable and returns to the overview route.

#### 1.3. Inspects task panel groups and task navigation

**File:** `tests/specs/overview-task-panel.spec.js`

**Steps:**
  1. Open Overview and locate the left-side task panel, including the tax-return selector and task introduction.
    - expect: The task panel and tax-return selector are visible.
    - expect: Task list groups such as Gather & Prepare and Tax Returns & Payments are present when configured for the account.
  2. Expand and collapse the Gather & Prepare group.
    - expect: Expanding shows its configured task items and statuses.
    - expect: Collapsing hides the group items without removing the group heading.
  3. Expand and collapse the Tax Returns & Payments group.
    - expect: Expanding shows its configured return/payment task items.
    - expect: Collapsing hides the items and leaves the section heading visible.
  4. Select a configured task item and observe the resulting view.
    - expect: The selected task opens its corresponding workflow or details view.
    - expect: The page does not remain stuck in a loading state; returning to Overview restores the Overview page.

#### 1.4. Uses the tax-return switcher

**File:** `tests/specs/overview-tax-return-selector.spec.js`

**Steps:**
  1. Open Overview and activate the SWITCH TAX RETURN control.
    - expect: The switcher opens and presents the available tax-return choices for the account.
  2. Choose another available return, if one is present.
    - expect: The selected return becomes active and the overview reflects that selection.
    - expect: If no other return is available, the selector remains usable and the current selection is unchanged.
  3. Reopen the switcher and choose All, if available.
    - expect: The selection updates to All and the overview content refreshes accordingly.

#### 1.5. Uses the Overview quick-access options

**File:** `tests/specs/overview-quick-access.spec.js`

**Steps:**
  1. Open Overview and locate the Quick access options area.
    - expect: Configured quick-access cards are visible, including upload cards for tax documents and cards for tax returns or upcoming tax payments where those features apply.
  2. Activate the Upload 2025 Tax Documents card and inspect the resulting upload interface.
    - expect: The 2025 upload flow opens or the file chooser is offered.
    - expect: The upload action is clearly associated with the 2025 tax year.
  3. Return to Overview and activate Upload 2026 Tax Documents.
    - expect: The 2026 upload flow opens or the file chooser is offered.
    - expect: The upload action is clearly associated with the 2026 tax year.
  4. Return to Overview and activate View 2025 Tax Returns.
    - expect: The tax returns view opens, or an appropriate empty-state message is shown when no return exists.
  5. Return to Overview and activate View Upcoming Tax Payments Due.
    - expect: The tax payments view opens, or an appropriate empty-state message is shown when no upcoming payments exist.

#### 1.6. Opens unread messages from the Overview task panel

**File:** `tests/specs/overview-messages.spec.js`

**Steps:**
  1. Open Overview and inspect the unread-messages callout, when displayed.
    - expect: If unread messages exist, the callout is visible and its displayed count agrees with the configured test account data.
    - expect: If there are no unread messages, the callout is absent or communicates the empty state without a stale positive count.
  2. Activate the unread-messages callout.
    - expect: The Messages view opens and the unread messages are available.
    - expect: The action does not navigate to an unrelated section.

#### 1.7. Uses sitewide search from Overview

**File:** `tests/specs/overview-search.spec.js`

**Steps:**
  1. Open Overview and focus the sitewide Search field.
    - expect: The search input is visible and can receive text.
  2. Enter a unique query that matches a known item in the seeded test account.
    - expect: Relevant results are displayed and can be selected.
  3. Clear the query and enter a string with no matching results.
    - expect: A clear no-results state is shown and unrelated stale results are not presented.

#### 1.8. Uses account and support controls from Overview

**File:** `tests/specs/overview-header-controls.spec.js`

**Steps:**
  1. Open Overview and activate the account/profile control in the header.
    - expect: The account menu opens with its available account actions.
    - expect: The menu can be dismissed and Overview remains usable.
  2. Activate Feedback from the header.
    - expect: The feedback experience opens or a feedback form/dialog is displayed.
  3. Activate the chat/help control, if available.
    - expect: The support chat opens or a clearly labeled help panel appears.
    - expect: The control does not obscure or disable the main navigation after closing.

#### 1.9. Keeps Overview usable at desktop and narrow viewport sizes

**File:** `tests/specs/overview-layout.spec.js`

**Steps:**
  1. Open Overview at a desktop viewport and inspect the task panel and quick-access cards.
    - expect: The task panel and quick-access content are visible without unintended overlap.
    - expect: The page can scroll within the task panel or main page where content exceeds the viewport.
  2. Resize the browser to a narrow viewport and inspect the navigation, task panel, and quick-access cards.
    - expect: Primary controls remain reachable by scrolling or responsive navigation.
    - expect: Text and cards do not overlap or become clipped in a way that prevents use.
  3. Restore the desktop viewport and verify Overview remains interactive.
    - expect: The page returns to a usable desktop layout and key controls remain available.
