---
title: Dillo
description: "Dillo is a minimalist, fast browser from The Dillo Project for Linux, BSD and macOS, and UAParser.js detects it."
---

<sup>*[`Browser Names`](/info/browser/name) > `Dillo`*</sup>


<img src="/images/browsers/dillo.png" alt="Dillo logo" width="256" height="256" />

- **Developer:** The Dillo Project
- **Development Status:** Active
- **Released:** 1999
- **Platforms:** Linux, BSD, macOS
- **Type:** Browser
- **Rendering Engine:** Dillo

## Overview

Dillo is a small, lightweight graphical web browser.

## User-Agent Examples

```sh
Dillo/2.2
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Dillo/2.2';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Dillo", version: "2.2", major: "2"}

console.log(browser.is(BrowserName.DILLO));
// true
```
