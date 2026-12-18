# Developer guide

**How to read this guide.** Sections 1–7 explain the small extension architecture; sections 8–13 cover absent subsystems and packaging; sections 14–20 document review, contribution and troubleshooting. UI labels are bold; paths and commands use `monospace`.

## Contents

1. [Orientation](#1-orientation) · 2. [Stack and repository](#2-stack-and-repository-anatomy) · 3. [Build and test](#3-build-run-and-test) · 4. [Runtime topology](#4-runtime-topology) · 5. [Service layer](#5-backend-and-service-layer) · 6. [Data model](#6-data-model) · 7. [Interface architecture](#7-frontend-and-primary-interface-architecture) · 8. [Core engine](#8-core-engine-integration) · 9. [Secondary workflow](#9-secondary-workflow-subsystem) · 10. [Integrations](#10-integrations) · 11. [Network subsystem](#11-networked-subsystem-internals) · 12. [Maintenance](#12-background-or-maintenance-subsystem) · 13. [Alternative runtime](#13-alternative-runtime) · 14. [Security](#14-security-model) · 15. [Platform](#15-platform-specifics) · 16. [Release](#16-release-pipeline) · 17. [Tests](#17-tests) · 18. [Licensing](#18-licensing-and-notices) · 19. [Contributing](#19-contributing) · 20. [Troubleshooting](#20-troubleshooting)

## 1. Orientation

DarkMode is a plain Manifest V2 Firefox WebExtension. A content script reads local settings and marks the document root; static CSS applies inversion; a popup updates settings. The design favors a small local implementation over a site-aware theme engine. This project is not Dark Reader and does not bundle its source.

## 2. Stack and repository anatomy

| Layer | Technology |
| --- | --- |
| Extension metadata | Firefox Manifest V2 JSON |
| Page effect | JavaScript content script and CSS |
| User controls | HTML, CSS and JavaScript popup |
| Persistence | Firefox `browser.storage.local` |

```text
manifest.json       permissions, popup, icons, data declaration
content.js          storage read and document-root marker
 dark-mode.css      page inversion and media correction
popup.html          popup structure
popup.css           popup presentation
popup.js            active-tab control and storage updates
icons/              toolbar and extension icons
scripts/package-amo.sh creates the AMO upload ZIP
```

| Area | Frontend owner | Backend owner |
| --- | --- | --- |
| Page appearance | `dark-mode.css` | `content.js` controls the root attribute |
| Settings | `popup.html`, `popup.css`, `popup.js` | Firefox local storage API |
| Permissions and launch | Firefox browser UI | `manifest.json` |

## 3. Build, run and test

No Node.js dependency, build system or automated test suite is included. The packaging script requires `zip`.

| Task | Command or method |
| --- | --- |
| Temporary run | Firefox `about:debugging#/runtime/this-firefox`, load `manifest.json` |
| Package for AMO | `./scripts/package-amo.sh` |
| Inspect archive | `unzip -l web-ext-artifacts/DarkMode-0.1.0.zip` |

The script writes a ZIP with extension files at the archive root. AMO validation, signing and review are separate steps. No development server or port is used.

## 4. Runtime topology

```text
Firefox browser
  ├─ Popup document ── browser.tabs + browser.storage.local
  └─ Web page
       ├─ content.js ── browser.storage.local
       └─ dark-mode.css ── html[data-darkmode="on"]
```

There is no background process, remote service or native host. Protected pages prevent content-script injection.

## 5. Backend and service layer

Firefox provides the storage and tab APIs; the project defines no server or custom IPC. The manifest grants `storage` and `<all_urls>`. Popup operations use `tabs.query`, `storage.local.get` and `storage.local.set`.

| Call | Purpose | Failure behavior |
| --- | --- | --- |
| `browser.tabs.query({active: true, currentWindow: true})` | Identify the active HTTP(S) hostname | Popup shows a restricted or unreadable page status |
| `browser.storage.local.get(DEFAULTS)` | Load enabled state and exclusions | Content script falls back to defaults; popup displays a status error |
| `browser.storage.local.set(...)` | Persist a changed preference | Popup shows a save error |
| `browser.storage.onChanged` | React to local changes | No custom recovery beyond reloading settings |

## 6. Data model

The stored object has two keys: `enabled` (boolean, default `true`) and `excludedHosts` (array of hostname strings, default empty). There are no migrations or schema version. `normalizeSettings` filters invalid values when reading. Add new keys with defaults and preserve unknown storage values unless migration requirements are established.

## 7. Frontend and primary interface architecture

The popup entry point is `popup.html`; `popup.js` captures the active HTTP(S) hostname, loads settings, renders controls and persists user actions. It listens for local storage changes. The content script runs at `document_start`, reads settings and sets `data-darkmode="on"` on `document.documentElement` when enabled and not excluded. CSS is declared by the manifest and applies from that root marker. Styling is local to `popup.css`; no shared token system or framework exists.

## 8. Core engine integration

There is no third-party rendering engine. `dark-mode.css` is the complete appearance engine: root inversion plus reverse inversion for common visual media and top-layer elements. It does not parse page styles or contain local modifications to another project.

## 9. Secondary workflow subsystem

There is no editor, note-taking, export, or second workflow subsystem.

## 10. Integrations

| Integration | Endpoint or trigger | Data handling |
| --- | --- | --- |
| Firefox tabs API | Popup initialization | Reads the active tab URL locally to derive hostname |
| Firefox local storage | Popup save and content-script initialization | Stores enabled state and exclusions in the browser |
| Remote APIs | None | No external endpoint is implemented |

There is no cache, account credential or sync path.

## 11. Networked subsystem internals

No networked subsystem exists. Settings are not encrypted or transmitted; the browser profile owns the storage.

## 12. Background or maintenance subsystem

No background script, backup job, indexer, retention policy or merge operation exists.

## 13. Alternative runtime

There is no web preview or CLI runtime. Temporary Firefox loading uses the same extension code and APIs as a signed installation; Firefox removes temporary add-ons at browser shutdown.

## 14. Security model

The extension handles the active site hostname and two local preferences. Relevant controls are in `manifest.json` (permissions, content-script match scope, Firefox minimum version and `data_collection_permissions.required: ["none"]`), `content.js` (hostname exclusion check), and `popup.js` (only HTTP(S) hostnames are eligible). No network calls or credentials are present. `<all_urls>` is broad and required for automatic site coverage; Firefox itself blocks internal pages. CSS inversion is not a security boundary and can affect site appearance.

## 15. Platform specifics

The target is Firefox desktop 115 or newer. The manifest uses `browser_action` and Manifest V2. There is no mobile bridge, native permission, or signing key in this repository. AMO assigns an ID when a Manifest V2 upload does not define one. Mozilla signs packages; never commit private signing material.

## 16. Release pipeline

1. Review manifest version, permission scope, privacy declaration and listing claims.
2. Run `./scripts/package-amo.sh` to create `web-ext-artifacts/DarkMode-0.1.0.zip`.
3. Upload the ZIP in the AMO Developer Hub; resolve validator issues and provide reviewer testing notes.
4. Download the signed package after Mozilla processes the submission.

The ZIP contains the manifest, scripts, popup files and runtime icons. Change the script's output version together with `manifest.json` before a later release. No CI or automated release exists; approval and signature are not guaranteed by packaging.

## 17. Tests

| Layer | What it proves | Current coverage |
| --- | --- | --- |
| Automated unit tests | None | No test suite is included |
| Browser integration | None | Manual checks can load the extension temporarily in Firefox |
| AMO validation | Manifest and package checks | Must be run by uploading the archive |

When adding tests, cover default settings, exclusion matching, storage changes, protected tabs and popup save failures. These cases are not currently automated.

## 18. Licensing and notices

The curated source is marked CC BY-NC 4.0 in `LICENSE`; the file links to the canonical legal code. This is not an OSI-approved open-source license, and Creative Commons does not recommend its licenses for software. Confirm that you hold the necessary rights in every source file and icon before distributing under it. The bundled `darkreader-main` directory is excluded and has its own MIT terms; it is not part of this project copy. No third-party notices are required by the included files as reviewed.

## 19. Contributing

Keep changes focused on the extension. Verify JSON syntax, load the extension in Firefox temporarily, check a normal page and a protected page, and build the AMO ZIP. Describe the visible behavior and permissions changed. Do not commit generated archives, credentials, signing keys, browser profiles or local test data.

## 20. Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| AMO reports missing privacy declaration | Manifest lacks data collection metadata | Keep `required: ["none"]` accurate for the current no-transmission behavior |
| Package has nested directory before manifest | ZIP was created from the parent directory | Use `./scripts/package-amo.sh`; manifest must be at archive root |
| AMO rejects or warns about permissions | `<all_urls>` requires explanation and review | Explain automatic site coverage and remove permission only if behavior is redesigned |
| Local archive is ignored by Git | `web-ext-artifacts/` is in `.gitignore` | Generate it again when submitting; do not commit it |
| AMO signature is not ready | Submission is pending review | Check the AMO submission status; packaging does not sign the extension |
