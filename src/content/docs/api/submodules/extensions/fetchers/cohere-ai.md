---
title: Cohere-AI
description: Detect Cohere-AI, the fetcher from AI company Cohere that retrieves web content on demand, as a fetcher browser type in UAParser.js extensions.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `Cohere-AI`*</sup>


- **Developer:** Cohere
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Mozilla/5.0 (compatible; Cohere-AI/1.0; +https://cohere.com/)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Mozilla/5.0 (compatible; Cohere-AI/1.0; +https://cohere.com/)').getBrowser();

console.log(browser);
// {name: "Cohere-AI", version: "1.0", major: "1", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.COHERE_AI));
// true
```
