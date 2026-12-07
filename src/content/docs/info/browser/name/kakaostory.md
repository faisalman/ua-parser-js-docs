---
title: KakaoStory
description: "KakaoStory is Kakao's social app with an in-app browser on Android (Blink) and iOS (WebKit), detected by UAParser.js."
---

<sup>*[`Browser Names`](/info/browser/name) > `KakaoStory`*</sup>


<img src="/images/browsers/kakaostory.png" alt="KakaoStory logo" width="256" height="256" />

- **Developer:** Kakao
- **Development Status:** Active
- **Released:** 2012
- **Platforms:** Android, iOS
- **Type:** In-app Browser
- **Rendering Engine:** Blink (Android), WebKit (iOS)

## Overview

KakaoStory is a social networking app operated by Kakao.

## Related Browsers

| Browser | Description |
| --- | --- |
| [`KakaoTalk`](/info/browser/name/kakaotalk) | The in-app browser used by the KakaoTalk app. |
| [`KakaoStory`](/info/browser/name/kakaostory) | The in-app browser detected in the KakaoStory app. |
| [`Daum`](/info/browser/name/daum) | The in-app browser used by the Daum app. |

## User-Agent Examples

##### Android

```sh
Mozilla/5.0 (Linux; Android 12; SM-G988N Build/SP1A.210812.016; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/100.0.4896.79 Mobile Safari/537.36 KAKAOSTORY/6.8.3_21046
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (Linux; Android 12; SM-G988N Build/SP1A.210812.016; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/100.0.4896.79 Mobile Safari/537.36 KAKAOSTORY/6.8.3_21046';

console.log(parser.setUA(ua).getBrowser());
// {name: "KAKAOSTORY", version: "6.8.3_21046", major: "6", type: "inapp"}
```
