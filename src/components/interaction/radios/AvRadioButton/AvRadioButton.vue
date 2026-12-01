<script lang="ts" setup>
import type { Slot } from 'vue'
import type { AvInteractiveProps } from '@/types/interfaces.types'
import AvIcon from '@/components/base/AvIcon/AvIcon.vue'
import { FLUENT_ICONS } from '@/tokens'

/**
 * AvRadioButton component props.
 */
export interface AvRadioButtonProps extends AvInteractiveProps {
  /**
   * Unique ID of the radio button.
   * @default `av-radio-button-${crypto.randomUUID()}`
   */
  id?: string

  /**
   * Value of the radio button.
   * This value will be emitted when the radio is selected.
   */
  value: string | number | boolean

  /**
   * Custom icon to add between the radio and the label (Iconify naming convention)
   */
  icon?: string

  /**
   * Model value of the radio button.
   *
   * When used inside an AvRadioButtonSet, this prop is managed by the parent
   * component and does not need to be provided explicitly.
   */
  modelValue?: string | number | boolean

  /**
   * Optional fallback label, used if no custom label slot is provided.
   * Ignored if the `default` slot is used (see slot description).
   */
  label?: string

  /**
   * If true, displays the button in its small version.
   *
   * When used inside an AvRadioButtonSet, this prop is managed by the parent
   * component and does not need to be provided explicitly.
   *
   * @default false
   */
  small?: boolean

  /**
   * Name of the input field.
   *
   * When used inside an AvRadioButtonSet, this prop is managed by the parent
   * component and does not need to be provided explicitly.
   *
   * Must be the same for each AvRadioButton in an AvRadioButtonSet when used
   * independently.
   *
   * @default ''
   */
  name?: string

  /**
   * Optional description shown under the radio label, providing more context.
   */
  description?: string
}

defineOptions({
  inheritAttrs: false,
})

const {
  id,
  value,
  modelValue,
  disabled,
  small = false,
  name = '',
} = defineProps<AvRadioButtonProps>()

const emit = defineEmits<{
  /**
   * Emitted when the selected radio button changes.
   *
   * @event update:modelValue
   * @param value The newly selected value.
   * Can be a `string`, `number`, or `boolean`, depending on the bound data.
   */
  (e: 'update:modelValue', value: string | number | boolean): void
}>()

defineSlots<{
  /**
   * Default slot used to fully customize the radio label.
   * When provided, this slot replaces the default `label` prop.
   */
  default?: Slot
}>()

const realId = computed(() => id ?? `av-radio-button-${crypto.randomUUID()}`)

const isChecked = computed(() => modelValue === value)

const radioIconName = computed(() => {
  if (disabled) {
    return isChecked.value ? FLUENT_ICONS.RADIO_BUTTON_OFF_16_FILLED : FLUENT_ICONS.RADIO_BUTTON_OFF_16_REGULAR
  }
  return isChecked.value ? FLUENT_ICONS.RADIO_BUTTON_16_FILLED : FLUENT_ICONS.RADIO_BUTTON_16_REGULAR
})

const iconColor = computed(() => {
  if (disabled) {
    return isChecked.value ? 'var(--selected-disabled-foreground)' : 'var(--unselected-disabled-foreground)'
  }
  return isChecked.value ? 'var(--dark-background-primary1)' : 'var(--icon)'
})

const iconSize = computed(() => small ? 1.25 : 1.75)

const labelClass = computed(() => {
  if (small) {
    return isChecked.value ? 'caption-bold' : 'caption-regular'
  }
  return isChecked.value ? 'b2-bold' : 'b2-regular'
})
</script>

<template>
  <AvFieldsetElement
    :disabled="disabled"
    :disabled-tooltip="disabledTooltip"
  >
    <div class="av-radio-group av-row av-align-center av-gap-sm">
      <input
        :id="realId"
        type="radio"
        class="av-sr-only"
        :name="name"
        :value="value"
        :checked="isChecked"
        :disabled="disabled"
        v-bind="$attrs"
        @change="emit('update:modelValue', value)"
      >
      <label
        :for="realId"
        class="av-label av-p-none av-radio-button-label"
      >
        <div class="label-container av-row av-gap-xs av-align-center">
          <AvIcon
            class="option-radio"
            :name="radioIconName"
            :color="iconColor"
            :size="iconSize"
          />
          <AvIcon
            v-if="icon"
            class="option-icon"
            :name="icon"
            :color="iconColor"
            :size="iconSize"
          />
          <span
            class="label av-text-text2"
            :class="[labelClass, { 'av-radio-label--disabled': disabled }]"
          >
            <slot>
              <div
                v-if="label || description"
                class="av-col av-gap-none"
              >
                <span :class="labelClass">{{ label }}</span>
                <span class="caption-regular">{{ description }}</span>
              </div>
            </slot>
          </span>
        </div>
      </label>
    </div>
  </AvFieldsetElement>
</template>

<style lang="scss" scoped>
.av-radio-button-label {
  border-radius: var(--border-radius-md);

  .av-sr-only:focus-visible + & {
    outline: 2px solid #005fcc;
    outline-offset: 2px;
  }
}

.av-radio-label--disabled {
  font-style: italic;
}
</style>
