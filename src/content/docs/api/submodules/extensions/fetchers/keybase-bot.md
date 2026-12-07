---
title: KeybaseBot
description: Detect KeybaseBot, the Keybase fetcher that retrieves web pages to verify proofs and identities, as a fetcher browser type in UAParser.js extensions.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `KeybaseBot`*</sup>


- **Developer:** Keybase
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Mozilla/5.0 (compatible; KeybaseBot; +https://keybase.io)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Mozilla/5.0 (compatible; KeybaseBot; +https://keybase.io)').getBrowser();

console.log(browser);
// {name: "KeybaseBot", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.KEYBASE_BOT));
// true
```
