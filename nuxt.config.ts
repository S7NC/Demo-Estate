export default defineNuxtConfig({
  compatibilityDate: '2025-12-01',
  devtools: { enabled: false },
  css: [
    '@fontsource/manrope/latin-400.css',
    '@fontsource/manrope/latin-500.css',
    '@fontsource/manrope/latin-600.css',
    '@fontsource/manrope/latin-700.css',
    '@fontsource/manrope/latin-800.css',
    '@fontsource/dm-sans/latin-400.css',
    '@fontsource/dm-sans/latin-500.css',
    '@fontsource/dm-sans/latin-600.css',
    '@fontsource/dm-sans/latin-700.css',
    '~/assets/css/main.css',
  ],
  app: {
    head: {
      title: 'haven. | Find a place that feels like you',
      meta: [
        {
          name: 'description',
          content:
            'A more personal approach to property. Explore homes, apartments and commercial spaces for sale and rent in Cape Town.',
        },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      htmlAttrs: { lang: 'en' },
    },
  },
  nitro: { storage: { data: { driver: 'fs', base: './.data' } } },
})
