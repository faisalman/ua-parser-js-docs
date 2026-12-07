---
title: Libraries
description: "UAParser.js Libraries extension adds browser detection for tools and HTTP clients that programs use to interact with web content or automate browsing."
---

<sup>*[`Extensions Submodule`](/api/submodules/extensions/overview) > `Libraries`*</sup>


Extends [`browser`](/info/browser/name) detection to include tools used in programs to interact with web content or automate browsing tasks.

## List of Detected Libraries

| **Library** |  |  |
| --- | --- | --- |
| [`Adobe AIR`](/api/submodules/extensions/libraries/adobe-air) | [`hackney`](/api/submodules/extensions/libraries/hackney) | [`OkHttp`](/api/submodules/extensions/libraries/okhttp) |
| [`aiohttp`](/api/submodules/extensions/libraries/aiohttp) | [`HTTP.rb`](/api/submodules/extensions/libraries/http-rb) | [`PHP SOAP`](/api/submodules/extensions/libraries/php-soap) |
| [`Apache HttpClient`](/api/submodules/extensions/libraries/apache-httpclient) | [`HTTPX`](/api/submodules/extensions/libraries/python-httpx) | [`PHPCrawl`](/api/submodules/extensions/libraries/phpcrawl) |
| [`Apache Nutch`](/api/submodules/extensions/libraries/nutch) | [`Java`](/api/submodules/extensions/libraries/java) | [`Postman Runtime`](/api/submodules/extensions/libraries/postman-runtime) |
| [`Axios`](/api/submodules/extensions/libraries/axios) | [`Java HTTP Client`](/api/submodules/extensions/libraries/java-http-client) | [`Requests`](/api/submodules/extensions/libraries/python-requests) |
| [`Bun`](/api/submodules/extensions/libraries/bun) | [`Jetty`](/api/submodules/extensions/libraries/jetty) | [`REST Client`](/api/submodules/extensions/libraries/rest-client) |
| [`Cohttp`](/api/submodules/extensions/libraries/ocaml-cohttp) | [`jsdom`](/api/submodules/extensions/libraries/jsdom) | [`Scrapy`](/api/submodules/extensions/libraries/scrapy) |
| [`Dart`](/api/submodules/extensions/libraries/dart) | [`libwww-perl`](/api/submodules/extensions/libraries/libwww-perl) | [`SuperAgent`](/api/submodules/extensions/libraries/node-superagent) |
| [`Deno`](/api/submodules/extensions/libraries/deno) | [`lua-resty-http`](/api/submodules/extensions/libraries/lua-resty-http) | [`Undici`](/api/submodules/extensions/libraries/undici) |
| [`Go HTTP Client`](/api/submodules/extensions/libraries/go-http-client) | [`Needle`](/api/submodules/extensions/libraries/needle) | [`urllib`](/api/submodules/extensions/libraries/python-urllib) |
| [`Got`](/api/submodules/extensions/libraries/got) | [`node-fetch`](/api/submodules/extensions/libraries/node-fetch) | [`urllib3`](/api/submodules/extensions/libraries/python-urllib3) |
| [`Guzzle`](/api/submodules/extensions/libraries/guzzlehttp) | [`Node.js`](/api/submodules/extensions/libraries/nodejs) |  |

## Code Example

```js
import { UAParser }  from 'ua-parser-js';
import { Libraries } from 'ua-parser-js/extensions';

const axios = 'axios/1.7.2';
const pythonRequests = 'python-requests/2.32';
const scrapy = 'Scrapy/1.5.0 (+https://scrapy.org)';
const libParser = new UAParser(Libraries);

console.log(libParser.setUA(axios).getBrowser());
// {name: "axios", version: "1.7.2", major: "1", type: "library"}

console.log(libParser.setUA(pythonRequests).getBrowser());
// {name: "python-requests", version: "2.32", major: "2", type: "library"}

console.log(libParser.setUA(scrapy).getBrowser());
// {name: "Scrapy", version: "1.5.0", major: "1", type: "library"}
```