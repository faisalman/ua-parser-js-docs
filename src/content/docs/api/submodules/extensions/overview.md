---
title: Extensions Submodule
description: "Overview of UAParser.js built-in extensions imported from 'ua-parser-js/extensions', listing available detection add-ons and how to write your own."
---

<sup>*`Extensions Submodule`*</sup>


Import these built-in extensions from `'ua-parser-js/extensions'`

:::tip

Follow [this guide](/intro/extending-regex#2-write-your-own-extension) if you want to write your own extension

:::

## List of Built-in Extensions:

- [`CLIs`](/api/submodules/extensions/clis)
- [`Crawlers`](/api/submodules/extensions/crawlers)
- [`ExtraDevices`](/api/submodules/extensions/extra-devices)
- [`Emails`](/api/submodules/extensions/emails)
- [`Fetchers`](/api/submodules/extensions/fetchers)
- [`InApps`](/api/submodules/extensions/inapps)
- [`Libraries`](/api/submodules/extensions/libraries)
- [`MediaPlayers`](/api/submodules/extensions/media-players)
- [`Vehicles`](/api/submodules/extensions/vehicles)

:::tip
`Bots` is a combination of `CLIs`, `Crawlers`, `Fetchers`, and `Libraries`, merged together while preserving the browser type.

```js
import { Bots } from 'ua-parser-js/extensions';
```
:::

## Code Example

```js
import { Crawlers, CLIs, Emails } from 'ua-parser-js/extensions';

const googleBot = 'Googlebot-Video/1.0';
const facebookBot = 'Mozilla/5.0 (compatible; FacebookBot/1.0; +https://developers.facebook.com/docs/sharing/webmasters/facebookbot/)';
const wget = 'Wget/1.21.1';

/*
    try extends parser with Emails extension
*/
const emailParser = new UAParser(Emails);
console.log(emailParser.setUA(thunderbird).getBrowser());
// {name: "Thunderbird", version: "78.13.0", major: "78", type: "email"});

/*
    try merging multiple extensions
*/
const botParser = new UAParser({ 
    browser : [...Crawlers.browser, ...CLIs.browser]
});
// or simply:
const botParser2 = new UAParser([Crawlers, CLIs]);

console.log(botParser.setUA(wget).getBrowser());
// {name: "Wget", version: "1.21.1", major: "1", type:"cli"});

console.log(botParser2.setUA(facebookBot).getBrowser());
// {name: "FacebookBot", version: "1.0", major: "1", type:"bot"});
```