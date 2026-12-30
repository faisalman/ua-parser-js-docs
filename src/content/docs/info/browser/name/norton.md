---
title: Norton Private Browser
description: "Norton Private Browser is a privacy-focused browser from Norton (Gen Digital) built on Chromium; UAParser.js detects it from the user-agent string."
---

<sup>*[`Browser Names`](/info/browser/name) > `Norton Private Browser`*</sup>


- **Developer:** Norton (Gen Digital)
- **Development Status:** Active
- **Released:** 2023
- **Platforms:** Windows, macOS
- **Type:** Browser
- **Rendering Engine:** Blink

## Overview

Norton Private Browser is a privacy and security-focused web browser from Norton.

## Related Browsers

These security and privacy browsers are part of Gen Digital brands:

| Browser | Description |
| --- | --- |
| [`Avast Secure Browser`](/info/browser/name/avast) | The secure browser from Avast. |
| [`AVG Secure Browser`](/info/browser/name/avg) | The secure browser from AVG. |
| [`Avira Secure Browser`](/info/browser/name/avira) | The secure browser from Avira. |
| [`Norton Private Browser`](/info/browser/name/norton) | The private browser from Norton. |

## User-Agent Examples

##### macOS

```sh
Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 Norton/130.0.0.0
```

## Client Hints Examples

```sh
Sec-CH-UA: "Chromium";v="124", "Norton Private Browser";v="124", "Not-A.Brand";v="99"
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 Norton/130.0.0.0';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Norton Private Browser", version: "130.0.0.0", major: "130"}

console.log(browser.is(BrowserName.NORTON));
// true
```
