<sup>*[`Extensions Submodule`](../overview.md) > [`Fetchers`](../fetchers.md) > `kakaotalk-scrap`*</sup>

# kakaotalk-scrap

- **Developer:** Kakao
- **BrowserType:** [`fetcher`](/info/browser/type/fetcher)

## User-Agent Examples

```sh
facebookexternalhit/1.1; kakaotalk-scrap/1.0; +https://devtalk.kakao.com/t/scrap/33984
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Fetchers }  from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const fetcherParser = new UAParser(Fetchers);
const browser = fetcherParser.setUA('facebookexternalhit/1.1; kakaotalk-scrap/1.0; +https://devtalk.kakao.com/t/scrap/33984').getBrowser();

console.log(browser);
// {name: "kakaotalk-scrap", version: "1.0", major: "1", type: "fetcher"}

// Compare using the built-in enum
const { Fetcher } = Extension.BrowserName;
console.log(browser.is(Fetcher.KAKAOTALK_SCRAP));
// true
```

## References

- [KakaoTalk Scrap (Preview)🡥](https://devtalk.kakao.com/t/scrap/33984)
