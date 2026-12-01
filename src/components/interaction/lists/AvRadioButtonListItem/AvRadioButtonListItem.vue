<script lang="ts" setup>
import type { Slot } from 'vue'
import type { AvListItem } from '@/components/interaction/lists'
import type { AvInteractiveProps } from '@/types/interfaces.types'

export interface AvRadioButtonListItemProps extends AvInteractiveProps {
  /**
   * Unique ID of the radio button list item
   */
  id: string

  /**
   * Unique ID of the parent radio button list.
   * Used to generate radio button IDs and group related radio buttons.
   */
  listId: string

  /**
   * Label for the radio button list item
   */
  label?: string

  /**
   * Icon to display alongside the radio button list item
   */
  icon?: string

  /**
   * ARIA label for the list item when clickable.
   */
  ariaLabel?: string

  /**
   * ID of an element that describes the list item.
   */
  ariaDescribedby?: string
}

const { id, listId, ariaLabel, ariaDescribedby } = defineProps<AvRadioButtonListItemProps>()

const emit = defineEmits<{
  select: []
}>()

defineSlots<{
  /**
   * Default slot used to fully customize the radio label.
   * When provided, this slot replaces the default `label` prop.
   */
  default?: Slot
}>()

const model = defineModel<string>({ required: true })

const isPointerInteraction = ref(false)

function handlePointerDown () {
  isPointerInteraction.value = true
}

function handleModelUpdate (value: string | number | boolean) {
  model.value = String(value)

  if (isPointerInteraction.value) {
    emit('select')
    isPointerInteraction.value = false
  }
}
</script>

<template>
  <AvListItem
    :aria-label="ariaLabel"
    :aria-describedby="ariaDescribedby"
    data-testid="av-radio-button-list-item"
    @pointerdown="handlePointerDown"
  >
    <AvRadioButton
      :id="`${listId}-${id}-radio-button`"
      :model-value="model"
      :value="id"
      :name="`${listId}-radio-button`"
      :label="label"
      :icon="icon"
      :disabled="disabled"
      :disabled-tooltip="disabledTooltip"
      @update:model-value="handleModelUpdate"
    >
      <template
        v-if="$slots.default"
        #default
      >
        <slot />
      </template>
    </AvRadioButton>
  </AvListItem>
</template>
