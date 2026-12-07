---
title: Enums Submodule
description: "Overview of the ua-parser-js/enums submodule, listing the enums for browser, engine, OS, CPU, device, and extension values you can import."
---

<sup>*`Enums Submodule`*</sup>


Import these enums from `'ua-parser-js/enums'`

- [`BrowserName`](/api/submodules/enums/browser-name)
- [`BrowserType`](/api/submodules/enums/browser-type)
- [`CPUArch`](/api/submodules/enums/cpu-arch)
- [`DeviceType`](/api/submodules/enums/device-type)
- [`DeviceVendor`](/api/submodules/enums/device-vendor)
- [`EngineName`](/api/submodules/enums/engine-name)
- [`OSName`](/api/submodules/enums/os-name)
- [`Extension`](/api/submodules/enums/extension)

## Code Example

- Match for a specific `os.name`:

```js title="detect-rim.js"
import { UAParser } from 'ua-parser-js';
import { OSName } from 'ua-parser-js/enums';

const { os } = UAParser();
if (os.is(OSName.RIM_TABLET_OS)) {
    console.log('Are you for real?');
}
```

- Match for a specific `browser.type`:

```js title="detect-crawler.js"
import { UAParser } from 'ua-parser-js';
import { Crawlers } from 'ua-parser-js/extensions';
import { BrowserType } from 'ua-parser-js/enums';

const uaParser = new UAParser(Crawlers);
const typeofBrowser = uaParser
                        .setUA(req.headers['user-agent'])
                        .getBrowser()
                        .type;
if (typeofBrowser == BrowserType.CRAWLER) {
    console.log('Hi, hello there Spidey!');
}
```