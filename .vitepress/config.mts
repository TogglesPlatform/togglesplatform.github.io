import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Toggles Platform',
  description: 'Elegant feature flagging for Apple & Android',
  cleanUrls: true,
  srcExclude: ['specs/**', 'docs/**'],
  themeConfig: {
    socialLinks: [
      { icon: 'github', link: 'https://github.com/TogglesPlatform' }
    ],
    search: {
      provider: 'local'
    }
  }
})
