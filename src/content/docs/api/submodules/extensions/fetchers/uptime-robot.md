---
title: UptimeRobot
description: Detect UptimeRobot, the website monitoring service's fetcher that pings sites to check uptime, as a fetcher browser type in UAParser.js extensions.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `UptimeRobot`*</sup>


- **Developer:** UptimeRobot
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Mozilla/5.0 (compatible; UptimeRobot/2.0; http://www.uptimerobot.com/)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Mozilla/5.0 (compatible; UptimeRobot/2.0; http://www.uptimerobot.com/)').getBrowser();

console.log(browser);
// {name: "UptimeRobot", version: "2.0", major: "2", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.UPTIMEROBOT));
// true
```

## References

- [UptimeRobot Bot Information🡥](https://radar.cloudflare.com/bots/directory/uptimerobot) *—Cloudflare Radar*
