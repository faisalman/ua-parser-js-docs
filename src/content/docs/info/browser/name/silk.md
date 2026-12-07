---
title: Silk Browser
description: "Silk Browser is Amazon's cloud-accelerated web browser for Kindle Fire and Fire TV devices; UAParser.js detects it from the user-agent string."
---

<sup>*[`Browser Names`](/info/browser/name) > `Silk Browser`*</sup>


<img src="/images/browsers/silk.png" alt="Silk Browser logo" width="256" height="256" />

- **Developer:** Amazon
- **Development Status:** Active
- **Released:** 2011
- **Platforms:** Fire OS
- **Type:** Browser
- **Rendering Engine:** WebKit (early releases), Blink (current releases)

## Overview

Amazon Silk is a web browser developed for Amazon Fire devices.

## Related Browsers

These browsers are developed for Amazon devices:

| Browser | Description |
| --- | --- |
| [`Kindle Browser`](/info/browser/name/kindle) | The browser included with Kindle e-readers. |
| [`Silk Browser`](/info/browser/name/silk) | The browser developed for Amazon Fire devices. |

## User-Agent Examples

##### macOS

```sh
Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_3; en-us; Silk/1.1.0-84)
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_3; en-us; Silk/1.1.0-84)';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Silk", version: "1.1.0-84", major: "1"}

console.log(browser.is(BrowserName.SILK));
// true
```
