import { h } from 'vue'
import type { Meta, StoryObj } from '@storybook-vue/nuxt'
import BentoTile from './BentoTile.vue'

const meta = {
  title: 'Components/BentoTile',
  component: BentoTile,
  argTypes: {
    tone: { control: 'select', options: ['paper', 'primary', 'signal', 'ink'] },
    space: { control: 'inline-radio', options: ['md', 'lg', 'xl'] },
    as: { control: 'select', options: ['article', 'section', 'div', 'li'] },
    default: { control: 'text' }
  },
  args: {
    default: 'Tile content goes in the default slot. Layout spans are passed through class by the parent grid.'
  },
  decorators: [story => ({ render: () => h('div', { class: 'max-w-sm' }, h(story())) })]
} satisfies Meta<typeof BentoTile>

export default meta
type Story = StoryObj<typeof meta>

export const Paper: Story = {}

export const Primary: Story = {
  args: { tone: 'primary' }
}

export const Signal: Story = {
  args: { tone: 'signal' }
}

export const Ink: Story = {
  args: { tone: 'ink' }
}

export const Lead: Story = {
  args: { tone: 'primary', lead: true, space: 'xl' }
}
