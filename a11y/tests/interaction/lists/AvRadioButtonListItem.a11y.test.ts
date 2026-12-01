import { testStories } from 'a11y/utils'

const component = 'AvCheckboxListItem'
const title = 'Components/Interaction/Lists/AvRadioButtonListItem'
const stories = [
  'Default',
  'WithCustomContent',
  'WithAccessibility',
  'RadioButtonGroup'
]

testStories(component, title, stories)
