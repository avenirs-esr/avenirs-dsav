import type { AvSelectOption } from '@/components/interaction/selects/AvSelect/AvSelect.types'

export const SelectCollapseOptionStub = defineComponent({
  name: 'SelectCollapseOption',
  props: {
    option: {
      type: Object as () => AvSelectOption,
      required: true,
    },
    modelValue: {
      type: Array as () => (string | number)[],
      default: () => [],
    },
    multiple: {
      type: Boolean,
      default: false,
    },
    listId: {
      type: String,
      required: true,
    },
    ungrouped: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['update:modelValue', 'select'],
  template: `
    <div data-testid="select-collapse-option-stub" />
  `,
})
