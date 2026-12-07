---
title: Firefox Focus
description: "Firefox Focus is Mozilla's privacy-centered mobile browser for Android and iOS, and UAParser.js detects it."
---

<sup>*[`Browser Names`](/info/browser/name) > `Firefox Focus`*</sup>


<img src="/images/browsers/firefox-focus.png" alt="Firefox Focus logo" width="256" height="256" />

- **Developer:** Mozilla
- **Development Status:** Active
- **Released:** 2016
- **Platforms:** Android, iOS
- **Type:** Browser
- **Rendering Engine:** Blink (early Android releases), Gecko (current Android releases), WebKit (iOS)

## Overview

Firefox Focus is a privacy-focused mobile browser developed by Mozilla.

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

## User-Agent Examples

##### Android

```sh
Mozilla/5.0 (Linux; Android 7.0) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Focus/6.1.1 Chrome/68.0.3440.91 Mobile Safari/537.36
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (Linux; Android 7.0) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Focus/6.1.1 Chrome/68.0.3440.91 Mobile Safari/537.36';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Firefox Focus", version: "6.1.1", major: "6"}

console.log(browser.is(BrowserName.FIREFOX_FOCUS));
// true
```
