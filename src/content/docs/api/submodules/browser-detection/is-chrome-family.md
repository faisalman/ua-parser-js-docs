---
title: "isChromeFamily(res: IResult | string): boolean"
description: "Checks whether a parsed result or user-agent string belongs to a Chrome-based browser that uses the Blink engine."
---

<sup>*[`Browser-Detection Submodule`](/api/submodules/browser-detection/overview) > `isChromeFamily()`*</sup>


Check whether browser is a Chrome-based browser (using [Blink engine](/info/engine/name.md))

## Code Example

```js title="example.js"
import { isChromeFamily } from 'ua-parser-js/browser-detection';

const edge = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36 Edg/119.0.2151.58';
const firefox = 'Mozilla/5.0 (X11; Linux x86_64; rv:109.0) Gecko/20100101 Firefox/111.0';

const result1 = UAParser(edge);
console.log(isChromeFamily(result1));
// true

const result2 = UAParser(firefox);
console.log(isChromeFamily(result2)); 
// false
```

Alternatively, with only user-agent data:

```js title="example-server.js"
import { isChromeFamily } from 'ua-parser-js/browser-detection';

console.log(isChromeFamily(req.headers['user-agent']));
```