---
title: Chrome WebView
description: "Chrome WebView is Google's Blink-based Android component that lets apps render web content, and UAParser.js detects it."
---

<sup>*[`Browser Names`](/info/browser/name) > `Chrome WebView`*</sup>


<img src="/images/browsers/chrome-webview.png" alt="Chrome WebView logo" width="256" height="256" />

- **Developer:** Google
- **Development Status:** Active
- **Released:** 2013
- **Platforms:** Android
- **Type:** Browser
- **Rendering Engine:** Blink

## Overview

Chrome WebView is Android's Chromium-based component for displaying web content inside apps.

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

## History

Android changed WebView to a [Chromium](/info/browser/name/chromium)-based implementation in Android 4.4. This affected the component used inside apps, not the standalone [Chrome Mobile](/info/browser/name/mobile-chrome) browser.

## User-Agent Examples

##### Android

```sh
Mozilla/5.0 (Linux; Android 5.1.1; Nexus 5 Build/LMY48B; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/43.0.2357.65 Mobile Safari/537.36
```

## Client Hints Examples

```sh
Sec-CH-UA: "Android WebView";v="123", "Not:A-Brand";v="8", "Chromium";v="123"
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (Linux; Android 5.1.1; Nexus 5 Build/LMY48B; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/43.0.2357.65 Mobile Safari/537.36';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Chrome WebView", version: "43.0.2357.65", major: "43", type: "inapp"}

console.log(browser.is(BrowserName.CHROME_WEBVIEW));
// true
```
