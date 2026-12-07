---
title: "isStandalonePWA(): boolean"
description: "Client-side only method that checks whether the current PWA window runs in standalone mode rather than inside a regular browser tab."
---

<sup>*[`Browser-Detection Submodule`](/api/submodules/browser-detection/overview) > `isStandalonePWA()`*</sup>


:::caution
This method is only applicable in a client-side browser environment
:::

Check whether current PWA window is running in a standalone mode (not in browser)

## Code Example

```js title="example-client.js"
import { isStandalonePWA } from 'ua-parser-js/browser-detection';

if(isStandalonePWA()) {
    console.log("Smile! you're on candid camera ^_^");
} else {
    console.log("Please install our App first! Thx");
}
```