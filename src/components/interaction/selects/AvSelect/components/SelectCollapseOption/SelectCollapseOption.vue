<script lang="ts" setup>
import type { AvSelectOption } from '@/components/interaction/selects/AvSelect/AvSelect.types'
import AvCheckboxListItem from '@/components/interaction/lists/AvCheckboxListItem/AvCheckboxListItem.vue'
import AvRadioButtonListItem from '@/components/interaction/lists/AvRadioButtonListItem/AvRadioButtonListItem.vue'

export interface SelectCollapseOptionProps {
  option: AvSelectOption
  modelValue: (string | number)[]
  multiple: boolean
  listId: string
  ungrouped?: boolean
}

defineProps<SelectCollapseOptionProps>()

const emit = defineEmits<{
  'update:modelValue': [values: (string | number)[]]
  'select': []
}>()

function optionToListItemProps (option: AvSelectOption) {
  return {
    'id': option.value.toString(),
    'aria-label': option.label,
    'label': option.label,
    'icon': option.icon,
    'disabled': option.disabled ?? false,
    'disabled-tooltip': option.disabledTooltip,
  }
}
</script>

<template>
  <AvCheckboxListItem
    v-if="multiple"
    v-bind="optionToListItemProps(option)"
    :class="{ 'ungroup-option': ungrouped }"
    :model-value="modelValue"
    :list-id="listId"
    data-testid="select-collapse-option"
    @update:model-value="emit('update:modelValue', $event)"
  />

  <AvRadioButtonListItem
    v-else
    v-bind="optionToListItemProps(option)"
    :class="{ 'ungroup-option': ungrouped }"
    :model-value="String(modelValue[0])"
    :list-id="listId"
    data-testid="select-collapse-option"
    @update:model-value="emit('update:modelValue', [$event])"
    @select="emit('select')"
  />
</template>

<style lang="scss" scoped>
.ungroup-option {
  :deep(.av-fieldset__element) {
    padding-left: 0 !important;
  }
}
</style>
