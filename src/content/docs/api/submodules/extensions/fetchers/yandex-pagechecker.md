---
title: YandexPagechecker
description: "Identify YandexPagechecker, the Yandex fetcher that checks web page availability and content, with a user-agent example for UAParser.js."
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `YandexPagechecker`*</sup>


- **Developer:** Yandex
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Mozilla/5.0 (compatible; YandexPagechecker/1.0; +http://yandex.com/bots)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Mozilla/5.0 (compatible; YandexPagechecker/1.0; +http://yandex.com/bots)').getBrowser();

console.log(browser);
// {name: "YandexPagechecker", version: "1.0", major: "1", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.YANDEX_PAGECHECKER));
// true
```

## References

- [Yandex robots🡥](https://yandex.com/bots)
