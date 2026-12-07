---
description: iPhone Duo reports differently when folded and unfolded. Learn how
  to detect iPhone Duo in JavaScript and tell it apart from an iPad using
  UAParser.js.
title: How to Detect iPhone Duo using JavaScript
---

#### One Phone, Two Different Reports

Suppose you check the same iPhone Duo twice: once folded, then again unfolded. You might expect the browser to identify the same phone both times. Instead, the [folded profile](https://www.webmobilefirst.com/en/devices/apple-iphone-duo-folded-2026/) reports an iPhone, while the [unfolded profile](https://www.webmobilefirst.com/en/devices/apple-iphone-duo-unfolded-2026/) reports a desktop-style `Macintosh` device. That second report can look just like Safari on an iPad.

## Detecting iPhone Duo with UAParser.js

Let's compare what the browser reports for the Duo in both positions and for an iPad using desktop mode:

```js
import { UAParser } from 'ua-parser-js';

const profiles = [
    {
        name: 'iPhone Duo (folded)',
        ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1',
    },
    {
        name: 'iPhone Duo (unfolded)',
        ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Safari/605.1.15',
    },
    {
        name: 'iPad (desktop mode)',
        ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Safari/605.1.15',
    },
];

for (const { name, ua } of profiles) {
    const device = new UAParser(ua).getDevice();
    console.log(`${name}: ${device.model ?? 'unknown'} (${device.type ?? 'type not reported'})`);
}
```

The folded profile comes through as an iPhone. Unfolded, the Duo and iPad both come through as `Macintosh`. UAParser.js is reporting the information the browser provides; since those reports look alike, they aren't enough to tell the two devices apart.

#### Can Feature Detection Tell Them Apart?

What if you look beyond the User-Agent? In a browser, [`withFeatureCheck()`](/api/main/idata/with-feature-check) checks touch-related features and may recognize an iPad-like device:

```js title="with-feature-detect.js"
import { UAParser } from 'ua-parser-js';

const device = await new UAParser().getDevice().withFeatureCheck();

if (device.is('iPad')) {
    console.log('This may be an iPad-like device');
}
```

That can be useful context, but it still won't tell you whether the device is an iPad or an unfolded Duo. Neither check confirms the exact model or whether the Duo is folded.

#### Adding the Screen Size to the Picture

There's one more clue worth checking: how much room the browser has. The Duo's viewport takes a different, fairly unusual size in each state:

| State | Reported as | Viewport (CSS pixels) |
|---|---|---|
| Closed | iPhone | 466 × 678 |
| Open | iPad-like (desktop mode) | 890 × 626 |
| Open, Split View | iPad-like (desktop mode) | 445 × 626 |

These sizes don't match common iPads, so when the viewport lines up with what the browser reports, you can make a reasonable guess. Split View is why the script checks the viewport rather than the screen: sharing the display with another app halves the browser's window, while the screen itself stays the same.

```js title="detect-iphone-duo.js"
import { UAParser } from 'ua-parser-js';

const DUO_VIEWPORTS = [
    { state: 'closed', model: 'iPhone', size: [466, 678] },
    { state: 'open', model: 'iPad', size: [890, 626] },
    { state: 'open, Split View', model: 'iPad', size: [445, 626] },
];

// Compare in either orientation
const matchesViewport = ([width, height]) => {
    const actual = [innerWidth, innerHeight].sort((a, b) => a - b);
    const expected = [width, height].sort((a, b) => a - b);
    return actual[0] === expected[0] && actual[1] === expected[1];
};

async function guessIPhoneDuo() {
    const device = await new UAParser().getDevice().withFeatureCheck();
    const match = DUO_VIEWPORTS.find(
        ({ model, size }) => device.is(model) && matchesViewport(size)
    );

    return match
        ? `Likely iPhone Duo (${match.state})`
        : 'Probably not an iPhone Duo';
}

console.log(await guessIPhoneDuo());

// Check again when the user folds, unfolds, or enters Split View
addEventListener('resize', async () => console.log(await guessIPhoneDuo()));
```

Treat the result as a best guess. The sizes come from third-party profiles, the viewport can shift slightly when browser toolbars appear or hide, and another device could share the same size. It's handy for analytics or testing, but it's best not to make important decisions based on it.

For most sites, though, you don't need to know the device model to make the experience work well. Adapt your layout to the space the browser has instead:

```css
@media (min-width: 890px) {
    /* Layout for wider viewports */
}
```

## References

* [Apple iPhone Duo folded profile🡥](https://www.webmobilefirst.com/en/devices/apple-iphone-duo-folded-2026/) *—WebMobileFirst*
* [Apple iPhone Duo unfolded profile🡥](https://www.webmobilefirst.com/en/devices/apple-iphone-duo-unfolded-2026/) *—WebMobileFirst*
* [`Device.is()`](/api/main/idata/is)
* [`withFeatureCheck()`](/api/main/idata/with-feature-check)
