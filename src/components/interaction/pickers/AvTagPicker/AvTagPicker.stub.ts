import type { PropType } from 'vue'
import type { AvTagPickerOption, AvTagPickerProps } from '@/components/interaction/pickers/AvTagPicker/AvTagPicker.vue'

export const AvTagPickerStub = defineComponent({
  name: 'AvTagPicker',
  props: {
    options: {
      type: Array as PropType<AvTagPickerOption[]>,
      required: true,
    },
    selected: {
      type: [String, Array] as PropType<string | string[]>,
      default: undefined,
    },
    multiple: {
      type: Boolean,
      default: false,
    },
    flexFill: {
      type: Boolean,
      default: false,
    },
    label: {
      type: String,
      default: undefined,
    },
    labelTypographyClass: {
      type: String,
      default: 'b2-regular',
    },
    handleSelectChange: {
      type: Function as PropType<AvTagPickerProps['handleSelectChange']>,
      required: true,
    },
  },
  template: `
    <div class="av-tag-picker-stub">
      <button
        v-for="option in options"
        :key="option.value"
        :data-testid="'option-' + option.value"
        :disabled="!multiple && selected === option.value"
        @click="handleSelectChange(multiple ? [...(Array.isArray(selected) ? selected : []), option.value].map(value => options.find(option => option.value === value)).filter(Boolean) : option)"
      >
        {{ option.label }}
      </button>
    </div>
  `,
})
