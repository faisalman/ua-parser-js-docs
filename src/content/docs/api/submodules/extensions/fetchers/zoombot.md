---
title: Zoombot
description: "Identify Zoombot, the Zoom crawler detected as a fetcher by UAParser.js extensions, with an example user-agent string and code sample."
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `Zoombot`*</sup>


- **Developer:** Zoom
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Mozilla/5.0 (compatible; Zoombot/1.0; +https://zoom.us; crawler@domain.com)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Mozilla/5.0 (compatible; Zoombot/1.0; +https://zoom.us; crawler@domain.com)').getBrowser();

console.log(browser);
// {name: "Zoombot", version: "1.0", major: "1", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.ZOOM_BOT));
// true
```
