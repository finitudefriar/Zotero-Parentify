# Parentify for Zotero 1.0.4

Intelligent Parent Item Creation — desktop-validation build for Zotero 10.0.10 (64-bit), Windows. The plugin is standalone. This is an upgrade of Parentify 1.0.3 and earlier releases, using the same add-on ID and preference namespace. No hosted automatic update channel is configured.

## Release history

[What changed in 1.0.4](USER-RELEASE-CHANGELOG-LATEST.md) · [All user release notes](USER-RELEASE-CHANGELOG.md). Technical development history: [latest](DEVELOPER-CHANGELOG-LATEST.md) and [cumulative](DEVELOPER-CHANGELOG.md).

## Install and validate

1. Back up your Zotero library or use a disposable attachment for first testing. Keep your existing installation in place. Do not uninstall it solely to upgrade.
2. In Zotero, choose Tools → Plugins → gear → Install Plugin From File. Select `parentify-1.0.4.xpi` and restart Zotero once for the initial validation.
3. Verify that the plugin list contains one Parentify for Zotero entry, version 1.0.4, with its icon.
4. Open Edit → Settings (or Tools → Parentify Settings). Select Parentify in the settings sidebar. Verify that the shortcut, filename policy, optional AI configuration, and diagnostic report are displayed.
5. Select text in an open PDF, preferably an ISBN or DOI on the title/copyright page. Right-click → Build Parent Item. If text extraction or identity evidence is insufficient, review the supplied input or candidate. The plugin must never silently attach a document to an uncertain bibliographic identity.
6. Select an attachment in Library. Right-click its filename or title field and choose Build Parent Item. With ordinary text selected, the plugin should open the identifier dialog. With a recognized identifier selected, it should resolve the identifier directly. The URL field has its own native menu, to which Parentify adds its command.
7. Use the shortcut (default Ctrl+Alt+P) in both Reader and Library. In Settings, Change… records a new combination, Escape cancels, Reset restores the default, and the checkbox enables/disables it. Conflicts with other plugins and OS-level shortcuts cannot be comprehensively detected. Changes apply immediately.
8. Check the completed parent is selected in Library, the original attachment is still present, and its annotations and collections are preserved.

If a command is missing, open Parentify Settings, select Refresh diagnostics, then Copy diagnostic report. Send the report with the triggering steps and screenshot. If the settings page itself is missing, use Help → Debug Output Logging to capture a startup and attempted action, or Help → Report Errors; review logs for private information before sharing. A bootstrap failure may prevent the pane from opening at all. The diagnostic state is also stored in `extensions.parentbuilder.diagnostics` (Zotero Config Editor, if accessible).

### Check the reported failure

On a disposable attachment, select `10.1017/9781009766081` in the Reader and invoke **Build Parent Item**. The identifier chooser should not appear for this single DOI. An attachment-identity confirmation may still be necessary before saving. Then select two distinct identifiers and verify that the native chooser opens, allows choosing either entry, and cancels without changing the library. If you have an unfinished operation, check that **Resume operation** opens its chooser. Avoid deliberately interrupting a valuable library. If a failure remains, refresh and copy the diagnostic report before another attempt; it now distinguishes recognition, selection, resolution and persistence.

## Behaviour

- Build Parent Item is available for an actionable attachment context even if no identifier is selected. Ordinary selected text is retained as editable input (bounded to 500 characters). Unrecognized or ambiguous input requires correction or selection.
- Reader menu, shortcut, and selection-popup action use one dispatcher. The popup action is supplementary and may require a text selection. The Reader menu stays available without selected text. In the filename/title fields, a scoped popup is populated with Zotero's native edit-menu builder; the original menu is suppressed only if this succeeds. If the helper fails, native editing remains available.
- Supported identifier families and processing policies are unchanged from v1.0.1: DOI, ISBN, arXiv, JSTOR, NBER, SSRN, PubMed, PMCID, RePEc, handles, repository/publisher URLs, ADS, LCCN. Provider availability and verification remain conditional. No metadata provider is assumed universally reachable. AI assistance is optional and its credentials are in memory only.
- A DOI containing ISBN-shaped digits is treated as one DOI. Recognized canonical resolver URLs share their typed identity; arbitrary URLs remain locators rather than sources of inferred identifiers. Independently supplied identifiers still require selection.
- Evidence validation, manifestation checks, duplicate prevention, reparenting without reimporting, collection preservation, recovery and optional native filename policy are preserved. Comparable identifier conflicts now prevent automatic reuse; ambiguous attachment evidence requires review. A blocked existing-parent conflict must be resolved manually before retrying. Preserve original filename remains default.
- Recovery operations and diagnostics are in the settings pane. Clear recovery history never intentionally deletes library items or files. Diagnostic report includes integration status and stage labels, not document text or keys.

## Build from source

Python 3.10+ and Node.js 18+ (22 used for tests). No extra runtime dependencies inside Zotero.

```
node --test tests/*.cjs
python build.py --output parentify-1.0.4.xpi
python build.py --check parentify-1.0.4.xpi
```

Icon assets are prebuilt and included. See DEVELOPMENT.md for repository restoration, build invariants, licensing and privacy; see VERIFICATION.md and IER.md for evidence and limits. Live desktop and network acceptance remain outstanding.

## Recovery and update safety

Resume unfinished operations in Settings → Parentify → Resume operation. Candidate caches are bound to the normalized request and attachment/parent context and expire 24 hours after retrieval, not after every retry. Older candidates without provenance are fetched anew. Recovery retains an explicitly selected typed request rather than reinterpreting it through an ambiguous selection. If an older parent fingerprint contains identity keys no longer inferred by the corrected recognizer, recovery may stop for manual inspection; do not clear the journal before checking the actual relationship. If the actual parent no longer matches a recorded interrupted commit, the plugin stops rather than repeating a mutation. Inspect the attachment and parent and back up/export the local recovery history before clearing it. Clearing history does not undo database writes. The journal is stored locally in Zotero preferences and contains bibliographic records; do not share it publicly.

**Distribution:** local/private testing only; no hosted update service or public license assigned. Use public bibliographic identifiers and URLs, not private, authenticated or token-bearing links. Optional Gemini sends the selected identifier and, if available, title only after confirmation. Normal lookup sends identifiers/URLs to external metadata services. See DEVELOPMENT.md for limitations.
