---
title: YandexSitelinks
description: "Recognize YandexSitelinks, the Yandex fetcher that retrieves pages for search result sitelinks, using UAParser.js extensions and a sample UA."
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `YandexSitelinks`*</sup>


- **Developer:** Yandex
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Mozilla/5.0 (compatible; YandexSitelinks; Dyatel; +http://yandex.com/bots)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Mozilla/5.0 (compatible; YandexSitelinks; Dyatel; +http://yandex.com/bots)').getBrowser();

console.log(browser);
// {name: "YandexSitelinks", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.YANDEX_SITELINKS));
// true
```

## References

- [Yandex robots🡥](https://yandex.com/bots)
