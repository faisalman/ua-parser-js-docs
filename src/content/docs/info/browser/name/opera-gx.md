---
title: Opera GX
description: "Opera GX is a Chromium-based gaming browser from Opera for desktop and mobile; UAParser.js detects it from the user-agent string."
---

<sup>*[`Browser Names`](/info/browser/name) > `Opera GX`*</sup>


<img src="/images/browsers/opera-gx.png" alt="Opera GX logo" width="256" height="256" />

- **Developer:** Opera
- **Development Status:** Active
- **Released:** 2019
- **Platforms:** Windows, macOS, Android, iOS
- **Type:** Browser
- **Rendering Engine:** Blink (desktop and Android), WebKit (iOS)

## Overview

Opera GX is an Opera web browser designed for gamers.

## Desktop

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

##### Windows

```sh
Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/73.0.3683.103 Safari/537.36 OPR/60.0.3255.50747 OPRGX/60.0.3255.50747
```

## Mobile

##### Android

```sh
Mozilla/5.0 (Linux; Android 10; Redmi Note 8 Pro Build/QP1A.190711.020) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.5790.168 Mobile Safari/537.36 OPX/2
```

## Client Hints Examples

```sh
Sec-CH-UA: "Chromium";v="128", "Not;A=Brand";v="24", "Opera GX";v="114"
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/73.0.3683.103 Safari/537.36 OPR/60.0.3255.50747 OPRGX/60.0.3255.50747';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Opera GX", version: "60.0.3255.50747", major: "60"}

console.log(browser.is(BrowserName.OPERA_GX));
// true
```
