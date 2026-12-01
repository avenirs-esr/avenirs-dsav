import { AvInteractivePropsStub } from '@/types/interfaces.stub'

export const AvRadioButtonSetStub = defineComponent({
  name: 'AvRadioButtonSet',
  props: {
    ...AvInteractivePropsStub,
    id: String,
    name: String,
    legend: String,
    modelValue: {
      type: [String, Number, Boolean],
      default: undefined,
    },
    required: Boolean,
    small: Boolean,
    inline: Boolean,
    errorMessage: String,
    validMessage: String,
    hint: String,
  },
  emits: ['update:modelValue'],
  template: '<div class="av-radio-button-set-stub" data-testid="av-radio-button-set-stub"><slot /></div>',
})
