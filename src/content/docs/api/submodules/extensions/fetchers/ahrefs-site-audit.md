---
title: AhrefsSiteAudit
description: Detect AhrefsSiteAudit, Ahrefs' site audit bot that fetches pages on demand, as a fetcher browser type in the UAParser.js Extensions submodule.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `AhrefsSiteAudit`*</sup>


- **Developer:** Ahrefs
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.5359.128 Mobile Safari/537.36 (compatible; AhrefsSiteAudit/6.1; +http://ahrefs.com/robot/site-audit)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.5359.128 Mobile Safari/537.36 (compatible; AhrefsSiteAudit/6.1; +http://ahrefs.com/robot/site-audit)').getBrowser();

console.log(browser);
// {name: "AhrefsSiteAudit", version: "6.1", major: "6", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.AHREFS_SITEAUDIT));
// true
```

## References

- [AhrefsSiteAudit🡥](https://ahrefs.com/robot/site-audit)
