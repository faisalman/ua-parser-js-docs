<sup>*[`Extensions Submodule`](./overview.md) > `Fetchers`*</sup>

# `Fetchers`

Extends [`browser`](/info/browser/name) detection to include bots that retrieve content from <u>**specific**</u> URLs <u>**on demand**</u>

::: tip
Bots that <u>**automatically**</u> visit websites and <u>**collect data**</u> are categorized as [Crawlers](/api/submodules/extensions/crawlers) instead.
:::

| **Operator** | **User-Agent** |
| --- | --- |
| Ahrefs | [`AhrefsSiteAudit`](./fetchers/ahrefs-site-audit.md) |
| Amazon | [`Amzn-User`](./fetchers/amzn-user.md), [`NovaAct`](./fetchers/nova-act.md) |
| Anthropic | [`Claude-User`](./fetchers/claude-user.md) |
| Asana | [`Asana`](./fetchers/asana.md) |
| Better Uptime | [`Better Uptime Bot`](./fetchers/better-uptime-bot.md) |
| Bitly | [`bitlybot`](./fetchers/bitlybot.md) |
| Bluesky | [`Bluesky`](./fetchers/bluesky.md) |
| Buffer | [`BufferLinkPreviewBot`](./fetchers/buffer-link-preview-bot.md) |
| Cohere | [`Cohere-AI`](./fetchers/cohere-ai.md) |
| Discord | [`Discordbot`](./fetchers/discordbot.md) |
| DuckDuckGo | [`DuckAssistBot`](./fetchers/duck-assist-bot.md) |
| Feedly | [`Feedly`](./fetchers/feedly.md) |
| Flipboard | [`FlipboardProxy`](./fetchers/flipboard-proxy.md) |
| Google | [`FeedFetcher-Google`](./fetchers/feed-fetcher-google.md), [`Gemini-Deep-Research`](./fetchers/gemini-deep-research.md), [`Google-PageRenderer`](./fetchers/google-page-renderer.md), [`Google-Read-Aloud`](./fetchers/google-read-aloud.md), [`Google-Site-Verification`](./fetchers/google-site-verification.md), [`GoogleDocs`](./fetchers/google-docs.md), [`GoogleImageProxy`](./fetchers/google-image-proxy.md), [`GoogleProducer`](./fetchers/google-producer.md), [`Lighthouse`](./fetchers/lighthouse.md) |
| HubSpot | [`HubSpot Page Fetcher`](./fetchers/hubspot-page-fetcher.md) |
| Iframely | [`Iframely`](./fetchers/iframely.md) |
| Kakao | [`kakaotalk-scrap`](./fetchers/kakaotalk-scrap.md) |
| Keybase | [`KeybaseBot`](./fetchers/keybase-bot.md) |
| Meta | [`meta-externalfetcher`](./fetchers/meta-external-fetcher.md), [`WhatsApp`](./fetchers/whatsapp.md) |
| Microsoft | [`BingPreview`](./fetchers/bing-preview.md), [`MicrosoftPreview`](./fetchers/microsoft-preview.md), [`SkypeUriPreview`](./fetchers/skype-uri-preview.md) |
| Mistral AI | [`MistralAI-User`](./fetchers/mistral-ai-user.md) |
| NAVER | [`Blueno`](./fetchers/blueno.md) |
| Moz | [`rogerbot`](./fetchers/rogerbot.md) |
| OpenAI | [`ChatGPT-User`](./fetchers/chatgpt-user.md) |
| Perplexity | [`Perplexity-User`](./fetchers/perplexity-user.md) |
| Pinterest | [`Pinterestbot`](./fetchers/pinterestbot.md) |
| Semrush | [`SiteAuditBot`](./fetchers/site-audit-bot.md) |
| Slack | [`Slackbot`](./fetchers/slackbot.md), [`Slackbot-LinkExpanding`](./fetchers/slackbot-link-expanding.md), [`Slack-ImgProxy`](./fetchers/slack-img-proxy.md) |
| Snap | [`Snap URL Preview`](./fetchers/snap-url-preview.md) |
| Telegram | [`TelegramBot`](./fetchers/telegram-bot.md) |
| UptimeBot | [`UptimeBot`](./fetchers/uptime-bot.md) |
| UptimeRobot | [`UptimeRobot`](./fetchers/uptime-robot.md) |
| Vercel | [`Vercelbot`](./fetchers/vercelbot.md), [`vercel-favicon-bot`](./fetchers/vercel-favicon-bot.md), [`vercel-screenshot-bot`](./fetchers/vercel-screenshot-bot.md), [`vercelflags`](./fetchers/vercel-flags.md), [`verceltracing`](./fetchers/vercel-tracing.md) |
| VirusTotal | [`virustotal`](./fetchers/virustotal.md) |
| X | [`Twitterbot`](./fetchers/twitterbot.md) |
| Yandex | [`YaDirectFetcher`](./fetchers/ya-direct-fetcher.md), [`YandexCalendar`](./fetchers/yandex-calendar.md), [`YandexDirect`](./fetchers/yandex-direct.md), [`YandexDirectDyn`](./fetchers/yandex-direct-dyn.md), [`YandexForDomain`](./fetchers/yandex-for-domain.md), [`YandexPagechecker`](./fetchers/yandex-pagechecker.md), [`YandexSearchShop`](./fetchers/yandex-search-shop.md), [`YandexSitelinks`](./fetchers/yandex-sitelinks.md), [`YandexUserproxy`](./fetchers/yandex-userproxy.md) |
| Zoom | [`Zoombot`](./fetchers/zoombot.md) |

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