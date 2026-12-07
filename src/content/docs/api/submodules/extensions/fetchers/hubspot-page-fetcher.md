---
title: HubSpot Page Fetcher
description: Detect HubSpot Page Fetcher, HubSpot's bot that retrieves page content for its platform, as a fetcher browser type in UAParser.js extensions.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `HubSpot Page Fetcher`*</sup>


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
