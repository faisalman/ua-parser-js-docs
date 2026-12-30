---
title: AVG Secure Browser
description: "AVG Secure Browser is a Blink-based privacy browser from AVG Technologies (Gen Digital) for Windows, macOS and Android; UAParser.js detects it."
---

<sup>*[`Browser Names`](/info/browser/name) > `AVG Secure Browser`*</sup>


<img src="/images/browsers/avg.png" alt="AVG Secure Browser logo" width="256" height="256" />

- **Developer:** AVG Technologies (Gen Digital)
- **Development Status:** Active
- **Platforms:** Windows, macOS, Android
- **Type:** Browser
- **Rendering Engine:** Blink

## Overview

AVG Secure Browser is a security-focused Chromium-based browser from AVG.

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
Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/72.0.3626.121 Safari/537.36 AVG/72.0.719.123
```

## Client Hints Examples

```sh
Sec-CH-UA: "AVG Secure Browser";v="123", "Not:A-Brand";v="8", "Chromium";v="123"
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/72.0.3626.121 Safari/537.36 AVG/72.0.719.123';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "AVG Secure Browser", version: "72.0.719.123", major: "72"}

console.log(browser.is(BrowserName.AVG));
// true
```
