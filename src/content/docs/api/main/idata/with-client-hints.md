---
title: "withClientHints<T>(): PromiseLike<T> | T"
description: "Enriches a result with Client Hints data, via request headers on the server or an async call in browsers, to overcome reduced user-agent strings."
---

<sup>*[`UAParser`](/api/main/overview) > [`IData`](/api/main/idata/overview) > `withClientHints()`*</sup>


Chrome recently started limiting the information exposed through user-agent, and introduced a new experimental set of data called [Client Hints🡥](https://developer.mozilla.org/en-US/docs/Web/API/User-Agent_Client_Hints_API). Chrome also sends this Client Hints data by default under `Sec-CH-UA-*` HTTP headers in each request, along with the regular `User-Agent` HTTP header. 

- In server-side development, you can capture this extra information by passing the `req.headers` to `UAParser()` (see examples below this page). 
- In browser-environment, obtaining the Client Hints data via JavaScript must be done in an asynchronous way. You can chain the result object from `get*` method with `withClientHints()` to also read the client hints data from the browser as a `Promise`.

:::tip
In Node.js or in browser-environment without Client Hints support (basically anything that's not Chromium-based), `withClientHints()` will return the updated data as a new object instead of as a `Promise`.
:::

:::note
Client Hints are widely supported by most recent Chromium-based browsers (version 85+) such as Chrome, Edge, Opera, etc. While Safari and Firefox doesn't support it due to privacy concerns.
:::

:::caution
Client Hints headers are only available in [**secure contexts**🡥](https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts), such as HTTPS connections (`https://`) and locally-delivered resources (e.g., `http://127.0.0.1`, `http://localhost`, `file://`). If your server doesn't use HTTPS, Client Hints headers won't be sent by the browser and you may not be able to fully utilize the extended capabilities of UAParser.js in parsing Client Hints data.
:::

## Code Example

### Server-side Example

```js title="example-server.js"
// Suppose we got a request having these HTTP headers: 
const request = {
    headers : {
        'user-agent' : 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Safari/537.36',

        'sec-ch-ua-mobile' : '?1',
        'sec-ch-ua-model' : 'Galaxy S3 Marketing',
        'sec-ch-ua-platform' : 'Android'
    }
};

// parse only "user-agent" header
const result1 = UAParser(request.headers);

// also use "sec-ch-ua" headers, in addition to "user-agent"
const result2 = UAParser(request.headers).withClientHints();    

console.log(result1.os.name);       // "Linux"
console.log(result1.device.type);   // undefined
console.log(result1.device.model);  // undefined

console.log(result2.os.name);       // "Android"
console.log(result2.device.type);   // "mobile"
console.log(result2.device.model);  // "Galaxy S3 Marketing"

new UAParser(request.headers)
        .getBrowser()
        .withClientHints()
        .then((browser) => {
    console.log(browser.toString());    // Chrome 110.0.0.0 
});
```

#### Create a Simple HTTP Server

```js title="example-server-http.js"
const http = require('http');
const uap = require('ua-parser-js');

http.createServer(function (req, res) {

    // you can also pass Client Hints data to UAParser
    // note: only works in a secure context (localhost or https://)
    // from any browsers that are based on Chrome 85+
    // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Sec-CH-UA

    const getHighEntropyValues = 'Sec-CH-UA-Full-Version-List, Sec-CH-UA-Mobile, Sec-CH-UA-Model, Sec-CH-UA-Platform, Sec-CH-UA-Platform-Version, Sec-CH-UA-Arch, Sec-CH-UA-Bitness, Sec-CH-UA-Form-Factors';
    res.setHeader('Accept-CH', getHighEntropyValues);
    res.setHeader('Critical-CH', getHighEntropyValues);
        
    const result = uap(req.headers).withClientHints();

    // write the result as response
    res.end(JSON.stringify(result, null, '  '));
})
.listen(1337, '127.0.0.1');

console.log('Server running at http://127.0.0.1:1337/');
```

### Client-side Example

```js title="example-client-async.js"
(async function () {  
    const ua = new UAParser();

    // get browser data from user-agent only :
    let browser = ua.getBrowser();
    console.log('Using User-Agent: ', browser);

    // get browser data from client-hints 
    // (with user-agent as a fallback) :
    browser = await ua.getBrowser().withClientHints();
    console.log('Using Client-Hints: ', browser);
})();
```
```js title="example-client-alt.js"
// alternatively without async-await:
const ua = new UAParser();

ua.getBrowser().withClientHints().then(function (browser) {
    console.log('Using Client-Hints: ', browser);
});
```