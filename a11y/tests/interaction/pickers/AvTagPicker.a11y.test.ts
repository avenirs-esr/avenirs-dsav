import { testStories } from 'a11y/utils'

const component = 'AvTagPicker'
const title = 'Components/Interaction/Pickers/AvTagPicker'
const stories = [
  'Default',
  'FlexFill',
  'Multiple',
]

testStories(component, title, stories)
