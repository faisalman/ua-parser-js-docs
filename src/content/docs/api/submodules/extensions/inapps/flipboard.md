---
title: Flipboard
description: "Detect the Flipboard in-app webview from Flipboard, Inc. on Android devices, with a sample user-agent and UAParser.js extensions code."
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`InApps`](/api/submodules/extensions/inapps) > `Flipboard`*</sup>


- **Developer:** Flipboard, Inc.
- **BrowserType:** [`inapp`](/info/browser/type/inapp)

## User-Agent Examples

```sh
Mozilla/5.0 (Linux; Android 8.0.0; SM-A720F Build/R16NW; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/70.0.3538.110 Mobile Safari/537.36 Flipboard/4.1.13/4342,4.1.13.4342
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { InApps }    from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const appParser = new UAParser(InApps);
const browser = appParser.setUA('Mozilla/5.0 (Linux; Android 8.0.0; SM-A720F Build/R16NW; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/70.0.3538.110 Mobile Safari/537.36 Flipboard/4.1.13/4342,4.1.13.4342').getBrowser();

console.log(browser);
// {name: "Flipboard", version: "4.1.13", type: "inapp"}

// Compare using the built-in enum
const { InApp } = Extension.BrowserName;
console.log(browser.is(InApp.FLIPBOARD));
// true
```

## References

- [Flipboard🡥](https://flipboard.com/)
