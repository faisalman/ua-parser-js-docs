---
description: Browsers report Windows 11 as Windows NT 10.0 in the user-agent.
  Learn how to detect Windows 11 in JavaScript using Client Hints with
  UAParser.js.
head:
  - tag: meta
    attrs:
      property: og:image
      content: https://docs.uaparser.dev/images/detect-windows-11.png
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
      content: "A Windows 11 laptop wearing a Windows 10 mask: UAParser.js reports
        Windows 10 from the user-agent and can reveal Windows 11 with
        withClientHints()"
  - tag: meta
    attrs:
      name: twitter:card
      content: summary_large_image
  - tag: meta
    attrs:
      name: twitter:image
      content: https://docs.uaparser.dev/images/detect-windows-11.png
title: How to Detect Windows 11
---

#### Reported Windows Version Is No Longer Reliable

Windows 11 cannot be reliably distinguished from Windows 10 using the user-agent string alone. Browsers on Windows 11 can still report the operating system as `Windows NT 10.0`:

:::caution[WHY?]
Since the rollout of [user-agent reduction](https://www.chromium.org/updates/ua-reduction/#token-reference), Chromium-based browsers report `Windows NT 10.0` for Windows 10 and later.
:::

![A Windows 11 laptop wearing a Windows 10 mask: UAParser.js reports Windows 10 from the user-agent and can reveal Windows 11 with withClientHints()](/images/detect-windows-11.webp)

## Detecting Windows 11 with UAParser.js

UAParser.js can use Client Hints to identify Windows 11 when the browser provides the platform version.

#### Browser-side Detection

Use `withClientHints()` to read the additional information from the browser:

```js title="browser.js"
import { UAParser } from 'ua-parser-js';

const uap = new UAParser();

// User-Agent only
console.log('Based on user-agent:', uap.getOS());
// { name: "Windows", version: "10" }

// User-Agent + Client Hints
uap.getOS().withClientHints().then(os => {
    console.log('Based on Client Hints:', os);
    // { name: "Windows", version: "11" }
});
```

#### Server-side Detection

On the server, request the platform version using `Accept-CH`, then pass the incoming headers to UAParser.js:

```js title="server.js"
import { createServer } from 'node:http';
import { UAParser } from 'ua-parser-js';

createServer((req, res) => {
    res.setHeader('Accept-CH', 'Sec-CH-UA-Platform, Sec-CH-UA-Platform-Version');
    const uap = new UAParser(req.headers);
    const os = uap.getOS().withClientHints();
    res.end(JSON.stringify(os, null, ' '));
}).listen(1337, '127.0.0.1');

console.log('Server running at http://127.0.0.1:1337/');
```

The browser may send the requested hint on a subsequent request. Until it is available, the result falls back to the user-agent and may report Windows 11 as Windows 10.

:::caution[LIMITATION]
Client Hints require a secure context, such as HTTPS or localhost, and only supported by Chromium-based browsers such as Chrome and Edge. Firefox and Safari do not support User-Agent Client Hints, so the reported version may remain `Windows 10`.
:::

## References

- [`withClientHints()`](/api/main/idata/with-client-hints)
- [Detect Windows 11 and CPU architecture using User-Agent Client Hints🡥](https://learn.microsoft.com/en-us/microsoft-edge/web-platform/how-to-detect-win11) *—Microsoft*