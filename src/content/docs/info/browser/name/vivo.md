---
title: Vivo Browser
description: "Vivo Browser is the default web browser on Vivo smartphones running Android; UAParser.js detects it from the user-agent string."
---

<sup>*[`Browser Names`](/info/browser/name) > `Vivo Browser`*</sup>


<img src="/images/browsers/vivo.png" alt="Vivo Browser logo" width="256" height="256" />

- **Developer:** vivo
- **Development Status:** Active
- **Platforms:** Android
- **Type:** Browser
- **Rendering Engine:** Blink

## Overview

Vivo Browser is a mobile web browser developed for Vivo devices.

## User-Agent Examples

##### Android

```sh
Mozilla/5.0 (Linux; Android 13; 23049RAD8C; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/87.0.4280.141 Mobile Safari/537.36 VivoBrowser/16.7.1.1
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/5.0 (Linux; Android 13; 23049RAD8C; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/87.0.4280.141 Mobile Safari/537.36 VivoBrowser/16.7.1.1';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Vivo Browser", version: "16.7.1.1", major: "16"}

console.log(browser.is(BrowserName.VIVO));
// true
```
