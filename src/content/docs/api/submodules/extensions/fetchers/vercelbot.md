---
title: Vercelbot
description: Detect Vercelbot, Vercel's general-purpose fetcher that requests pages for its platform, as a fetcher browser type in UAParser.js extensions.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `Vercelbot`*</sup>


- **Developer:** Vercel
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Vercelbot (+https://vercel.com)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Vercelbot (+https://vercel.com)').getBrowser();

console.log(browser);
// {name: "Vercelbot", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.VERCEL_BOT));
// true
```

## References

- [Vercel bot management🡥](https://vercel.com/docs/bot-management)
