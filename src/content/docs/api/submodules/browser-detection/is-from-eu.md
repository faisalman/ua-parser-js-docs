---
title: "isFromEU(): boolean"
description: "Client-side only method that checks whether the current browser's timezone belongs to an EU country, returning true or false."
---

<sup>*[`Browser-Detection Submodule`](/api/submodules/browser-detection/overview) > `isFromEU()`*</sup>


:::caution
This method is only applicable in a client-side browser environment
:::

Check whether current browser timezone is from an EU country

## Code Example

```js title="example-client.js"
import { isFromEU } from 'ua-parser-js/browser-detection';

if(isFromEU()) {
    console.log('Hello EU user, please accept our cookies!');
}
```