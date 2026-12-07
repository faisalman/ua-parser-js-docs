---
title: Asana
description: Detect Asana's website metadata retriever, which fetches link details for tasks, as a fetcher browser type in the UAParser.js Extensions submodule.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `Asana`*</sup>


- **Developer:** Asana
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Asana/1.4.0 WebsiteMetadataRetriever
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Asana/1.4.0 WebsiteMetadataRetriever').getBrowser();

console.log(browser);
// {name: "Asana", version: "1.4.0", major: "1", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.ASANA));
// true
```
