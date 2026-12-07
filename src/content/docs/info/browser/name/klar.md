---
title: Klar
description: "Klar is Mozilla's privacy browser for Android and iOS, the German-market name of Firefox Focus; UAParser.js detects it."
---

<sup>*[`Browser Names`](/info/browser/name) > `Klar`*</sup>


<img src="/images/browsers/klar.png" alt="Klar logo" width="256" height="256" />

- **Developer:** Mozilla
- **Development Status:** Active
- **Released:** 2017
- **Platforms:** Android, iOS
- **Type:** Browser
- **Rendering Engine:** Blink (early Android releases), Gecko (current Android releases), WebKit (iOS)

## Overview

Firefox Klar is the German-language branding of Mozilla's Firefox Focus browser.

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
# Klar < 4.1
Mozilla/5.0 (Linux; Android 7.0) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Klar/1.0 Chrome/58.0.3029.83 Mobile Safari/537.36
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (Linux; Android 7.0) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Klar/1.0 Chrome/58.0.3029.83 Mobile Safari/537.36';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Klar", version: "1.0", major: "1"}

console.log(browser.is(BrowserName.KLAR));
// true
```
