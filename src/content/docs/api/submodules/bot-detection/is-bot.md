---
title: "isBot(ua: string | IResult): boolean"
description: "Checks whether a user-agent string or parsed result is a bot, meaning an automated program that performs tasks without human interaction."
---

<sup>*[`Bot-Detection Submodule`](/api/submodules/bot-detection/overview) > `isBot()`*</sup>


Check whether user-agent is a bot (an automated program that performs task without human interaction).

## Code Examples


```js title="example.js"
import { UAParser } from 'ua-parser-js';
import { isBot } from 'ua-parser-js/bot-detection';

const ahref = 'Mozilla/5.0 (compatible; AhrefsBot/7.0; +http://ahrefs.com/robot/)';
const firefox = 'Mozilla/5.0 (X11; Linux x86_64; rv:109.0) Gecko/20100101 Firefox/111.0';

// string
console.log(isBot(ahref)); // true
console.log(isBot(firefox)); // false

// IResult
const result = UAParser(ahref);
console.log(isBot(result)); // true
```

```js title="example-server.js"
import { isBot } from 'ua-parser-js/bot-detection';

console.log(isBot(req.headers['user-agent']));
```