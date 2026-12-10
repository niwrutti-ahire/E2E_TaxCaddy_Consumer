# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\documents.spec.js >> Documnet Page Test Cases >> Verify the Document page functionality
- Location: tests\specs\documents.spec.js:8:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByTestId('downloadBtn')
Expected substring: "download"
Received string:    ""

Call log:
  - Expect "toContainText" getByTestId('downloadBtn') with timeout 5000ms
  - waiting for getByTestId('downloadBtn')
  - Protocol error (Runtime.callFunctionOn): Internal server error, session closed.

```

```
Error: apiRequestContext._wrapApiCall: Target page, context or browser has been closed
```