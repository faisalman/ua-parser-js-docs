---
title: List of Detected Browser Types
description: "Table of browser type values UAParser.js reports, including cli, crawler, email, fetcher, inapp, library, and mediaplayer, with examples."
---

<sup>*`Browser Types`*</sup>


| Value | Description | Examples |
|-|-|-|
| [`cli`](/info/browser/type/cli) | Command-line web browsers. | `cURL`, `Lynx` |
| [`crawler`](/info/browser/type/crawler)  | Bots that index websites. | `Googlebot` |
| [`email`](/info/browser/type/email) | Email client software. | `Microsoft Outlook`, `Thunderbird` |
| [`fetcher`](/info/browser/type/fetcher) | Bots that fetch URLs on-demand for previews or metadata. | `Twitterbot`, `ChatGPT-User`  |
| [`inapp`](/info/browser/type/inapp) | In-app webviews for browsing without leaving the app. | `Slack` |
| [`mediaplayer`](/info/browser/type/mediaplayer)  | Apps that access web content to play media. | `VLC`, `Windows Media Player` |
| [`library`](/info/browser/type/library) | Libraries used to fetch or interact with web content. | `Axios`, `Scrapy` |

:::tip
Use the [`BrowserType`](/api/submodules/enums/browser-type) enum from the `enums` submodule to reference browser types in code.
:::