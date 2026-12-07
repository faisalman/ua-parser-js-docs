---
title: Google-Site-Verification
description: Detect Google-Site-Verification, the Google fetcher that confirms website ownership in Search Console, as a fetcher type in UAParser.js extensions.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `Google-Site-Verification`*</sup>


- **Developer:** Google
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Mozilla/5.0 (compatible; Google-Site-Verification/1.0)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Mozilla/5.0 (compatible; Google-Site-Verification/1.0)').getBrowser();

console.log(browser);
// {name: "Google-Site-Verification", version: "1.0", major: "1", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.GOOGLE_SITE_VERIFICATION));
// true
```

## References

- [Google crawlers🡥](https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers)
