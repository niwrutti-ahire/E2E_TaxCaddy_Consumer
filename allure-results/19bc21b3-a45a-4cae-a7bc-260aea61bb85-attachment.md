# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\documents.spec.js >> Document Page Test Cases >> should upload a document
- Location: tests\specs\documents.spec.js:31:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('row', { name: /test_document1/ })
Expected: visible
Error: strict mode violation: getByRole('row', { name: /test_document1/ }) resolved to 8 elements:
    1) <div role="row" class="TlU9X XTLgV" data-testid="documentRow">…</div> aka getByRole('row', { name: 'Document 2025 - Uncategorized - test_document1 Document Type Icon 2025 - Uncategorized test_document1 10/15/2026 - 03:42 PM No open document menu options for test_document1', exact: true })
    2) <div role="row" class="TlU9X XTLgV" data-testid="documentRow">…</div> aka getByRole('row', { name: 'Document 2025 - Uncategorized - test_document1 Document Type Icon 2025 - Uncategorized test_document1 10/15/2026 - 03:45 PM No open document menu options for test_document1', exact: true })
    3) <div role="row" class="TlU9X XTLgV" data-testid="documentRow">…</div> aka getByRole('row', { name: 'Document 2025 - Uncategorized - test_document1 Document Type Icon 2025 - Uncategorized test_document1 10/15/2026 - 03:49 PM No open document menu options for test_document1', exact: true })
    4) <div role="row" class="TlU9X XTLgV" data-testid="documentRow">…</div> aka getByRole('row', { name: 'Document 2025 - Uncategorized - test_document1 Document Type Icon 2025 - Uncategorized test_document1 10/15/2026 - 03:50 PM No open document menu options for test_document1', exact: true })
    5) <div role="row" class="TlU9X XTLgV" data-testid="documentRow">…</div> aka getByRole('row', { name: 'Document 2025 - Uncategorized - test_document1 Document Type Icon 2025 - Uncategorized test_document1 10/15/2026 - 03:57 PM No open document menu options for test_document1', exact: true })
    6) <div role="row" class="TlU9X XTLgV" data-testid="documentRow">…</div> aka getByRole('row', { name: 'Document 2025 - Uncategorized - test_document1 Document Type Icon 2025 - Uncategorized test_document1 10/15/2026 - 03:59 PM No open document menu options for test_document1', exact: true })
    7) <div role="row" class="TlU9X XTLgV" data-testid="documentRow">…</div> aka getByRole('row', { name: 'Document 2025 - Uncategorized - test_document1 Document Type Icon 2025 - Uncategorized test_document1 10/15/2026 - 04:50 PM No open document menu options for test_document1', exact: true })
    8) <div role="row" class="TlU9X XTLgV" data-testid="documentRow">…</div> aka getByRole('row', { name: 'Document 2025 - Uncategorized - test_document1 Document Type Icon 2025 - Uncategorized test_document1 10/15/2026 - 04:51 PM No open document menu options for test_document1', exact: true })

