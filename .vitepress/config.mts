import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Toggles Platform',
  description: 'Elegant feature flagging for Apple & Android',
  cleanUrls: true,
  srcExclude: ['specs/**', 'docs/**'],
  themeConfig: {
    nav: [
      { text: 'Guide', link: '/guide/introduction' },
      { text: 'Tools', link: '/tools/togglegen' },
      { text: 'Reference', link: '/reference/' }
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Guide',
          items: [
            { text: 'Introduction', link: '/guide/introduction' }
          ]
        },
        {
          text: 'Getting Started',
          items: [
            { text: 'iOS', link: '/guide/getting-started-ios' },
            { text: 'Android', link: '/guide/getting-started-android' }
          ]
        },
        {
          text: 'Core Concepts',
          items: [
            { text: 'Datasource & Toggle', link: '/guide/datasource-and-toggle' },
            { text: 'Providers', link: '/guide/providers' },
            { text: 'ToggleManager', link: '/guide/toggle-manager' },
            { text: 'Secure Toggles', link: '/guide/secure-toggles' }
          ]
        },
        {
          text: 'Debug & Demo',
          items: [
            { text: 'Debug UI', link: '/guide/debug-ui' },
            { text: 'Demo Apps', link: '/guide/demo-apps' }
          ]
        }
      ],
      '/tools/': [
        {
          text: 'Tools',
          items: [
            { text: 'ToggleGen', link: '/tools/togglegen' },
            { text: 'ToggleCipher', link: '/tools/togglecipher' },
            { text: 'JustTweakMigrator', link: '/tools/justtweakmigrator' }
          ]
        }
      ],
      '/reference/': [
        {
          text: 'Reference',
          items: [
            { text: 'Overview', link: '/reference/' }
          ]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/TogglesPlatform' }
    ],
    search: {
      provider: 'local'
    }
  }
})
