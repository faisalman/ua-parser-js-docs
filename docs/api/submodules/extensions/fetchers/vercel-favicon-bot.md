<sup>*[`Extensions Submodule`](../overview.md) > [`Fetchers`](../fetchers.md) > `vercel-favicon-bot`*</sup>

# vercel-favicon-bot

- **Developer:** Vercel
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
vercel-favicon-bot
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('vercel-favicon-bot').getBrowser();

console.log(browser);
// {name: "vercel-favicon-bot", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.VERCEL_FAVICON_BOT));
// true
```

## References

- [Vercel bot management🡥](https://vercel.com/docs/bot-management)
