---
description: Safari on iOS 26 and later still reports iOS 18.6 in the
  user-agent. Learn how to detect the real iOS version in JavaScript with
  UAParser.js.
head:
  - tag: meta
    attrs:
      property: og:image
      content: https://docs.uaparser.dev/images/detect-ios-26.png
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
      content: "An iPhone running iOS 27 wearing an iOS 18.6 mask: the user-agent
        reports iOS 18.6 while UAParser.js reveals iOS 27.0"
  - tag: meta
    attrs:
      name: twitter:card
      content: summary_large_image
  - tag: meta
    attrs:
      name: twitter:image
      content: https://docs.uaparser.dev/images/detect-ios-26.png
title: How to Detect iOS ≥ 26
---

#### Reported iOS Version Is No Longer Reliable

iOS 26 and later cannot be reliably identified from the OS version in the user-agent string. Browsers on iOS 26 still report the operating system as `iPhone OS 18_6`:

:::caution[WHY?]
Starting with Safari 26, [WebKit freezes the OS version in the user-agent at `18.6`](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/#update-to-ua-string). Since every browser on iOS is built on WebKit, this applies to Chrome, Firefox, and other iOS browsers as well.
:::

#### User-Agent String Examples

For example, Safari on iOS 18.6 reports:

```text
Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.6 Mobile/15E148 Safari/604.1
```

While Safari on iOS 26 reports:

```text
Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1
```

Here, `iPhone OS 18_6` is not the actual OS version. Only the Safari version in `Version/26.0` reflects the newer release.

![An iPhone running iOS 27 wearing an iOS 18.6 mask: the user-agent reports iOS 18.6 while UAParser.js reveals iOS 27.0](/images/detect-ios-26.webp)

## Detecting the Real iOS Version with UAParser.js

Since version `2.0.6`, UAParser.js handles this automatically and reports the real iOS version, no additional setup required:

```js
import { UAParser } from 'ua-parser-js';

const ua = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1';
const os = UAParser(ua).os;

console.log(os);
// { name: "iOS", version: "26.0" }
```

## References

- [`getOS()`](/api/main/get-os)
- [WebKit Features in Safari 26.0: Update to UA String🡥](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/#update-to-ua-string) *—WebKit*
