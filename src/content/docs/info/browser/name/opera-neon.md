---
title: Opera Neon
description: "Opera Neon is Opera's experimental concept desktop browser with a visual, physics-inspired interface; UAParser.js detects it from the user-agent."
---

<sup>*[`Browser Names`](/info/browser/name) > `Opera Neon`*</sup>


<img src="/images/browsers/opera-neon.png" alt="Opera Neon logo" width="256" height="256" />

- **Developer:** Opera
- **Development Status:** Active
- **Released:** 2017
- **Platforms:** Windows, macOS
- **Type:** Browser
- **Rendering Engine:** Blink

## Overview

Opera Neon was an experimental concept browser developed by Opera.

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

##### macOS

```sh
Mozilla/5.0 (Macintosh; Intel Mac OS X 10_13_1) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/53.0.2785.21 Safari/537.36 MMS/1.0.2531.0
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_13_1) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/53.0.2785.21 Safari/537.36 MMS/1.0.2531.0';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Opera Neon", version: "1.0.2531.0", major: "1"}

console.log(browser.is(BrowserName.OPERA_NEON));
// true
```
