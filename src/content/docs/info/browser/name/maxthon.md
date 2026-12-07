---
title: Maxthon
description: "Maxthon is a cross-platform web browser originally from China that supports multiple rendering engines; UAParser.js detects it from the user-agent."
---

<sup>*[`Browser Names`](/info/browser/name) > `Maxthon`*</sup>


<img src="/images/browsers/maxthon.png" alt="Maxthon logo" width="256" height="256" />

- **Developer:** Maxthon International
- **Development Status:** Active
- **Released:** 2002
- **Platforms:** Windows, macOS, Linux, Android, iOS
- **Type:** Browser
- **Rendering Engine:** Trident (compatibility mode), WebKit (older releases), Blink (newer releases)

## Overview

Maxthon is a cross-platform web browser developed by Maxthon International.

## User-Agent Examples

##### Windows

```sh
Mozilla/4.0 (compatible; MSIE 7.0; Windows NT 5.1; SV1; Maxthon; .NET CLR 1.1.4322)
Mozilla/4.0 (compatible; MSIE 6.0; Windows NT 5.2; MyIE2; .NET CLR 1.1.4322)
Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/61.0.3163.79 Safari/537.36 Maxthon/5.2.7.2000
```

##### Android

```sh
Mozilla/5.0 (Linux; Android 5.1.1; KFAUWI Build/LVY48F; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/100.0.4896.127 Safari/537.36 MxBrowser/4.3.5.2000
```

##### iOS

```sh
Mozilla/5.0 (iPad; CPU OS 13_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/10.0 Mobile/15E148 Safari/602.1 MXiOS/5.4.5.2
```

##### Linux

```sh
Mozilla/5.0 (X11; Linux i686; Ubuntu 14.04.3 LTS) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/33.0.1750.0 Maxthon/1.0.5.3 Safari/537.36
```

##### macOS

```sh
Mozilla/5.0 (Macintosh; Intel Mac OS X 10_12_6) AppleWebKit/604.5.6 (KHTML, like Gecko) Version/11.0.3 Safari/604.5.6 Maxthon/5.1.102
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/4.0 (compatible; MSIE 7.0; Windows NT 5.1; SV1; Maxthon; .NET CLR 1.1.4322)';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Maxthon"}

console.log(browser.is(BrowserName.MAXTHON));
// true
```
