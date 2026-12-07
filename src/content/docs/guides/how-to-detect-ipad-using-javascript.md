---
description: Safari on iPad identifies itself as a Macintosh in the user-agent.
  Learn how to detect iPad in JavaScript using feature detection with
  UAParser.js.
head:
  - tag: meta
    attrs:
      property: og:image
      content: https://docs.uaparser.dev/images/detect-ipad.png
  - tag: meta
    attrs:
      property: og:image:width
      content: "1536"
  - tag: meta
    attrs:
      property: og:image:height
      content: "1024"
  - tag: meta
    attrs:
      property: og:image:alt
      content: "An iPad in a cardboard Mac costume, given away by a touch: UAParser.js
        reports Macintosh from the user-agent and can reveal iPad with
        withFeatureCheck()"
  - tag: meta
    attrs:
      name: twitter:card
      content: summary_large_image
  - tag: meta
    attrs:
      name: twitter:image
      content: https://docs.uaparser.dev/images/detect-ipad.png
title: How to Detect iPad using JavaScript
---

#### Reported OS on iPad Is No Longer Reliable

iPads used to have a very clear user-agent string that included the keyword `iPad`, for example:

- `Mozilla/5.0 (iPad; CPU iPhone OS 8_3 like Mac OS X) AppleWebKit/600.1.4 (KHTML, like Gecko) FxiOS/1.0 Mobile/12F69 Safari/600.1.4`

However, starting from iPadOS 13, Apple forces Safari to use desktop mode by default. This makes Safari on iPad started identifying itself as a desktop device (`Macintosh`) instead of `iPad`, like:

- `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Safari/605.1.15`

This makes user-agent detection not reliable when detecting iPad. 

![An iPad in a cardboard Mac costume, given away by a touch: UAParser.js reports Macintosh from the user-agent and can reveal iPad with withFeatureCheck()](/images/detect-ipad.webp)

## Detecting iPad with UAParser.js

As a workaround, you can use feature check method in UAParser.js which combines user-agent detection with iPad-specific browser feature detection.

#### User-Agent Detection Only

```js title="user-agent-detect.js"
import { UAParser } from 'ua-parser-js';

const parser = new UAParser();
const device = parser.getDevice();

if (device.is('iPad')) {
    console.log("Hi, looks like you're using an iPad!");
}
```

#### User-Agent Detection + Feature Detection

```js title="with-feature-detect.js"
import { UAParser } from 'ua-parser-js';

const parser = new UAParser();
const device = await parser.getDevice().withFeatureCheck();

if (device.is('iPad')) {
    console.log("Hi, looks like you're using an iPad");
}
```

## References

* [iPadOS brings breaking changes for developers🡥](https://docs.getupdraft.com/ios/ipados) *—Updraft Blog*
* [`withFeatureCheck()`](/api/main/idata/with-feature-check)