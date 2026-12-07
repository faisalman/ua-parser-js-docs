---
title: vercel-favicon-bot
description: Detect vercel-favicon-bot, Vercel's fetcher that retrieves site favicons for its dashboard, as a fetcher browser type in UAParser.js extensions.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `vercel-favicon-bot`*</sup>


- **Developer:** Vercel
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
vercel-favicon-bot
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('vercel-favicon-bot').getBrowser();

console.log(browser);
// {name: "vercel-favicon-bot", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.VERCEL_FAVICON_BOT));
// true
```

## References

- [Vercel bot management🡥](https://vercel.com/docs/bot-management)
