# Changelog — 1.0.2

- Product renamed Parentify for Zotero; preserves internal ID `parent-builder@harmoni.local`, preferences `extensions.parentbuilder.*`, and existing recovery state.
- Lifecycle starts outside the awaited startup call; no main-window URL dependency. Independent menu, Reader, shortcut and preference registration.
- Reader context menu, supplementary selection popup, and independently registered keyboard listeners. Current document and selection read from event or live context; no recent-selection cache.
- Attachment box adapter targets exact filename/title/URL fields, using the actual attachment box item rather than the unrelated selection. Ordinary text routes to input dialog. Native edit-menu builder retained for a field-specific popup.
- Native preference pane with shortcut recording, reset, disable, filename policy, session-only AI configuration, recovery, diagnostics and Tools-menu entry.
- Hierarchy-based vector icon, theme-context menu asset and 16–128px PNG variants.
- Original pure metadata core unchanged. Runtime processing changes limited to contextual input fallback, branding, parser global, status reporting and integration bridge.
- Prior mandatory update URL fix retained; no hosted update channel. Desktop-validation release, not production certification.
