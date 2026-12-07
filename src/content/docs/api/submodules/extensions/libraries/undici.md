---
title: Undici
description: "Detect undici, the Node.js HTTP client that powers its built-in Fetch API, with an example user-agent and UAParser.js library detection code."
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > [`Libraries`](/api/submodules/extensions/libraries) > `Undici`*</sup>


- **Developer:** Node.js
- **BrowserType:** [`library`](/info/browser/type/library)

undici is an HTTP client for Node.js that powers its built-in Fetch API.

## User-Agent Examples

```sh
undici
```

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Libraries } from 'ua-parser-js/extensions';
import { Extension } from 'ua-parser-js/enums';

const libParser = new UAParser(Libraries);
const browser = libParser.setUA('undici').getBrowser();

console.log(browser);
// {name: "undici", type: "library"}

// Compare using the built-in enum
const { Library } = Extension.BrowserName;
console.log(browser.is(Library.UNDICI));
// true
```

## References

- [undici🡥](https://github.com/nodejs/undici)
