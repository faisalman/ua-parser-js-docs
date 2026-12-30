---
title: Opera
description: "Opera is a long-running cross-platform web browser, now built on Chromium after using Presto; UAParser.js detects it from the user-agent."
---

<sup>*[`Browser Names`](/info/browser/name) > `Opera`*</sup>


<img src="/images/browsers/opera.png" alt="Opera logo" width="256" height="256" />

- **Developer:** Opera
- **Development Status:** Active
- **Released:** 1995
- **Platforms:** Windows, macOS, Linux
- **Type:** Browser
- **Rendering Engine:** Presto (through version 12), Blink (since version 15)

## Overview

Opera is a cross-platform web browser developed by Opera.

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

## History

Opera switched its desktop browser from the Presto engine to a [Chromium](/info/browser/name/chromium)-based platform with Opera 15 in 2013. Its main user-agent identifier also changed from `Opera/` to `OPR/`.

## User-Agent Examples

##### Windows

```sh
# Opera < 9.80 on Windows
Mozilla/4.0 (compatible; MSIE 5.0; Windows 95) Opera 6.01 [en]
```

##### macOS

```sh
# Opera < 9.80 on macOS
Opera/8.5 (Macintosh; PPC Mac OS X; U; en)
```

##### Linux

```sh
# Opera >= 9.80
Opera/9.80 (X11; Linux x86_64; U; Linux Mint; en) Presto/2.2.15 Version/10.10
```

```sh
# Opera >= 14
Mozilla/5.0 AppleWebKit/537.22 (KHTML, like Gecko) Chrome/25.0.1364.123 Mobile Safari/537.22 OPR/14.0.1025.52315
```

## Client Hints Examples

```sh
Sec-CH-UA: "Opera";v="116", "Chromium";v="131", "Not_A Brand";v="24"
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/4.0 (compatible; MSIE 5.0; Windows 95) Opera 6.01 [en]';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Opera", version: "6.01", major: "6"}

console.log(browser.is(BrowserName.OPERA));
// true
```
