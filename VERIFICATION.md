# Verification — Parentify 1.0.4

Baseline: canonical documentation bundle commit `9b95dad` and v1.0.3 installer SHA-256 `ebc34fec2d91e82018ed61a5a5fc18380ef8c8baeeb8bc28b098d2f28fd86f63`. Actual baseline validator passed and 17/17 payload files corresponded; all 81 Node and 5 Python baseline tests passed. Linux container, Node 22.16.0, Python 3.13.5/zlib 1.3.1, Git 2.47.3. No installed Zotero executable was found. Exact ESR 140 IDL retrieval failed; current [Mozilla prompt documentation](https://firefox-source-docs.mozilla.org/toolkit/components/prompts/prompts/nsIPromptService-reference.html) supports the signatures and provides the independent mock contract. No changed acquisition route was available, so the previous unsuccessful Zotero download was not repeated.

## Targeted acceptance evidence

| Check | Result and evidence |
|---|---|
| T41–T42 | Exact reported DOI and representative ISBN-shaped suffixes return a single DOI; embedded PMID and PMCID tokens also excluded. Pure logic and simulated Reader workflow passed. |
| T43 | Canonical DOI URLs, encoded path and equivalent bare forms deduplicate; ISBN-10/13 and canonical ISBN locator deduplicate. Pass. |
| T44–T45 | Independently supplied DOI, ISBN and generic URL candidates retained; nonfirst real candidate selected in simulation. Pass. |
| T46 | Generic URLs, lookalike hosts, query parameters and unsupported canonical-looking paths do not assert incidental or truncated identities. Pass. |
| T47 | Metadata and attachment evidence no longer acquire the false ISBN key from DOI/URL; existing conflict tests retained. Pass. |
| T48–T49 | Independently documented five-argument selection contract checked in mock. Negative control rejects old six-argument call and malformed array/output arguments. Pass. |
| T50–T52 | Identifier, existing-parent and recovery selection exercised; successful selection, cancellation and exceptions; nonfirst identifier/parent verified. Pass in simulation. |
| T53 | Invalid, unset, negative, noninteger and out-of-range selected indices stop operations; tests confirm no unintended transaction. Pass. |
| T54 | Recovery retains chosen DOI, valid cached request and previous safeguards; mismatched keys stop with unchanged history. Pass in simulation. Older parent fingerprints may require manual inspection. |
| T55 | Text prompt, confirm, alert and password signatures checked by independent documented mock contract; optional AI credential simulated without persistence. Pass under documented contract, native ESR execution unverified. |
| T56 | Controlled recognition, selection, resolution and persistence diagnostics checked without identifier values or secret disclosure. Pass in simulation. |
| T57 | Existing regression suite retained, including original attachment identity, annotations, collection preservation, duplicate and recovery controls. Pass in mock store, not a live database. |
| T58 | Manifest/version, exact payload, release checks, canonical histories and derived views, Git portability, source/bundle reproduction; final independent qualification checks accompany release manifest. |

Final planned suite: 121 Node tests and 5 Python tests (126 total). 40 additional Node tests; 86 baseline tests retained, with strengthened runtime prompt test doubles. Initial revised Node group passed 119/119; one bounded refinement added exact locator boundary checks and reset stale recovery diagnostic state, then 121/121 passed. JS syntax, XML/resource validation, archive CRC and deterministic build checks accompany package qualification. No actual network metadata query or Zotero native operation is claimed.

## Inherited desktop acceptance

The screenshot from the previous user session establishes that the Reader menu and invocation can work in that session. It does not establish actual acceptance of this release. T01–T22 remain open as actual v1.0.4 desktop tests. See `docs/VERIFICATION-v1.0.2.md` and `docs/VERIFICATION-v1.0.3.md` for the detailed prior matrices and limitations.

| IDs | Outstanding actual host checks |
|---|---|
| T01–T02 | Upgrade, restart and initialization |
| T03–T05 | Reader ISBN, DOI, no-selection menu and complete invocation |
| T06–T10 | Filename/title/URL field context, native editing, item-row command and settings |
| T11–T16 | Shortcut recorder, disable/reset, persistence, Reader/Library context and stale selection |
| T17–T19 | Parent construction/reuse, original attachment identity, annotations and collections |
| T20–T22 | Cleanup, theme rendering and plugin coexistence |

First check the reported DOI on a disposable attachment. It should bypass the identifier chooser, while attachment identity review may still be required. Test two distinct identifiers and cancel; then choose the intended one. Test ordinary filename input and resume an existing unfinished operation. Check attachment identity and library changes before repeating. If a failure remains, copy diagnostics before another attempt. Do not deliberately interrupt a valuable library.

Residual limitations: exact native dialog and password behavior, live providers, real transaction durability and filesystem behavior remain unverified. Parser coverage is limited to supported identifier syntax and canonical locator mappings, not arbitrary scholarly URLs. Unknown URLs remain locators, not verified identifiers. Older recovery fingerprints that contained now-excluded keys may block automatic recovery; preserve the journal and inspect the actual parent. Existing licensing, trademark, URL network guard and upstream provider limitations remain unchanged. Desktop-validation build only.

## Documentation supplement

The targeted desktop procedure is retained in this report rather than the beginner README. It remains an assistant-owned qualification obligation; requesting user-operated testing requires separate explicit authorization under the current governing parameters. This supplement does not provide new native-runtime evidence. See [the documentation execution record](IER.md#documentation-supplement) for the limited documentation and packaging checks.
