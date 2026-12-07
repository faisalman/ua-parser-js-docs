---
title: "isElectron(): boolean"
description: "Client-side only method that checks whether the current window is running inside Electron, returning true or false."
---

<sup>*[`Browser-Detection Submodule`](/api/submodules/browser-detection/overview) > `isElectron()`*</sup>


:::caution
This method is only applicable in a client-side browser environment
:::

Check whether current window is running inside Electron

## Code Example

```js title="example-client.js"
import { isElectron } from 'ua-parser-js/browser-detection';

if(isElectron()) {
    console.log("Smile! you're on an Electron-based browser ^_^");
}
```