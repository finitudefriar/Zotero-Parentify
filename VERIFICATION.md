# Verification — Parentify 1.0.3

## Evidence and qualification

Actual baseline files: supplied source archive SHA-256 `52f2b4bc678d4c1cd959ee6d903f0a9d6185c4bbf38a7668ec2d1f3406f134ee`; supplied XPI SHA-256 `17c28843302861dba4876c2f0a61d7eba8472070469a581644eb610f3bce6d82`. The archive and XPI matched all 17 packaged files; baseline Node suite passed 48/48. Historical host source references and acceptance status are preserved in `docs/VERIFICATION-v1.0.2.md`.

Execution environment: Python 3.13.5, Node.js 22.16.0, Git 2.47.3; Linux container. No installed Zotero executable found. One bounded official Zotero 10.0.10 download feasibility attempt via HTTPS HEAD failed at DNS resolution (`curl: (6) Could not resolve host: download.zotero.org`). No native desktop, live provider, real database transaction, or actual filesystem rename test was performed. Simulations inject failures into a mock store and mock preferences; they are not proof of Zotero transaction durability. Desktop-validation build under D31-B only. For valuable annotated material use a disposable attachment or a backed-up isolated profile first.

## T01–T22: inherited runtime requirements

All 22 actual host acceptance conditions remain outstanding. Earlier partial evidence (see archived v1.0.2 report) and retained tests do not establish native behaviour.

| ID | Actual host test still required |
|---|---|
| T01–T02 | Upgrade existing installation, restart and initialize |
| T03–T05 | Reader ISBN, DOI and no-selection context menu through correct invocation |
| T06–T08 | Attachment filename identifier, ordinary filename, title and URL menu; native editing preserved |
| T09–T10 | Attachment item-row command; native settings page and icon |
| T11–T13 | Shortcut recording, disable/reset, persistence across restart |
| T14–T16 | Reader and Library shortcut; no stale context across documents |
| T17–T19 | End-to-end parent creation/reuse, original attachment and annotations/collections preserved |
| T20–T22 | Disable/uninstall cleanup, light/dark native UI, coexistence with other plugins |

For actual qualification use the README procedure, capturing the diagnostic report and exact failure stage. In addition, simulate interruption around save and rename in an isolated profile only, compare actual relationship before retry, and check provider responses using representative identifiers. Avoid deliberately interrupting a valuable library.

## T23–T40: new verification

| ID | Evidence and outcome |
|---|---|
| T23–T24 | Python disposable-source reconstruction and timestamp-independence tests: pass |
| T25–T26 | Altered archive payload and version-drift negative tests: correctly rejected |
| T27–T30 | Node identity tests cover normalized DOI/ISBN, typed namespaces, overlapping/contradictory evidence, cross-namespace aliases, arXiv versions, and containing-volume ISBN: pass. No live metadata validation. |
| T31–T32 | Mock retry with changed request, failure between journal writes, same-request candidate reuse and revalidation: pass |
| T33 | Mock journal-write failure after DB write reconciles planned parent without repeat transaction; unexpected relationship blocks; rename/navigation independently recover: pass. No real DB durability evidence. |
| T34 | Mock old candidate without provenance re-resolved; unknown legacy commit and malformed journal fail closed: pass |
| T35 | Manifest ID/range/update URL and unchanged preference namespace checked; actual upgrade pending T01/T13 |
| T36 | Source/XPI exact payload, manifest icon references, source script references, XML and version headings checked: pass |
| T37 | Focused source and test inventory, credential-pattern check, network/log/journal review; no embedded real credentials identified. No license assigned or publication. DNS/redirect and upstream service policies not comprehensively audited. |
| T38–T40 | Actual Git baseline import, revision commit/tag, bundle restoration and rebuild; release manifest and checksums accompany deliverables |

Suite totals: 81 Node tests (48 retained and 33 new), 5 Python tests. JS syntax, XML, manifest and archive checks passed. Final verification also compares restored-source build to distributed XPI; see external release manifest for exact checksums. The tests cover shared mechanisms rather than just the originally discovered PMID or stale-candidate cases.

Residual limitations: exact cause of original missing Reader command remains unresolved at host level; private Reader state and native editable-text popup/keyboard integration unqualified. Existing resolver availability, SSRN/RePEc/ADS/LCCN and arbitrary landing-page accuracy remain conditional. Typed identifier policies are conservative, not universal bibliographic identity proofs; unresolved ambiguity may require manual review. Cross-namespace descriptive matching is still evidence-limited. Legacy journal commits without sufficient provenance halt for inspection. Recovery state is local, not a transactional mirror of the Zotero database. Source license and public branding clearance are unresolved; private validation only.
