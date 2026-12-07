---
title: ICPU
description: "Describes the ICPU interface returned by getCPU(), which exposes the detected CPU architecture property."
---

<sup>*[`API Reference`](/api/main/overview) > [`Interfaces`](/api/main/interfaces) > `ICPU`*</sup>


```js
{
    architecture: ""
}
```

## Properties

### `architecture?: string`

The detected CPU architecture, such as `arm`, `amd64`, `ppc`, or `x86`.

:::tip
See the [list of CPU architectures](/info/cpu/arch).
:::

## Inherited methods

[`is()`](/api/main/idata/is), [`toString()`](/api/main/idata/to-string), [`withClientHints()`](/api/main/idata/with-client-hints), and [`withFeatureCheck()`](/api/main/idata/with-feature-check) are inherited from [`IData`](/api/main/idata/overview).
