---
title: vercel-screenshot-bot
description: Detect vercel-screenshot-bot, Vercel's fetcher that captures page screenshots for deployment previews, as a fetcher type in UAParser.js extensions.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `vercel-screenshot-bot`*</sup>


- **Developer:** Vercel
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
vercel-screenshot-bot
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('vercel-screenshot-bot').getBrowser();

console.log(browser);
// {name: "vercel-screenshot-bot", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.VERCEL_SCREENSHOT_BOT));
// true
```

## References

- [Vercel bot management🡥](https://vercel.com/docs/bot-management)
