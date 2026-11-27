<sup>*[`Extensions Submodule`](../overview.md) > [`Fetchers`](../fetchers.md) > `DuckAssistBot`*</sup>

# DuckAssistBot

- **Developer:** DuckDuckGo
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
DuckAssistBot/1.2; (+http://duckduckgo.com/duckassistbot.html)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('DuckAssistBot/1.2; (+http://duckduckgo.com/duckassistbot.html)').getBrowser();

console.log(browser);
// {name: "DuckAssistBot", version: "1.2", major: "1", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.DUCKDUCKGO_ASSISTBOT));
// true
```

## References

- [DuckAssistBot🡥](https://duckduckgo.com/duckassistbot/)
