<sup>*[`Extensions Submodule`](../overview.md) > [`Fetchers`](../fetchers.md) > `meta-externalfetcher`*</sup>

# meta-externalfetcher

- **Developer:** Meta
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
meta-externalfetcher/1.1 (+https://developers.facebook.com/docs/sharing/webmasters/crawler)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('meta-externalfetcher/1.1 (+https://developers.facebook.com/docs/sharing/webmasters/crawler)').getBrowser();

console.log(browser);
// {name: "meta-externalfetcher", version: "1.1", major: "1", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.META_EXTERNALFETCHER));
// true
```

## References

- [Meta web crawlers🡥](https://developers.facebook.com/docs/sharing/webmasters/web-crawlers)
