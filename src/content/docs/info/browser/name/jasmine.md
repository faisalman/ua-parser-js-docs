---
title: Jasmine
description: "Jasmine is Samsung Electronics' browser for Samsung SHP smart TV platforms, and UAParser.js can detect it."
---

<sup>*[`Browser Names`](/info/browser/name) > `Jasmine`*</sup>


- **Developer:** Samsung Electronics (Samsung Group)
- **Platforms:** Samsung SHP
- **Type:** Browser

## Related Browsers

These browsers were developed for Samsung devices and platforms:

| Browser | Description |
| --- | --- |
| [`Jasmine`](/info/browser/name/jasmine) | Samsung's browser for older mobile devices. |
| [`Samsung Internet`](/info/browser/name/samsung-internet) | Samsung's current mobile browser. |
| [`Tizen Browser`](/info/browser/name/tizen) | The browser included with Tizen devices. |

## User-Agent Examples

```sh
SAMSUNG-S8000/S8000XXIF3 SHP/VPP/R5 Jasmine/1.0 Nextreaming SMM-MMS/1.2.0 profile/MIDP-2.1 configuration/CLDC-1.1
```

## Code Example

```js
import { UAParser } from 'ua-parser-js';
import { BrowserName } from 'ua-parser-js/enums';

const parser = new UAParser();
const ua = 'SAMSUNG-S8000/S8000XXIF3 SHP/VPP/R5 Jasmine/1.0 Nextreaming SMM-MMS/1.2.0 profile/MIDP-2.1 configuration/CLDC-1.1';

const browser = parser.setUA(ua).getBrowser();

console.log(browser);
// {name: "Jasmine", version: "1.0", major: "1"}

console.log(browser.is(BrowserName.JASMINE));
// true
```
