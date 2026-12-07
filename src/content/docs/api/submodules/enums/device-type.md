---
title: DeviceType enum
description: "Lists all DeviceType enum constants, including MOBILE, TABLET, SMARTTV, CONSOLE, WEARABLE, EMBEDDED, and XR, for comparing device.type values."
---

<sup>*[`Enums Submodule`](/api/submodules/enums/overview) > `DeviceType enum`*</sup>


```csv
CONSOLE, EMBEDDED, MOBILE, SMARTTV, TABLET, WEARABLE, XR
```
:::note
See list of possible device type [here](/info/device/type).
:::

## Values

| Enum | Value |
|-|-|
| `DeviceType.CONSOLE` | `"console"` |
| `DeviceType.EMBEDDED` | `"embedded"` |
| `DeviceType.MOBILE` | `"mobile"` |
| `DeviceType.SMARTTV` | `"smarttv"` |
| `DeviceType.TABLET` | `"tablet"` |
| `DeviceType.WEARABLE` | `"wearable"` |
| `DeviceType.XR` | `"xr"` |

:::caution
`DeviceType.DESKTOP` is deprecated, see [here](/info/device/type) for more details.
:::

## Code Example

```js title="detect-tv.js"
import { UAParser } from 'ua-parser-js'; 
import { DeviceType } from 'ua-parser-js/enums';

if (UAParser().device.is(DeviceType.SMARTTV)) {
    console.log('Some big display here');
}
```