# Parentify — User Release Changelog

## 1.0.3 — Safer matching and recovery

Parentify now handles conflicting publication information more cautiously and makes interrupted operations easier to resume. Its Reader commands, Library commands and Settings layout remain as introduced in 1.0.2.

- **More reliable publication matching.** Equivalent forms of identifiers such as ISBN-10 and ISBN-13 are recognized together. When two records contain conflicting identifiers or publication-version information, Parentify will stop automatic reuse or ask you to review the match. A book's ISBN alone cannot identify an individual chapter.
- **Resume unfinished work more safely.** If you change the identifier during a retry, Parentify discards metadata that belongs to the previous request. If a parent has already been saved, it checks the attachment's actual relationship before attempting another change. Renaming a file or revealing the parent can be retried separately. Use **Settings → Parentify → Resume operation**.
- **More consistent installation packages.** The build process checks that the installation file contains the intended source and resources. The product now has a portable development history for future maintenance.
- **Less unnecessary information in logs.** Provider-error logging has been reduced. Metadata lookups still contact external bibliographic services; use public identifiers or public scholarly URLs.

**Before upgrading:** Install the 1.0.3 XPI over your existing installation; the plugin identity and preference keys are unchanged. Your existing settings are intended to carry forward, and the default remains to preserve the original attachment filename. Actual upgrade and library behaviour still need desktop confirmation.

**Testing limitation:** This is a desktop-validation build for Zotero 10.0.10 (64-bit), Windows. Automated tests passed, but installation, Reader and Library interactions, live metadata lookup and real database recovery have not been verified in Zotero. Start with a disposable attachment or backed-up profile. See the README for the checks and diagnostic instructions.
