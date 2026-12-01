import type { Meta, StoryFn } from '@storybook/vue3'
import type { AvRadioButtonSetProps } from '@/components/interaction/radios/AvRadioButtonSet/AvRadioButtonSet.vue'
import AvRadioButton from '@/components/interaction/radios/AvRadioButton/AvRadioButton.vue'
import AvRadioButtonSet from '@/components/interaction/radios/AvRadioButtonSet/AvRadioButtonSet.vue'

/**
 * <h1 class="n1">Radio button set - <code>AvRadioButtonSet</code></h1>
 *
 * <h2 class="n2">✨ Introduction</h2>
 *
 * <p>
 *   <span class="b2-regular">
 *     The <code>AvRadioButtonSet</code> component groups multiple <code>AvRadioButton</code> components
 *     provided through its <code>default</code> slot.
 *   </span>
 * </p>
 *
 * <p>
 *   <span class="b2-regular">
 *     Radio buttons allow users to select a single option from a list. The component manages the shared
 *     selection state and forwards common properties to each radio button.
 *   </span>
 * </p>
 *
 * <p>
 *   <span class="b2-regular">
 *     The radio button set should contain at least two options. When a choice is mandatory, it is generally
 *     preferable not to select a default option, so that the user's choice is conscious.
 *   </span>
 * </p>
 *
 * <h2 class="n2">🏗️ Structure</h2>
 *
 * <p>
 *   <span class="b2-regular">
 *     The <code>AvRadioButtonSet</code> component consists of the following elements:
 *   </span>
 * </p>
 *
 * <ul>
 *   <li>
 *     <span class="b2-regular">
 *       An <code>AvFieldset</code> element containing the radio buttons and associated messages.
 *     </span>
 *   </li>
 *   <li>
 *     <span class="b2-regular">
 *       A legend (<code>legend</code>) defined by the <code>legend</code> prop.
 *     </span>
 *   </li>
 *   <li>
 *     <span class="b2-regular">
 *       An optional hint (<code>hint</code>) defined by the <code>hint</code> prop.
 *     </span>
 *   </li>
 *   <li>
 *     <span class="b2-regular">
 *       A group of individual <code>AvRadioButton</code> components provided through the
 *       <code>default</code> slot.
 *     </span>
 *   </li>
 *   <li>
 *     <span class="b2-regular">
 *       An optional error or success message displayed below the group.
 *     </span>
 *   </li>
 * </ul>
 */
const meta: Meta<AvRadioButtonSetProps> = {
  title: 'Components/Interaction/Radios/AvRadioButtonSet',
  component: AvRadioButtonSet,
  tags: ['autodocs'],
  argTypes: {
    id: { control: 'text' },
    name: { type: { name: 'string', required: true }, control: 'text' },
    modelValue: { control: 'text' },
    legend: { control: 'text' },
    disabled: { control: 'boolean' },
    disabledTooltip: { control: 'text' },
    required: { control: 'boolean' },
    small: { control: 'boolean' },
    inline: { control: 'boolean' },
    errorMessage: { control: 'text' },
    validMessage: { control: 'text' },
    hint: { control: 'text' },
  },
  args: {
    name: 'RadioButtonSet',
    modelValue: '1',
    legend: '',
    disabled: false,
    disabledTooltip: '',
    required: false,
    small: false,
    inline: false,
    errorMessage: '',
    validMessage: '',
    hint: '',
  },
}

export default meta

const Template: StoryFn<AvRadioButtonSetProps> = args => ({
  components: { AvRadioButtonSet, AvRadioButton },
  setup () {
    return { args }
  },
  template: `
    <AvRadioButtonSet v-bind="args" v-model="args.modelValue">
      <AvRadioButton value="1">
        <span>First option</span>
      </AvRadioButton>
      <AvRadioButton value="2">
        <span>Second option</span>
      </AvRadioButton>
    </AvRadioButtonSet>
  `,
})

export const Default = Template.bind({})
Default.args = {
  name: 'Default',
}
Default.parameters = {
  docs: {
    source: {
      code: `
        <AvRadioButtonSet v-model="selected" name="example" legend="Choose an option">
          <AvRadioButton value="1">
            <span>First option</span>
          </AvRadioButton>
          <AvRadioButton value="2">
            <span>Second option</span>
          </AvRadioButton>
        </AvRadioButtonSet>
      `,
    },
  },
}

export const WithVFor: StoryFn<AvRadioButtonSetProps> = args => ({
  components: { AvRadioButtonSet, AvRadioButton },
  setup () {
    const options = [
      { value: '1', label: 'First option' },
      { value: '2', label: 'Second option' },
      { value: '3', label: 'Third option' },
    ]

    return { args, options }
  },
  template: `
    <AvRadioButtonSet v-bind="args" v-model="args.modelValue">
      <AvRadioButton
        v-for="option in options"
        :key="option.value"
        :value="option.value"
        :label="option.label"
      />
    </AvRadioButtonSet>
  `,
})

WithVFor.args = {
  name: 'WithVFor',
  modelValue: '2',
  legend: 'Choose an option',
}

export const Inline = Template.bind({})
Inline.args = {
  name: 'Inline',
  inline: true,
}

export const Disabled = Template.bind({})
Disabled.args = {
  name: 'Disabled',
  disabled: true,
}

export const DisabledWithTooltip = Template.bind({})
DisabledWithTooltip.args = {
  name: 'DisabledWithTooltip',
  disabled: true,
  disabledTooltip: 'This group is unavailable',
}

export const Small = Template.bind({})
Small.args = {
  name: 'Small',
  small: true,
}

export const Required = Template.bind({})
Required.args = {
  name: 'Required',
  required: true,
  legend: 'Choose an option',
}

export const Error = Template.bind({})
Error.args = {
  name: 'Error',
  errorMessage: 'This is an error message',
}

export const SuccessInline = Template.bind({})
SuccessInline.args = {
  name: 'SuccessInline',
  inline: true,
  validMessage: 'This is a success message',
}
