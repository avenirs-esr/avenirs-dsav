import { testStories } from 'a11y/utils'

const component = 'AvRadioButton'
const title = 'Components/Interaction/Radios/AvRadioButton'
const stories = [
  'Default',
  'WithSlot',
  'WithIcon',
  'Small',
  'Disabled',
  'DisabledWithTooltip',
  'Unselected',
  'SelectedDisabled',
  'SmallDisabled',
]

testStories(component, title, stories)
