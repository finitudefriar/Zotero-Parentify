# Implementation Execution Record — Parentify 1.0.2

Baseline: Zotero Parent Builder 1.0.1. Approved IES R01–R12 / D01–D31. Status: implemented but partially verified; desktop-validation build under D31-B. No claim of completed desktop acceptance.

## Packages

- WP01 core integration: new bootstrap and independent UI adapter, Reader and attachment-specific menu routes, current selection and shortcut controller; original metadata core preserved.
- WP02 configuration and identity: native pane, shortcut recorder, settings bridge, diagnostics, brand and icon assets, preserved internal ID and preferences.
- WP03 qualification: archive validation, regression/simulation, icon rendering inspection, documentation and packaging.

## Governance

I=P3, M=P3, V=P4, G3. Proxy mode; no reliable allowance telemetry. Three packages, focused source-contract investigation and implementation, planned automated verification with one refinement/reverification cycle (field-scoped selection, independent settings registration, menu icons, cleanup and expanded tests). No unapproved external runtime dependencies, core-provider redesign, or state migration. No hosted update channel; retain existing reserved HTTPS URL.

## Acceptance and limitations

48/48 automated tests; syntax, XML, archive and icon checks pass. All live desktop T01–T22 checks remain open. No installed Zotero desktop available in this execution environment; no live providers tested. The earlier missing settings and icon omissions are corrected structurally, and field menu gate was removed. Exact Reader runtime root cause remains unresolved. Scoped native edit-menu builder and guarded private Reader selection fallback are implementation decisions within the IES; the actual native editing behaviour and cross-context access need testing. User-facing settings configuration is unified; previous recovery functions are in pane instead of separate Tools commands. Native shortcut conflicts are best-effort, not globally guaranteed. No claim of full release qualification.

## Safe checkpoint

Use the supplied XPI to upgrade a backed-up or disposable test profile. Start with native Settings presence and diagnostic registration report, then reproduce the original Reader and filename screenshots. If any failure occurs, provide report and observed behaviour. This build is usable for desktop acceptance, not yet verified for routine production library use. Source and v1.0.1 baseline remain preserved. See VERIFICATION.md for test status, README.md for instructions, and CHANGELOG.md for revisions.
