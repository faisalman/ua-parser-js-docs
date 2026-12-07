---
title: Extension enum
description: "Index of the Extension enums for browser names and device vendors added by extensions, such as CLI, Crawler, Email, Fetcher, InApp, and Vehicle."
---

<sup>*[`Enums Submodule`](/api/submodules/enums/overview) > `Extension enum`*</sup>


## List of Extension Enums

- [`Extension.BrowserName.CLI`](/api/submodules/enums/extension/cli)
- [`Extension.BrowserName.Crawler`](/api/submodules/enums/extension/crawler)
- [`Extension.BrowserName.Email`](/api/submodules/enums/extension/email)
- [`Extension.BrowserName.Fetcher`](/api/submodules/enums/extension/fetcher)
- [`Extension.BrowserName.InApp`](/api/submodules/enums/extension/inapp)
- [`Extension.BrowserName.Library`](/api/submodules/enums/extension/library)
- [`Extension.DeviceVendor.Vehicle`](/api/submodules/enums/extension/vehicle)

## Code Example

```js title="greet-chatgpt-user.js"
import { UAParser } from 'ua-parser-js';
import { Fetchers } from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const userAgent = "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot";
const { Fetcher } = Extension.BrowserName;
const { browser } = UAParser(userAgent, Fetchers);
if (browser.is(Fetcher.OPENAI_CHATGPT_USER)) {
    console.log('Hello, ChatGPT!');
}
```
