---
title: List of Detected Device Types
description: "Table of device.type values UAParser.js reports, including console, embedded, mobile, smarttv, tablet, wearable, and xr, with examples."
---

<sup>*`Device Types`*</sup>


| `device.type` | Description | Examples  |
|-|-|-|
| [`console`](/info/device/type/console) | Gaming consoles or similar dedicated gaming devices. | `Sony PlayStation`, `Microsoft Xbox` |
| [`embedded`](/info/device/type/embedded) | Devices integrated into other systems like smart home appliances, car head units, or dedicated kiosk machines. | `Amazon Echo Dot`, `Tesla` |
| [`mobile`](/info/device/type/mobile) | Mobile phones / smartphones designed for portable use. | `Apple iPhone`, `Samsung Galaxy`  |
| [`smarttv`](/info/device/type/smarttv) | Smart TVs or similar devices. | `LG Smart TV`, `Samsung Smart TV` |
| [`tablet`](/info/device/type/tablet) | Portable touchscreen devices larger than smartphones but smaller than laptops. | `Apple iPad`, `Samsung Galaxy Tab` |
| [`wearable`](/info/device/type/wearable) | Devices worn on the body, such as smartwatches or fitness trackers. | `Pebble`, `Apple Watch` |
| [`xr`](/info/device/type/xr) | Extended reality (XR) devices, encompassing virtual reality (VR) and augmented reality (AR) headsets. | `Google Glass`, `Oculus Quest` |


:::caution
If you wish to detect **desktop** devices, you must handle the logic yourself, since the info isn't directly available from user-agent string (read more about this issue [here🡥](https://github.com/faisalman/ua-parser-js/issues/182)).
:::

:::tip
Use the [`DeviceType`](/api/submodules/enums/device-type) enum from the `enums` submodule to reference device types in code.
:::
