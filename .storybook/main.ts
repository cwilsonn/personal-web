import type { StorybookConfig } from '@storybook-vue/nuxt'

const config: StorybookConfig = {
  framework: '@storybook-vue/nuxt',
  stories: [
    '../app/**/*.mdx',
    '../app/**/*.stories.@(ts|js)'
  ],
  addons: [
    '@storybook/addon-docs',
    '@storybook/addon-a11y'
  ],
  // Images, the resume PDF and the favicon, served at the same paths as on the site.
  staticDirs: ['../public']
}

export default config
