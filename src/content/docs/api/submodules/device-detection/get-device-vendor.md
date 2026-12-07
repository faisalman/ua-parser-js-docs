---
title: "getDeviceVendor(model: string): string | undefined"
description: "Guesses the device vendor from a model name such as SM-A605G or Redmi Note 8, returning the vendor string or undefined if unknown."
---

<sup>*[`Device-Detection Submodule`](/api/submodules/device-detection/overview) > `getDeviceVendor()`*</sup>


Guess for the device vendor based on its model name

## Code Example

```js title="example.js"
import { getDeviceVendor } from 'ua-parser-js/device-detection';

console.log(getDeviceVendor('SM-A605G'));       // Samsung
console.log(getDeviceVendor('Redmi Note 8'));   // Xiaomi
console.log(getDeviceVendor('Nexus 6P'));       // Huawei
console.log(getDeviceVendor('Quest 3'));        // Facebook
console.log(getDeviceVendor('AQUOS-TVX19B'));   // Sharp
```