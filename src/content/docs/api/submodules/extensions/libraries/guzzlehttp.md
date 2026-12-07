---
title: Guzzle
description: "Identify Guzzle, the PHP HTTP client for web service requests, via its GuzzleHttp user-agent, with UAParser.js library detection code."
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Libraries`](/api/submodules/extensions/libraries) > `Guzzle`*</sup>


- **Developer:** Guzzle
- **BrowserType:** [`library`](/info/browser/type/library)

Guzzle is a PHP HTTP client for sending requests and integrating with web services.

## User-Agent Examples

```sh
GuzzleHttp/6.5.5 curl/7.70.0 PHP/7.4.22
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Libraries } from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const libParser = new UAParser(Libraries);
const browser = libParser.setUA('GuzzleHttp/6.5.5 curl/7.70.0 PHP/7.4.22').getBrowser();

console.log(browser);
// {name: "GuzzleHttp", version: "6.5.5", major: "6", type: "library"}

// Compare using the built-in enum
const { Library } = Extension.BrowserName;
console.log(browser.is(Library.GUZZLEHTTP));
// true
```

## References

- [Guzzle🡥](https://docs.guzzlephp.org/)
