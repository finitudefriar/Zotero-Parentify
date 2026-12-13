# Development — Parentify 1.0.4

## Purpose and constraints

Standalone Zotero plugin for contextual attachment-to-parent construction. Target: Zotero 10.0.10 (64-bit), Windows; manifest range 10.0.10–10.0.* is a declaration, not a certification of the entire range. Product Parentify for Zotero, add-on ID `parent-builder@harmoni.local`, preference namespace `extensions.parentbuilder.`, shortcut Ctrl+Alt+P. Preserve user data, IDs, files, annotations, collections, preferences, and approved contextual workflows. No new runtime dependency. The documentation supplement uses PDPDS 1.2, PPDEG 1.4, General Design Principles 2.1 and Product Development Philosophy 2.1; consult the latest approved parameters for subsequent work. Earlier execution records retain their historical context; approved D01–D33 and the integrated v1.0.4 intervention remain binding. Review before implementation; new scope/authority where consequential.

## Architecture

- `bootstrap.js`: host lifecycle, deferred readiness; `integration.js`: native Reader, Library, field context and shortcut adapters, preference registration and diagnostics. Native host API preferred; private Reader state is guarded and unqualified at runtime.
- `core.js`: typed recognition, normalized identity keys, conflict and manifestation-sensitive comparison, metadata projection candidates, evidence matching. All comparable typed namespaces pass the same conflict gate. Different identifier namespaces are not automatically contradictory. Generic URLs are locators, not unique positive identity; ISBN can denote a containing volume; ISBN-10 and ISBN-13 equivalents normalize together. Multiple ISBN, handle and RePEc aliases may coexist; disjoint comparable sets conservatively block automatic equivalence. Concrete arXiv versions supersede an unversioned alias in a record; differing or unconfirmed versions require review. Opening text can contain citations; contradictory comparable evidence without a corroborating file identifier requires review.
- `runtime.js`: provider selection, attachment evidence, same-library duplicate checks and transactional reparenting; optional post-commit rename and reveal. Network retrieval precedes transaction. Original attachment object retained. No automatic deletion/merge. Identity conflict in an existing descriptively similar parent blocks automatic reuse/creation until manually reviewed. A resolver result containing incompatible singleton IDs is rejected. Candidate provenance uses journal schema 2, target identity, original parent, normalized request key, candidate request key and resolution time. Journal writes persist an intended parent ID/key and identity snapshot before reparenting; recovery reconciles current relationship first. If unchanged, run ordinary evidence/duplicate checks again; if planned relationship exists and identity agrees, resume only pending post-commit tasks. Legacy unknown commits halt for manual inspection. A malformed journal is not silently replaced. Pending persistence entries are protected from the normal 100-record history cap.
- `preferences.*` and `icons/`: native settings and existing visual identity. `build.py`: explicit payload list, fixed archive order/metadata, version, resource, manifest and exact-source validation. `tests/`: Node host-independent and simulated host tests plus Python release checks. No npm dependency or external packaging framework.

## Restore and build

Restore the portable repository (no hosted remote configured). Use the documentation-supplement bundle for the latest documentation; see [Distribution](DISTRIBUTION.md) for first-time setup and updates. To reproduce the tagged executable release from the original bundle:

```sh
git clone -b main parentify-1.0.4.git.bundle parentify
cd parentify
git tag -l
git log --oneline --decorate
node --test tests/*.cjs
python -m unittest discover -s tests -p 'test_*.py'
python build.py --output parentify-1.0.4.xpi
python build.py --check parentify-1.0.4.xpi
```

Python 3.10+ and Node.js 18+ recommended; qualification used Python 3.13.5, Node 22.16.0 and Git 2.47.3. Reproducibility is established for identical input bytes using the same documented Python/zlib environment, not arbitrary compressor versions. `manifest.json` is the release version authority; check the synchronized headings/diagnostic versions before tagging. Keep generated XPI, bundle, temporary tests and sensitive configuration out of tracked source. Git history begins at the actual supplied 1.0.2 archive (tag `baseline-v1.0.2`); earlier history is not fabricated. Git bundle is portable local history, not a hosted repository.

