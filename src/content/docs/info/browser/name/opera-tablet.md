---
title: Opera Tablet
description: "Opera Tablet is the Opera browser edition tailored for tablet devices, mainly on Android; UAParser.js detects it from the user-agent string."
---

<sup>*[`Browser Names`](/info/browser/name) > `Opera Tablet`*</sup>


<img src="/images/browsers/opera-tablet.png" alt="Opera Tablet logo" width="256" height="256" />

- **Developer:** Opera
- **Development Status:** Discontinued
- **Released:** 2011
- **Platforms:** Android, Windows
- **Type:** Browser
- **Rendering Engine:** Presto

## Overview

Opera Tablet was a version of Opera's mobile browser optimized for tablets.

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
Opera/9.80 (Windows NT 6.1; Opera Tablet/15165; U; en) Presto/2.8.149 Version/11.1
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Opera/9.80 (Windows NT 6.1; Opera Tablet/15165; U; en) Presto/2.8.149 Version/11.1';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Opera Tablet", version: "11.1", major: "11"}

console.log(browser.is(BrowserName.OPERA_TABLET));
// true
```
