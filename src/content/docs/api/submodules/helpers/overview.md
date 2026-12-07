---
title: Helpers Submodule
description: "Overview of the ua-parser-js/helpers submodule, which offers the isFrozenUA() utility and lists methods deprecated since v2.0.7."
---

<sup>*`Helpers Submodule`*</sup>


Import from `'ua-parser-js/helpers'`

## List of Built-in Methods:

- [`isFrozenUA(ua: string): boolean`](/api/submodules/helpers/is-frozen-ua)

Check whether user-agent string match with [reduced/frozen user-agent pattern](https://www.chromium.org/updates/ua-reduction/)

:::caution[Deprecated Methods (since v2.0.7):]
- `getDeviceVendor()`, `isAppleSilicon()`

    Moved to [`device-detection`](/api/submodules/device-detection/overview) submodule.

- `isAIBot()`, `isBot()`

    Moved to [`bot-detection`](/api/submodules/bot-detection/overview) submodule.

- `isChromeFamily()`, `isElectron()`, `isFromEU()`, `isStandalonePWA()`

    Moved to [`browser-detection`](/api/submodules/browser-detection/overview) submodule.

:::

## Code Example

```js
import { isFrozenUA } from 'ua-parser-js/helpers';

const regularMobileUA = "Mozilla/5.0 (Linux; Android 9; SM-A205U) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/93.0.1234.56 Mobile Safari/537.36";
const freezedMobileUA = "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/93.0.0.0 Mobile Safari/537.36";

console.log(isFrozenUA(regularMobileUA));
// false

console.log(isFrozenUA(freezedMobileUA));
// true
```