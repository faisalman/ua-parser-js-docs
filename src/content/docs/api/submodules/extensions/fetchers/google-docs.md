---
title: GoogleDocs
description: Detect GoogleDocs, the Google fetcher that retrieves external content for Docs and Sheets, as a fetcher browser type in UAParser.js extensions.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `GoogleDocs`*</sup>


- **Developer:** Google
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Mozilla/5.0 (compatible; GoogleDocs; apps-spreadsheets; +http://docs.google.com)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Mozilla/5.0 (compatible; GoogleDocs; apps-spreadsheets; +http://docs.google.com)').getBrowser();

console.log(browser);
// {name: "GoogleDocs", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.GOOGLE_DOCS));
// true
```
