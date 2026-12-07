---
title: Using Bun / Deno
description: "Install UAParser.js with Bun or Deno and parse user-agent strings to detect browser, OS, device, CPU, and engine in your runtime."
---

<sup>*[`Quickstarts`](/intro/quick-start/overview) > `Using Bun / Deno`*</sup>


## Installation

Install UAParser.js using your runtime's package manager:


```sh title="Bun"
$ bun add ua-parser-js
```

```sh title="Deno"
$ deno add npm:ua-parser-js
```


## Usage

Pass the incoming request headers to UAParser.js:


```js title="Bun"
import { UAParser } from 'ua-parser-js';

Bun.serve({
    port: 3000,
    fetch(request) {
        const { browser, device } = UAParser(request.headers);

        return Response.json({
            browser: browser.name,
            mobile: device.is('mobile'),
        });
    },
});
```

```ts title="Deno"
import { UAParser } from 'ua-parser-js';

Deno.serve({ port: 3000 }, (request) => {
    const { browser, device } = UAParser(request.headers);

    return Response.json({
        browser: browser.name,
        mobile: device.is('mobile'),
    });
});
```


Run the server with `bun run server.js` or `deno run --allow-net server.ts`, then open `http://localhost:3000`.

## References

- [Bun HTTP server🡥](https://bun.com/docs/runtime/http/server)
- [Deno HTTP server🡥](https://docs.deno.com/runtime/fundamentals/http_server/)
