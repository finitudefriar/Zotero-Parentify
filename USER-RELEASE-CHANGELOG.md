# Parentify — User Release Changelog

## 1.0.4 — More reliable identifier recognition and selection

- **A single DOI stays a single DOI.** Parentify no longer treats ISBN-shaped digits inside a DOI as a separate book identifier. For example, the selected DOI `10.1017/9781009766081` should now proceed directly to metadata lookup, without an unnecessary identifier-selection dialog.
- **Selection dialogs corrected.** When you provide genuinely different identifiers, choose among matching existing parent items, or resume an unfinished operation, Parentify uses the corrected native dialog interface. Cancelling or receiving an invalid selection stops that action without silently choosing another item.
- **More reliable matching from links.** Recognized DOI and repository links are interpreted in their own context. An unrelated URL containing identifier-like text no longer creates unsupported bibliographic identity evidence. Existing publication-version and attachment-matching safeguards remain in place.
- **Clearer diagnostics.** If something fails, **Settings → Parentify → Refresh diagnostics → Copy diagnostic report** now helps distinguish identifier recognition, selection, metadata lookup and database processing. Document text and identifier values are excluded from these new diagnostic fields.

Install the XPI over the existing version and restart Zotero. Existing preferences, original attachment filenames by default, and the plugin identity are preserved by design. If an older unfinished operation can no longer be reconciled with its saved identity evidence, inspect the attachment and existing parent before trying again or clearing recovery history.

The reported error and its related recognition and dialog paths have passed automated regression tests. This remains a desktop-validation build: actual Zotero installation, provider lookup and parent creation still require confirmation. Start with a disposable attachment or backed-up profile. A confirmation may still appear if the publication identity itself needs review.

**Documentation update:** The README is now the short installation and usage guide. A separate Quick Start is no longer needed. The installer is unchanged; no reinstallation is required.

## 1.0.3 — Safer matching and recovery

Parentify now handles conflicting publication information more cautiously and makes interrupted operations easier to resume. Its Reader commands, Library commands and Settings layout remain as introduced in 1.0.2.

- **More reliable publication matching.** Equivalent forms of identifiers such as ISBN-10 and ISBN-13 are recognized together. When two records contain conflicting identifiers or publication-version information, Parentify will stop automatic reuse or ask you to review the match. A book's ISBN alone cannot identify an individual chapter.
- **Resume unfinished work more safely.** If you change the identifier during a retry, Parentify discards metadata that belongs to the previous request. If a parent has already been saved, it checks the attachment's actual relationship before attempting another change. Renaming a file or revealing the parent can be retried separately. Use **Settings → Parentify → Resume operation**.
- **More consistent installation packages.** The build process checks that the installation file contains the intended source and resources. The product now has a portable development history for future maintenance.
- **Less unnecessary information in logs.** Provider-error logging has been reduced. Metadata lookups still contact external bibliographic services; use public identifiers or public scholarly URLs.

**Before upgrading:** Install the 1.0.3 XPI over your existing installation; the plugin identity and preference keys are unchanged. Your existing settings are intended to carry forward, and the default remains to preserve the original attachment filename. Actual upgrade and library behaviour still need desktop confirmation.

**Testing limitation:** This is a desktop-validation build for Zotero 10.0.10 (64-bit), Windows. Automated tests passed, but installation, Reader and Library interactions, live metadata lookup and real database recovery have not been verified in Zotero. Start with a disposable attachment or backed-up profile. See the README for the checks and diagnostic instructions.

## 1.0.2 — Parentify, native settings and contextual commands

Zotero Parent Builder became **Parentify**. The update introduces a dedicated icon and reworks how the plugin is accessed in Zotero.

- In Reader, select an identifier and use **Build Parent Item** in the right-click menu, the supplementary selection action or the keyboard shortcut. The command is designed to open an input dialog when an identifier is missing.
- In Library, use the attachment row or filename, title and URL fields. Ordinary filename or title text can now lead to the identifier dialog rather than suppressing the command.
- Open **Settings → Parentify** or **Tools → Parentify Settings** to configure the shortcut, attachment filename policy, optional AI assistance and recovery. Press **Change…** to record a shortcut, Escape to cancel, or **Reset** to restore Ctrl+Alt+P.
- If a command is missing, copy the diagnostic report from Parentify Settings. If Settings is unavailable, use Zotero's own error or debug reporting.

The new name retains the previous internal plugin identity and preference keys. The interface changes were implemented and tested in simulations; the original missing Reader commands and native desktop behaviour still needed confirmation at this release.

## 1.0.1 — Installation correction

The first Parent Builder package was rejected by Zotero because it lacked a required installation-manifest property. This update supplies that property and adds package checks to prevent the same omission. Install the corrected XPI manually; no automatic update service was introduced. The attachment-to-parent workflow and settings remained unchanged. Package checks passed, but installation had not yet been confirmed in the desktop application.

## 1.0.0 — First Parent Builder build

The initial standalone Zotero Parent Builder was designed to create a bibliographic parent for a file already in your library, using an identifier such as a DOI or ISBN.

- Select an attachment and choose **Build Parent Item**, or highlight an identifier in Reader and use the contextual action or Ctrl+Alt+P. Enter or review the identifier when needed. Multiple selected attachments are handled sequentially.
- The plugin retrieves bibliographic metadata from Zotero translators and external services, checks whether the record fits the attachment, and asks for review when the match is uncertain. Matching existing parents can be reused instead of creating duplicates.
- The original attachment is linked to the resulting parent rather than downloaded or imported again. The design preserves annotations and collections and keeps the filename unchanged by default; a native filename template is optional.
- Tools-menu settings support shortcut configuration, recovery and optional session-only Gemini assistance. AI is disabled by default and suggestions still require ordinary metadata verification.

This was an initial validation build targeting Zotero 10.0.10. Provider availability and several host interactions were unverified; use a test library or backed-up profile. The installation rejection was addressed in 1.0.1.
