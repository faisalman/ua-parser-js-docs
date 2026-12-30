---
title: Chrome
description: "Chrome is Google's web browser for desktop and ChromeOS, using WebKit before version 28 and Blink since; UAParser.js detects it."
---

<sup>*[`Browser Names`](/info/browser/name) > `Chrome`*</sup>


<img src="/images/browsers/chrome.png" alt="Chrome logo" width="256" height="256" />

- **Developer:** Google
- **Development Status:** Active
- **Released:** 2008
- **Platforms:** Windows, macOS, Linux, ChromeOS
- **Type:** Browser
- **Rendering Engine:** WebKit (before version 28), Blink (since version 28)

## Overview

Google Chrome is a cross-platform web browser developed by Google.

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

##### Windows

```sh
Mozilla/5.0 (Windows NT 6.2) AppleWebKit/536.6 (KHTML, like Gecko) Chrome/20.0.1090.0 Safari/536.6
Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Safari/537.36
```

##### macOS

```sh
Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/100.0.4758.102 Safari/537.36
Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Safari/537.36
```

##### Linux

```sh
Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/111.0.0.0 Safari/537.36
```

##### ChromeOS

```sh
Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/111.0.0.0 Safari/537.36
```

## Client Hints Examples

```sh
Sec-CH-UA: "Google Chrome";v="111", "Not(A:Brand";v="8", "Chromium";v="111"
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (Windows NT 6.2) AppleWebKit/536.6 (KHTML, like Gecko) Chrome/20.0.1090.0 Safari/536.6';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Chrome", version: "20.0.1090.0", major: "20"}

console.log(browser.is(BrowserName.CHROME));
// true
```
