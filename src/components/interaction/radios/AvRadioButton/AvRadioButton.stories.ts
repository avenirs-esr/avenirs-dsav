import type { Meta, StoryFn } from '@storybook/vue3'
import type { AvRadioButtonProps } from '@/components/interaction/radios/AvRadioButton/AvRadioButton.vue'
import AvRadioButton from '@/components/interaction/radios/AvRadioButton/AvRadioButton.vue'

/**
 * <h1 class="n1">Radio buttons - <code>AvRadioButton</code></h1>
 *
 * <h2 class="n2">✨ Introduction</h2>
 *
 * <p>
 *   <span class="b2-regular">
 *     The <code>AvRadioButton</code> component represents an individual radio button, allowing users to
 *     select a single option from a group of choices.
 *   </span>
 * </p>
 *
 * <p>
 *   <span class="b2-regular">
 *     It supports customizable labels, optional descriptions, custom icons, and disabled states.
 *   </span>
 * </p>
 *
 * <p>
 *   <span class="b2-regular">
 *     The component uses <code>v-model</code> through the <code>modelValue</code> prop and emits
 *     <code>update:modelValue</code> when selected.
 *   </span>
 * </p>
 *
 * <p>
 *   <span class="b2-regular">
 *     <code>AvRadioButton</code> can be used independently or as a child of <code>AvRadioButtonSet</code>,
 *     which provides shared properties to its radio buttons and manages their selection state.
 *   </span>
 * </p>
 *
 * <h2 class="n2">🏗️ Structure</h2>
 *
 * <ul>
 *   <li>
 *     <span class="b2-regular">
 *       <strong>Radio input:</strong> Native radio input, visually hidden but accessible.
 *     </span>
 *   </li>
 *   <li>
 *     <span class="b2-regular">
 *       <strong>Radio icon:</strong> Visual representation of the selected or unselected state.
 *     </span>
 *   </li>
 *   <li>
 *     <span class="b2-regular">
 *       <strong>Custom icon:</strong> Optional icon displayed between the radio button and its label.
 *     </span>
 *   </li>
 *   <li>
 *     <span class="b2-regular">
 *       <strong>Label:</strong> Displays the option text or custom content provided through the default slot.
 *     </span>
 *   </li>
 *   <li>
 *     <span class="b2-regular">
 *       <strong>Description:</strong> Optional supporting text displayed below the label.
 *     </span>
 *   </li>
 * </ul>
 */
const meta: Meta<AvRadioButtonProps> = {
  title: 'Components/Interaction/Radios/AvRadioButton',
  component: AvRadioButton,
  tags: ['autodocs'],
  argTypes: {
    value: { control: 'text' },
    modelValue: { control: 'text' },
    icon: { control: 'text' },
    label: { control: 'text' },
    description: { control: 'text' },
    name: { control: 'text' },
    disabled: { control: 'boolean' },
    disabledTooltip: { control: 'text' },
    small: { control: 'boolean' },
  },
  args: {
    value: 'option1',
    modelValue: 'option1',
    label: 'Choice 1',
    description: 'This is choice 1',
    name: 'radio-group',
    disabled: false,
    disabledTooltip: undefined,
    small: false,
  },
}

export default meta

const Template: StoryFn<AvRadioButtonProps> = args => ({
  components: { AvRadioButton },
  setup () {
    const selected = ref(args.modelValue)

    return { args, selected }
  },
  template: `<AvRadioButton v-bind="args" v-model="selected" />`,
})

const TemplateWithSlot: StoryFn<AvRadioButtonProps> = args => ({
  components: { AvRadioButton },
  setup () {
    const selected = ref(args.modelValue)

    return { args, selected }
  },
  template: `
    <AvRadioButton v-bind="args" v-model="selected">
      <span>This is the first choice</span>
    </AvRadioButton>
  `,
})

export const Default = Template.bind({})
Default.args = {}
Default.parameters = {
  docs: {
    source: {
      code: `
        <AvRadioButton
          v-model="selected"
          value="option1"
          name="radio-group"
          label="Choice 1"
          description="This is choice 1"
        />
      `,
    },
  },
}

export const WithSlot = TemplateWithSlot.bind({})
WithSlot.args = {}
WithSlot.parameters = {
  docs: {
    source: {
      code: `
        <AvRadioButton
          v-model="selected"
          value="option1"
          name="radio-group"
        >
          <span>This is the first choice</span>
        </AvRadioButton>
      `,
    },
  },
}

export const WithIcon = Template.bind({})
WithIcon.args = {
  icon: 'mdi:administrator',
}
WithIcon.parameters = {
  docs: {
    source: {
      code: `
        <AvRadioButton
          v-model="selected"
          value="option1"
          name="radio-group"
          label="Choice 1"
          icon="mdi:administrator"
        />
      `,
    },
  },
}

export const Small = Template.bind({})
Small.args = {
  small: true,
}
Small.parameters = {
  docs: {
    source: {
      code: `
        <AvRadioButton
          v-model="selected"
          value="option1"
          name="radio-group"
          label="Choice 1"
          :small="true"
        />
      `,
    },
  },
}

export const Disabled = Template.bind({})
Disabled.args = {
  disabled: true,
  modelValue: 'option2',
}
Disabled.parameters = {
  docs: {
    source: {
      code: `
        <AvRadioButton
          v-model="selected"
          value="option1"
          name="radio-group"
          label="Choice 1"
          :disabled="true"
        />
      `,
    },
  },
}

export const DisabledWithTooltip = Template.bind({})
DisabledWithTooltip.args = {
  disabled: true,
  modelValue: 'option2',
  disabledTooltip: 'This option is currently unavailable.',
}
DisabledWithTooltip.parameters = {
  docs: {
    source: {
      code: `
        <AvRadioButton
          v-model="selected"
          value="option1"
          name="radio-group"
          label="Choice 1"
          :disabled="true"
          disabled-tooltip="This option is currently unavailable."
        />
      `,
    },
  },
}

export const Unselected = Template.bind({})
Unselected.args = {
  modelValue: 'option2',
}
Unselected.parameters = {
  docs: {
    source: {
      code: `
        <AvRadioButton
          v-model="selected"
          value="option1"
          name="radio-group"
          label="Choice 1"
        />
      `,
    },
  },
}

export const SelectedDisabled = Template.bind({})
SelectedDisabled.args = {
  disabled: true,
  modelValue: 'option1',
}
SelectedDisabled.parameters = {
  docs: {
    source: {
      code: `
        <AvRadioButton
          v-model="selected"
          value="option1"
          name="radio-group"
          label="Choice 1"
          :disabled="true"
        />
      `,
    },
  },
}

export const SmallDisabled = Template.bind({})
SmallDisabled.args = {
  small: true,
  disabled: true,
  modelValue: 'option2',
}
SmallDisabled.parameters = {
  docs: {
    source: {
      code: `
        <AvRadioButton
          v-model="selected"
          value="option1"
          name="radio-group"
          label="Choice 1"
          :small="true"
          :disabled="true"
        />
      `,
    },
  },
}
