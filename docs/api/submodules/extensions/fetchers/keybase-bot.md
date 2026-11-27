<sup>*[`Extensions Submodule`](../overview.md) > [`Fetchers`](../fetchers.md) > `KeybaseBot`*</sup>

# KeybaseBot

- **Developer:** Keybase
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Mozilla/5.0 (compatible; KeybaseBot; +https://keybase.io)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Mozilla/5.0 (compatible; KeybaseBot; +https://keybase.io)').getBrowser();

console.log(browser);
// {name: "KeybaseBot", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.KEYBASE_BOT));
// true
```
