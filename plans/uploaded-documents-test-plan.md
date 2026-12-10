# TaxCaddy Uploaded Documents Test Plan

## Application Overview

Comprehensive functional plan for the TaxCaddy Consumer Documents > Uploaded Documents area at #/2026/tax-documents/uploaded. Live inspection confirmed the 2026 year is empty (0 uploaded documents, 0 requested items, no activity, and disabled DOWNLOAD) and both upload entry points accept multiple .pdf, .doc, .docx, .xls, and .xlsx files. The account also contains two uploaded test-named documents and prior activity in 2025; these were inspected without changing document data. Run every scenario independently from a fresh state using a disposable test account and controlled fixtures. Never use production tax documents or authorize external financial/payroll accounts. Where the application does not display a documented size or count limit, verify behavior against the configured product limit rather than assuming a value.

## Test Scenarios

### 1. 2026 Empty Uploaded Documents and Navigation

**Seed:** `tests\specs\documents.spec.js`

#### 1.1. Verify fresh Uploaded Documents empty state and disabled bulk download

**File:** `tests\specs\uploaded-documents\empty-state.spec.js`

**Steps:**
  1. Sign in to a fresh disposable consumer account, select tax year 2026, open Documents, and navigate to Uploaded Documents.
    - expect: The URL ends in #/2026/tax-documents/uploaded.
    - expect: Uploaded Documents (0) is selected and Requested Items (0) is shown.
    - expect: The page states that there are no uploaded documents and the Activity Feed is empty.
    - expect: DOWNLOAD is disabled when no documents are selected.
  2. Reload the page and revisit Uploaded Documents.
    - expect: The zero-document and no-activity state remains consistent after reload.
    - expect: No stale row, selection, or enabled bulk action appears.

#### 1.2. Switch tax years without mixing uploaded document lists

**File:** `tests\specs\uploaded-documents\year-switch.spec.js`

**Steps:**
  1. On 2026 Uploaded Documents, record the selected tab, item count, and empty state; select 2025 from TAX YEAR.
    - expect: The route and page title switch to 2025.
    - expect: The 2025 list reflects only 2025 documents, and its count agrees with visible rows.
  2. Select 2026 again.
    - expect: The route returns to #/2026/tax-documents/uploaded.
    - expect: The 2026 list remains separate and shows its own count and activity state.

#### 1.3. Navigate Requested Items and return to Uploaded Documents with empty data

**File:** `tests\specs\uploaded-documents\tabs-and-empty-actions.spec.js`

**Steps:**
  1. From 2026 Uploaded Documents, select Requested Items (0), then return to Uploaded Documents (0).
    - expect: Each tab navigates to its corresponding documents route and presents the correct empty-state message.
    - expect: Returning to Uploaded Documents does not alter its tax year or create phantom records.
    - expect: Bulk DOWNLOAD remains unavailable when no uploaded document is selected.

### 2. Upload, Selection, and Document Management

**Seed:** `tests\specs\documents.spec.js`

#### 2.1. Upload one and multiple supported documents

**File:** `tests\specs\uploaded-documents\upload-supported-files.spec.js`

**Steps:**
  1. Using a clean disposable test year, open either upload entry point and select one valid non-sensitive PDF fixture.
    - expect: The upload completes with visible success feedback.
    - expect: The document appears once in the list with a readable name, upload timestamp, and appropriate default categorization.
    - expect: The Uploaded Documents count and activity feed update consistently.
  2. Repeat with multiple valid fixtures, including representative .doc, .docx, .xls, and .xlsx formats; also try drag-and-drop where available.
    - expect: All accepted files are processed and listed exactly once.
    - expect: The count, row metadata, and activity entries match the uploaded files.
    - expect: The UI remains responsive while uploads are in progress and reports any per-file failures explicitly.

#### 2.2. Reject or safely handle invalid upload selections

**File:** `tests\specs\uploaded-documents\upload-validation.spec.js`

**Steps:**
  1. Open the file picker and cancel without selecting a file; repeat from the alternate upload entry point.
    - expect: The chooser closes without adding a row or activity item.
    - expect: The empty-state text and disabled bulk DOWNLOAD remain intact.
  2. Attempt to upload an unsupported extension, a zero-byte file, a corrupted supported-format file, a duplicate filename, and a file at and beyond the configured size limit.
    - expect: Unsupported, malformed, empty, or oversized files receive clear validation and do not appear as successful uploads.
    - expect: Duplicate-name handling is explicit and does not silently overwrite an existing document.
    - expect: A file at the configured size boundary is handled according to the documented limit; no assumed limit is hard-coded into the test.
  3. While a valid upload is in progress, navigate away or reload only if the UI permits it, then return to Uploaded Documents.
    - expect: The app gives an explicit progress/cancellation outcome and does not report an incomplete upload as successful.
    - expect: Completed and incomplete files are represented accurately after returning.

#### 2.3. Select individual and all uploaded documents for bulk download

**File:** `tests\specs\uploaded-documents\bulk-selection-download.spec.js`

**Steps:**
  1. With at least two uploaded fixtures present, verify DOWNLOAD before selecting any row, select one row, and then select the remaining row(s).
    - expect: DOWNLOAD is disabled with no selection and enabled when at least one document is selected.
    - expect: Each checkbox reflects its row selection; partial selection is reflected correctly by Select All.
    - expect: Selecting all rows marks all rows selected and enables DOWNLOAD.
  2. Deselect one row and then clear all selections; verify the resulting action state.
    - expect: Selection changes are reflected immediately and accurately.
    - expect: DOWNLOAD remains available only while one or more documents are selected and becomes disabled after all selections are cleared.
  3. Select multiple documents and activate DOWNLOAD.
    - expect: A valid download is produced for exactly the selected documents, with no unselected document included.
    - expect: The page reports download errors clearly and leaves document rows and selections in a consistent state.

