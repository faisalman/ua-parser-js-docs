---
title: Konqueror
description: "Konqueror is KDE's web browser and file manager for Linux and BSD, using KHTML, WebKit or Blink; UAParser.js detects it."
---

<sup>*[`Browser Names`](/info/browser/name) > `Konqueror`*</sup>


<img src="/images/browsers/konqueror.png" alt="Konqueror logo" width="256" height="256" />

- **Developer:** KDE
- **Development Status:** Active
- **Released:** 2000
- **Platforms:** Linux, BSD
- **Type:** Browser
- **Rendering Engine:** KHTML (original), WebKit (optional), Blink (QtWebEngine)

## Overview

Konqueror is KDE's web browser and file manager.

## Related Browsers

These browser projects are connected through KDE:

| Browser | Description |
| --- | --- |
| [`QupZilla`](/info/browser/name/qupzilla) | Falkon's original name. |
| [`Falkon`](/info/browser/name/falkon) | The KDE browser that replaced QupZilla. |
| [`Konqueror`](/info/browser/name/konqueror) | KDE's web browser and file manager. |
| [`Rekonq`](/info/browser/name/rekonq) | A discontinued browser developed for KDE. |

## User-Agent Examples

##### Linux

```sh
Mozilla/5.0 (X11; Linux i686) AppleWebKit/534.34 (KHTML, like Gecko) konqueror/5.0.97 Safari/534.34
Mozilla/5.0 (compatible; Konqueror/3.5; Linux; X11; x86_64) KHTML/3.5.6 (like Gecko) (Kubuntu)
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (X11; Linux i686) AppleWebKit/534.34 (KHTML, like Gecko) konqueror/5.0.97 Safari/534.34';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Konqueror", version: "5.0.97", major: "5"}

console.log(browser.is(BrowserName.KONQUEROR));
// true
```
