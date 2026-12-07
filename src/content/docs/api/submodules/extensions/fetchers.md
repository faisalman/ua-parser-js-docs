---
title: Fetchers
description: UAParser.js Fetchers extension adds browser detection for bots that retrieve content from specific URLs on demand, like link preview and AI user bots.
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > `Fetchers`*</sup>


Extends [`browser`](/info/browser/name) detection to include bots that retrieve content from <u>**specific**</u> URLs <u>**on demand**</u>

:::tip
Bots that <u>**automatically**</u> visit websites and <u>**collect data**</u> are categorized as [Crawlers](/api/submodules/extensions/crawlers) instead.
:::

| **Operator** | **User-Agent** |
| --- | --- |
| Ahrefs | [`AhrefsSiteAudit`](/api/submodules/extensions/fetchers/ahrefs-site-audit) |
| Amazon | [`Amzn-User`](/api/submodules/extensions/fetchers/amzn-user), [`NovaAct`](/api/submodules/extensions/fetchers/nova-act) |
| Anthropic | [`Claude-User`](/api/submodules/extensions/fetchers/claude-user) |
| Asana | [`Asana`](/api/submodules/extensions/fetchers/asana) |
| Better Uptime | [`Better Uptime Bot`](/api/submodules/extensions/fetchers/better-uptime-bot) |
| Bitly | [`bitlybot`](/api/submodules/extensions/fetchers/bitlybot) |
| Bluesky | [`Bluesky`](/api/submodules/extensions/fetchers/bluesky) |
| Buffer | [`BufferLinkPreviewBot`](/api/submodules/extensions/fetchers/buffer-link-preview-bot) |
| Cohere | [`Cohere-AI`](/api/submodules/extensions/fetchers/cohere-ai) |
| Discord | [`Discordbot`](/api/submodules/extensions/fetchers/discordbot) |
| DuckDuckGo | [`DuckAssistBot`](/api/submodules/extensions/fetchers/duck-assist-bot) |
| Feedly | [`Feedly`](/api/submodules/extensions/fetchers/feedly) |
| Flipboard | [`FlipboardProxy`](/api/submodules/extensions/fetchers/flipboard-proxy) |
| Google | [`FeedFetcher-Google`](/api/submodules/extensions/fetchers/feed-fetcher-google), [`Gemini-Deep-Research`](/api/submodules/extensions/fetchers/gemini-deep-research), [`Google-PageRenderer`](/api/submodules/extensions/fetchers/google-page-renderer), [`Google-Read-Aloud`](/api/submodules/extensions/fetchers/google-read-aloud), [`Google-Site-Verification`](/api/submodules/extensions/fetchers/google-site-verification), [`GoogleDocs`](/api/submodules/extensions/fetchers/google-docs), [`GoogleImageProxy`](/api/submodules/extensions/fetchers/google-image-proxy), [`GoogleProducer`](/api/submodules/extensions/fetchers/google-producer), [`Lighthouse`](/api/submodules/extensions/fetchers/lighthouse) |
| HubSpot | [`HubSpot Page Fetcher`](/api/submodules/extensions/fetchers/hubspot-page-fetcher) |
| Iframely | [`Iframely`](/api/submodules/extensions/fetchers/iframely) |
| Kakao | [`kakaotalk-scrap`](/api/submodules/extensions/fetchers/kakaotalk-scrap) |
| Keybase | [`KeybaseBot`](/api/submodules/extensions/fetchers/keybase-bot) |
| Meta | [`meta-externalfetcher`](/api/submodules/extensions/fetchers/meta-external-fetcher), [`WhatsApp`](/api/submodules/extensions/fetchers/whatsapp) |
| Microsoft | [`BingPreview`](/api/submodules/extensions/fetchers/bing-preview), [`MicrosoftPreview`](/api/submodules/extensions/fetchers/microsoft-preview), [`SkypeUriPreview`](/api/submodules/extensions/fetchers/skype-uri-preview) |
| Mistral AI | [`MistralAI-User`](/api/submodules/extensions/fetchers/mistral-ai-user) |
| NAVER | [`Blueno`](/api/submodules/extensions/fetchers/blueno) |
| Moz | [`rogerbot`](/api/submodules/extensions/fetchers/rogerbot) |
| OpenAI | [`ChatGPT-User`](/api/submodules/extensions/fetchers/chatgpt-user) |
| Perplexity | [`Perplexity-User`](/api/submodules/extensions/fetchers/perplexity-user) |
| Pinterest | [`Pinterestbot`](/api/submodules/extensions/fetchers/pinterestbot) |
| Semrush | [`SiteAuditBot`](/api/submodules/extensions/fetchers/site-audit-bot) |
| Slack | [`Slackbot`](/api/submodules/extensions/fetchers/slackbot), [`Slackbot-LinkExpanding`](/api/submodules/extensions/fetchers/slackbot-link-expanding), [`Slack-ImgProxy`](/api/submodules/extensions/fetchers/slack-img-proxy) |
| Snap | [`Snap URL Preview`](/api/submodules/extensions/fetchers/snap-url-preview) |
| Telegram | [`TelegramBot`](/api/submodules/extensions/fetchers/telegram-bot) |
| UptimeBot | [`UptimeBot`](/api/submodules/extensions/fetchers/uptime-bot) |
| UptimeRobot | [`UptimeRobot`](/api/submodules/extensions/fetchers/uptime-robot) |
| Vercel | [`Vercelbot`](/api/submodules/extensions/fetchers/vercelbot), [`vercel-favicon-bot`](/api/submodules/extensions/fetchers/vercel-favicon-bot), [`vercel-screenshot-bot`](/api/submodules/extensions/fetchers/vercel-screenshot-bot), [`vercelflags`](/api/submodules/extensions/fetchers/vercel-flags), [`verceltracing`](/api/submodules/extensions/fetchers/vercel-tracing) |
| VirusTotal | [`virustotal`](/api/submodules/extensions/fetchers/virustotal) |
| X | [`Twitterbot`](/api/submodules/extensions/fetchers/twitterbot) |
| Yandex | [`YaDirectFetcher`](/api/submodules/extensions/fetchers/ya-direct-fetcher), [`YandexCalendar`](/api/submodules/extensions/fetchers/yandex-calendar), [`YandexDirect`](/api/submodules/extensions/fetchers/yandex-direct), [`YandexDirectDyn`](/api/submodules/extensions/fetchers/yandex-direct-dyn), [`YandexForDomain`](/api/submodules/extensions/fetchers/yandex-for-domain), [`YandexPagechecker`](/api/submodules/extensions/fetchers/yandex-pagechecker), [`YandexSearchShop`](/api/submodules/extensions/fetchers/yandex-search-shop), [`YandexSitelinks`](/api/submodules/extensions/fetchers/yandex-sitelinks), [`YandexUserproxy`](/api/submodules/extensions/fetchers/yandex-userproxy) |
| Zoom | [`Zoombot`](/api/submodules/extensions/fetchers/zoombot) |

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { Fetchers } from 'ua-parser-js/extensions';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser
    .setUA('Mozilla/5.0 (Windows NT 6.1; WOW64) AppleWebKit/534+ (KHTML, like Gecko) BingPreview/1.0b')
    .getBrowser();

console.log(browser);
// {name: "BingPreview", version: "1.0b", major: "1", type: "fetcher"}
```