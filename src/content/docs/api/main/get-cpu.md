---
title: "getCPU(): ICPU"
description: "Returns the detected CPU architecture of the parsed user-agent as an ICPU object."
---

<sup>*[`UAParser`](/api/main/overview) > `getCPU()`*</sup>


Returns the CPU `architecture` as an [`ICPU`](/api/main/icpu) object.

## Code Example

```js
const powerpc = 'Mozilla/4.0 (compatible; MSIE 5.17; Mac_PowerPC Mac OS; en)'
const parser = new UAParser(powerpc);

console.log(parser.getCPU());
// { architecture : "ppc" }
```