---
title: MistralAI-User
description: Detect MistralAI-User, Mistral AI's fetcher that retrieves web pages when users ask its assistant, as a fetcher type in UAParser.js extensions.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `MistralAI-User`*</sup>


- **Developer:** Mistral AI
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; MistralAI-User/1.0; +https://docs.mistral.ai/robots)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; MistralAI-User/1.0; +https://docs.mistral.ai/robots)').getBrowser();

console.log(browser);
// {name: "MistralAI-User", version: "1.0", major: "1", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.MISTRALAI_USER));
// true
```

## References

- [Mistral AI crawlers🡥](https://docs.mistral.ai/robots/)
