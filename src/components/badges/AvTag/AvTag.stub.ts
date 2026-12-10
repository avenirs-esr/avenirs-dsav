import type { PropType } from 'vue'
import { AvInteractivePropsStub } from '@/types/interfaces.stub'

export const AvTagStub = defineComponent({
  name: 'AvTag',
  props: {
    ...AvInteractivePropsStub,
    label: {
      type: String,
      required: true
    },
    tagName: {
      type: String as PropType<'p' | 'button'>,
      default: 'p'
    },
    icon: {
      type: String,
      required: false
    },
    small: {
      type: Boolean,
      required: false
    },
    iconOnly: {
      type: Boolean,
      required: false
    },
    selectable: {
      type: Boolean,
      required: false
    },
    selected: {
      type: Boolean,
      required: false
    },
    value: {
      type: [String, Number, Boolean] as PropType<string | number | boolean>,
      required: false
    }
  },
  template: `
    <button v-if="selectable" @click="$emit('select')" data-testid="av-tag-stub">{{ label }}</button>
    <div v-else data-testid="av-tag-stub">{{ label }}</div>
  `
})
