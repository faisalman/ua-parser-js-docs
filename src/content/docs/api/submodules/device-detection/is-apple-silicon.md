---
title: "isAppleSilicon(res: IResult | string): boolean"
description: "Checks whether a parsed result or user-agent string has Apple Silicon Mac device properties, returning true or false."
---

<sup>*[`Device-Detection Submodule`](/api/submodules/device-detection/overview) > `isAppleSilicon()`*</sup>


Check whether device has Apple Silicon Mac device properties.

## Code Example


```js title="example-client.js"
import { isAppleSilicon } from 'ua-parser-js/device-detection';

const uap = new UAParser();
const result = await uap.getResult().withClientHints();

if (isAppleSilicon(result)) {
    console.log('Hi Apple Silicon!');    
}
```

```js title="example-server.js"
import { isAppleSilicon } from 'ua-parser-js/device-detection';

const result = UAParser(req.headers);

if (isAppleSilicon(result)) {
    console.log('Hi Apple Silicon!');    
}
```
