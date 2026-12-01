import { testStories } from 'a11y/utils'

const component = 'AvRadioButtonSet'
const title = 'Components/Interaction/Radios/AvRadioButtonSet'
const stories = [
  'Default',
  'WithVFor',
  'Inline',
  'Disabled',
  'DisabledWithTooltip',
  'Small',
  'Required',
  'Error',
  'SuccessInline',
]

testStories(component, title, stories)
