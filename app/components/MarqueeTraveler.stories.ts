import { h } from 'vue'
import type { Meta, StoryObj } from '@storybook-vue/nuxt'
import MarqueeTraveler from './MarqueeTraveler.vue'

const meta = {
  title: 'Components/MarqueeTraveler',
  component: MarqueeTraveler,
  parameters: { layout: 'fullscreen' },
  // Short timings so a crossing shows up quickly. Nothing appears under reduced motion.
  args: {
    firstAfter: 2,
    every: 4
  },
  // Stands in for the band: the traveler fills its nearest positioned ancestor.
  decorators: [story => ({ render: () => h('div', { class: 'relative my-10 h-16 border-y-2 border-ink bg-secondary' }, h(story())) })]
} satisfies Meta<typeof MarqueeTraveler>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Paused: Story = {
  args: { paused: true }
}
