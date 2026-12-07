---
title: Why UAParser.js?
description: "See why UAParser.js is trusted at scale: battle-tested with over 100 million monthly npm downloads, actively maintained, and open source."
---

## UAParser.js: Trusted by a Generation of Web. Built for What's Next

| FEATURE | DESCRIPTION |
|---|---|
| Battle-tested at scale | More than 100 million npm downloads every month, running in production for over a decade. |
| Stay cutting-edge | More than 14 years of continuous maintenance keep detection up to date with new browsers, devices, operating systems, bots, and apps. |
| Open-source by default | The source code, detection rules, release history, and issue tracker are all public on [GitHub🡥](https://github.com/faisalman/ua-parser-js), where the project has more than 10K stars. |
| Seriously tested & secured | Unit, type, lint, e2e, and fuzz tests catch problems early, including ReDoS vulnerabilities. |
| Used by familiar names | Found in public projects from Microsoft, Amazon, Meta, Shopify, Slack, Discord, and many more ([see the showcase🡥](https://uaparser.dev/#showcase)). |
| Minimum dependencies | The core is small and dependency-free, so there is less to download, audit, and worry about. |

:::tip[DESCRIBE UAPARSER.JS]

> "A great utility library to have when you're investigating what kind of users are visiting your website and how you can improve their UX. Supports most browsers out there." **—Gabrijel Golubić**

> "For years, it has been appreciated as a valuable tool for web developers. Its ability to accurately parse user agent strings... has made it an essential library for many of us." **—LogRocket**

:::

## Real-World User-Agents Are Full of Surprises

Parsing user-agents looks simple... until you actually try it. Every different browsers, devices, and apps each have their own quirks, and they *really* love to surprise you. 

Let's run through a quick example. Suppose we receive this user-agent from a visitor:

```js title="problem.js"
const ua = `Mozilla/5.0 (Linux; Android 10; STK-LX1 Build/HONORSTK-LX1; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/110.0.5481.153 Mobile Safari/537.36 musical_ly_2022803040 JsSdk/1.0 NetType/WIFI Channel/huaweiadsglobal_int AppName/musical_ly app_version/28.3.4 ByteLocale/en ByteFullLocale/en Region/IQ Spark/1.2.7-alpha.8 AppVersion/28.3.4 PIA/1.5.11 BytedanceWebview/d8a21c6`;
```

Yep, this is a real user-agent (what???), and it shows up more often than you'd think. But hey, no worries, let's just use UAParser.js:

```js title="solution.js"
// Just pass that complex user-agent string to UAParser
const parser = new UAParser(ua);

// And voila!

console.log(parser.getBrowser());
/* 
    {    
        name : "TikTok", 
        version : "28.3.4", 
        major : "28", 
        type: "inapp"
    }
*/

console.log(parser.getEngine());
/*
    {
        name : "Blink", 
        version : "110.0.5481.153"
    }
*/

console.log(parser.getDevice());
/*
    {
        type : "mobile", 
        vendor : "Honor", 
        model : "STK-LX1" 
    }
*/

console.log(parser.getOS());
/*
    { 
        name : "Android", 
        version : "10" 
    }
*/
```

So, in summary, our visitor is browsing from a TikTok app on an Honor device running Android 10. 

Phew! Thanks, UAParser.js!

#### In Summary: UAParser.js Turns Chaos Into Schema

UAParser.js simplifies user-agent detection by providing a <ins>**structured approach**</ins>. It's a clean and reliable alternative to the messy reality of real-world user-agent strings.

Say no more to complicated user-agent strings. UAParser.js <em>automagically</em> turns them into <ins>well-structured</ins> data:

![A tangle of user-agent fragments passes through UAParser.js and comes out as structured browser, engine, device, and OS data](/images/why-uaparser-js.webp)