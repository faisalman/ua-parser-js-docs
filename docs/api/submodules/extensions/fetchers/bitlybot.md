<sup>*[`Extensions Submodule`](../overview.md) > [`Fetchers`](../fetchers.md) > `bitlybot`*</sup>

# bitlybot

- **Developer:** Bitly
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
bitlybot/3.0 (+http://bit.ly/)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('bitlybot/3.0 (+http://bit.ly/)').getBrowser();

console.log(browser);
// {name: "bitlybot", version: "3.0", major: "3", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.BITLY_BOT));
// true
```
