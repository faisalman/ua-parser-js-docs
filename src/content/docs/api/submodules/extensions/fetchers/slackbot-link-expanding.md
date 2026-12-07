---
title: Slackbot-LinkExpanding
description: Detect Slackbot-LinkExpanding, Slack's fetcher that unfurls links posted in messages, as a fetcher browser type in UAParser.js extensions.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `Slackbot-LinkExpanding`*</sup>


- **Developer:** Slack
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Slackbot-LinkExpanding 1.0 (+https://api.slack.com/robots)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Slackbot-LinkExpanding 1.0 (+https://api.slack.com/robots)').getBrowser();

console.log(browser);
// {name: "Slackbot-LinkExpanding", version: "1.0", major: "1", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.SLACK_BOT_LINKEXPANDING));
// true
```

## References

- [Slack robots🡥](https://api.slack.com/robots)
