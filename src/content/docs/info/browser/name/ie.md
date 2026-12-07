---
title: IE (Internet Explorer)
description: "Internet Explorer is Microsoft's legacy browser using Trident on Windows and Tasman on macOS, and UAParser.js detects it."
---

<sup>*[`Browser Names`](/info/browser/name) > `IE (Internet Explorer)`*</sup>


<img src="/images/browsers/ie.png" alt="IE (Internet Explorer) logo" width="256" height="256" />

- **Developer:** Microsoft
- **Development Status:** Replaced by [Edge](/info/browser/name/edge)
- **Released:** 1995
- **Platforms:** Windows, macOS
- **Type:** Browser
- **Rendering Engine:** Trident (Windows), Tasman (macOS)

## Overview

Internet Explorer was Microsoft's web browser for Windows.

## Related Browsers

UAParser.js separates Microsoft's legacy, current, mobile, and embedded browser identities:

| Browser | Description |
| --- | --- |
| [`IE`](/info/browser/name/ie) | Microsoft's legacy browser, replaced by Edge. |
| [`IE Mobile`](/info/browser/name/iemobile) | The former mobile version of Internet Explorer. |
| [`Edge`](/info/browser/name/edge) | Microsoft's browser that replaced Internet Explorer. |
| [`Edge WebView`](/info/browser/name/edge-webview) | The embedded web control from the legacy Edge platform. |
| [`Edge WebView2`](/info/browser/name/edge-webview2) | The modern web control powered by the Edge Chromium runtime. |

## History

Microsoft replaced Internet Explorer with [Edge](/info/browser/name/edge) as its main Windows browser, with IE 11 as the last major version.

## User-Agent Examples

##### Windows

```sh
Mozilla/5.0 (Windows NT 6.1; WOW64; APCPMS=^N201205020840572565478A37A6F9C41BD33F_9975^; Trident/7.0; SLCC2; .NET CLR 2.0.50727; .NET CLR 3.5.30729; .NET CLR 3.0.30729; Media Center PC 6.0; InfoPath.3; .NET4.0C; .NET4.0E; MARKANYEPS#25118; Zoom 3.6.0; rv:11.0) like Gecko
# IE 11 with IE token
Mozilla/5.0 (IE 11.0; Windows NT 6.3; WOW64; Trident/7.0; rv:11.0) like Gecko
# IE 11 without IE token
Mozilla/5.0 (Windows NT 6.3; Trident/7.0; rv 11.0) like Gecko
```

##### macOS

```sh
Mozilla/4.0 (compatible; MSIE 5.0b1; Mac_PowerPC)
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (Windows NT 6.1; WOW64; APCPMS=^N201205020840572565478A37A6F9C41BD33F_9975^; Trident/7.0; SLCC2; .NET CLR 2.0.50727; .NET CLR 3.5.30729; .NET CLR 3.0.30729; Media Center PC 6.0; InfoPath.3; .NET4.0C; .NET4.0E; MARKANYEPS#25118; Zoom 3.6.0; rv:11.0) like Gecko';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "IE", version: "11.0", major: "11"}

console.log(browser.is(BrowserName.IE));
// true
```
