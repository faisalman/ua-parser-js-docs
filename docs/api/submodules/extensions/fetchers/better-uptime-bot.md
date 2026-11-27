<sup>*[`Extensions Submodule`](../overview.md) > [`Fetchers`](../fetchers.md) > `Better Uptime Bot`*</sup>

# Better Uptime Bot

- **Developer:** Better Uptime
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Better Uptime Bot Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/74.0.3729.169 Safari/537.36
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Better Uptime Bot Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/74.0.3729.169 Safari/537.36').getBrowser();

console.log(browser);
// {name: "Better Uptime Bot", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.BETTER_UPTIME_BOT));
// true
```

## References

- [Better Uptime frequently asked questions🡥](https://betterstack.com/docs/uptime/frequently-asked-questions/)
