# Parentify for Zotero

Turn a loose PDF into a properly catalogued Zotero item. Parentify looks up a DOI, ISBN, arXiv ID, JSTOR ID or other supported identifier and links your existing attachment to its bibliographic record. (p.s. previously known as Zotero Parent Builder.)

> **Compatibility:** Zotero 10.0.10 (64-bit), Windows. Desktop operation is not yet verified. This is a private validation build, not a stable release for ordinary use. Use only in an authorized controlled test with a backed-up library.

## Install

1. Download `parentify-X.X.X.xpi` from **Releases → Assets** (or use the XPI supplied to you). Do not unzip it.
2. In Zotero, open **Tools → Plugins → gear icon → Install Plugin From File…**.
3. Select the XPI and restart Zotero.

To upgrade, install over the existing version. No uninstall is needed.

## Use Parentify

**From an open PDF:** Highlight a DOI, ISBN or another supported identifier. Right-click → **Build Parent Item**.

**From your library:** Right-click an attachment → **Build Parent Item**. Enter its identifier if prompted.

Review the publication details if asked. Cancel if the match is uncertain. Parentify is designed to create or reuse the parent item and keep your original attachment beneath it.

**Shortcut:** `Ctrl+Alt+P`. Change it in **Edit → Settings → Parentify**. Internet access is normally needed. No AI API key is required.

## Need help?

Open **Settings → Parentify** to resume unfinished work or copy a diagnostic report. If recovery fails, inspect the attachment and its parent before retrying or clearing history.

[What's new](USER-RELEASE-CHANGELOG-LATEST.md) · [Release history](USER-RELEASE-CHANGELOG.md) · [Developer documentation](DEVELOPMENT.md)
