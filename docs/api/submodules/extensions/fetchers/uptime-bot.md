<sup>*[`Extensions Submodule`](../overview.md) > [`Fetchers`](../fetchers.md) > `UptimeBot`*</sup>

# UptimeBot

- **Developer:** UptimeBot
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
UptimeBot/1.0 EU-1 (+https://uptime.bot/hello)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('UptimeBot/1.0 EU-1 (+https://uptime.bot/hello)').getBrowser();

console.log(browser);
// {name: "UptimeBot", version: "1.0", major: "1", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.UPTIMEBOT));
// true
```

## References

- [About UptimeBot🡥](https://uptime.bot/hello)
