---
title: SkypeUriPreview
description: Detect SkypeUriPreview, Microsoft's Skype fetcher that generates previews for URLs shared in chats, as a fetcher type in UAParser.js extensions.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `SkypeUriPreview`*</sup>


- **Developer:** Microsoft
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Mozilla/5.0 (Windows NT 6.1; WOW64) SkypeUriPreview Preview/0.5 skype-url-preview@microsoft.com
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Mozilla/5.0 (Windows NT 6.1; WOW64) SkypeUriPreview Preview/0.5 skype-url-preview@microsoft.com').getBrowser();

console.log(browser);
// {name: "SkypeUriPreview", version: "0.5", major: "0", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.SKYPE_URIPREVIEW));
// true
```

## References

- [Skype Bot Information🡥](https://radar.cloudflare.com/bots/directory/skypeuripreview) *—Cloudflare Radar*
