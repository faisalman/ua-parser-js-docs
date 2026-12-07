---
title: verceltracing
description: Detect verceltracing, the Vercel fetcher used for tracing requests, as a fetcher browser type in the UAParser.js Extensions submodule.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `verceltracing`*</sup>


- **Developer:** Vercel
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
verceltracing
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('verceltracing').getBrowser();

console.log(browser);
// {name: "verceltracing", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.VERCEL_TRACING));
// true
```

## References

- [Vercel bot management🡥](https://vercel.com/docs/bot-management)
