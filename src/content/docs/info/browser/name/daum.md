---
title: Daum
description: "Daum is Kakao's Korean portal app with an in-app browser on Android (Blink) and iOS (WebKit), detected by UAParser.js."
---

<sup>*[`Browser Names`](/info/browser/name) > `Daum`*</sup>


<img src="/images/browsers/daum.png" alt="Daum logo" width="256" height="256" />

- **Developer:** Kakao
- **Development Status:** Active
- **Platforms:** Android, iOS
- **Type:** In-app Browser
- **Rendering Engine:** Blink (Android), WebKit (iOS)

## Overview

Daum is a South Korean web portal app operated by Kakao.

## Related Browsers

| Browser | Description |
| --- | --- |
| [`KakaoTalk`](/info/browser/name/kakaotalk) | The in-app browser used by the KakaoTalk app. |
| [`KakaoStory`](/info/browser/name/kakaostory) | The in-app browser detected in the KakaoStory app. |
| [`Daum`](/info/browser/name/daum) | The in-app browser used by the Daum app. |

## User-Agent Examples

##### Android

```sh
Mozilla/5.0 (Linux; Android 11; SM-G970N Build/RP1A.200720.012; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/83.0.4103.106 Mobile Safari/537.36 DaumApps/7.5.0 DaumDevice/mobile
```

##### iOS

```sh
Mozilla/5.0 (iPhone; CPU iPhone OS 18_1_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Safari/605.1.15 Mobile/15E148 DaumApps/7.5.1 DaumDevice/mobile
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (Linux; Android 11; SM-G970N Build/RP1A.200720.012; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/83.0.4103.106 Mobile Safari/537.36 DaumApps/7.5.0 DaumDevice/mobile';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Daum", version: "7.5.0", major: "7", type: "inapp"}

console.log(browser.is(BrowserName.DAUM));
// true
```
