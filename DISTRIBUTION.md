# Parentify 1.0.4 — Repository and release guide

For the product owner. Ordinary users need only the installer and [README](README.md).

## Where each file belongs

| File | Destination |
|---|---|
| Documentation-update Git bundle | Restore locally and push the repository to GitHub Code. Do not upload the bundle itself. |
| Documentation-update source ZIP | Backup or source handoff. GitHub generates its own source archives for tags. |
| `README.md` and all four changelog views | Already in the restored repository. No individual upload is necessary. |
| Original `parentify-1.0.4.xpi` | Release Assets, only when distribution is authorized. |
| Latest user release changelog | Copy the text into the release description. |
| Original release JSON | Optional integrity record for the original executable release. |
| Documentation supplement JSON | Keep with the updated source/bundle; it identifies the later documentation commit. |

No separate Quick Start is required. The README is displayed on the repository's Code page. The original `v1.0.4` tag is deliberately unchanged; its automatically generated source archives contain the original documentation. Link to the current README on `main` in a draft release description if needed. Do not move the tag or replace its original archive.

## First-time GitHub setup

1. Install Git for Windows. Save the documentation-update bundle in `D:\5. Project\Github`.
2. Open PowerShell and run:

```powershell
cd "D:\5. Project\Github"
git clone -b main parentify-1.0.4-docs-update.git.bundle Parentify
cd Parentify
```

If `Parentify` already exists, use the update procedure below instead. Create an empty **private** GitHub repository named Parentify, with no initial README, license or .gitignore. Copy its HTTPS address. Replace the placeholder in the following command with that address:

```powershell
git remote set-url origin https://github.com/YOUR-USERNAME/Parentify.git
git push -u origin main
git push origin --tags
```

These commands upload the repository, including source and documentation, and its version tags. They do not upload the installer. Use only an authorized private remote.

## Update an existing repository

If your existing repository already contains the original v1.0.4 history, save the new bundle in the parent folder. Commit or otherwise preserve any local edits before updating.

```powershell
cd "D:\5. Project\Github\Parentify"
git status --short
git fetch "..\parentify-1.0.4-docs-update.git.bundle" main
git merge --ff-only FETCH_HEAD
```

If the status is not clean, or the merge fails, stop rather than force-pushing or overwriting your work. Inspect the existing history first. If the merge succeeds and `origin` is your authorized GitHub repository, run `git push origin main`. The existing release tags need no change.

## Prepare the release

In GitHub, open Releases and draft a release using the existing `v1.0.4` tag. Paste the latest user release changelog into the description, link the current README, and attach the original XPI when authorized. The source ZIP is optional; never upload the Git bundle as a user-facing asset. If you already have a draft, update its description rather than creating another release for documentation alone.

**Do not publish as a stable release.** Native Zotero acceptance and public licensing remain unresolved. This guide does not authorize publication, distribution to users for testing, or any external write. Keep preparation private and draft-only until the applicable approvals and release requirements are met.
