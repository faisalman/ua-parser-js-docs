---
title: BufferLinkPreviewBot
description: Detect BufferLinkPreviewBot, Buffer's link preview fetcher used when composing social posts, as a fetcher browser type in UAParser.js extensions.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `BufferLinkPreviewBot`*</sup>


- **Developer:** Buffer
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
BufferLinkPreviewBot/1.0 (+https://scraper.buffer.com/about/bots/link-preview-bot)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('BufferLinkPreviewBot/1.0 (+https://scraper.buffer.com/about/bots/link-preview-bot)').getBrowser();

console.log(browser);
// {name: "BufferLinkPreviewBot", version: "1.0", major: "1", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.BUFFER_LINKPREVIEWBOT));
// true
```

## References

- [Buffer Link Preview Bot🡥](https://scraper.buffer.com/about/bots/link-preview-bot)
