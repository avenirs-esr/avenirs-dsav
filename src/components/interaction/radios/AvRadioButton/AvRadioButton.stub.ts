import { AvInteractivePropsStub } from '@/types/interfaces.stub'

export const AvRadioButtonStub = defineComponent({
  name: 'AvRadioButton',
  props: {
    ...AvInteractivePropsStub,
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
  template: '<div class="av-radio-button-stub"><slot /></div>',
})
