---
title: YandexForDomain
description: "Detect YandexForDomain, a Yandex fetcher associated with the Yandex domain service, with user-agent samples and UAParser.js code example."
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `YandexForDomain`*</sup>


- **Developer:** Yandex
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Mozilla/5.0 (compatible; YandexForDomain/1.0; +http://yandex.com/bots)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Mozilla/5.0 (compatible; YandexForDomain/1.0; +http://yandex.com/bots)').getBrowser();

console.log(browser);
// {name: "YandexForDomain", version: "1.0", major: "1", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.YANDEX_FORDOMAIN));
// true
```

## References

- [Yandex robots🡥](https://yandex.com/bots)
