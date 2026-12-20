# Chrome Web Store Listing — Reels Blocker

> Last Updated: 2026-12-20

## Store Listing

**Extension Name** [REQUIRED]
<!-- Must match manifest.json "name". Max 75 characters. -->
Reels Blocker

**Short Description** [REQUIRED]
<!-- Max 132 characters. Matches manifest.json "description". -->
Blocks Reels from appearing in your feed

**Detailed Description** [REQUIRED]
<!-- Max 16,000 characters. Plain text (CWS strips markdown). User-benefit focused; no implementation details. -->
Hide Reels, short-form video trays, and distracting feed units so you can browse without doomscrolling.

FEATURES
• Hides Reels in your feed, trays, and sidebar or menu shortcuts
• Automatically redirects Reel pages back to your home feed
• Optional toggles to hide the Stories tray and "Suggested for you" / "People you may know" units (off by default)
• Master switch and per-section controls — changes apply immediately with no page reload
• Toolbar badge showing how many items were hidden on the current tab
• Syncs your toggle preferences across signed-in browsers

HOW TO USE
1. Install Reels Blocker and open your feed
2. Reels and Reel shortcuts are hidden automatically
3. Click the Reels Blocker icon in the toolbar to turn blocking on or off or toggle individual sections

PRIVACY
Reels Blocker does not collect, sell, or share any personal data, browsing history, or page content. No analytics or tracking scripts are included. Only your on/off toggle preferences are saved using your browser's built-in sync storage.

PERMISSIONS
• Storage — saves and syncs your on/off toggle preferences across your browsers
• Access to facebook.com — runs locally on matching pages solely to detect and hide Reels elements and redirect Reel URLs back to the home feed when enabled

SUPPORT
Found a bug or have a suggestion? Open an issue at https://github.com/safwat-fathi/facebook-reels-blocker/issues

Version 0.3.1 — Renamed to Reels Blocker; keeps notifications visible and hides "People you may know" units reliably.

**Category** [REQUIRED]
Productivity

**Single Purpose** [REQUIRED]
Blocks Reels and optional distracting units from appearing in the user's feed, and redirects Reel URLs back to the home feed.

**Primary Language** [REQUIRED]
English

## Graphics & Assets

| Asset | Dimensions | Status | Filename |
|-------|-----------|--------|----------|
| Store Icon [REQUIRED] | 128×128 PNG | ✅ Ready | `icons/icon128.png` |
| Screenshot 1 [REQUIRED] | 1280×800 or 640×400 | ⬜ Not created | |
| Screenshot 2 [RECOMMENDED] | 1280×800 or 640×400 | ⬜ Not created | |
| Small Promo Tile [RECOMMENDED] | 440×280 | ⬜ Not created | |
| Marquee Promo Tile | 1400×560 | ⬜ Not created | |

### Screenshot Notes
- **Screenshot 1 (Required):** Show the extension popup open alongside a clean feed (with the toolbar badge displaying a hidden-item count).
- **Screenshot 2 (Recommended):** Before/after comparison or closeup of the popup toggles (Block Reels, Redirect Reel pages, Hide Stories, Hide Suggested for you).
- Avoid showing third-party brand logos or trademarked names prominently in screenshots or promo tiles.

## Permissions Justification

| Permission | Type | Justification |
|------------|------|---------------|
| `storage` | permissions | Saves and syncs the user's extension settings (master toggle, Reels blocking, URL redirect, Stories filter, and Suggested units filter) across their signed-in Chrome browsers. |
| `*://*.facebook.com/*` | host_permissions | Needed to inject the local content script on matching pages to detect and hide Reels elements, trays, and menu links (plus optional Stories and Suggested units), and to redirect `/reel/` URLs back to the home feed when the redirect toggle is enabled. No page content is collected or transmitted off-device. |

## Privacy & Data Use

### Data Collection

**Does the extension collect user data?** No

> Note: The extension stores only boolean preference flags (`enabled`, `reels`, `redirect`, `stories`, `suggested`) in `chrome.storage.sync`. It does not read, store, or transmit personal information, browsing history, account details, or website content. Double-check Chrome's latest disclosure prompt if it asks specifically about synced settings.

### Data Use Certification
- [ ] Data is NOT sold to third parties
- [ ] Data is NOT used for purposes unrelated to the extension's core functionality
- [ ] Data is NOT used for creditworthiness or lending purposes

## Privacy Policy

**Privacy Policy URL** [REQUIRED]
`https://github.com/safwat-fathi/facebook-reels-blocker/blob/main/PRIVACY.md`

<!-- Verify this URL is publicly accessible (no login required) before submitting. Update if you rename the GitHub repository or host it on GitHub Pages. -->

## Distribution

**Visibility**: Public
**Regions**: All regions

## Developer Info

**Publisher Name** [REQUIRED]
Safwat Fathi

**Contact Email** [REQUIRED]
<!-- Add your monitored email address here and in the Chrome Developer Dashboard -->

**Support URL / Email** [RECOMMENDED]
`https://github.com/safwat-fathi/facebook-reels-blocker/issues`

**Homepage URL** [RECOMMENDED]
`https://github.com/safwat-fathi/facebook-reels-blocker`

## Version History

| Version | Date | Changes | Status |
|---------|------|---------|--------|
| 0.3.1 | 2026-12-20 | Renamed to Reels Blocker; keep notifications visible and hide "People you may know" without feed markers | Draft |

## Review Notes

### Known Issues / Limitations
- `scripts/build.mjs` currently sets `sourcemap: true`, which emits `*.map` files into `dist/chrome/`. Exclude `*.map` files when zipping the package for CWS upload.
- `popup.html`, `icons/icon.svg`, and Remotion components use `#1877f2` as the accent color; consider switching to a distinct accent if CWS flags brand similarity.
- Remember to update the `PRIVACY.md`, Support, and Homepage URLs if you rename the GitHub repository.
- Note that `Reels` is left in the name as requested, and `manifest.json` keeps `*://*.facebook.com/*` so the extension functions on the target site.

### Rejection History
<!-- Track any CWS review feedback here:
| Date | Reason | Fix Applied | Resubmitted |
|------|--------|-------------|-------------|
-->
