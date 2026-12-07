---
title: TelegramBot
description: Detect TelegramBot, Telegram's link preview fetcher that identifies itself like TwitterBot, as a fetcher browser type in UAParser.js extensions.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `TelegramBot`*</sup>


- **Developer:** Telegram
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
TelegramBot (like TwitterBot)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('TelegramBot (like TwitterBot)').getBrowser();

console.log(browser);
// {name: "TelegramBot", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.TELEGRAM_BOT));
// true
```

## References

- [Telegram Bot Information🡥](https://radar.cloudflare.com/bots/directory/telegrambot) *—Cloudflare Radar*
