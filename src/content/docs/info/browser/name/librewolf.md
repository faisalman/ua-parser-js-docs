---
title: LibreWolf
description: "LibreWolf is a privacy-hardened Firefox fork from The LibreWolf Community for Windows, macOS and Linux; UAParser.js detects it."
---

<sup>*[`Browser Names`](/info/browser/name) > `LibreWolf`*</sup>


<img src="/images/browsers/librewolf.png" alt="LibreWolf logo" width="256" height="256" />

- **Developer:** The LibreWolf Community
- **Development Status:** Active
- **Released:** 2020
- **Platforms:** Windows, macOS, Linux
- **Type:** Browser
- **Rendering Engine:** Gecko

## Overview

LibreWolf is a privacy-focused fork of Firefox.

## Related Browsers

These Firefox-derived browsers are separate projects, not official Firefox editions:

| Browser | Description |
| --- | --- |
| [`Firefox`](/info/browser/name/firefox) | The Mozilla browser these projects are based on. |
| [`Waterfox`](/info/browser/name/waterfox) | An independently maintained Firefox fork. |
| [`LibreWolf`](/info/browser/name/librewolf) | A community Firefox fork focused on privacy and security. |
| [`PaleMoon`](/info/browser/name/palemoon) | An independent browser that began as a Firefox fork. |
| [`IceCat`](/info/browser/name/icecat) | GNU's Firefox-based browser and rebrand. |
| [`Iceweasel`](/info/browser/name/iceweasel) | Debian's former rebranded Firefox package. |
| [`Swiftfox`](/info/browser/name/swiftfox) | A Firefox-based build optimized for Linux. |

## User-Agent Examples

##### Linux

```sh
Mozilla/5.0 (X11; Linux x86_64; rv:97.0) Gecko/20100101 Firefox/97.0 LibreWolf/97.0.1
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (X11; Linux x86_64; rv:97.0) Gecko/20100101 Firefox/97.0 LibreWolf/97.0.1';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "LibreWolf", version: "97.0.1", major: "97"}

console.log(browser.is(BrowserName.LIBREWOLF));
// true
```
