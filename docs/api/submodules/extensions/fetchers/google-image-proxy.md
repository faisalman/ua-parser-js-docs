<sup>*[`Extensions Submodule`](../overview.md) > [`Fetchers`](../fetchers.md) > `GoogleImageProxy`*</sup>

# GoogleImageProxy

- **Developer:** Google
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Mozilla/5.0 (Windows NT 5.1; rv:11.0) Gecko Firefox/11.0 (via ggpht.com GoogleImageProxy)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Mozilla/5.0 (Windows NT 5.1; rv:11.0) Gecko Firefox/11.0 (via ggpht.com GoogleImageProxy)').getBrowser();

console.log(browser);
// {name: "GoogleImageProxy", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.GOOGLE_IMAGEPROXY));
// true
```

## References

- [GoogleImageProxy🡥](https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers)