Call log:
  - Expect "toBeVisible" getByRole('row', { name: /test_document1/ }) with timeout 5000ms
  - waiting for getByRole('row', { name: /test_document1/ })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - generic [ref=e4]:
      - generic [ref=e5]:
        - banner [ref=e6]:
          - link "Skip to main content" [ref=e7] [cursor=pointer]
          - generic [ref=e8]:
            - link [ref=e9] [cursor=pointer]:
              - /url: "#/2025/overview"
              - img "TaxCaddy - Part of Thomson Reuters" [ref=e10]
            - generic [ref=e14]:
              - button "Open Notifications false" [ref=e16] [cursor=pointer]
              - button "N B NiwTaxCaddy BlankData Feedback" [ref=e21] [cursor=pointer]:
                - generic [ref=e22]: N B
                - generic [ref=e23]: NiwTaxCaddy BlankData
                - button "Feedback" [ref=e26]
        - navigation [ref=e28]:
          - generic [ref=e29]:
            - generic [ref=e31]:
              - tab "Overview" [ref=e32] [cursor=pointer]
              - tab "Documents" [selected] [ref=e37] [cursor=pointer]
              - tab "Messages" [ref=e43] [cursor=pointer]
              - tab "Tax Returns" [ref=e49] [cursor=pointer]
              - tab "Tax Payments" [ref=e55] [cursor=pointer]
              - tab "Invoices" [ref=e61] [cursor=pointer]
            - generic:
              - generic:
                - search "Sitewide":
                  - generic [ref=e66]:
                    - generic [ref=e67]: "Search:"
                    - combobox "Search:" [ref=e68]
                  - button "Open search" [ref=e69] [cursor=pointer]
                  - generic [ref=e72]: When results are available use up and down arrow keys to navigate.
      - main [ref=e73]:
        - generic [ref=e75]:
          - generic [ref=e76]:
            - generic [ref=e77]:
              - generic [ref=e79]:
                - generic [ref=e80]: TAX YEAR
                - combobox "TAX YEAR" [ref=e82] [cursor=pointer]:
                  - option "2025" [selected]
                  - option "2026"
              - generic [ref=e83]:
                - button "Indicate you have provided all your documents for this tax year. You will still be able to upload documents." [ref=e84] [cursor=pointer]: done uploading
                - button "Smart Links" [ref=e85] [cursor=pointer]
            - generic [ref=e90]: "Phase: Gather & Prepare"
          - generic [ref=e94]:
            - generic [ref=e95]:
              - heading "View Requested Items and Manage Your Documents" [level=1] [ref=e96]
              - generic [ref=e97]:
                - generic [ref=e98]:
                  - heading "Uploaded Documents" [level=2] [ref=e99]
                  - tablist [ref=e100]:
                    - tab "Requested Items (0)" [ref=e101] [cursor=pointer]
                    - tab "Uploaded Documents (10)" [active] [selected] [ref=e102] [cursor=pointer]
                  - alert [ref=e103]:
                    - button "DOWNLOAD" [disabled]
                - button "Drag and drop or click to upload documents like W-2s, 1099s, 1098s, Schedule K-1s, etc." [ref=e105] [cursor=pointer]
                - generic [ref=e109]:
                  - generic [ref=e111] [cursor=pointer]:
                    - checkbox "Select All" [ref=e113]
                    - generic [ref=e116]: Select All
                  - table "Uncategorized" [ref=e118]:
                    - heading "Uncategorized (10)" [level=3] [ref=e119]:
                      - generic "Uncategorized" [ref=e120]
                      - generic [ref=e121]: (10)
                    - rowgroup [ref=e122]:
                      - row [ref=e123]:
                        - columnheader [ref=e124]:
                          - generic "Select all in Uncategorized" [ref=e125] [cursor=pointer]:
                            - checkbox [ref=e126]
                        - columnheader "Type" [ref=e129]
                        - columnheader "Document Name" [ref=e130]
                        - columnheader "Uploaded On" [ref=e131]
                        - columnheader "Document Request" [ref=e132]
                        - columnheader "Categorization" [ref=e133]
                        - columnheader "Actions" [ref=e134]
                    - rowgroup [ref=e136]:
                      - row [ref=e137] [cursor=pointer]:
                        - cell [ref=e139]:
                          - checkbox "Document 2025 - Uncategorized - POM" [ref=e141]
                        - cell [ref=e144]:
                          - generic "Document Type Icon" [ref=e145]:
                            - img "Document Type - PDF" [ref=e146]
                        - cell "2025 - Uncategorized POM" [ref=e148]:
                          - generic [ref=e150]:
                            - generic [ref=e151]: 2025 - Uncategorized
                            - generic [ref=e152]: POM
                        - cell "10/15/2026 - 03:20 PM" [ref=e153]
                        - cell "No" [ref=e154]
                        - cell
                        - cell [ref=e155]:
                          - button "open document menu options for POM" [ref=e156]
                      - row [ref=e159] [cursor=pointer]:
                        - cell [ref=e161]:
                          - checkbox "Document 2025 - Uncategorized - test_document1" [ref=e163]
                        - cell [ref=e166]:
                          - generic "Document Type Icon" [ref=e167]:
                            - img "Document Type - PDF" [ref=e168]
                        - cell "2025 - Uncategorized test_document1" [ref=e170]:
                          - generic [ref=e172]:
                            - generic [ref=e173]: 2025 - Uncategorized
                            - generic [ref=e174]: test_document1
                        - cell "10/15/2026 - 03:42 PM" [ref=e175]
                        - cell "No" [ref=e176]
                        - cell
                        - cell [ref=e177]:
                          - button "open document menu options for test_document1" [ref=e178]
                      - row [ref=e181] [cursor=pointer]:
                        - cell [ref=e183]:
                          - checkbox "Document 2025 - Uncategorized - test_document1" [ref=e185]
                        - cell [ref=e188]:
                          - generic "Document Type Icon" [ref=e189]:
                            - img "Document Type - PDF" [ref=e190]
                        - cell "2025 - Uncategorized test_document1" [ref=e192]:
                          - generic [ref=e194]:
                            - generic [ref=e195]: 2025 - Uncategorized
                            - generic [ref=e196]: test_document1
                        - cell "10/15/2026 - 03:45 PM" [ref=e197]
                        - cell "No" [ref=e198]
                        - cell
                        - cell [ref=e199]:
                          - button "open document menu options for test_document1" [ref=e200]
                      - row [ref=e203] [cursor=pointer]:
                        - cell [ref=e205]:
                          - checkbox "Document 2025 - Uncategorized - test_document1" [ref=e207]
                        - cell [ref=e210]:
                          - generic "Document Type Icon" [ref=e211]:
                            - img "Document Type - PDF" [ref=e212]
                        - cell "2025 - Uncategorized test_document1" [ref=e214]:
                          - generic [ref=e216]:
                            - generic [ref=e217]: 2025 - Uncategorized
                            - generic [ref=e218]: test_document1
                        - cell "10/15/2026 - 03:49 PM" [ref=e219]
                        - cell "No" [ref=e220]
                        - cell
                        - cell [ref=e221]:
                          - button "open document menu options for test_document1" [ref=e222]
                      - row [ref=e225] [cursor=pointer]:
                        - cell [ref=e227]:
                          - checkbox "Document 2025 - Uncategorized - test_document1" [ref=e229]
                        - cell [ref=e232]:
                          - generic "Document Type Icon" [ref=e233]:
                            - img "Document Type - PDF" [ref=e234]
                        - cell "2025 - Uncategorized test_document1" [ref=e236]:
                          - generic [ref=e238]:
                            - generic [ref=e239]: 2025 - Uncategorized
                            - generic [ref=e240]: test_document1
                        - cell "10/15/2026 - 03:50 PM" [ref=e241]
                        - cell "No" [ref=e242]
                        - cell
                        - cell [ref=e243]:
                          - button "open document menu options for test_document1" [ref=e244]
                      - row [ref=e247] [cursor=pointer]:
                        - cell [ref=e249]:
                          - checkbox "Document 2025 - Uncategorized - test_document1" [ref=e251]
                        - cell [ref=e254]:
                          - generic "Document Type Icon" [ref=e255]:
                            - img "Document Type - PDF" [ref=e256]
                        - cell "2025 - Uncategorized test_document1" [ref=e258]:
                          - generic [ref=e260]:
                            - generic [ref=e261]: 2025 - Uncategorized
                            - generic [ref=e262]: test_document1
                        - cell "10/15/2026 - 03:57 PM" [ref=e263]
                        - cell "No" [ref=e264]
                        - cell
                        - cell [ref=e265]:
                          - button "open document menu options for test_document1" [ref=e266]
                      - row [ref=e269] [cursor=pointer]:
                        - cell [ref=e271]:
                          - checkbox "Document 2025 - Uncategorized - test_document1" [ref=e273]
                        - cell [ref=e276]:
                          - generic "Document Type Icon" [ref=e277]:
                            - img "Document Type - PDF" [ref=e278]
                        - cell "2025 - Uncategorized test_document1" [ref=e280]:
                          - generic [ref=e282]:
                            - generic [ref=e283]: 2025 - Uncategorized
                            - generic [ref=e284]: test_document1
                        - cell "10/15/2026 - 03:59 PM" [ref=e285]
                        - cell "No" [ref=e286]
                        - cell
                        - cell [ref=e287]:
                          - button "open document menu options for test_document1" [ref=e288]
                      - row [ref=e291] [cursor=pointer]:
                        - cell [ref=e293]:
                          - checkbox "Document 2025 - Uncategorized - test_document1" [ref=e295]
                        - cell [ref=e298]:
                          - generic "Document Type Icon" [ref=e299]:
                            - img "Document Type - PDF" [ref=e300]
                        - cell "2025 - Uncategorized test_document1" [ref=e302]:
                          - generic [ref=e304]:
                            - generic [ref=e305]: 2025 - Uncategorized
                            - generic [ref=e306]: test_document1
                        - cell "10/15/2026 - 04:50 PM" [ref=e307]
                        - cell "No" [ref=e308]
                        - cell
                        - cell [ref=e309]:
                          - button "open document menu options for test_document1" [ref=e310]
                      - row [ref=e313] [cursor=pointer]:
                        - cell [ref=e315]:
                          - checkbox "Document 2025 - Uncategorized - test_document1" [ref=e317]
                        - cell [ref=e320]:
                          - generic "Document Type Icon" [ref=e321]:
                            - img "Document Type - PDF" [ref=e322]
                        - cell "2025 - Uncategorized test_document1" [ref=e324]:
                          - generic [ref=e326]:
                            - generic [ref=e327]: 2025 - Uncategorized
                            - generic [ref=e328]: test_document1
                        - cell "10/15/2026 - 04:51 PM" [ref=e329]
                        - cell "No" [ref=e330]
                        - cell
                        - cell [ref=e331]:
                          - button "open document menu options for test_document1" [ref=e332]
                      - row [ref=e335] [cursor=pointer]:
                        - cell [ref=e337]:
                          - checkbox "Document 2025 - Uncategorized - test_document1" [ref=e339]
                        - cell [ref=e342]:
                          - generic "Document Type Icon" [ref=e343]:
                            - img "Document Type - PDF" [ref=e344]
                        - cell "2025 - Uncategorized test_document1" [ref=e346]:
                          - generic [ref=e348]:
                            - generic [ref=e349]: 2025 - Uncategorized
                            - generic [ref=e350]: test_document1
                        - cell "10/15/2026 - 07:09 PM" [ref=e351]
                        - cell "No" [ref=e352]
                        - cell
                        - cell [ref=e353]:
                          - button "open document menu options for test_document1" [ref=e354]
            - generic [ref=e358]:
              - heading "Activity Feed" [level=2] [ref=e359]
              - generic [ref=e363]:
                - generic [ref=e364]:
                  - generic [ref=e366]:
                    - generic [ref=e367]: Today
                    - generic [ref=e368]: Today
                  - generic [ref=e370]:
                    - generic [ref=e371]: N B
                    - generic [ref=e373]:
                      - generic "NiwTaxCaddy BlankData" [ref=e374]
                      - generic [ref=e375]: 2 hours ago
                      - paragraph [ref=e382]: has restored POM.pdf.
                    - link "View POM document" [ref=e383] [cursor=pointer]:
                      - /url: "#/2025/tax-document/1010676070?workflow=view"
                      - generic [ref=e384]: VIEW
                  - generic [ref=e388]:
                    - generic [ref=e389]: N B
                    - generic [ref=e391]:
                      - generic "NiwTaxCaddy BlankData" [ref=e392]
                      - generic [ref=e393]: 2 hours ago
                      - paragraph [ref=e400]: has deleted POM.pdf.
                  - generic [ref=e402]:
                    - generic [ref=e403]: N B
                    - generic [ref=e405]:
                      - generic "NiwTaxCaddy BlankData" [ref=e406]
                      - generic [ref=e407]: 2 hours ago
                      - paragraph [ref=e414]: has uploaded test_document1.pdf.
                    - link "View test_document1 document" [ref=e415] [cursor=pointer]:
                      - /url: "#/2025/tax-document/1010676356?workflow=view"
                      - generic [ref=e416]: VIEW
                  - generic [ref=e420]:
                    - generic [ref=e421]: N B
                    - generic [ref=e423]:
                      - generic "NiwTaxCaddy BlankData" [ref=e424]
                      - generic [ref=e425]: 2 hours ago
                      - paragraph [ref=e432]: has uploaded test_document1.pdf.
                    - link "View test_document1 document" [ref=e433] [cursor=pointer]:
                      - /url: "#/2025/tax-document/1010676354?workflow=view"
                      - generic [ref=e434]: VIEW
                  - generic [ref=e438]:
                    - generic [ref=e439]: N B
                    - generic [ref=e441]:
                      - generic "NiwTaxCaddy BlankData" [ref=e442]
                      - generic [ref=e443]: 3 hours ago
                      - paragraph [ref=e450]: has restored POM.pdf.
                    - link "View POM document" [ref=e451] [cursor=pointer]:
                      - /url: "#/2025/tax-document/1010676070?workflow=view"
                      - generic [ref=e452]: VIEW
                  - generic [ref=e456]:
                    - generic [ref=e457]: N B
                    - generic [ref=e459]:
                      - generic "NiwTaxCaddy BlankData" [ref=e460]
                      - generic [ref=e461]: 3 hours ago
                      - paragraph [ref=e468]: has deleted POM.pdf.
                  - generic [ref=e470]:
                    - generic [ref=e471]: N B
                    - generic [ref=e473]:
                      - generic "NiwTaxCaddy BlankData" [ref=e474]
                      - generic [ref=e475]: 3 hours ago
                      - paragraph [ref=e482]: has uploaded test_document1.pdf.
                    - link "View test_document1 document" [ref=e483] [cursor=pointer]:
                      - /url: "#/2025/tax-document/1010676241?workflow=view"
                      - generic [ref=e484]: VIEW
                  - generic [ref=e488]:
                    - generic [ref=e489]: N B
                    - generic [ref=e491]:
                      - generic "NiwTaxCaddy BlankData" [ref=e492]
                      - generic [ref=e493]: 3 hours ago
                      - paragraph [ref=e500]: has uploaded test_document1.pdf.
                    - link "View test_document1 document" [ref=e501] [cursor=pointer]:
                      - /url: "#/2025/tax-document/1010676233?workflow=view"
                      - generic [ref=e502]: VIEW
                  - generic [ref=e506]:
                    - generic [ref=e507]: N B
                    - generic [ref=e509]:
                      - generic "NiwTaxCaddy BlankData" [ref=e510]
                      - generic [ref=e511]: 3 hours ago
                      - paragraph [ref=e518]: has restored POM.pdf.
                    - link "View POM document" [ref=e519] [cursor=pointer]:
                      - /url: "#/2025/tax-document/1010676070?workflow=view"
                      - generic [ref=e520]: VIEW
                  - generic [ref=e524]:
                    - generic [ref=e525]: N B
                    - generic [ref=e527]:
                      - generic "NiwTaxCaddy BlankData" [ref=e528]
                      - generic [ref=e529]: 3 hours ago
                      - paragraph [ref=e536]: has deleted POM.pdf.
                  - generic [ref=e538]:
                    - generic [ref=e539]: N B
                    - generic [ref=e541]:
                      - generic "NiwTaxCaddy BlankData" [ref=e542]
                      - generic [ref=e543]: 3 hours ago
                      - paragraph [ref=e550]: has uploaded test_document1.pdf.
                    - link "View test_document1 document" [ref=e551] [cursor=pointer]:
                      - /url: "#/2025/tax-document/1010676141?workflow=view"
                      - generic [ref=e552]: VIEW
                  - generic [ref=e556]:
                    - generic [ref=e557]: N B
                    - generic [ref=e559]:
                      - generic "NiwTaxCaddy BlankData" [ref=e560]
                      - generic [ref=e561]: 3 hours ago
                      - paragraph [ref=e568]: has uploaded test_document1.pdf.
                    - link "View test_document1 document" [ref=e569] [cursor=pointer]:
                      - /url: "#/2025/tax-document/1010676126?workflow=view"
                      - generic [ref=e570]: VIEW
                  - generic [ref=e574]:
                    - generic [ref=e575]: N B
                    - generic [ref=e577]:
                      - generic "NiwTaxCaddy BlankData" [ref=e578]
                      - generic [ref=e579]: 3 hours ago
                      - paragraph [ref=e586]: has uploaded test_document1.pdf.
                    - link "View test_document1 document" [ref=e587] [cursor=pointer]:
                      - /url: "#/2025/tax-document/1010676116?workflow=view"
                      - generic [ref=e588]: VIEW
                  - generic [ref=e592]:
                    - generic [ref=e593]: N B
                    - generic [ref=e595]:
                      - generic "NiwTaxCaddy BlankData" [ref=e596]
                      - generic [ref=e597]: 3 hours ago
                      - paragraph [ref=e604]: has uploaded test_document1.pdf.
                    - link "View test_document1 document" [ref=e605] [cursor=pointer]:
                      - /url: "#/2025/tax-document/1010676112?workflow=view"
                      - generic [ref=e606]: VIEW
                  - generic [ref=e610]:
                    - generic [ref=e611]: N B
                    - generic [ref=e613]:
                      - generic "NiwTaxCaddy BlankData" [ref=e614]
                      - generic [ref=e615]: 4 hours ago
                      - paragraph [ref=e622]: has uploaded POM.pdf.
                    - link "View POM document" [ref=e623] [cursor=pointer]:
                      - /url: "#/2025/tax-document/1010676070?workflow=view"
                      - generic [ref=e624]: VIEW
                  - generic [ref=e628]:
                    - generic [ref=e629]: N B
                    - generic [ref=e631]:
                      - generic "NiwTaxCaddy BlankData" [ref=e632]
                      - generic [ref=e633]: 4 hours ago
                      - paragraph [ref=e640]: has deleted test_document1.pdf.
                    - button "Undo last action" [ref=e641] [cursor=pointer]:
                      - generic [ref=e642]: UNDO
                  - generic [ref=e647]:
                    - generic [ref=e648]: N B
                    - generic [ref=e650]:
                      - generic "NiwTaxCaddy BlankData" [ref=e651]
                      - generic [ref=e652]: 4 hours ago
                      - paragraph [ref=e659]: has deleted test_document1.pdf.
                    - button "Undo last action" [ref=e660] [cursor=pointer]:
                      - generic [ref=e661]: UNDO
                  - generic [ref=e666]:
                    - generic [ref=e667]: N B
                    - generic [ref=e669]:
                      - generic "NiwTaxCaddy BlankData" [ref=e670]
                      - generic [ref=e671]: 4 hours ago
                      - paragraph [ref=e678]: has deleted test_document1.pdf.
                    - button "Undo last action" [ref=e679] [cursor=pointer]:
                      - generic [ref=e680]: UNDO
                  - generic [ref=e685]:
                    - generic [ref=e686]: N B
                    - generic [ref=e688]:
                      - generic "NiwTaxCaddy BlankData" [ref=e689]
                      - generic [ref=e690]: 4 hours ago
                      - paragraph [ref=e697]: has deleted test_document1.pdf.
                    - button "Undo last action" [ref=e698] [cursor=pointer]:
                      - generic [ref=e699]: UNDO
                  - generic [ref=e704]:
                    - generic [ref=e705]: N B
                    - generic [ref=e707]:
                      - generic "NiwTaxCaddy BlankData" [ref=e708]
                      - generic [ref=e709]: 4 hours ago
                      - paragraph [ref=e716]: has uploaded test_document1.pdf.
                  - generic [ref=e718]:
                    - generic [ref=e719]: N B
                    - generic [ref=e721]:
                      - generic "NiwTaxCaddy BlankData" [ref=e722]
                      - generic [ref=e723]: 4 hours ago
                      - paragraph [ref=e730]: has uploaded test_document1.pdf.
                  - generic [ref=e732]:
                    - generic [ref=e733]: N B
                    - generic [ref=e735]:
                      - generic "NiwTaxCaddy BlankData" [ref=e736]
                      - generic [ref=e737]: 4 hours ago
                      - paragraph [ref=e744]: has uploaded test_document1.pdf.
                  - generic [ref=e746]:
                    - generic [ref=e747]: N B
                    - generic [ref=e749]:
                      - generic "NiwTaxCaddy BlankData" [ref=e750]
                      - generic [ref=e751]: 4 hours ago
                      - paragraph [ref=e758]: has renamed test_document1.pdf to test_document1.pdf.
                  - generic [ref=e760]:
                    - generic [ref=e761]: N B
                    - generic [ref=e763]:
                      - generic "NiwTaxCaddy BlankData" [ref=e764]
                      - generic [ref=e765]: 4 hours ago
                      - paragraph [ref=e772]: has uploaded test_document1.pdf.
                - generic [ref=e773]:
                  - generic [ref=e775]:
                    - generic [ref=e776]: Wednesday, October 14, 2026
                    - generic [ref=e777]: Wednesday, October 14, 2026
                  - generic [ref=e779]:
                    - generic [ref=e780]: N B
                    - generic [ref=e782]:
                      - generic "NiwTaxCaddy BlankData" [ref=e783]
                      - generic [ref=e784]: 3:27 PM
                      - paragraph [ref=e793]: has accepted TCprod-TR-03's Connection Request.
                  - generic [ref=e795]:
                    - generic [ref=e796]: N F
                    - generic [ref=e798]:
                      - generic "Niwritti FSA" [ref=e799]
                      - generic [ref=e800]: 3:27 PM
                      - paragraph [ref=e807]: has sent a Connection Request.
              - link [ref=e808] [cursor=pointer]:
                - /url: "#/2025/full-activity-feed"
                - button "View Full History" [ref=e809]
    - generic [ref=e812]:
      - status [ref=e813]:
        - status [ref=e814]:
          - status [ref=e815]:
            - generic [ref=e816]: Your document(s) will continue uploading in the background.
            - button "close" [ref=e822] [cursor=pointer]
      - status [ref=e825]:
        - status [ref=e826]:
          - status [ref=e827]:
            - generic [ref=e828]: Document uploaded successfully
            - button "close" [ref=e834] [cursor=pointer]
  - button "Hello, have a question? Let’s chat." [ref=e837] [cursor=pointer]
