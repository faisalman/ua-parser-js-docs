<sup>*[`Extensions Submodule`](../overview.md) > [`Fetchers`](../fetchers.md) > `vercelflags`*</sup>

# vercelflags

- **Developer:** Vercel
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
vercelflags
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('vercelflags').getBrowser();

console.log(browser);
// {name: "vercelflags", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.VERCEL_FLAGS));
// true
```

## References

- [Vercel bot management🡥](https://vercel.com/docs/bot-management)
