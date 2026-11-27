<sup>*[`Extensions Submodule`](../overview.md) > [`Fetchers`](../fetchers.md) > `GoogleProducer`*</sup>

# GoogleProducer

- **Developer:** Google
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
GoogleProducer; (+https://developers.google.com/search/docs/crawling-indexing/google-producer)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('GoogleProducer; (+https://developers.google.com/search/docs/crawling-indexing/google-producer)').getBrowser();

console.log(browser);
// {name: "GoogleProducer", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.GOOGLE_PRODUCER));
// true
```

## References

- [GoogleProducer🡥](https://developers.google.com/search/docs/crawling-indexing/google-producer)
