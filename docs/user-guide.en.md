# DarkMode Privacy — User guide

**How to read this guide.** Bold text names Firefox controls; `monospace` marks files, values and addresses. Installation and publishing details are in the [README](../README.md).

## Contents

1. [What DarkMode is](#1-what-darkmode-is-and-is-not) · 2. [Glossary](#2-glossary) · 3. [Before you start](#3-before-you-start) · 4. [Installing](#4-installing) · 5. [First run](#5-first-run) · 6. [Site exclusions](#6-site-exclusions) · 7. [Daily use](#7-daily-use) · 8. [Appearance](#8-appearance) · 9. [Advanced features](#9-advanced-features) · 10. [Network features](#10-network-features) · 11. [Backup and restore](#11-backup-and-restore) · 12. [Settings](#12-settings) · 13. [Data locations](#13-where-your-data-lives) · 14. [Shortcuts](#14-keyboard-shortcuts) · 15. [FAQ](#15-faq) · 16. [Troubleshooting](#16-troubleshooting) · 17. [Limits](#17-known-limits) · 18. [Related documents](#18-related-documents)

## 1. What DarkMode is and is not

Think of DarkMode as a tinted pane placed over a web page: it flips page colors, then flips common media back. It applies a simple dark appearance to HTTP and HTTPS pages.

It does not choose site-specific colors, sync settings, block ads, or modify Firefox's own pages. Complex designs may look wrong.

## 2. Glossary

| Term | Meaning |
| --- | --- |
| Hostname | The site name such as `example.com`, without its path |
| Popup | The small panel opened from the toolbar button |
| Exclusion | A hostname where DarkMode removes its page effect |
| Local storage | Settings stored by Firefox for this extension on this browser |
| Temporary add-on | An extension loaded for testing and removed when Firefox closes |

## 3. Before you start

- [ ] Use Firefox 115 or newer.
- [ ] Decide whether to load temporarily for a test or install a Mozilla-signed package.

| Platform | Requirement |
| --- | --- |
| Firefox desktop | Firefox 115+; pages must be ordinary HTTP or HTTPS pages |

## 4. Installing

### Load for a temporary test
1. Open `about:debugging#/runtime/this-firefox`.
2. Select **Load Temporary Add-on…**.
3. Choose this project's `manifest.json`.
4. Open an HTTP or HTTPS site and reload its tab.

**Expected result:** the page colors invert. Firefox removes this temporary installation when it closes.

### Install permanently
1. Submit the ZIP to Mozilla Add-ons (AMO) and complete validation and review.
2. Download the signed package Mozilla provides.
3. In Firefox, open **Add-ons and themes**, choose the gear menu, then **Install Add-on From File…**.

**Expected result:** DarkMode appears in the add-ons list and remains after Firefox restarts. Mozilla controls signing and approval.

## 5. First run

Open the extension from the toolbar. The top line shows the active hostname or explains that Firefox restricts the current page. The switch controls the global state; the button below it toggles an exclusion. A status line reports save results.

## 6. Site exclusions

1. Navigate to an HTTP or HTTPS page on the site.
2. Open the DarkMode popup.
3. Select **Exclude this site**.
4. Reload or revisit the page if needed.

**Expected result:** the page has no DarkMode inversion. To undo, select **Enable dark mode on this site** in the popup.

## 7. Daily use

Open the popup and change **Global dark mode** to pause or resume the effect everywhere. Settings are saved locally and content scripts respond to storage changes. There are no selection or editing workflows.

**Expected result:** compatible open pages update after the setting change; if one does not, reload it.

## 8. Appearance

DarkMode uses CSS inversion, including a reverse inversion on images, video and canvas. It adds rules for modal dialogs, fullscreen elements and open popovers. It has no theme selector or per-site color controls.

**Expected result:** common light pages appear dark, though the result varies by site.

## 9. Advanced features

There are no lookups, integrations, account features, custom metadata or import/export tools.

## 10. Network features

DarkMode has no networked feature, account, pairing flow or remote service. It does not transmit extension settings.

## 11. Backup and restore

The extension has no built-in backup or restore. To move settings, you must use Firefox profile migration mechanisms; the extension does not provide a supported export format. Reinstalling may not retain local settings.

## 12. Settings

| Control | Effect |
| --- | --- |
| **Global dark mode** | Stores whether the effect is enabled overall |
| **Exclude this site / Enable dark mode on this site** | Adds or removes the active hostname from the exclusion list |

## 13. Where your data lives

The enabled flag and excluded hostname list live in Firefox `browser.storage.local` for this add-on. The project does not provide a settings screen to inspect the complete list or choose a storage folder. Uninstalling may remove the settings.

## 14. Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| None | The extension defines no keyboard shortcuts |

## 15. FAQ

**Why did Firefox remove the add-on after restart?** It was loaded temporarily. Install a Mozilla-signed package for persistent use.

**Why is the current page marked unsupported?** Firefox protects internal pages, add-on pages and some other documents from content scripts.

**Why did nothing change after loading?** Reload the HTTP(S) tab after installing the temporary add-on.

**Why do photos look normal?** Images, video and canvas are deliberately inverted back to preserve their original appearance.

**Can I exclude a whole domain?** Exclusions match the exact hostname. A subdomain is a different hostname.

**Does the global switch erase exclusions?** No. It changes the enabled flag separately from the saved exclusion list.

**Does DarkMode send my browsing history?** Its code has no network requests and keeps its settings in Firefox local storage. Firefox and visited sites have their own network behavior.

**Can I use it on Chrome?** This project targets Firefox and uses Firefox's `browser` extension APIs and Manifest V2 configuration.

## 16. Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Popup says unsupported | Protected page or non-HTTP(S) address | Open a regular website |
| Page did not update | Existing tab has not reloaded | Reload the page |
| Temporary add-on vanished | Firefox restarted | Load it again or use a signed installation |
| Some colors look strange | Whole-page inversion conflicts with site styling | Exclude that hostname |
| Preference did not save | Firefox storage operation failed | Reopen popup and try again; check extension status |

## 17. Known limits

The effect is global CSS inversion, not a site-aware theme engine. Exclusions are exact hostnames. There is no sync, backup, keyboard shortcut, or automated browser test suite. Firefox controls signing and add-on review.

## 18. Related documents

- [Project README](../README.md)
- [Developer guide](developer-guide.en.md)
- [License](../LICENSE)
