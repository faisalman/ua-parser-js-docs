---
title: library
description: "The library browser type covers software libraries that fetch web content inside larger applications, with user-agent examples."
---

<sup>*[`Browser Types`](/info/browser/type) > `library`*</sup>


Software components or libraries used within larger applications to fetch or interact with web content.

:::tip
See the full list of detected values in the [`Libraries`](/api/submodules/extensions/libraries) extension.
:::

## User-Agent Examples

```sh
# axios
axios/1.7.2

# python-requests
python-requests/2.32

# Scrapy
Scrapy/1.5.0 (+https://scrapy.org)

# Node.js
Node.js/22

# okhttp
okhttp/3.2.0

# Apache-HttpClient
Apache-HttpClient/4.5.14 (Java/17.0.12)
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { Libraries } from 'ua-parser-js/extensions';
import { BrowserType } from 'ua-parser-js/enums';

const ua = 'axios/1.7.2';
const parser = new UAParser(ua, Libraries);
const browser = parser.getBrowser();

console.log(browser);
// {name: "axios", version: "1.7.2", major: "1", type: "library"}

console.log(browser.is(BrowserType.LIBRARY));
// true
```
