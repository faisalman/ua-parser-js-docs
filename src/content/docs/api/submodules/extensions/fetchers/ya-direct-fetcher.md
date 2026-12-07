---
title: YaDirectFetcher
description: "Detect YaDirectFetcher, Yandex's fetcher bot used for Yandex Direct advertising, with example user-agent strings and UAParser.js code."
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `YaDirectFetcher`*</sup>


- **Developer:** Yandex
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Mozilla/5.0 (compatible; YaDirectFetcher/1.0; Dyatel; +http://yandex.com/bots)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Mozilla/5.0 (compatible; YaDirectFetcher/1.0; Dyatel; +http://yandex.com/bots)').getBrowser();

console.log(browser);
// {name: "YaDirectFetcher", version: "1.0", major: "1", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.YANDEX_DIRECTFETCHER));
// true
```

## References

- [Yandex robots🡥](https://yandex.com/bots)
