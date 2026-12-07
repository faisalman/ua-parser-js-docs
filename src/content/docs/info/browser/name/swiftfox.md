---
title: Swiftfox
description: "Swiftfox is a discontinued processor-optimized Firefox build for Linux by Jason Halme; UAParser.js detects it from the user-agent string."
---

<sup>*[`Browser Names`](/info/browser/name) > `Swiftfox`*</sup>


- **Developer:** Jason Halme
- **Development Status:** Discontinued
- **Released:** 2005
- **Platforms:** Linux
- **Type:** Browser
- **Rendering Engine:** Gecko

## Overview

Swiftfox was a set of processor-optimized Firefox builds for Linux.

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
Mozilla/5.0 (X11; U; Linux i686; en-US; rv:1.8.1) Gecko/20061024 Firefox/2.0 (Swiftfox)
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (X11; U; Linux i686; en-US; rv:1.8.1) Gecko/20061024 Firefox/2.0 (Swiftfox)';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Swiftfox"}

console.log(browser.is(BrowserName.SWIFTFOX));
// true
```
