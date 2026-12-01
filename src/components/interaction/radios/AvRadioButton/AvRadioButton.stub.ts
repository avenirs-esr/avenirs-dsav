import { AvInteractivePropsStub } from '@/types/interfaces.stub'

export const AvRadioButtonStub = defineComponent({
  name: 'AvRadioButton',
  props: {
    ...AvInteractivePropsStub,
    id: { type: String, required: false },
    value: {
      type: [String, Number, Boolean],
      required: true,
    },
    modelValue: {
      type: [String, Number, Boolean],
      default: undefined,
    },
    icon: String,
    label: String,
    description: String,
    name: {
      type: String,
      default: '',
    },
    small: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['update:modelValue'],
  template: `
    <div class="av-radio-button-stub">
      <input
        :id="id"
        type="radio"
        :name="name"
        :value="value"
        :checked="modelValue === value"
        :disabled="disabled"
        @change="$emit('update:modelValue', value)"
      />
      <label v-if="label" :for="id">
        <slot>{{ label }}</slot>
      </label>
      <slot v-else />
    </div>
  `,
})
