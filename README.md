<div align="center">

<img src="docs/assets/logo.png" alt="Logotipo de DarkMode" width="140" height="140" />

# DarkMode — modo oscuro local para Firefox

[![Firefox](https://img.shields.io/badge/Firefox-WebExtension-orange)](https://www.mozilla.org/firefox/)
[![License](https://img.shields.io/badge/License-CC--BY--NC--4.0-blue.svg)](LICENSE)
[![Privacy](https://img.shields.io/badge/Privacy-local%20storage-brightgreen)](#privacy-and-security)

**Aplica un tema oscuro sencillo y permite excluir sitios desde el botón de la extensión.**  
*Una extensión pequeña que guarda sus preferencias en el almacenamiento local de Firefox.*

<p><strong>English</strong> | <a href="README.es.md">Español</a></p>
<p>📖 <strong>Guía de usuario:</strong> <a href="docs/user-guide.en.md">English</a> • <a href="docs/user-guide.es.md">Español</a><br>💻 <strong>Guía de desarrollo:</strong> <a href="docs/developer-guide.en.md">English</a> • <a href="docs/developer-guide.es.md">Español</a></p>

</div>

## Contents

- [Overview](#overview)
- [What makes it different](#what-makes-it-different)
- [Features](#features)
- [Privacy and security](#privacy-and-security)
- [Requirements](#requirements)
- [Install](#install)
- [Build and develop](#build-and-develop)
- [Where your data lives](#where-your-data-lives)
- [Status and known limits](#status-and-known-limits)
- [Documentation](#documentation)
- [License](#license)
- [Acknowledgements](#acknowledgements)

## Overview

DarkMode is a Manifest V2 Firefox extension (version 0.1.0) that applies a CSS color inversion to HTTP and HTTPS pages. A popup provides a global switch and a per-host exclusion. Settings use `browser.storage.local`; no server or build step is part of this source checkout.

## What makes it different

| Need | DarkMode | Browser theme or site setting |
| --- | --- | --- |
| Toggle on current site | Popup exclusion toggle | Depends on each site or browser |
| Keep preferences | Local extension storage | Varies |
| Change page appearance | CSS inversion on document root | Site dependent |

## Features

### Appearance
- Inverts the page and reverses that inversion for images, video and canvas.
- Applies extra handling to modal dialogs, fullscreen elements and open popovers.

### Controls
- Global enable switch in the popup.
- Add or remove an exclusion for the active HTTP(S) hostname.

## Privacy and security

The extension source contains no network requests. It stores the global enabled flag and excluded hostnames using Firefox local storage. The manifest requests `storage` and `<all_urls>` so the content script can run on compatible sites. Firefox restricts injection on internal and protected pages. This describes this extension's code; Firefox, websites, the operating system and add-on distribution services have separate behavior and policies.

## Requirements

| Target | Requirement |
| --- | --- |
| Firefox | Firefox 115 or newer, as declared by `strict_min_version` |

## Install

### Temporary testing
1. Open `about:debugging#/runtime/this-firefox`.
2. Choose **Load Temporary Add-on…**.
3. Select `manifest.json` from this directory.
4. Reload the target page.

Firefox removes temporary add-ons when it closes. For persistent use in standard Firefox, submit a package to Mozilla Add-ons for signing; Firefox Release and Beta do not allow unsigned permanent installation. Update by installing the newly signed package through `about:addons`.

## Build and develop

| Action | Command |
| --- | --- |
| Load for local testing | Use `about:debugging` as described above; no build command is required |
| Package for AMO | `./scripts/package-amo.sh` |

The extension is plain JavaScript, CSS and HTML. There is no package manager, compiled build pipeline, or automated test suite in this project copy. The packaging script creates an upload ZIP in `web-ext-artifacts/`; submit it through the AMO Developer Hub for validation, signing and review. Mozilla assigns a permanent ID to this Manifest V2 add-on when submitted without a fixed ID. This does not publish or sign the add-on automatically.

## Where your data lives

| Data | Location |
| --- | --- |
| Enabled flag and excluded hostnames | Firefox `browser.storage.local` for this extension |
| Source code | The files in this repository |

Uninstalling the extension may remove its browser storage; export or backup is not implemented.

## Status and known limits

This is version 0.1.0. The appearance technique uses full-page inversion, so complex sites may have unexpected colors or image rendering. The repository contains no automated tests, signed package, or release workflow. Internal Firefox pages and other protected documents cannot be modified.

## Documentation

| Document | English | Español |
| --- | --- | --- |
| User guide | [User guide](docs/user-guide.en.md) | [Guía de usuario](docs/user-guide.es.md) |
| Developer guide | [Developer guide](docs/developer-guide.en.md) | [Guía de desarrollo](docs/developer-guide.es.md) |
| Third-party notices | Not applicable: this copy does not bundle third-party code or fonts | No aplica: esta copia no incluye código ni fuentes de terceros |

## License

The project is offered under CC BY-NC 4.0, which permits sharing and adaptation for noncommercial purposes with attribution. Commercial use is outside the grant and requires separate permission. Creative Commons does not recommend its licenses for software; this is not an OSI-approved open-source license. See [LICENSE](LICENSE) and the [canonical legal code](https://creativecommons.org/licenses/by-nc/4.0/legalcode). Apply this only if you hold the rights needed to license every included element.

## Acknowledgements

The extension is an independent, minimal WebExtension. Its README states that it does not copy Dark Reader code. No third-party software or font is bundled in this curated copy.