## Verification and maintenance

Run core tests, controlled integration tests, and release checks after relevant changes. Validate actual installation, registration, invocation, configuration, data integrity, and upgrade separately in an isolated Zotero profile before declaring desktop acceptance. Where possible use a disposable annotated attachment, known metadata, two collections, and deliberately mismatched identifiers. Carry forward the T01–T22 outstanding matrix and check affected T23–T40 cases. See VERIFICATION.md; archived v1.0.2 evidence is in `docs/`. Do not confuse package validity or simulations with actual runtime evidence. The previous installation failure exposed the host manifest acceptance contract; the missing menus exposed the availability/invocation boundary. Diagnose shared mechanisms and retain proportionate targeted tests. No broad host rewrite or provider expansion is authorized solely by this consolidation.

## Data, rights and distribution

Selected public identifiers/URLs are transmitted to relevant Zotero translators and metadata providers (Crossref, DataCite, Open Library, arXiv, PubMed and repository/publisher sites); network endpoints and redirects are not exhaustively qualified. Local PDF opening text is used for matching, not sent to Gemini; optional Gemini sends identifier and available title only after confirmation. Session-only API key remains in memory. Logs now avoid raw provider error messages; local operation dialogs and journal may still contain bibliographic data, URLs, filenames and failure details. Diagnostic report excludes document text and keys. Use public links only; the existing public-URL guard is not a comprehensive DNS/redirect or authenticated-link security boundary. No credentials or personal library data are intentionally included in the delivered source. Test records are synthetic. No third-party bundled library identified by source inventory; host Zotero and external services have their own terms. Explicit product licensing rights are not established, and the plugin name has not received comprehensive trademark clearance. Keep distribution private/testing; no license assigned, public hosting, publication, or update channel authorized. Existing update URL uses reserved `.invalid` domain; install manually.

## Continuing decisions (D01–D33)

These are the approved design decisions, not a claim that every capability is fully qualified. The actual host and provider limitations in VERIFICATION.md remain binding.

| IDs | Approved decisions |
|---|---|
| D01–D04 | Standalone plugin; unified contextual command; relevant verified surfaces; extensible identifier registry |
| D05–D08 | Hybrid metadata engine; conditional cross-source enrichment; optional verified AI enrichment; evidence-dependent automation |
| D09–D12 | Identifier and attachment matching; actual manifestation preserved; existing-parent safeguards; reuse verified matching parents |
| D13–D16 | Reparent original attachment; preserve collections; configurable filename policy; context-aware Library navigation |
| D17–D20 | Adaptive compact dialog; configurable contextual shortcut; controlled batch; stateful recovery |
| D21–D23 | Zotero 10.0 compatibility target (10.0.10 baseline); independent runtime with reusable Metadata Builder mechanisms; automated and runtime verification |
| D24–D26 | Integrated interface reconstruction; actionable attachment context; Reader menu, shortcut, supplementary selection popup |
| D27–D31 | Native settings plus Tools access; accessible diagnostics; hierarchy icon; preserve internal identity; qualified desktop-validation build if host evidence unavailable |
| D32–D33 | Integrated product consolidation and targeted reliability hardening; local Git-managed canonical repository with portable history |

For future reviews use the current tagged baseline, the applicable approved requirements, and the evidence status, rather than automatically broadening a change to address every conceivable deficiency. Prior source lineage is captured by the baseline import; `docs/IER-v1.0.2.md` records earlier unresolved host evidence. No public distribution, new licensing, or hosting authorized.

## Change documentation

