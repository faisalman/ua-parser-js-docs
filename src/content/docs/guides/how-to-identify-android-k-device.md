---
description: Identify Android devices reported as Android 10; K by Chrome using
  Client Hints and UAParser.js to detect the actual device model and OS version
  when available.
head:
  - tag: meta
    attrs:
      property: og:image
      content: https://docs.uaparser.dev/images/detect-android-k.png
  - tag: meta
    attrs:
      property: og:image:width
      content: "1514"
  - tag: meta
    attrs:
      property: og:image:height
      content: "1039"
  - tag: meta
    attrs:
      property: og:image:alt
      content: "An Android phone labeled K: UAParser.js can use Client Hints to reveal
        the device model and Android version when available."
  - tag: meta
    attrs:
      name: twitter:card
      content: summary_large_image
  - tag: meta
    attrs:
      name: twitter:image
      content: https://docs.uaparser.dev/images/detect-android-k.png
title: How to Identify The Real Device of Android "K"
---

#### Reported Android Device Information Is No Longer Reliable

Since Chrome 110, Android user-agent strings report a fixed OS version and device model as part of [user-agent reduction](https://developers.google.com/privacy-sandbox/blog/user-agent-reduction-android-model-and-version). 

For example, a Pixel 7 running Android 13 may report:

```text
Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Mobile Safari/537.36
```

Here, `Android 10` is not necessarily the actual OS version, and `K` is a placeholder rather than the device model. The real version and model cannot be determined from this user-agent string alone.

![An Android phone labeled K: UAParser.js can use Client Hints to reveal the device model and Android version when available.](/images/detect-android-k.webp)

## Detecting the Real Android Version and Device with UAParser.js

UAParser.js can use Client Hints to identify the Android version and device model when the browser provides them.

#### Browser-side Detection

Use `withClientHints()` to read the additional information from the browser:

```js title="browser.js"
import { UAParser } from 'ua-parser-js';

async function detectDevice() {
    const uap = new UAParser();
    const { device, os } = uap.getResult();

    console.log('Based on User-Agent:', os, device);
    // { name: "Android", version: "10" }
    // { type: "mobile", model: "K", vendor: undefined }

    const result = await uap.getResult().withClientHints();
    console.log('Based on User-Agent + Client Hints:', result.os, result.device);
    // { name: "Android", version: "13.0.0" }
    // { type: "mobile", model: "Pixel 7", vendor: "Google" }
}

detectDevice();
```

These results are examples for a Pixel 7 running Android 13. Actual results depend on the browser and the Client Hints it provides.

#### Server-side Detection

On the server, request the device model and platform version using `Accept-CH`, then pass the incoming headers to UAParser.js:

```js title="server.js"
import { createServer } from 'node:http';
import { UAParser } from 'ua-parser-js';

createServer((req, res) => {
    res.setHeader('Accept-CH', 'Sec-CH-UA-Model, Sec-CH-UA-Platform, Sec-CH-UA-Platform-Version');
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', 'no-store');

    const result = UAParser(req.headers).withClientHints();
    res.end(JSON.stringify({ os: result.os, device: result.device }));
}).listen(1337, '127.0.0.1');

console.log('Server running at http://127.0.0.1:1337/');
```

The browser may send the requested hints on a subsequent request. If they are unavailable, the result may contain reduced values such as `Android 10` and `K`, or omit some details.

:::caution[LIMITATION]
Client Hints require a secure context, such as HTTPS or localhost, and are supported by Chromium-based browsers such as Chrome and Edge. Model and version details may still be unavailable, depending on the browser and its settings.
:::

## References

- [`withClientHints()`](/api/main/idata/with-client-hints)
- [The mysterious model K🡥](https://mobiforge.com/research-analysis/the-mysterious-model-k) *—mobiForge*
- [Prepare for Chrome's user‑agent reduction🡥](https://developers.google.com/privacy-sandbox/blog/user-agent-reduction-android-model-and-version) *—Google*