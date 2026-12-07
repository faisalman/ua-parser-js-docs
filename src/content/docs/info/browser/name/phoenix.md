---
title: Phoenix
description: "Phoenix is the earliest name of the Mozilla browser that later became Firefox; UAParser.js detects it from the user-agent string."
---

<sup>*[`Browser Names`](/info/browser/name) > `Phoenix`*</sup>


<img src="/images/browsers/phoenix.png" alt="Phoenix logo" width="256" height="256" />

- **Developer:** Mozilla
- **Development Status:** Renamed to [Firefox](/info/browser/name/firefox)
- **Released:** 2002
- **Platforms:** Windows, Linux
- **Type:** Browser
- **Rendering Engine:** Gecko

## Overview

Phoenix was the original name of the browser that became Mozilla Firefox.

## Related Browsers

UAParser.js detects these Mozilla Firefox products and historical names separately:

| Browser | Description |
| --- | --- |
| [`Firefox`](/info/browser/name/firefox) | Mozilla's main Firefox browser. |
| [`Firefox Mobile`](/info/browser/name/mobile-firefox) | Mozilla's Firefox browser for mobile devices. |
| [`Firefox Focus`](/info/browser/name/firefox-focus) | Mozilla's privacy-focused mobile browser. |
| [`Klar`](/info/browser/name/klar) | The name used for Firefox Focus in German-speaking markets. |
| [`Fennec`](/info/browser/name/fennec) | Mozilla's former mobile browser, followed by Firefox Mobile. |
| [`Phoenix`](/info/browser/name/phoenix) | Firefox's original project name. |
| [`Firebird`](/info/browser/name/firebird) | Firefox's name after Phoenix and before Firefox. |

## History

Mozilla first released this browser as Phoenix in 2002. It was later called [Mozilla Firebird](/info/browser/name/firebird), then became [Firefox](/info/browser/name/firefox) with version 0.8 in February 2004.

## User-Agent Examples

##### Linux

```sh
Mozilla/5.0 (X11; U; Linux i686; en-US; rv:1.2b) Gecko/20021029 Phoenix/0.4
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (X11; U; Linux i686; en-US; rv:1.2b) Gecko/20021029 Phoenix/0.4';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Phoenix", version: "0.4", major: "0"}

console.log(browser.is(BrowserName.PHOENIX));
// true
```
