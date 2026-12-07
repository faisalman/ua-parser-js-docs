---
title: Kindle Browser
description: "Kindle Browser is Amazon's e-reader browser using NetFront on older devices and WebKit on newer ones; UAParser.js detects it."
---

<sup>*[`Browser Names`](/info/browser/name) > `Kindle Browser`*</sup>


<img src="/images/browsers/kindle.png" alt="Kindle Browser logo" width="256" height="256" />

- **Developer:** Amazon
- **Development Status:** Active
- **Released:** 2007
- **Platforms:** Kindle
- **Type:** Browser
- **Rendering Engine:** NetFront (earlier devices), WebKit (newer devices)

## Overview

Kindle Browser is the web browser included on Amazon Kindle e-readers.

## Related Browsers

These browsers are developed for Amazon devices:

| Browser | Description |
| --- | --- |
| [`Kindle Browser`](/info/browser/name/kindle) | The browser included with Kindle e-readers. |
| [`Silk Browser`](/info/browser/name/silk) | The browser developed for Amazon Fire devices. |

## User-Agent Examples

##### Linux

```sh
Mozilla/4.0 (compatible; Linux 2.6.22) NetFront/3.4 Kindle/2.5 (screen 600x800; rotate)
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/4.0 (compatible; Linux 2.6.22) NetFront/3.4 Kindle/2.5 (screen 600x800; rotate)';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Kindle", version: "2.5", major: "2"}

console.log(browser.is(BrowserName.KINDLE));
// true
```
