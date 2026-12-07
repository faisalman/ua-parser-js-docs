---
title: Feedly
description: Detect Feedly, the feed reader's fetcher that retrieves subscribed feeds and reports subscriber counts, as a fetcher type in UAParser.js extensions.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `Feedly`*</sup>


- **Developer:** Feedly
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Feedly/1.0 (+http://www.feedly.com/fetcher.html; 1 subscribers; like FeedFetcher-Google)

FeedlyBot/1.0 (http://feedly.com)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Feedly/1.0 (+http://www.feedly.com/fetcher.html; 1 subscribers; like FeedFetcher-Google)').getBrowser();

console.log(browser);
// {name: "Feedly", version: "1.0", major: "1", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.FEEDLY));
// true
```

## References

- [Feedly Fetcher🡥](https://feedly.com/fetcher.html)
