import { h } from 'vue'
import type { Meta, StoryObj } from '@storybook-vue/nuxt'
import CountUp from './CountUp.vue'

const meta = {
  title: 'Components/CountUp',
  component: CountUp,
  args: {
    to: 500,
    suffix: '+'
  },
  // Sized like the bento figures. Change any arg to remount and replay the count.
  decorators: [story => ({ render: () => h('p', { class: 'font-mono text-5xl font-semibold tracking-tight' }, h(story())) })]
} satisfies Meta<typeof CountUp>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const CountDown: Story = {
  args: { from: 60, to: 5, suffix: 's' }
}

export const Negative: Story = {
  args: { to: -30, suffix: 'K' }
}

export const WithPrefix: Story = {
  args: { to: 1250, prefix: '$', suffix: '', duration: 2000 }
}
