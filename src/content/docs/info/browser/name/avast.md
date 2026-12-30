---
title: Avast Secure Browser
description: "Avast Secure Browser is a Blink-based security-focused browser from Avast (Gen Digital) for desktop and mobile, detected by UAParser.js."
---

<sup>*[`Browser Names`](/info/browser/name) > `Avast Secure Browser`*</sup>


<img src="/images/browsers/avast.png" alt="Avast Secure Browser logo" width="256" height="256" />

- **Developer:** Avast (Gen Digital)
- **Development Status:** Active
- **Released:** 2016
- **Platforms:** Windows, macOS, Android, iOS
- **Type:** Browser
- **Rendering Engine:** Blink

## Overview

Avast Secure Browser is a security-focused Chromium-based browser from Avast.

## Related Browsers

These security and privacy browsers are part of Gen Digital brands:

| Browser | Description |
| --- | --- |
| [`Avast Secure Browser`](/info/browser/name/avast) | The secure browser from Avast. |
| [`AVG Secure Browser`](/info/browser/name/avg) | The secure browser from AVG. |
| [`Avira Secure Browser`](/info/browser/name/avira) | The secure browser from Avira. |
| [`Norton Private Browser`](/info/browser/name/norton) | The private browser from Norton. |

## User-Agent Examples

##### Windows

```sh
Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/72.0.3626.121 Safari/537.36 Avast/72.0.1174.122
```

## Client Hints Examples

```sh
Sec-CH-UA: "Avast Secure Browser";v="131", "Chromium";v="131", "Not_A Brand";v="24"
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/72.0.3626.121 Safari/537.36 Avast/72.0.1174.122';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Avast Secure Browser", version: "72.0.1174.122", major: "72"}

console.log(browser.is(BrowserName.AVAST));
// true
```
