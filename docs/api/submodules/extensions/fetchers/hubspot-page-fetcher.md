<sup>*[`Extensions Submodule`](../overview.md) > [`Fetchers`](../fetchers.md) > `HubSpot Page Fetcher`*</sup>

# HubSpot Page Fetcher

- **Developer:** HubSpot
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
HubSpot Page Fetcher/1.0 http://www.hubspot.com/ web-crawlers@hubspot.com
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('HubSpot Page Fetcher/1.0 http://www.hubspot.com/ web-crawlers@hubspot.com').getBrowser();

console.log(browser);
// {name: "HubSpot Page Fetcher", version: "1.0", major: "1", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.HUBSPOT_PAGE_FETCHER));
// true
```

## References

- [HubSpot web crawlers🡥](https://knowledge.hubspot.com/reports/what-are-the-user-agent-strings-used-by-hubspot)
