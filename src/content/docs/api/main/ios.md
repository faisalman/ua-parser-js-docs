---
title: IOS
description: "Describes the IOS interface returned by getOS(), with the operating system name and version properties."
---

<sup>*[`API Reference`](/api/main/overview) > [`Interfaces`](/api/main/interfaces) > `IOS`*</sup>


```js
{
    name: "",
    version: ""
}
```

## Properties

### `name?: string`

The name of the detected operating system.

:::tip
See the [list of operating systems](/info/os/name).
:::

### `version?: string`

The detected operating-system version, determined dynamically from the user-agent string.

## Inherited methods

[`is()`](/api/main/idata/is), [`toString()`](/api/main/idata/to-string), [`withClientHints()`](/api/main/idata/with-client-hints), and [`withFeatureCheck()`](/api/main/idata/with-feature-check) are inherited from [`IData`](/api/main/idata/overview).
