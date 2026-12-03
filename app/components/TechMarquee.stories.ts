import { h } from 'vue'
import type { Meta, StoryObj } from '@storybook-vue/nuxt'
import TechMarquee from './TechMarquee.vue'

const meta = {
  title: 'Components/TechMarquee',
  component: TechMarquee,
  parameters: { layout: 'fullscreen' },
  args: {
    label: 'Also worked with',
    items: ['JavaScript', 'Vite', 'Pinia', 'SCSS', 'Cypress', 'Zod', 'GraphQL', 'Node', 'PostgreSQL', 'Figma'],
    logos: ['i-simple-icons-vuedotjs', 'i-simple-icons-postgresql', 'i-simple-icons-figma', 'i-simple-icons-graphql']
  },
  // Room for the tilted band, which bleeds past its container.
  decorators: [story => ({ render: () => h('div', { class: 'overflow-hidden px-4 py-10' }, h(story())) })]
} satisfies Meta<typeof TechMarquee>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const LabelsOnly: Story = {
  args: { logos: [] }
}

/** The traveler waits for 20s of the band being on screen; see MarqueeTraveler for a faster demo. */
export const WithEasterEgg: Story = {
  args: { easterEgg: true }
}
