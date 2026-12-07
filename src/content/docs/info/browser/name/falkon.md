---
title: Falkon
description: "Falkon is KDE's Blink-based web browser for Windows and Linux, and UAParser.js detects it from user-agents."
---

<sup>*[`Browser Names`](/info/browser/name) > `Falkon`*</sup>


<img src="/images/browsers/falkon.png" alt="Falkon logo" width="256" height="256" />

- **Developer:** KDE
- **Development Status:** Active
- **Released:** 2018
- **Platforms:** Windows, Linux
- **Type:** Browser
- **Rendering Engine:** Blink

## Overview

Falkon is a Qt-based web browser developed by the KDE project.

## Related Browsers

These browser projects are connected through KDE:

| Browser | Description |
| --- | --- |
| [`QupZilla`](/info/browser/name/qupzilla) | Falkon's original name. |
| [`Falkon`](/info/browser/name/falkon) | The KDE browser that replaced QupZilla. |
| [`Konqueror`](/info/browser/name/konqueror) | KDE's web browser and file manager. |
| [`Rekonq`](/info/browser/name/rekonq) | A discontinued browser developed for KDE. |

## History

Falkon is the new name for the Qt-based browser previously called [QupZilla](/info/browser/name/qupzilla). The name changed when the project moved to KDE.

## User-Agent Examples

##### Linux

```sh
Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Falkon/3.0.0 Chrome/61.0.3163.140 Safari/537.36
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Falkon/3.0.0 Chrome/61.0.3163.140 Safari/537.36';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Falkon", version: "3.0.0", major: "3"}

console.log(browser.is(BrowserName.FALKON));
// true
```
