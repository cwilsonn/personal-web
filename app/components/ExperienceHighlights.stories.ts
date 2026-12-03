import type { Meta, StoryObj } from '@storybook-vue/nuxt'
import ExperienceHighlights from './ExperienceHighlights.vue'

const meta = {
  title: 'Sections/ExperienceHighlights',
  component: ExperienceHighlights,
  argTypes: {
    headingLevel: { control: 'inline-radio', options: ['h1', 'h2', 'h3'] }
  }
} satisfies Meta<typeof ExperienceHighlights>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const HomePage: Story = {
  args: { headingLevel: 'h1' }
}