Maintain [User Release Changelog](USER-RELEASE-CHANGELOG.md) and [Developer Changelog](DEVELOPER-CHANGELOG.md) as the authoritative cumulative histories. Derive their `-LATEST.md` views from the latest delivered release and latest substantive development cycle respectively. Preserve historical entries and distinguish unverified conditions and reconstructed evidence. Keep user notes practical, developer entries materially comprehensive, and supporting records referenced rather than repeated. Avoid boilerplate; keep private evidence out of inappropriate distribution. The original `CHANGELOG.md` is a navigation index retained for build compatibility. The original `v1.0.3` tag and its documentation supplement (`9b95dad`) remain in history; `v1.0.4` identifies the current release.

## Recognition and native dialog invariants

`core.js` treats a recognized URL or typed identifier as an owned source span. Nested identifier-like text does not constitute independent identity evidence. Canonical locator mappings require recognized hosts and path structure; generic URLs remain locators. Normalize equivalent candidates through the existing key function, preserving independent candidates in source order. This is bounded to supported syntax and locator mappings; it is not universal bibliographic parsing. New providers or formats require representative fixtures for both positive and negative cases. The shared identity conflict and manifestation gate remains in force.

`runtime.js` uses documented `nsIPromptService.select(window, title, text, list, selected)` and `promptPassword(window, title, text, pass)` signatures. See [Mozilla prompt service reference](https://firefox-source-docs.mozilla.org/toolkit/components/prompts/prompts/nsIPromptService-reference.html). The contract fixture validates arity, array contents and out parameters independently of production calls; retain the obsolete-signature negative control. Only a validated selection index authorizes the selected branch. Cancel, exceptions and invalid indices must not trigger a fallback mutation. Settings recovery catches dialog errors as well. Keep the diagnostic details limited to controlled stage labels and candidate counts/types.

Recovery revalidates the selected request key and derives the typed candidate from the registry, or preserves an explicitly stored public URL. It cannot silently replace a saved request with a different type. Older schema-2 journal entries retain their format; an earlier parent fingerprint with now-excluded incidental keys can block automatic recovery, requiring manual inspection. No bulk cleanup or rewriting of saved relationships is performed.

The reported Reader screenshot establishes command availability and invocation in one prior user session, but not actual v1.0.4 host acceptance. Exact ESR 140 IDL retrieval remained unavailable. Do not equate contract tests or the mock database with native behavior. Prior verification and execution records are in `docs/` and the Git history.

## User guide and support details

The root [README](README.md) is the complete ordinary-user starting guide. Do not maintain a duplicate Quick Start. Owner-facing distribution instructions live in [DISTRIBUTION.md](DISTRIBUTION.md); release acceptance belongs in [VERIFICATION.md](VERIFICATION.md). Keep historical release tags immutable. The documentation supplement is a later commit on `main`; use that commit for continuing source work and `v1.0.4` for the original release.

Supported identifier families are DOI, ISBN, arXiv, JSTOR, NBER, SSRN, PubMed, PMCID, RePEc, handles, repository/publisher URLs, ADS and LCCN. Provider availability is conditional. The Reader menu and shortcut work with an actionable attachment context, including no selected identifier; ordinary selected text is retained as editable input (up to 500 characters). Filename/title fields use scoped native editing menus and the URL field has its own menu. The selection popup is supplementary. In Settings, Change… records a shortcut, Escape cancels, Reset restores the default, and the checkbox enables/disables it. Changes apply immediately; OS and third-party shortcut conflicts cannot be comprehensively detected. Default filename policy preserves the original file name. There is no hosted automatic update channel.

For support, use Settings → Parentify → Refresh diagnostics → Copy diagnostic report. If the settings pane is absent, a maintainer with an authorized test environment can use Help → Debug Output Logging or Help → Report Errors; check logs for private information. Bootstrap errors may prevent the pane from appearing; diagnostic state may also be stored at `extensions.parentbuilder.diagnostics` in the Config Editor. Candidate caches are bound to normalized request and attachment/parent context and expire 24 hours after retrieval (not after every retry). Older candidates without provenance are fetched anew. If a saved fingerprint or parent cannot be reconciled, retain history and inspect the actual attachment relationship before retrying. Clearing recovery history does not undo database writes; the local journal contains bibliographic records and should not be shared publicly.
