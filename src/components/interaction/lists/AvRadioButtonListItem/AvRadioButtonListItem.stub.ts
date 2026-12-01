import { AvInteractivePropsStub } from '@/types/interfaces.stub'

export const AvRadioButtonListItemStub = defineComponent({
  name: 'AvRadioButtonListItem',
  props: {
    ...AvInteractivePropsStub,
    id: { type: String, required: true },
    listId: { type: String, required: true },
    label: String,
    icon: String,
    ariaLabel: String,
    ariaDescribedby: String,
    modelValue: { type: String, required: true },
  },
  emits: ['update:modelValue', 'select'],
  template: `
    <div class="av-radio-button-list-item-stub">
      <input
        type="radio"
        :id="id"
        :name="listId"
        :value="id"
        :checked="modelValue === id"
        :disabled="disabled"
        @change="$emit('update:modelValue', id)"
        :data-testid="'radio-button-' + id"
      />
      <label :for="id">
        <slot>{{ label }}</slot>
      </label>
    </div>
  `,
})
