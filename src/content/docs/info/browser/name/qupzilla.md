---
title: QupZilla
description: "QupZilla is a lightweight cross-platform Qt WebKit browser later renamed Falkon; UAParser.js detects it from the user-agent string."
---

<sup>*[`Browser Names`](/info/browser/name) > `QupZilla`*</sup>


<img src="/images/browsers/qupzilla.png" alt="QupZilla logo" width="256" height="256" />

- **Developer:** The QupZilla Project
- **Development Status:** Renamed to [Falkon](/info/browser/name/falkon)
- **Released:** 2010
- **Platforms:** Windows, macOS, Linux, BSD, OS/2, Haiku
- **Type:** Browser
- **Rendering Engine:** WebKit (before version 2), Blink (since version 2)

## Overview

QupZilla was a Qt-based web browser that was renamed Falkon.

## Related Browsers

These browser projects are connected through KDE:

| Browser | Description |
| --- | --- |
| [`QupZilla`](/info/browser/name/qupzilla) | Falkon's original name. |
| [`Falkon`](/info/browser/name/falkon) | The KDE browser that replaced QupZilla. |
| [`Konqueror`](/info/browser/name/konqueror) | KDE's web browser and file manager. |
| [`Rekonq`](/info/browser/name/rekonq) | A discontinued browser developed for KDE. |

## History

QupZilla was renamed [Falkon](/info/browser/name/falkon) when the project moved to KDE. Older releases still use `QupZilla/` in their user agents.

## User-Agent Examples

##### Linux

```sh
Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/538.1 (KHTML, like Gecko) QupZilla/1.8.9 Safari/538.1
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/538.1 (KHTML, like Gecko) QupZilla/1.8.9 Safari/538.1';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "QupZilla", version: "1.8.9", major: "1"}

console.log(browser.is(BrowserName.QUPZILLA));
// true
```