#### 2.4. View and download a document from its row actions

**File:** `tests\specs\uploaded-documents\document-actions.spec.js`

**Steps:**
  1. Open the actions menu on a test document and choose View.
    - expect: The document detail/preview route opens for the correct document and tax year.
    - expect: The Uploaded Documents breadcrumb returns to the correct list.
    - expect: Preview loading and rendering errors are surfaced; no unrelated document is displayed.
  2. From the row actions menu, choose Download for a test fixture.
    - expect: The selected document downloads with the expected file content and filename.
    - expect: The list, document metadata, and activity remain unchanged by a download.

#### 2.5. Rename uploaded documents with valid and invalid names

**File:** `tests\specs\uploaded-documents\rename-validation.spec.js`

**Steps:**
  1. Open a row actions menu and choose Edit Document Name; inspect the current name and cancel.
    - expect: The dialog shows the selected document's current name and offers Save and Cancel.
    - expect: Cancel closes the dialog and leaves the row name unchanged.
  2. Reopen the dialog, clear the required name, and attempt to save; then try a name with unsupported characters and a name at and beyond any displayed length boundary.
    - expect: Empty and invalid names are rejected with clear inline feedback and do not change the stored name.
    - expect: The length counter/limit is respected if shown; no truncation or silent substitution is mistaken for a successful save.
  3. Enter a valid new name and save, then reload the list.
    - expect: The row displays the saved name and the change persists after reload.
    - expect: The correct document alone is renamed, with any corresponding activity entry shown.

#### 2.6. Move a document to another category and tax year

**File:** `tests\specs\uploaded-documents\move-document.spec.js`

**Steps:**
  1. Open a row actions menu and choose Move To; inspect the tax-year selector, category search, Show Popular, Show All, category options, and cancel.
    - expect: The dialog identifies the move operation and exposes category and year selection.
    - expect: Cancel closes the dialog without changing the document's year or category.
  2. Search for a valid category, choose it, select a different tax year where supported, and complete the move.
    - expect: The document appears exactly once under the selected category and year.
    - expect: The source-year count decreases and the destination-year count increases consistently.
    - expect: A corresponding activity entry is recorded and unrelated documents remain unchanged.
  3. Attempt to complete a move with no category/year change selected, then enter a category search with no matches.
    - expect: The dialog prevents an invalid/no-op submission when required, or clearly reports the supported behavior.
    - expect: A no-match search displays a useful empty result and does not create or move a document.

#### 2.7. Delete a document with confirmation and undo

**File:** `tests\specs\uploaded-documents\delete-and-undo.spec.js`

**Steps:**
  1. Open a document actions menu, choose Delete, inspect the confirmation, and choose NO.
    - expect: The confirmation names the intended document and offers explicit cancel/confirm choices.
    - expect: Choosing NO closes the confirmation and leaves the row, count, and activity unchanged.
  2. Repeat and confirm deletion of the test fixture.
    - expect: Only the selected document is removed from the active list and the count updates.
    - expect: The activity feed records the deletion and exposes Undo if supported.
  3. Use Undo immediately from the deletion activity entry.
    - expect: The deleted fixture is restored once to the correct year/list and the count returns to the prior value.
    - expect: Undo cannot restore a different document or be applied twice after the action has expired.

### 3. Activity, Completion, and Smart Links

**Seed:** `tests\specs\documents.spec.js`

#### 3.1. Verify upload and management activity history

**File:** `tests\specs\uploaded-documents\activity-feed.spec.js`

**Steps:**
  1. With a fresh test document, upload it, rename it, move it, and delete it (use disposable fixtures); review the Activity Feed and full history if available.
    - expect: Each supported action is attributed and ordered with a meaningful timestamp and document name.
    - expect: Activity entries correspond to the actual final list state and are not duplicated by page reloads.
    - expect: Undo appears only for eligible activity entries and restores only the relevant action.

#### 3.2. Mark document collection complete and continue uploading

**File:** `tests\specs\uploaded-documents\done-uploading.spec.js`

**Steps:**
  1. On a disposable year, activate DONE UPLOADING and inspect its confirmation or state change; cancel if the UI offers cancellation.
    - expect: The user is clearly told that the tax-year document collection is marked complete.
    - expect: Completion status is visible and persisted without deleting or hiding uploaded documents.
  2. After completion, attempt to upload another supported test document.
    - expect: The app communicates that uploading is still available as indicated by the control's accessible description, or provides clear guidance if the product imposes a restriction.
    - expect: The new upload is not silently discarded and completion status is not misrepresented.

#### 3.3. Validate Smart Link naming and institution-type selection without authorization

**File:** `tests\specs\uploaded-documents\smart-links.spec.js`

**Steps:**
  1. Open Smart Links, submit the name dialog empty, then try disallowed characters and a name longer than the displayed 30-character allowance.
    - expect: An empty name is required and rejected with an inline message.
    - expect: Only allowed letters, numbers, spaces, underscore, and hyphen are accepted; invalid characters and over-limit names cannot proceed.
  2. Enter a unique valid test name, continue, inspect Payroll and Financial Institution options and their supported document forms, then cancel or close.
    - expect: The valid name proceeds to institution-type selection.
    - expect: Both institution types and their supported form descriptions are visible and selectable.
    - expect: Cancel/close exits without creating a Smart Link or connecting an external account.
  3. Attempt to continue from institution-type selection without selecting a type, if the control permits the attempt.
    - expect: The flow requires a selection or clearly explains the next required step.
    - expect: No external connection or Smart Link is created without explicit user authorization.
