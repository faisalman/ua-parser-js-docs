---
title: "withFeatureCheck<T>(): PromiseLike<T> | T"
description: "Client-side only method that checks extra browser features, such as navigator.isBrave, to improve detection accuracy beyond the user-agent string."
---

<sup>*[`UAParser`](/api/main/overview) > [`IData`](/api/main/idata/overview) > `withFeatureCheck()`*</sup>


:::caution
This method is only applicable in a client-side browser environment
:::

Checks extra browser features to improve detection accuracy beyond the user-agent string:

- browser : 
    - Brave (checks for `navigator.isBrave`)
- device  : 
    - iPad (checks for `navigator.standalone` & `navigator.maxTouchPoints`)

## Code Example

```js
// suppose this code runs on iPad
const withoutFeatureCheck = UAParser();
const withFeatureCheck = UAParser().withFeatureCheck();

console.log(withoutFeatureCheck.device); 
// { vendor : "Apple", model : "Macintosh", type : undefined }
console.log(withFeatureCheck.device);    
// { vendor : "Apple", model : "iPad", type : "tablet" }
```