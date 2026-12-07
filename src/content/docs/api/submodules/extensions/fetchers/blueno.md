---
title: Blueno
description: Detect Blueno, NAVER's link scraping fetcher that identifies itself like facebookexternalhit, as a fetcher browser type in UAParser.js extensions.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `Blueno`*</sup>


- **Developer:** NAVER
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
facebookexternalhit/1.1 (compatible; Blueno/1.0; +http://naver.me/scrap)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('facebookexternalhit/1.1 (compatible; Blueno/1.0; +http://naver.me/scrap)').getBrowser();

console.log(browser);
// {name: "Blueno", version: "1.0", major: "1", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.NAVER_BLUENO));
// true
```
