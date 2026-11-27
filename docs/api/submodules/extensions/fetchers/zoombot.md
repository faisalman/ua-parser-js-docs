<sup>*[`Extensions Submodule`](../overview.md) > [`Fetchers`](../fetchers.md) > `Zoombot`*</sup>

# Zoombot

- **Developer:** Zoom
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
Mozilla/5.0 (compatible; Zoombot/1.0; +https://zoom.us; crawler@domain.com)
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('Mozilla/5.0 (compatible; Zoombot/1.0; +https://zoom.us; crawler@domain.com)').getBrowser();

console.log(browser);
// {name: "Zoombot", version: "1.0", major: "1", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.ZOOM_BOT));
// true
```
