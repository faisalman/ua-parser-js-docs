---
title: ChatGPT
description: "ChatGPT is OpenAI's app with an in-app browser on Windows, macOS, Android and iOS, and UAParser.js detects it."
---

<sup>*[`Browser Names`](/info/browser/name) > `ChatGPT`*</sup>


<img src="/images/browsers/chatgpt.png" alt="ChatGPT logo" width="256" height="256" />

- **Developer:** OpenAI
- **Development Status:** Active
- **Released:** 2022
- **Platforms:** Windows, macOS, Android, iOS
- **Type:** In-app Browser
- **Rendering Engine:** Blink (Windows and Android), WebKit (macOS and iOS)

## Overview

ChatGPT is OpenAI's artificial intelligence assistant app with web browsing capabilities.

## Related Browsers

These browsing products are developed by OpenAI:

| Browser | Description |
| --- | --- |
| [`Atlas`](/info/browser/name/atlas) | OpenAI's web browser. |
| [`ChatGPT`](/info/browser/name/chatgpt) | OpenAI's assistant app with web browsing capability. |

## User-Agent Examples

##### iOS

```sh
ChatGPT/1.2024.348 (iOS 16.7.12; iPhone10,5; build 12643679358)
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'ChatGPT/1.2024.348 (iOS 16.7.12; iPhone10,5; build 12643679358)';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "ChatGPT", version: "1.2024.348", major: "1", type: "inapp"}

console.log(browser.is(BrowserName.CHATGPT));
// true
```
