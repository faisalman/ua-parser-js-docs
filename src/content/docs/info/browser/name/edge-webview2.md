---
title: Edge WebView2
description: "Edge WebView2 is Microsoft's Blink-based control for embedding web content in Windows and Android apps; UAParser.js detects it."
---

<sup>*[`Browser Names`](/info/browser/name) > `Edge WebView2`*</sup>


<img src="/images/browsers/edge-webview2.png" alt="Edge WebView2 logo" width="256" height="256" />

- **Developer:** Microsoft
- **Development Status:** Active
- **Released:** 2019
- **Platforms:** Windows, Android
- **Type:** Browser
- **Rendering Engine:** Blink

## Overview

Edge WebView2 is Microsoft's embedded web control powered by the Chromium-based Edge runtime.

## Related Browsers

UAParser.js separates Microsoft's legacy, current, mobile, and embedded browser identities:

| Browser | Description |
| --- | --- |
| [`IE`](/info/browser/name/ie) | Microsoft's legacy browser, replaced by Edge. |
| [`IE Mobile`](/info/browser/name/iemobile) | The former mobile version of Internet Explorer. |
| [`Edge`](/info/browser/name/edge) | Microsoft's browser that replaced Internet Explorer. |
| [`Edge WebView`](/info/browser/name/edge-webview) | The embedded web control from the legacy Edge platform. |
| [`Edge WebView2`](/info/browser/name/edge-webview2) | The modern web control powered by the Edge Chromium runtime. |

## User-Agent Examples

##### Android

```sh
Mozilla/5.0 (Linux; Android 11; SM-G991B Build/RP1A.200720.012; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/91.0.4472.120 Mobile Safari/537.36 EdgW/1.0
```

## Client Hints Examples

```sh
Sec-CH-UA: " Not;A Brand";v="99", "Microsoft Edge";v="103", "Chromium";v="103", "Microsoft Edge WebView2";v="104"
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (Linux; Android 11; SM-G991B Build/RP1A.200720.012; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/91.0.4472.120 Mobile Safari/537.36 EdgW/1.0';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Edge WebView2", version: "91.0.4472.120", major: "91", type: "inapp"}

console.log(browser.is(BrowserName.EDGE_WEBVIEW2));
// true
```