```

# Test source

```ts
  1   | const path = require('path');
  2   | const fs = require('fs');
  3   | const { expect } = require('@playwright/test');
  4   | const { URLS } = require('../utils/constants');
  5   | 
  6   | const DEFAULT_UPLOAD_FILE = 'test_document1.pdf';
  7   | 
  8   | class DocumentPage {
  9   |     constructor(page) {
  10  |         this.page = page;
  11  | 
  12  |         // ---------- Navigation ----------
  13  |         this.documentTab = page.getByRole('tab', { name: 'Documents', exact: true });
  14  |         this.taxYearDropdown = page.locator('#dropdown--tax-year');
  15  | 
  16  |         // ---------- Upload ----------
  17  |         this.uploadTab = page.locator('#tab-id-1');
  18  |         this.dragDropArea = page.getByRole('button', {
  19  |             name: 'Drag and drop or click to upload documents like W-2s, 1099s, 1098s, Schedule K-1s, etc.',
  20  |         });
  21  |         this.fileInput = page.locator('input[type="file"]').first(); // one input per tab panel; strict mode requires .first()
  22  |         this.decideLaterBtn = page.getByRole('button', { name: 'Decide Later' });
  23  |         this.closeBtn = page.getByRole('button', { name: 'Close' });
  24  |         this.uploadSuccessToast = page.getByText('Document uploaded successfully');
  25  | 
  26  |         // ---------- Document list (parameterized by document display name) ----------
  27  |         this.docRow = (docName) => page.getByRole('row', { name: new RegExp(docName) });
  28  |         this.docActionBtn = (docName) =>
  29  |             page.getByRole('button', { name: `open document menu options for ${docName}` });
  30  | 
  31  |         // ---------- Context menu / document details ----------
  32  |         this.viewMenuItem = page.getByRole('menuitem', { name: 'View' });
  33  |         this.documentDetailsPage = page.getByRole('link', { name: 'Uploaded Documents' });
  34  |         this.docUploadedByText = page.getByTestId('docUploadedBy');
  35  |         this.downloadBtn = page.getByTestId('downloadBtn');
  36  |         this.moveToBtn = page.getByRole('button', { name: 'move to' });
  37  |         this.deleteMenuItem = page.getByRole('menuitem', { name: 'Delete' });
  38  |         this.deleteBtn = page.getByRole('button', { name: 'Delete' });
  39  |         //this.modalCloseBtn = page.getByTestId('modalCloseButton');
  40  |         this.closeBtn = page.getByTestId('modalCloseButton');
  41  |         this.yesBtn = page.getByRole('button', { name: 'Yes' });
  42  |         this.noBtn = page.getByRole('button', { name: 'No' });
  43  |         this.undoBtn = page.getByRole('button', { name: 'Undo last action' }).first();
  44  |         this.mainContent = page.locator('#mainContent');
  45  | 
  46  |         // ---------- Activity feed ----------
  47  |         this.activityFeedEntry = (text) => page.locator(`p:has-text("${text}")`).first();
  48  |     }
  49  | 
  50  |     // ================= Navigation =================
  51  | 
  52  |     async goto() {
  53  |         await this.page.goto(URLS.taxDocuments);
  54  |     }
  55  | 
  56  |     async open() {
  57  |         await this.documentTab.click();
  58  |         await this.expectLoaded();
  59  |     }
  60  | 
  61  |     async expectLoaded() {
  62  |         await expect(this.page).toHaveURL(URLS.taxDocuments);
  63  |         await expect(this.documentTab).toBeVisible();
  64  |         await expect(this.dragDropArea).toBeVisible();
  65  |     }
  66  | 
  67  |     // ================= Upload =================
  68  | 
  69  |     async uploadDocument(fileName = DEFAULT_UPLOAD_FILE) {
  70  |         const filePath = path.join(__dirname, '..', 'test-data', fileName);
  71  |         if (!fs.existsSync(filePath)) {
  72  |             throw new Error(`Test fixture not found: ${filePath}. Add it to tests/test-data/`);
  73  |         }
  74  |         await this.uploadTab.click();
  75  |         await this.fileInput.setInputFiles(filePath);
  76  |         await this.decideLaterBtn.click();
  77  |         await this.closeBtn.click();
  78  |     }
  79  | 
  80  |     async expectUploadSuccess(docName) {
  81  |         await expect(this.uploadSuccessToast).toBeVisible();
> 82  |         await expect(this.docRow(docName)).toBeVisible();
      |                                            ^ Error: expect(locator).toBeVisible() failed
  83  |     }
  84  | 
  85  |     // ================= View / Download =================
  86  | 
  87  |     async openDocumentMenu(docName) {
  88  |         await this.docActionBtn(docName).click();
  89  |     }
  90  | 
  91  |     async viewDocument(docName) {
  92  |         await this.openDocumentMenu(docName);
  93  |         await this.viewMenuItem.click();
  94  |     }
  95  | 
  96  |     async expectDocumentDetailsLoaded() {
  97  |         await expect(this.documentDetailsPage).toBeVisible();
  98  |         await expect(this.docUploadedByText).toContainText('Uploaded on');
  99  |         await expect(this.downloadBtn).toContainText('download');
  100 |         await expect(this.moveToBtn).toContainText('Move To');
  101 |         await expect(this.deleteBtn).toContainText('Delete');
  102 |     }
  103 | 
  104 |     async downloadDocument() {
  105 |         await this.downloadBtn.click();
  106 |     }
  107 | 
  108 |     // ================= Move / Delete / Undo =================
  109 | 
  110 |     async interactWithMoveModal() {
  111 |         await this.moveToBtn.click();
  112 |         await this.modalCloseBtn.click();
  113 |         await this.mainContent.click();
  114 |     }
  115 | 
  116 |     async deleteDocument(docName, confirm = true) {
  117 |         await this.openDocumentMenu(docName);
  118 |         await this.deleteMenuItem.click();
  119 |         await (confirm ? this.yesBtn : this.noBtn).click();
  120 |     }
  121 | 
  122 |     async undoLastAction() {
  123 |         await this.undoBtn.click();
  124 |     }
  125 | 
  126 |     // ================= Activity feed =================
  127 | 
  128 |     async expectActivityFeedContains(text) {
  129 |         await expect(this.activityFeedEntry(text)).toBeVisible();
  130 |     }
  131 | }
  132 | 
  133 | module.exports = { DocumentPage };
  134 | 
```