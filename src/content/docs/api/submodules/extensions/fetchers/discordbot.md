---
title: Discordbot
description: Detect Discordbot, Discord's link unfurling fetcher that builds embeds for shared URLs, as a fetcher browser type in UAParser.js extensions.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `Discordbot`*</sup>


- **Developer:** Discord
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Mozilla/5.0 (compatible; Discordbot/2.0; +https://discordapp.com)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Mozilla/5.0 (compatible; Discordbot/2.0; +https://discordapp.com)').getBrowser();

console.log(browser);
// {name: "Discordbot", version: "2.0", major: "2", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.DISCORD_BOT));
// true
```

## References

- [Discord Bot Information🡥](https://radar.cloudflare.com/bots/directory/discord-bot) *—Cloudflare Radar*
