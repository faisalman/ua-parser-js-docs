---
title: Opera Mobile
description: "Opera Mobile is Opera's full-featured browser for smartphones and PDAs on Symbian, Windows Mobile and Android; UAParser.js detects it."
---

<sup>*[`Browser Names`](/info/browser/name) > `Opera Mobile`*</sup>


<img src="/images/browsers/opera-mobi.png" alt="Opera Mobile logo" width="256" height="256" />

- **Developer:** Opera
- **Development Status:** Replaced by [Opera](/info/browser/name/opera)
- **Released:** 2000
- **Platforms:** Symbian, Windows Mobile, Maemo, MeeGo, Android
- **Type:** Browser
- **Rendering Engine:** Elektra (early releases), Presto (later releases)

## Overview

Opera Mobile was Opera's full-featured web browser for smartphones.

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
Opera/9.80 (Android 2.3.5; Linux; Opera Mobi/ADR-1111101157; U; de) Presto/2.9.201 Version/11.50
```

## Client Hints Examples

```sh
Sec-CH-UA: "OperaMobile";v="86", ";Not A Brand";v="99", "Opera";v="115", "Chromium";v="130"

Sec-CH-UA: "Chromium";v="132", "OperaMobile";v="87", "Opera";v="117", " Not A;Brand";v="99"
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Opera/9.80 (Android 2.3.5; Linux; Opera Mobi/ADR-1111101157; U; de) Presto/2.9.201 Version/11.50';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Opera Mobi", version: "11.50", major: "11"}

console.log(browser.is(BrowserName.OPERA_MOBI));
// true
```
