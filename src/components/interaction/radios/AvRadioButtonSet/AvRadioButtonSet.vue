<script lang="ts" setup>
import type { Slot, VNode, VNodeArrayChildren } from 'vue'
import type { AvInteractiveProps } from '@/types/interfaces.types'
import { cloneVNode, Fragment, useSlots } from 'vue'
import { AvRadioButton } from '@/components/interaction/radios'

/**
 * AvRadioButtonSet component props.
 */
export interface AvRadioButtonSetProps extends AvInteractiveProps {
  /**
   * ID of the legend element
   * @default `radio-button-set-${crypto.randomUUID()}`
   */
  id?: string

  /**
   * Name of the radio group, applied to each radio `<input name>`.
   * Used for form submission and accessibility.
   */
  name: string

  /**
   * Label (legend) for the radio group, rendered visually as a title.
   * Helps screen readers understand the group context.
   * @default ''
   */
  legend?: string

  /**
   * Current selected value in the radio group.
   * Must match one of the options values.
   */
  modelValue: string | number | boolean | undefined

  /**
   * If true, marks the group as required and shows a required indicator.
   * @default false
   */
  required?: boolean

  /**
   * If true, displays the radio buttons in compact (small) mode.
   * @default false
   */
  small?: boolean

  /**
   * If true, displays the radio buttons inline (horizontally).
   * @default false
   */
  inline?: boolean

  /**
   * Optional global error message displayed below the group.
   * If set, indicates a validation error.
   */
  errorMessage?: string

  /**
   * Optional global valid message displayed below the group.
   * If set, confirms successful validation.
   */
  validMessage?: string

  /**
   * Optional hint text displayed below the legend.
   * Provides guidance or extra information.
   */
  hint?: string
}

const {
  id,
  name,
  legend = '',
  modelValue,
  disabled = false,
  disabledTooltip,
  required = false,
  small = false,
  inline = false,
  errorMessage,
  validMessage,
  hint = '',
} = defineProps<AvRadioButtonSetProps>()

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
   * Default slot accepts one or more AvRadioButton components.
   *
   * @slot default
   */
  default?: Slot
}>()

const realId = computed(() => id ?? `radio-button-set-${crypto.randomUUID()}`)

const message = computed(() => errorMessage || validMessage)

const describedByElement = computed(() =>
  message.value ? `messages-${realId.value}` : undefined,
)

type AvRadioButtonNode = VNode & { type: typeof AvRadioButton }

const slots = useSlots()

function isAvRadioButton (node: unknown): node is AvRadioButtonNode {
  return (
    node !== null
    && node !== undefined
    && typeof node === 'object'
    && 'type' in node
    && node.type === AvRadioButton
  )
}

function flattenRadioButtonNodes (
  nodes: VNodeArrayChildren | undefined,
): AvRadioButtonNode[] {
  if (!nodes) {
    return []
  }

  return nodes.flatMap((node) => {
    if (!node || typeof node !== 'object' || !('type' in node)) {
      return []
    }

    if (node.type === Fragment && Array.isArray(node.children)) {
      return flattenRadioButtonNodes(node.children)
    }

    return isAvRadioButton(node) ? [node] : []
  })
}

const radios = computed(() => flattenRadioButtonNodes(slots.default?.()))

function onChange (value: string | number | boolean) {
  if (value !== modelValue) {
    emit('update:modelValue', value)
  }
}

function getRadioProps (radio: AvRadioButtonNode) {
  return {
    modelValue,
    name,
    disabled: radio.props?.disabled ?? disabled,
    disabledTooltip: radio.props?.disabledTooltip ?? disabledTooltip,
    small,
  }
}

function cloneRadio (radio: AvRadioButtonNode) {
  return cloneVNode(radio, getRadioProps(radio), true)
}
</script>

<template>
  <AvFieldset
    :id="realId"
    :legend="legend"
    :hint="hint"
    :required="required"
    :disabled="disabled"
    :disabled-tooltip="disabledTooltip"
    :aria-labelledby="realId"
    :aria-describedby="describedByElement"
    :role="(errorMessage || validMessage) ? 'group' : undefined"
    :error-message="errorMessage"
    :success-message="validMessage"
    :inline="inline"
  >
    <component
      :is="cloneRadio(radio)"
      v-for="(radio, index) in radios"
      :key="index"
      @update:model-value="onChange"
    />
  </AvFieldset>
</template>
