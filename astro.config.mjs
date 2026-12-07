import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.uaparser.dev',
  redirects: {
    '/intro/quick-start/quick-start': '/intro/quick-start/overview',
    '/api/main/idata': '/api/main/idata/overview',
  },
  integrations: [
    starlight({
      title: 'UAParser.js',
      description: 'UAParser.js detects Browsers, OS, Devices, Bots, AI Crawlers, Apps, and more. Runs seamlessly in Browser (client-side) or Node.js (server-side).',
      logo: { src: './public/images/uap-logo-transparent.png', alt: 'UAParser.js' },
      favicon: '/images/uap-logo-transparent.png',
      customCss: ['./src/styles/fonts.css'],
      lastUpdated: true,
      editLink: { baseUrl: 'https://github.com/faisalman/ua-parser-js-docs/tree/main/src/content/docs/' },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/faisalman/ua-parser-js' },
        { icon: 'npm', label: 'npm', href: 'https://www.npmjs.com/package/ua-parser-js' },
        { icon: 'openCollective', label: 'Open Collective', href: 'https://opencollective.com/ua-parser-js' },
        { icon: 'rocket', label: 'Demo', href: 'https://uaparser.dev' },
      ],
      head: [
        { tag: 'meta', attrs: { name: 'msvalidate.01', content: 'F4D861C3287B312C6D147ECEC9B85E5E' } },
        { tag: 'meta', attrs: { name: 'google-site-verification', content: 'lJpOPhia4HtRabTKEdpgyB_MWRKamHC6pfjFqekWiH0' } },
        { tag: 'script', attrs: { async: true, src: 'https://analytics.umami.is/script.js', 'data-website-id': '8d8f3cb0-d161-4a3c-891e-eb042af6d3a3' } },
        { tag: 'script', attrs: { async: true, src: '//code.tidio.co/hu6mx7fw2r6llmfzxj5llesd5l51q5dv.js' } },
      ],
      sidebar: [
  {
    "label": "Introduction",
    "collapsed": false,
    "items": [
      {
        "label": "Why UAParser.js",
        "slug": "intro/why-ua-parser-js"
      },
      {
        "label": "Quickstarts",
        "collapsed": true,
        "items": [
          {
            "label": "Get Started",
            "slug": "intro/quick-start/overview"
          },
          {
            "label": "Using HTML",
            "slug": "intro/quick-start/using-html"
          },
          {
            "label": "Using ESM / TypeScript",
            "slug": "intro/quick-start/using-es-modules-typescript"
          },
          {
            "label": "Using Node.js",
            "slug": "intro/quick-start/using-node-js"
          },
          {
            "label": "Using Bun / Deno",
            "slug": "intro/quick-start/using-bun-deno"
          },
          {
            "label": "Using React / Vue / Angular / Svelte",
            "slug": "intro/quick-start/using-frontend-frameworks"
          },
          {
            "label": "Using Express / Next.js",
            "slug": "intro/quick-start/using-express-next-js"
          },
          {
            "label": "Using Edge Runtimes",
            "slug": "intro/quick-start/using-edge-runtimes"
          },
          {
            "label": "Using jQuery",
            "slug": "intro/quick-start/using-jquery"
          },
          {
            "label": "Using Command Line",
            "slug": "intro/quick-start/using-cli"
          },
          {
            "label": "Using Docker",
            "slug": "intro/quick-start/using-docker"
          },
          {
            "label": "Using REST API",
            "slug": "intro/rest-api"
          }
        ]
      },
      {
        "label": "Extending Regex",
        "slug": "intro/extending-regex"
      },
      {
        "label": "Migrating from v1 to v2",
        "slug": "intro/whats-new"
      },
      {
        "label": "Upgrade to UAParser.js PRO",
        "slug": "intro/upgrade-to-pro"
      },
      {
        "label": "New: Using REST API",
        "slug": "intro/rest-api"
      },
      {
        "label": "Changelog",
        "slug": "intro/changelog"
      }
    ]
  },
  {
    "label": "API Reference",
    "collapsed": false,
    "items": [
      {
        "label": "UAParser",
        "collapsed": true,
        "items": [
          {
            "label": "UAParser Class",
            "slug": "api/main/overview"
          },
          {
            "label": "getBrowser()",
            "slug": "api/main/get-browser"
          },
          {
            "label": "getCPU()",
            "slug": "api/main/get-cpu"
          },
          {
            "label": "getDevice()",
            "slug": "api/main/get-device"
          },
          {
            "label": "getEngine()",
            "slug": "api/main/get-engine"
          },
          {
            "label": "getOS()",
            "slug": "api/main/get-os"
          },
          {
            "label": "getResult()",
            "slug": "api/main/get-result"
          },
          {
            "label": "getUA()",
            "slug": "api/main/get-ua"
          },
          {
            "label": "setUA()",
            "slug": "api/main/set-ua"
          },
          {
            "label": "useExtension()",
            "slug": "api/main/use-extension"
          }
        ]
      },
      {
        "label": "Interfaces",
        "collapsed": true,
        "items": [
          {
            "label": "Overview",
            "slug": "api/main/interfaces"
          },
          {
            "label": "IData",
            "collapsed": true,
            "items": [
              {
                "label": "Overview",
                "slug": "api/main/idata/overview"
              },
              {
                "label": "is()",
                "slug": "api/main/idata/is"
              },
              {
                "label": "toString()",
                "slug": "api/main/idata/to-string"
              },
              {
                "label": "withClientHints()",
                "slug": "api/main/idata/with-client-hints"
              },
              {
                "label": "withFeatureCheck()",
                "slug": "api/main/idata/with-feature-check"
              }
            ]
          },
          {
            "label": "IBrowser",
            "slug": "api/main/ibrowser"
          },
          {
            "label": "ICPU",
            "slug": "api/main/icpu"
          },
          {
            "label": "IDevice",
            "slug": "api/main/idevice"
          },
          {
            "label": "IEngine",
            "slug": "api/main/iengine"
          },
          {
            "label": "IOS",
            "slug": "api/main/ios"
          },
          {
            "label": "IResult",
            "slug": "api/main/iresult"
          }
        ]
      }
    ]
  },
  {
    "label": "Data References",
    "collapsed": false,
    "items": [
      {
        "label": "Browsers",
        "collapsed": true,
        "items": [
          {
            "label": "Names",
            "slug": "info/browser/name"
          },
          {
            "label": "Types",
            "slug": "info/browser/type"
          },
          {
            "label": "Engines",
            "slug": "info/engine/name"
          }
        ]
      },
      {
        "label": "CPU Architectures",
        "slug": "info/cpu/arch"
      },
      {
        "label": "Devices",
        "collapsed": true,
        "items": [
          {
            "label": "Types",
            "slug": "info/device/type"
          },
          {
            "label": "Vendors",
            "slug": "info/device/vendor"
          }
        ]
      },
      {
        "label": "Operating Systems",
        "slug": "info/os/name"
      }
    ]
  },
  {
    "label": "Submodules",
    "collapsed": false,
    "items": [
      {
        "label": "enums",
        "collapsed": true,
        "items": [
          {
            "label": "Enums",
            "slug": "api/submodules/enums/overview"
          },
          {
            "label": "BrowserName",
            "slug": "api/submodules/enums/browser-name"
          },
          {
            "label": "BrowserType",
            "slug": "api/submodules/enums/browser-type"
          },
          {
            "label": "CPUArch",
            "slug": "api/submodules/enums/cpu-arch"
          },
          {
            "label": "DeviceType",
            "slug": "api/submodules/enums/device-type"
          },
          {
            "label": "DeviceVendor",
            "slug": "api/submodules/enums/device-vendor"
          },
          {
            "label": "EngineName",
            "slug": "api/submodules/enums/engine-name"
          },
          {
            "label": "OSName",
            "slug": "api/submodules/enums/os-name"
          },
          {
            "label": "Extension",
            "slug": "api/submodules/enums/extension"
          }
        ]
      },
      {
        "label": "extensions",
        "collapsed": true,
        "items": [
          {
            "label": "Extensions",
            "slug": "api/submodules/extensions/overview"
          },
          {
            "label": "CLIs",
            "slug": "api/submodules/extensions/clis"
          },
          {
            "label": "Crawlers",
            "slug": "api/submodules/extensions/crawlers"
          },
          {
            "label": "ExtraDevices",
            "slug": "api/submodules/extensions/extra-devices"
          },
          {
            "label": "Emails",
            "slug": "api/submodules/extensions/emails"
          },
          {
            "label": "Fetchers",
            "slug": "api/submodules/extensions/fetchers"
          },
          {
            "label": "InApps",
            "slug": "api/submodules/extensions/inapps"
          },
          {
            "label": "Libraries",
            "slug": "api/submodules/extensions/libraries"
          },
          {
            "label": "MediaPlayers",
            "slug": "api/submodules/extensions/media-players"
          },
          {
            "label": "Vehicles",
            "slug": "api/submodules/extensions/vehicles"
          }
        ]
      },
      {
        "label": "helpers",
        "collapsed": true,
        "items": [
          {
            "label": "Helpers",
            "slug": "api/submodules/helpers/overview"
          },
          {
            "label": "isFrozenUA()",
            "slug": "api/submodules/helpers/is-frozen-ua"
          }
        ]
      },
      {
        "label": "bot-detection",
        "collapsed": true,
        "items": [
          {
            "label": "Bot Detection",
            "slug": "api/submodules/bot-detection/overview"
          },
          {
            "label": "isAIAssistant()",
            "slug": "api/submodules/bot-detection/is-ai-assistant"
          },
          {
            "label": "isAICrawler()",
            "slug": "api/submodules/bot-detection/is-ai-crawler"
          },
          {
            "label": "isBot()",
            "slug": "api/submodules/bot-detection/is-bot"
          }
        ]
      },
      {
        "label": "browser-detection",
        "collapsed": true,
        "items": [
          {
            "label": "Browser Detection",
            "slug": "api/submodules/browser-detection/overview"
          },
          {
            "label": "isChromeFamily()",
            "slug": "api/submodules/browser-detection/is-chrome-family"
          },
          {
            "label": "isElectron()",
            "slug": "api/submodules/browser-detection/is-electron"
          },
          {
            "label": "isFromEU()",
            "slug": "api/submodules/browser-detection/is-from-eu"
          },
          {
            "label": "isStandalonePWA()",
            "slug": "api/submodules/browser-detection/is-standalone-pwa"
          }
        ]
      },
      {
        "label": "device-detection",
        "collapsed": true,
        "items": [
          {
            "label": "Device Detection",
            "slug": "api/submodules/device-detection/overview"
          },
          {
            "label": "isAppleSilicon()",
            "slug": "api/submodules/device-detection/is-apple-silicon"
          },
          {
            "label": "getDeviceVendor()",
            "slug": "api/submodules/device-detection/get-device-vendor"
          }
        ]
      }
    ]
  },
  {
    "label": "Guides",
    "collapsed": false,
    "items": [
      {
        "label": "How to Detect AI Agents",
        "slug": "guides/how-to-track-ai-visit-using-javascript"
      },
      {
        "label": "How to Detect iPad",
        "slug": "guides/how-to-detect-ipad-using-javascript"
      },
      {
        "label": "How to Detect iOS ≥ 26",
        "slug": "guides/how-to-detect-ios-26-using-javascript"
      },
      {
        "label": "How to Detect macOS > 10.15.7",
        "slug": "guides/how-to-detect-macos-10157-using-javascript"
      },
      {
        "label": "How to Detect Windows 11",
        "slug": "guides/how-to-detect-windows-11-using-javascript"
      },
      {
        "label": "How to Identify Android 10 K",
        "slug": "guides/how-to-identify-android-k-device"
      },
      {
        "label": "v0.7 / v1 API References",
        "slug": "v1"
      },
      {
        "label": "Articles & References",
        "slug": "guides/articles-references"
      }
    ]
  }
],
    }),
  ],
});
