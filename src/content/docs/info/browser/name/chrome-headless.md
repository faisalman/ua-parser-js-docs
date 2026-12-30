---
title: Chrome Headless
description: "Chrome Headless is Google's Blink-based headless Chrome mode for automation on Windows, macOS and Linux; UAParser.js detects it."
---

<sup>*[`Browser Names`](/info/browser/name) > `Chrome Headless`*</sup>


<img src="/images/browsers/chrome-headless.png" alt="Chrome Headless logo" width="256" height="256" />

- **Developer:** Google
- **Development Status:** Active
- **Released:** 2017
- **Platforms:** Windows, macOS, Linux
- **Type:** Headless Browser
- **Rendering Engine:** Blink

## Overview

Chrome Headless runs Google Chrome without a visible user interface for automation and testing.

## Related Browsers

UAParser.js detects these related browser products and projects separately:

| Browser | Description |
| --- | --- |
| [`Chrome`](/info/browser/name/chrome) | The standard desktop version of Chrome. |
| [`Chrome Mobile`](/info/browser/name/mobile-chrome) | Chrome's standalone browser for Android and iOS. |
| [`Chrome WebView`](/info/browser/name/chrome-webview) | A browser component for showing web content inside Android apps. |
| [`Chrome Headless`](/info/browser/name/chrome-headless) | Chrome without a graphical interface, commonly used for automation. |
| [`Chromium`](/info/browser/name/chromium) | The open-source browser project behind Chrome. |
| [`Android Browser`](/info/browser/name/android) | The stock browser included with early Android releases. |

## User-Agent Examples

##### macOS

```sh
Mozilla/5.0 (Macintosh; Intel Mac OS X 10_12_6) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/60.0.3112.113 Safari/537.36
```

##### Linux

```sh
Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome Safari/537.36
```

## Client Hints Examples

```sh
Sec-CH-UA: "Chromium";v="124", "HeadlessChrome";v="124", "Not-A.Brand";v="99"
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_12_6) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/60.0.3112.113 Safari/537.36';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Chrome Headless", version: "60.0.3112.113", major: "60"}

console.log(browser.is(BrowserName.CHROME_HEADLESS));
// true
```
