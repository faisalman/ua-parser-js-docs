<sup>*[`Extensions Submodule`](../overview.md) > [`Fetchers`](../fetchers.md) > `SiteAuditBot`*</sup>

# SiteAuditBot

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
