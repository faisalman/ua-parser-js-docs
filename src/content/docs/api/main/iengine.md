---
title: IEngine
description: "Describes the IEngine interface returned by getEngine(), with the browser engine name and version properties."
---

<sup>*[`API Reference`](/api/main/overview) > [`Interfaces`](/api/main/interfaces) > `IEngine`*</sup>


```js
{
    name: "",
    version: ""
}
```

## Properties

### `name?: string`

The name of the rendering engine.

:::tip
See the [list of browser engines](/info/engine/name).
:::

### `version?: string`

The detected engine version, determined dynamically from the user-agent string.

## Inherited methods

[`is()`](/api/main/idata/is), [`toString()`](/api/main/idata/to-string), [`withClientHints()`](/api/main/idata/with-client-hints), and [`withFeatureCheck()`](/api/main/idata/with-feature-check) are inherited from [`IData`](/api/main/idata/overview).
