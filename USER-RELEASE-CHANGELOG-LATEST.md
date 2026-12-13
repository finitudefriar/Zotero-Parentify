# Parentify — User Release Changelog

## 1.0.4 — More reliable identifier recognition and selection

- **A single DOI stays a single DOI.** Parentify no longer treats ISBN-shaped digits inside a DOI as a separate book identifier. For example, the selected DOI `10.1017/9781009766081` should now proceed directly to metadata lookup, without an unnecessary identifier-selection dialog.
- **Selection dialogs corrected.** When you provide genuinely different identifiers, choose among matching existing parent items, or resume an unfinished operation, Parentify uses the corrected native dialog interface. Cancelling or receiving an invalid selection stops that action without silently choosing another item.
- **More reliable matching from links.** Recognized DOI and repository links are interpreted in their own context. An unrelated URL containing identifier-like text no longer creates unsupported bibliographic identity evidence. Existing publication-version and attachment-matching safeguards remain in place.
- **Clearer diagnostics.** If something fails, **Settings → Parentify → Refresh diagnostics → Copy diagnostic report** now helps distinguish identifier recognition, selection, metadata lookup and database processing. Document text and identifier values are excluded from these new diagnostic fields.

Install the XPI over the existing version and restart Zotero. Existing preferences, original attachment filenames by default, and the plugin identity are preserved by design. If an older unfinished operation can no longer be reconciled with its saved identity evidence, inspect the attachment and existing parent before trying again or clearing recovery history.

The reported error and its related recognition and dialog paths have passed automated regression tests. This remains a desktop-validation build: actual Zotero installation, provider lookup and parent creation still require confirmation. Start with a disposable attachment or backed-up profile. A confirmation may still appear if the publication identity itself needs review.

**Documentation update:** The README is now the short installation and usage guide. A separate Quick Start is no longer needed. The installer is unchanged; no reinstallation is required.
