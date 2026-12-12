# Verification — Parentify 1.0.2

## Evidence and limits

Baseline: actual v1.0.1 source and XPI available locally. Core.js byte-identical. Source inspection: Zotero tag 10.0.10, Reader registration and synchronous append bridge; PreferencePanes.register and native preferences fragment load; plugin sandbox globals and awaited startup; attachmentBox.js exact `attachment-box`, `fileName`, `title`, `url` and `url-menu`; utilities_internal.js native updateEditContextMenu helper; openPreferences API. MenuManager documented registration contract. Current upstream reader repository provided corroborating evidence for primary/secondary selection-popup state; this private state is not a guaranteed tagged contract, and is guarded. No actual Zotero executable available; network retrieval from container unavailable. Windows UI, actual provider APIs and native library DB were not exercised.

Sources (source contracts, not live observations):
- https://github.com/zotero/zotero/blob/10.0.10/chrome/content/zotero/xpcom/reader.js
- https://github.com/zotero/zotero/blob/10.0.10/chrome/content/zotero/xpcom/preferencePanes.js
- https://github.com/zotero/zotero/blob/10.0.10/chrome/content/zotero/xpcom/plugins.js
- https://github.com/zotero/zotero/blob/10.0.10/chrome/content/zotero/preferences/preferences.js
- https://github.com/zotero/zotero/blob/10.0.10/chrome/content/zotero/elements/attachmentBox.js
- https://github.com/zotero/zotero/blob/10.0.10/chrome/content/zotero/elements/editableText.js
- https://github.com/zotero/zotero/blob/10.0.10/chrome/content/zotero/xpcom/utilities_internal.js
- https://www.zotero.org/support/dev/zotero_8_for_developers
- https://github.com/zotero/reader/blob/master/src/common/reader.js (upstream, not version-pinned)

## Completed checks

- 48/48 Node tests (31 original pure core, 3 adapted original mock integration, 14 new integration/preferences simulations), see test-results.txt. Tests exercise startup without ready windows, independent registration failure, synchronous Reader menu append, ISBN/DOI/empty selection, supplementary popup, shortcut independent of selection popup, exact attachment field context, ordinary filename, URL popup, different Reader documents, native settings navigation, recorder changes, disable/reset, clipboard and diagnostics privacy, cleanup; original mock transactions preserve attachment identity/annotations/collections and prevent duplicate creation or mismatch mutation.
- Syntax checks for five runtime/UI JS files and core; XML parsing for preferences fragment and SVG; package manifest required fields, icon file paths, zip layout and CRC. Original ID, version range, update_url and preference keys retained.
- Production icon PNGs rendered and inspected at 16, 24, 32, 48, 64, 96, 128 px against light and dark flat backgrounds. Not an actual Zotero settings screenshot. Native pane markup and script statically inspected; actual layout not rendered.

## T01–T22 acceptance matrix

All actual desktop acceptance is outstanding. Partial evidence is recorded without implying acceptance.

| ID | Partial evidence | Desktop status |
|---|---|---|
| T01 | Manifest ID unchanged; archive checks | Pending |
| T02 | Bootstrap deferred-readiness simulation | Pending |
| T03–T04 | Reader ISBN and DOI event simulations | Pending |
| T05 | No-selection menu simulation | Pending |
| T06–T07 | Selected substring and ordinary field simulations | Pending |
| T08 | Title/URL mock dispatch and native-helper source | Pending |
| T09 | Library menu command integration mock | Pending |
| T10 | Preference registration mock; XML/icon checks | Pending |
| T11–T12 | Shortcut recorder and immediate dispatch mocks | Pending |
| T13 | Existing string preference keys preserved; no real restart | Pending |
| T14–T15 | Reader and Library shortcut simulations | Pending |
| T16 | Different-document and cleared-selection mock | Pending |
| T17 | Original mock create/link/select | Pending |
| T18 | Original mock duplicate prevention | Pending |
| T19 | Original mock attachment identity/annotation preservation | Pending |
| T20 | Mock unregister and cleanup | Pending |
| T21 | Raster preview inspected; native pane unrendered | Pending |
| T22 | Native hooks used; no real coexistence test | Pending |

Remaining risks: Firefox/Zotero cross-compartment Reader access, private split-view state and nested frame keyboard event propagation, editable-text native menu command target/focus, settings script load and presentation, lifecycle/upgrade cleanup, provider accessibility, file rename, actual database persistence/navigation. Exact cause of original Reader menu absence is not demonstrated. The startup blocking dependency and visibility defect have been corrected in code; evidence of actual repair awaits desktop validation.
