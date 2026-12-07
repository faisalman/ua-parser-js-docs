---
title: YandexUserproxy
description: "Detect YandexUserproxy, a Yandex robot fetcher that requests pages on behalf of users, with its user-agent sample and UAParser.js example."
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `YandexUserproxy`*</sup>


- **Developer:** Yandex
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Mozilla/5.0 (compatible; YandexUserproxy; robot; +http://yandex.com/bots)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Mozilla/5.0 (compatible; YandexUserproxy; robot; +http://yandex.com/bots)').getBrowser();

console.log(browser);
// {name: "YandexUserproxy", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.YANDEX_USERPROXY));
// true
```

## References

- [Yandex robots🡥](https://yandex.com/bots)
