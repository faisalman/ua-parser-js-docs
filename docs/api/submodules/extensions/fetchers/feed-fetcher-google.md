<sup>*[`Extensions Submodule`](../overview.md) > [`Fetchers`](../fetchers.md) > `FeedFetcher-Google`*</sup>

# FeedFetcher-Google

- **Developer:** Google
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
FeedFetcher-Google; (+http://www.google.com/feedfetcher.html)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('FeedFetcher-Google; (+http://www.google.com/feedfetcher.html)').getBrowser();

console.log(browser);
// {name: "FeedFetcher-Google", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.GOOGLE_FEEDFETCHER));
// true
```

## References

- [FeedFetcher-Google🡥](https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers)
