---
head:
  - tag: meta
    attrs:
      property: og:image
      content: https://docs.uaparser.dev/images/detect-ai-agents.png
  - tag: meta
    attrs:
      property: og:image:width
      content: "1536"
  - tag: meta
    attrs:
      property: og:image:height
      content: "1024"
  - tag: meta
    attrs:
      property: og:image:alt
      content: "The \"visitor\" who read your whole site in 2 seconds probably wasn't
        human: UAParser.js identifies browsers, other bots, AI crawlers, and AI
        assistants"
  - tag: meta
    attrs:
      name: twitter:card
      content: summary_large_image
  - tag: meta
    attrs:
      name: twitter:image
      content: https://docs.uaparser.dev/images/detect-ai-agents.png
title: How to Detect AI Agents
description: "Learn how to detect and track visits from AI crawlers, fetchers, and agents on your website using JavaScript and UAParser.js."
---

#### Not Every Visitor Is Human

Not every request to your website comes from a person using a browser. A growing share of traffic comes from automated clients, including AI agents. Some of them crawl your pages to collect data or build a search index, while others fetch a page on demand to answer a user's question inside an AI assistant.

#### User-Agent String Examples

Most of these clients identify themselves in the user-agent string, for example:

- `Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.0; +https://openai.com/gptbot)`
- `Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)`
- `Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)`

Each AI company uses its own naming, and new agents keep appearing, which makes maintaining your own list of patterns difficult.

![The "visitor" who read your whole site in 2 seconds probably wasn't human: UAParser.js identifies browsers, other bots, AI crawlers, and AI assistants](/images/detect-ai-agents.webp)

## Detecting AI Agents with UAParser.js

UAParser.js provides a bot-detection submodule that classifies these user-agents for you:

- [`isBot()`](/api/submodules/bot-detection/is-bot): checks whether the user-agent is a bot (an automated program that performs tasks without human interaction).
- [`isAICrawler()`](/api/submodules/bot-detection/is-ai-crawler): checks whether the user-agent is an AI crawler (an AI bot that browses websites by itself to collect data).
- [`isAIAssistant()`](/api/submodules/bot-detection/is-ai-assistant): checks whether the user-agent is an AI assistant (an AI bot that browses or acts for a user).

#### Detecting AI Agents on the Server

Combine the `Bots` extension with the bot-detection functions to classify each incoming request:

```js title="server.js"
import { UAParser } from 'ua-parser-js';
import { Bots } from 'ua-parser-js/extensions';
import { isAIAssistant, isAICrawler, isBot } from 'ua-parser-js/bot-detection';

const result = UAParser(Bots, req.headers);

if (isBot(result)) {
    if (isAICrawler(result)) {
        console.log('You are an AI Crawler Bot!');
    } else if (isAIAssistant(result)) {
        console.log('You are an AI Assistant Bot!');
    } else {
        console.log('You are a Bot!');
    }
} else {
    console.log('You might be a human or an unknown Bot!');
}
```

#### Comparing Different User-Agents

The same functions accept a user-agent string directly. Note that a regular bot such as `AhrefsBot` is detected as a bot, but not as an AI crawler:

```js title="compare.js"
import { isAIAssistant, isAICrawler, isBot } from 'ua-parser-js/bot-detection';

const ua_firefox = 'Mozilla/5.0 (X11; Linux x86_64; rv:109.0) Gecko/20100101 Firefox/111.0';
const ua_ahrefsBot = 'Mozilla/5.0 (compatible; AhrefsBot/7.0; +http://ahrefs.com/robot/)';
const ua_searchGPT = 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot';
const ua_userGPT = 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot';

console.log(isBot(ua_firefox)); // false

console.log(isBot(ua_ahrefsBot)); // true
console.log(isAICrawler(ua_ahrefsBot)); // false

console.log(isBot(ua_searchGPT)); // true
console.log(isAICrawler(ua_searchGPT)); // true
console.log(isAIAssistant(ua_searchGPT)); // false

console.log(isBot(ua_userGPT)); // true
console.log(isAICrawler(ua_userGPT)); // false
console.log(isAIAssistant(ua_userGPT)); // true
```

#### Getting the Bot Name and Type

To get the name and type of the crawler itself, use the `Crawlers` extension:

```js title="crawler-info.js"
import { UAParser } from 'ua-parser-js';
import { Crawlers } from 'ua-parser-js/extensions';

const ua = "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.0; +https://openai.com/gptbot)";
const crawlerParser = new UAParser(Crawlers);
const browser = crawlerParser.setUA(ua).getBrowser();

console.log(browser);  
// { name: 'GPTBot', type: 'crawler', version: '1.0', major: '1' }
```

## References

- [The rise of the AI crawler 🡥](https://vercel.com/blog/the-rise-of-the-ai-crawler) *—Vercel*
- [Bot-Detection Submodule](/api/submodules/bot-detection/overview)
- [Extensions Submodule](/api/submodules/extensions/overview)
- [isBot()](/api/submodules/bot-detection/is-bot)
- [isAIAssistant()](/api/submodules/bot-detection/is-ai-assistant)
- [isAICrawler()](/api/submodules/bot-detection/is-ai-crawler)