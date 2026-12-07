---
title: InApps
description: "UAParser.js InApps extension extends browser detection to apps that open websites in an internal webview, with the list of supported in-apps."
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > `InApps`*</sup>


Extends [`browser`](/info/browser/name) detection to include apps that open websites internally inside a webview.

## List of Detected InApps

| **In-App** |  |  |
| --- | --- | --- |
| [`Discord`](/api/submodules/extensions/inapps/discord) | [`Microsoft Teams`](/api/submodules/extensions/inapps/teams) | [`Slack`](/api/submodules/extensions/inapps/slack) |
| [`Evernote`](/api/submodules/extensions/inapps/evernote) | [`Notion`](/api/submodules/extensions/inapps/notion) | [`TikTok Lite`](/api/submodules/extensions/inapps/tiktok-lite) |
| [`Figma`](/api/submodules/extensions/inapps/figma) | [`Postman`](/api/submodules/extensions/inapps/postman) | [`VS Code`](/api/submodules/extensions/inapps/vs-code) |
| [`Flipboard`](/api/submodules/extensions/inapps/flipboard) | [`Rambox`](/api/submodules/extensions/inapps/rambox) | [`Yahoo! Japan`](/api/submodules/extensions/inapps/yahoo-japan) |
| [`Mattermost`](/api/submodules/extensions/inapps/mattermost) | [`Rocket.Chat`](/api/submodules/extensions/inapps/rocket-chat) |  |

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { InApps }   from 'ua-parser-js/extensions';

const appParser = new UAParser(InApps);

console.log(appParser.setUA('Slack/4.38.121').getBrowser());
// {name: "Slack", version: "4.38.121", major: "4", type:"inapp"}
```