---
title: DuckAssistBot
description: Detect DuckAssistBot, DuckDuckGo's AI assist fetcher that retrieves pages to answer queries, as a fetcher browser type in UAParser.js extensions.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `DuckAssistBot`*</sup>


- **Developer:** DuckDuckGo
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
DuckAssistBot/1.2; (+http://duckduckgo.com/duckassistbot.html)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('DuckAssistBot/1.2; (+http://duckduckgo.com/duckassistbot.html)').getBrowser();

console.log(browser);
// {name: "DuckAssistBot", version: "1.2", major: "1", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.DUCKDUCKGO_ASSISTBOT));
// true
```

## References

- [DuckAssistBot🡥](https://duckduckgo.com/duckassistbot/)
