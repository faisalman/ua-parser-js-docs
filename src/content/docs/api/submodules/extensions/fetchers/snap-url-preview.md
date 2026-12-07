---
title: Snap URL Preview
description: Detect Snap URL Preview, Snapchat's fetcher service that generates link previews, as a fetcher browser type in the UAParser.js Extensions submodule.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `Snap URL Preview`*</sup>


- **Developer:** Snap
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Snap URL Preview Service; bot; snapchat; https://developers.snap.com/robots  
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Snap URL Preview Service; bot; snapchat; https://developers.snap.com/robots  ').getBrowser();

console.log(browser);
// {name: "Snap URL Preview", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.SNAP_URL_PREVIEW));
// true
```

## References

- [Snap crawlers🡥](https://developers.snap.com/robots)
