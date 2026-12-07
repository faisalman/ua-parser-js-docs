---
title: SiteAuditBot
description: Detect SiteAuditBot, Semrush's site audit fetcher that checks pages for SEO issues, as a fetcher browser type in UAParser.js extensions.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `SiteAuditBot`*</sup>


- **Developer:** Semrush
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Mozilla/5.0 (compatible; SiteAuditBot/0.97; +http://www.semrush.com/bot.html)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Mozilla/5.0 (compatible; SiteAuditBot/0.97; +http://www.semrush.com/bot.html)').getBrowser();

console.log(browser);
// {name: "SiteAuditBot", version: "0.97", major: "0", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.SEMRUSH_SITEAUDITBOT));
// true
```

## References

- [SemrushBot🡥](https://www.semrush.com/bot/)
