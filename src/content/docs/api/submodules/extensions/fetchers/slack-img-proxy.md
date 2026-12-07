---
title: Slack-ImgProxy
description: Detect Slack-ImgProxy, Slack's image proxy fetcher that loads remote images shown in messages, as a fetcher browser type in UAParser.js extensions.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Fetchers`](/api/submodules/extensions/fetchers) > `Slack-ImgProxy`*</sup>


- **Developer:** Slack
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Slack-ImgProxy 0.19 (+https://api.slack.com/robots)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Slack-ImgProxy 0.19 (+https://api.slack.com/robots)').getBrowser();

console.log(browser);
// {name: "Slack-ImgProxy", version: "0.19", major: "0", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.SLACK_IMGPROXY));
// true
```

## References

- [Slack robots🡥](https://api.slack.com/robots)
