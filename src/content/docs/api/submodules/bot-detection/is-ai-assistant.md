---
title: "isAIAssistant(ua: string | IResult): boolean"
description: "Checks whether a user-agent is an AI assistant that browses or acts on behalf of a user, with a table of recognized operators and agents."
---

<sup>*[`Bot-Detection Submodule`](/api/submodules/bot-detection/overview) > `isAIAssistant()`*</sup>


Check whether user-agent is an AI assistant (an AI bot that browses or acts for a user).

| **Operator**  | **User-Agent**   |
| ------------- | -------------- |
| Amazon        | `NovaAct` |
| Anthropic     | `Claude-User` |
| Cohere        | `Cohere-AI` |
| DuckDuckGo    | `DuckAssistBot` |
| Google        | `Gemini-Deep-Research` |
| Mistral AI    | `MistralAI-User` |
| OpenAI        | `ChatGPT-User` |
| Perplexity    | `Perplexity-User` |

:::tip
See list of all possible values for `Fetchers` (including non-AI assistants) [here](/api/submodules/extensions/fetchers).
:::

## Code Example


```js title="example.js"
import { UAParser } from 'ua-parser-js';
import { isAIAssistant } from 'ua-parser-js/bot-detection';

const gpt_bot = 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.0; +https://openai.com/gptbot)';
const gpt_user = 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot';

// string
console.log(isAIAssistant(gpt_bot)); // false
console.log(isAIAssistant(gpt_user)); // true

// IResult
const result = UAParser(gpt_user);
console.log(isAIAssistant(result)); // true
```