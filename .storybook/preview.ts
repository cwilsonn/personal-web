import { h } from 'vue'
import type { Preview } from '@storybook-vue/nuxt'
import { UApp } from '#components'

const preview: Preview = {
  // Nuxt UI components expect the <UApp> provider that app.vue normally supplies.
  // Render functions, not string templates: the build ships Vue's runtime-only bundle.
  decorators: [
    story => ({ render: () => h(UApp, null, () => h(story())) })
  ],
  parameters: {
    layout: 'padded',
    controls: {
      matchers: { color: /(background|color)$/i }
    },
    a11y: {
      // 'todo' surfaces violations in the panel and test UI; 'error' would fail them.
      test: 'todo'
    }
  },
  tags: ['autodocs']
}

export default preview
