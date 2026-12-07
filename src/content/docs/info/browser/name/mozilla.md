---
title: Mozilla
description: "Mozilla is the generic browser name for Mozilla-based user agents, including the early Mozilla Suite; UAParser.js detects it from the user-agent."
---

<sup>*[`Browser Names`](/info/browser/name) > `Mozilla`*</sup>


<img src="/images/browsers/mozilla.png" alt="Mozilla logo" width="256" height="256" />

- **Developer:** Mozilla
- **Development Status:** Continued as [SeaMonkey](/info/browser/name/seamonkey)
- **Released:** 1998
- **Platforms:** Windows, macOS, Linux, Unix
- **Type:** Browser
- **Rendering Engine:** Gecko

## Overview

Mozilla was an open-source internet application suite that included a web browser.

## Related Browsers

These pages cover the original Mozilla suite, its community continuation, and a Debian rebrand:

| Browser | Description |
| --- | --- |
| [`Mozilla`](/info/browser/name/mozilla) | The original Mozilla Application Suite. |
| [`SeaMonkey`](/info/browser/name/seamonkey) | The community continuation of the Mozilla Application Suite. |
| [`IceApe`](/info/browser/name/iceape) | Debian's rebranded version of SeaMonkey. |

## History

The Mozilla project began in 1998 when [Netscape](/info/browser/name/netscape) released its browser-suite source code. Mozilla 1.0 arrived in 2002, and in 2005 Mozilla stopped developing the suite itself. The community continued the project as [SeaMonkey](/info/browser/name/seamonkey).

## User-Agent Examples

##### Windows

```sh
Mozilla/2.02 [fr] (WinNT; I)
```

##### Solaris

```sh
Mozilla/5.0 (X11; U; SunOS sun4u; en-US; rv:1.7) Gecko/20070606
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'Mozilla/2.02 [fr] (WinNT; I)';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Mozilla", version: "2.02", major: "2"}

console.log(browser.is(BrowserName.MOZILLA));
// true
```
