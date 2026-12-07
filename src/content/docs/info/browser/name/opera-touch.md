---
title: Opera Touch
description: "Opera Touch is Opera's one-handed mobile browser for iOS and Android, built for large phones; UAParser.js detects it from the user-agent string."
---

<sup>*[`Browser Names`](/info/browser/name) > `Opera Touch`*</sup>


<img src="/images/browsers/opera-touch.png" alt="Opera Touch logo" width="256" height="256" />

- **Developer:** Opera
- **Development Status:** Renamed to [Opera](/info/browser/name/opera)
- **Released:** 2018
- **Platforms:** Android, iOS
- **Type:** Browser
- **Rendering Engine:** Blink (Android), WebKit (iOS)

## Overview

Opera Touch is a mobile web browser designed by Opera for one-handed use.

## Related Browsers

UAParser.js detects these Opera products, editions, and historical mobile names separately:

| Browser | Description |
| --- | --- |
| [`Opera`](/info/browser/name/opera) | Opera's main cross-platform browser. |
| [`Opera GX`](/info/browser/name/opera-gx) | Opera's gaming-focused browser. |
| [`Opera Mini`](/info/browser/name/opera-mini) | Opera's mobile browser focused on saving data. |
| [`Opera Mobile`](/info/browser/name/opera-mobi) | The former mobile browser detected as `Opera Mobi` by UAParser.js. |
| [`Opera Tablet`](/info/browser/name/opera-tablet) | The former tablet version of Opera Mobile. |
| [`Opera Touch`](/info/browser/name/opera-touch) | Opera's mobile browser later renamed Opera Browser. |
| [`Opera Coast`](/info/browser/name/opera-coast) | Opera's discontinued touch-focused mobile browser. |
| [`Opera Neon`](/info/browser/name/opera-neon) | Opera's experimental concept browser. |

## User-Agent Examples

##### Android

```sh
Mozilla/5.0 (Linux; Android 7.0; Lenovo P2a42 Build/NRD90N) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/68.0.3440.91 Mobile Safari/537.36 OPT/1.10.33
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (Linux; Android 7.0; Lenovo P2a42 Build/NRD90N) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/68.0.3440.91 Mobile Safari/537.36 OPT/1.10.33';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Opera Touch", version: "1.10.33", major: "1"}

console.log(browser.is(BrowserName.OPERA_TOUCH));
// true
```
