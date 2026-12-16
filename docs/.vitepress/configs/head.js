export default [
  ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
  ['link', { rel: 'manifest', href: '/manifest.webmanifest' }],
  ['meta', { name: 'theme-color', content: '#fffaf6' }],
  ['link', { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/gh/wanteddev/wanted-sans@v1.0.3/packages/wanted-sans/fonts/webfonts/variable/split/WantedSansVariable.min.css' }],
  ['meta', { property: 'og:type', content: 'website' }],
  ['meta', { property: 'og:site_name', content: '더넥스트웹리서치랩' }],
  ['meta', { property: 'og:image', content: 'https://the-next-web-research-lab.github.io/og-image.svg' }],
  ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ['meta', { name: 'twitter:image', content: 'https://the-next-web-research-lab.github.io/og-image.svg' }],
  [
    'script',
    {
      async: '',
      src: 'https://www.googletagmanager.com/gtag/js?id=G-D8DGV9TS3G'
    }
  ],
  [
    'script',
    {},
    `window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-D8DGV9TS3G');`
  ],
  [
    'script',
    {
      async: true,
      src: "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2063927113913779",
      crossorigin: "anonymous"
    }
  ],
  [
    'meta',
    {
      name: 'google-site-verification',
      content: 'AQgb7qIvzY8UNdV_dzzcCI1ofNUSeJeBRgf-IAajJO0'
    }
  ],
  [
    'meta',
    {
      name: 'google-adsense-account',
      content: 'ca-pub-2063927113913779'
    }
  ]
]