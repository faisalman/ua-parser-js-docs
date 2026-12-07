---
title: Twitterbot
description: Detect Twitterbot, X's fetcher that retrieves pages to build link cards in posts, as a fetcher browser type in the UAParser.js Extensions submodule.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `Twitterbot`*</sup>


- **Developer:** X
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Twitterbot/1.0
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Twitterbot/1.0').getBrowser();

console.log(browser);
// {name: "Twitterbot", version: "1.0", major: "1", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.X_TWITTERBOT));
// true
```

## References

- [X cards🡥](https://developer.x.com/en/docs/x-for-websites/cards/guides/getting-started)
