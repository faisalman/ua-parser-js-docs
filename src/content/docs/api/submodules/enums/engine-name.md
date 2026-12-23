---
title: EngineName enum
description: "Lists all EngineName enum constants, such as BLINK, GECKO, WEBKIT, and TRIDENT, for comparing against the detected engine.name value."
---

<sup>*[`Enums Submodule`](/api/submodules/enums/overview) > `EngineName enum`*</sup>


```csv
AMAYA, ARKWEB, BLINK, DILLO, EDGEHTML, FLOW, GECKO, GOANNA, ICAB, KHTML, 
LIBWEB, LIGHTPANDA, LINKS, LYNX, NETFRONT, NETSURF, PRESTO, SERVO, TASMAN, TRIDENT, 
W3M, WEBKIT
```
:::note
See list of possible engine name [here](/info/engine/name).
:::

## Values

| Enum | Value |
|-|-|
| `EngineName.AMAYA` | `"Amaya"` |
| `EngineName.ARKWEB` | `"ArkWeb"` |
| `EngineName.BLINK` | `"Blink"` |
| `EngineName.DILLO` | `"Dillo"` |
| `EngineName.EDGEHTML` | `"EdgeHTML"` |
| `EngineName.FLOW` | `"Flow"` |
| `EngineName.GECKO` | `"Gecko"` |
| `EngineName.GOANNA` | `"Goanna"` |
| `EngineName.ICAB` | `"iCab"` |
| `EngineName.KHTML` | `"KHTML"` |
| `EngineName.LIBWEB` | `"LibWeb"` |
| `EngineName.LIGHTPANDA` | `"Lightpanda"` |
| `EngineName.LINKS` | `"Links"` |
| `EngineName.LYNX` | `"Lynx"` |
| `EngineName.NETFRONT` | `"NetFront"` |
| `EngineName.NETSURF` | `"NetSurf"` |
| `EngineName.PRESTO` | `"Presto"` |
| `EngineName.SERVO` | `"Servo"` |
| `EngineName.TASMAN` | `"Tasman"` |
| `EngineName.TRIDENT` | `"Trident"` |
| `EngineName.W3M` | `"w3m"` |
| `EngineName.WEBKIT` | `"WebKit"` |

## Code Example

```js title="text-based-browser.js"
import { UAParser } from 'ua-parser-js'; 
import { EngineName } from 'ua-parser-js/enums';

if (UAParser().engine.is(EngineName.LYNX)) {
    console.log('Here some text for you');
}
```