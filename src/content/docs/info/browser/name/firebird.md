---
title: Firebird
description: "Firebird is Mozilla's early Gecko-based browser name for Firefox on Windows, macOS and Linux; UAParser.js detects it."
---

<sup>*[`Browser Names`](/info/browser/name) > `Firebird`*</sup>


<img src="/images/browsers/firebird.png" alt="Firebird logo" width="256" height="256" />

- **Developer:** Mozilla
- **Development Status:** Renamed to [Firefox](/info/browser/name/firefox)
- **Released:** 2003
- **Platforms:** Windows, macOS, Linux
- **Type:** Browser
- **Rendering Engine:** Gecko

## Overview

Firebird was an early name used for the browser that became Mozilla Firefox.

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

Mozilla used the Firebird name after [Phoenix](/info/browser/name/phoenix). To avoid confusion with another open-source project, it renamed the browser [Firefox](/info/browser/name/firefox) with version 0.8 in February 2004.

## User-Agent Examples

##### Windows

```sh
Mozilla/5.0 (Windows; U; Win98; en-US; rv:1.5) Gecko/20031007 Firebird/0.7
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (Windows; U; Win98; en-US; rv:1.5) Gecko/20031007 Firebird/0.7';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Firebird", version: "0.7", major: "0"}

console.log(browser.is(BrowserName.FIREBIRD));
// true
```
