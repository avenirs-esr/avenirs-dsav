<script setup lang="ts">
import type { ComputedRef } from 'vue'
import AvTag from '@/components/badges/AvTag/AvTag.vue'
import { removeDuplicates } from '@/utils'

/**
 * Represents an option in the AvTagPicker component.
 */
export interface AvTagPickerOption {
  /**
   * Label displayed for the option.
   */
  label: string

  /**
   * Value associated with the option.
   */
  value: string
}

/**
 * Basic props common to AvTagPicker in single or multiple mode.
 */
interface AvTagPickerBaseProps {
  /**
   * List of options available in the picker.
   */
  options: AvTagPickerOption[]

  /**
   * Label displayed above the picker.
   */
  label?: string

  /**
   * Typography class applied to label.
   * @default 'b2-regular'
   */
  labelTypographyClass?: string

  /**
   * Determines if the options should flexibly fill the available space.
   * @default false
   */
  flexFill?: boolean
}

/**
 * AvTagPicker component props in single selection mode.
 */
export interface AvTagPickerSingleProps extends AvTagPickerBaseProps {
  /**
   * Multiple mode disabled.
   * @default false
   */
  multiple?: false

  /**
   * Option selected.
   */
  selected?: string

  /**
   * Method called when changing selection.
   * @param selected The selected option.
   */
  handleSelectChange: (selected: AvTagPickerOption) => void
}

/**
 * AvTagPicker component props in multiple selection mode.
 */
export interface AvTagPickerMultipleProps extends AvTagPickerBaseProps {
  /**
   * Enables multiple selection mode.
   */
  multiple: true

  /**
   * Options selected.
   */
  selected?: string[]

  /**
   * Method called when changing selection.
   * @param selected The selected options.
   */
  handleSelectChange: (selected: AvTagPickerOption[]) => void
}

/**
 * AvTagPicker component props which can be in single or multiple mode.
 */
export type AvTagPickerProps = AvTagPickerSingleProps | AvTagPickerMultipleProps

const {
  label,
  labelTypographyClass = 'b2-regular',
  multiple,
  options,
  selected,
  flexFill = false,
  handleSelectChange,
} = defineProps<AvTagPickerProps>()

const renderedOptions: ComputedRef<AvTagPickerOption[]> = computed(() => removeDuplicates<AvTagPickerOption>(options))

function getSelectedOptions (selected?: string | string[]): string[] {
  if (!selected) {
    return !multiple && options.length > 0 ? [options[0].value] : []
  }
  if (Array.isArray(selected)) {
    return selected
  }
  return [selected]
}

const selectedOptions = ref<string[]>([])

function isOptionSelected (option: AvTagPickerOption): boolean {
  return selectedOptions.value.includes(option.value)
}

function toggleOption (option: AvTagPickerOption): void {
  if (multiple) {
    const isSelected = isOptionSelected(option)
    if (isSelected) {
      selectedOptions.value = selectedOptions.value.filter(selectedOption => selectedOption !== option.value)
    }
    else {
      selectedOptions.value.push(option.value)
    }
    handleSelectChange(options.filter(option => selectedOptions.value.includes(option.value)))
  }
  else {
    selectedOptions.value = [option.value]
    handleSelectChange(option)
  }
}

function getDisabled (option: AvTagPickerOption): boolean {
  return isOptionSelected(option) && !multiple
}

watch(() => selected, (newSelected) => {
  selectedOptions.value = getSelectedOptions(newSelected)
}, { immediate: true })
</script>

<template>
  <div class="av-tag-picker av-col av-row--md av-gap-xs">
    <span
      v-if="label"
      class="av-tag-picker__label av-row av-align-center av-text-text2"
      :class="[labelTypographyClass]"
    >
      {{ label }}
    </span>

    <template v-if="flexFill">
      <div
        v-for="option in renderedOptions"
        :key="option.value"
        class="av-row av-flex-fill"
        data-testid="av-tag-picker"
        :data-option="option.value"
      >
        <AvTag
          class="av-row av-align-center av-justify-center av-flex-fill"
          :label="option.label"
          :disabled="getDisabled(option)"
          selectable
          :selected="isOptionSelected(option)"
          @select="() => toggleOption(option)"
        />
      </div>
    </template>
    <div
      v-else
      class="av-row av-wrap av-gap-xs"
    >
      <div
        v-for="option in renderedOptions"
        :key="option.value"
        data-testid="av-tag-picker"
        :data-option="option.value"
      >
        <AvTag
          :label="option.label"
          :disabled="getDisabled(option)"
          selectable
          :selected="isOptionSelected(option)"
          @select="() => toggleOption(option)"
        />
      </div>
    </div>
  </div>
</template>
