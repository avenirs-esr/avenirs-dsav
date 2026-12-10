<script setup lang="ts" generic="T = string">
import type { AvInteractiveProps } from '@/types/interfaces.types'
import AvIcon from '@/components/base/AvIcon/AvIcon.vue'
import AvTooltip from '@/components/overlay/tooltips/AvTooltip/AvTooltip.vue'
import { getAvTooltipContent, isAvTooltipEnabled } from '@/components/overlay/tooltips/AvTooltip/utils'
import { ICONS_DATA_URL } from '@/tokens/icons'

/**
 * AvTag component props.
 */
export type AvTagProps<T = string> = AvInteractiveProps & {
  /**
   * Displayed tag label.
   */
  label: string

  /**
   * Tag name used for the tag (should be 'p' ou 'button').
   * @default 'p'
   */
  tagName?: 'p' | 'button'

  /**
   * Icon to display in the tag. Can be a name or an icon configuration.
   */
  icon?: string

  /**
   * Display the tag in a small version.
   */
  small?: boolean

  /**
   * Display the tag in icon only version.
   */
  iconOnly?: boolean
} & ({
  /**
   * Make the tag selectable.
   */
  selectable: true

  /**
   * Indicated if the tag is selected.
   * @available if selectable is true
   */
  selected?: boolean

  /**
   * Tag value (useful in a selectable tags list).
   * @available if selectable is true
   */
  value?: T
} | {
  /**
   * Indicated if the tag is selected.
   */
  selectable?: false
})

const {
  label,
  tagName = 'p',
  icon,
  disabled,
  small,
  iconOnly,
  ...rest
} = defineProps<AvTagProps<T>>()

const emit = defineEmits<{
  /**
   * Event emitted when the tag is clicked in selectable mode.
   * @event select
   * @param payload Tuple containing the tag value and its new selected state.
   */
  (e: 'select', payload: [T | undefined, boolean]): void
}>()

const is = computed(() => {
  return (disabled || rest.selectable) ? 'button' : tagName
})

const styleVars = computed(() => ({
  '--icon-path': `url(${ICONS_DATA_URL.MDI_CHECK_CIRCLE_OUTLINE})`,
}))

function handleClick () {
  if (!disabled && rest.selectable) {
    emit('select', [rest.value, rest.selected ?? false])
  }
}
</script>

<template>
  <AvTooltip
    :content="getAvTooltipContent({ content: label, disabled, disabledTooltip })"
    :disabled="!isAvTooltipEnabled({ iconOnly, disabled, disabledTooltip })"
    :force-focusable="isAvTooltipEnabled({ iconOnly, disabled, disabledTooltip }) && tagName !== 'button'"
  >
    <component
      :is="is"
      :aria-pressed="rest.selectable ? rest.selected : undefined"
      class="av-tag av-row av-gap-xxs av-align-center"
      :disabled="disabled"
      :class="{
        'av-tag--sm av-py-xxxs av-px-xs av-radius-lg': small,
        'av-py-xxs av-px-sm av-radius-xl': !small,
      }"
      v-bind="$attrs"
      :style="styleVars"
      @click="handleClick"
    >
      <AvIcon
        v-if="icon"
        :size="small ? 0.875 : 1"
        :name="icon"
        :title="iconOnly ? label : undefined"
      />
      <template v-if="!iconOnly">
        <span :class="small ? 'caption-regular' : 'b2-regular'">{{ label }}</span>
      </template>
    </component>
  </AvTooltip>
</template>

<style lang="scss" scoped>
.av-tag {
  display: inline-flex;
  color: var(--text1);
  background-color: var(--light-background-neutral);
  width: fit-content;
  margin: 0;

  &:after {
    display: block;
  }

  &[aria-pressed='true'] {
    color: var(--color-primary-text-flat);
    background-color: var(--color-primary-bg-flat);
    border: 1px solid var(--color-primary-text);
    position: relative;

    &::after,
    &::before {
      content: "";
      display: inline-block;
      flex: 0 0 auto;
      height: var(--dimension-md);
      margin: calc(var(--spacing-xs) * -1);
      -webkit-mask-size: 100% 100%;
      mask-size: 100% 100%;
      position: absolute;
      right: var(--spacing-none);
      top: var(--spacing-none);
      width: var(--dimension-md);
    }

    &::before {
      background-color: var(--other-background-base);
      border-radius: var(--radius-full);
    }

    &::after {
      background-color: inherit;
      -webkit-mask-image: var(--icon-path);
      mask-image: var(--icon-path);
    }
  }

  .caption-regular,
  .b2-regular {
    color: inherit;
  }
}

button.av-tag:not([disabled]) {
  background-color: var(--color-primary-bg-flat);
  color: var(--color-primary-text-flat);
  border: 1px solid var(--color-primary-text);

  &:not([aria-pressed='true']) {
    background-color: var(--color-primary-bg);
    color: var(--color-primary-text);
  }

  &:hover, &:focus {
    background-color: var(--color-primary-hover-bg);
    color: var(--color-primary-hover-text);
  }
}

button.av-tag[disabled] {
  cursor: not-allowed;

  &:not([aria-pressed='true']) {
    opacity: 0.6;
  }
}
</style>
