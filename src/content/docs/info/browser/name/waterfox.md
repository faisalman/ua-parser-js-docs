---
title: Waterfox
description: "Waterfox is a privacy-focused, Firefox-based open-source browser for desktop and Android; UAParser.js detects it from the user-agent string."
---

<sup>*[`Browser Names`](/info/browser/name) > `Waterfox`*</sup>


<img src="/images/browsers/waterfox.png" alt="Waterfox logo" width="256" height="256" />

- **Developer:** Waterfox Ltd.
- **Development Status:** Active
- **Released:** 2011
- **Platforms:** Windows, macOS, Linux, Android
- **Type:** Browser
- **Rendering Engine:** Gecko

## Overview

Waterfox is a privacy-focused web browser derived from Firefox.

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
Mozilla/5.0 (X11; Linux x86_64; rv:55.0) Gecko/20100101 Firefox/55.2.2 Waterfox/55.2.2
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (X11; Linux x86_64; rv:55.0) Gecko/20100101 Firefox/55.2.2 Waterfox/55.2.2';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Waterfox", version: "55.2.2", major: "55"}

console.log(browser.is(BrowserName.WATERFOX));
// true
```
