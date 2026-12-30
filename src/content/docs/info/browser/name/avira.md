---
title: Avira Secure Browser
description: "Avira Secure Browser is a Blink-based Windows browser from Avira (Gen Digital) focused on privacy, and UAParser.js detects it."
---

<sup>*[`Browser Names`](/info/browser/name) > `Avira Secure Browser`*</sup>


<img src="/images/browsers/avira.png" alt="Avira Secure Browser logo" width="256" height="256" />

- **Developer:** Avira (Gen Digital)
- **Development Status:** Active
- **Platforms:** Windows
- **Type:** Browser
- **Rendering Engine:** Blink

## Overview

Avira Secure Browser is a security-focused web browser from Avira.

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
Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Safari/537.36 Avira/129.0.0.0
```

## Client Hints Examples

```sh
Sec-CH-UA: "Chromium";v="124", "Avira Secure Browser";v="124", "Not-A.Brand";v="99"
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Safari/537.36 Avira/129.0.0.0';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Avira Secure Browser", version: "129.0.0.0", major: "129"}

console.log(browser.is(BrowserName.AVIRA));
// true
```
