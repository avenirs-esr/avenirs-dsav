<script lang="ts" setup>
import type { ComponentPublicInstance } from 'vue'
import { nextTick } from 'vue'
import { usePopover } from '@/components/overlay/popovers/AvPopover/use-popover'
import { useFocusTrap } from '@/composables'

/**
 * AvPopover component props.
 */
export interface AvPopoverProps {
  /**
   * Popover width.
   * @default 'fit-content'
   */
  width?: string

  /**
   * Internal popover padding.
   * @default 'var(--spacing-md)'
   */
  padding?: string
}

const { width = 'fit-content', padding = 'var(--spacing-md)' } = defineProps<AvPopoverProps>()

defineSlots<{
  /**
   * Slot for the popover trigger.
   * Provides the prop:
   * - toggle: function to open/close the popover
   */
  trigger: (props: {
    toggle: () => void
  }) => void

  /**
   * Slot for the popover content.
   * Provides the prop:
   * - close: function to close the popover
   */
  popover: (props: { close: () => void }) => void
}>()

const triggerRef = ref<HTMLElement | null>(null)
const popoverRef = ref<HTMLElement | null>(null)

const {
  showPopover,
  popoverPosition,
  popoverMaxHeight,
  isPositioned,
  togglePopover,
  closePopover
} = usePopover(triggerRef, popoverRef)

const popoverStyle = computed(() => ({
  top: `${popoverPosition.value.top}rem`,
  left: `${popoverPosition.value.left}rem`,
  maxHeight: popoverMaxHeight.value === null ? undefined : `${popoverMaxHeight.value}rem`,
  visibility: isPositioned.value ? undefined : 'hidden' as const
}))
const { initializeFocusTrap, cleanupFocusTrap } = useFocusTrap(popoverRef, closePopover)

function setTriggerRef (el: Element | ComponentPublicInstance | null) {
  if (!el) {
    triggerRef.value = null
    return
  }

  if (el instanceof HTMLElement) {
    triggerRef.value = el
    return
  }

  const possibleHTMLElement = (el as ComponentPublicInstance<{ $el: HTMLElement }>).$el

  if (possibleHTMLElement instanceof HTMLElement) {
    triggerRef.value = possibleHTMLElement
  }
  else {
    triggerRef.value = null
  }
}

defineExpose({ setTriggerRef, triggerRef })

watch([showPopover, isPositioned], async ([isOpen, positioned], [wasOpen, wasPositioned]) => {
  if (!isOpen) {
    if (wasOpen) {
      cleanupFocusTrap()
    }
    return
  }
  if (positioned && !(wasOpen && wasPositioned)) {
    await nextTick()
    initializeFocusTrap()
  }
})

onBeforeUnmount(() => {
  cleanupFocusTrap()
})
</script>

<template>
  <div class="av-popover-wrapper av-row">
    <div
      :ref="setTriggerRef"
      class="av-popover-trigger-wrapper av-row av-flex-fill"
    >
      <slot
        name="trigger"
        :toggle="togglePopover"
      />
    </div>

    <Teleport to="body">
      <div
        v-if="showPopover"
        ref="popoverRef"
        role="dialog"
        aria-modal="false"
        tabindex="-1"
        class="av-popover av-radius-lg av-col"
        :style="popoverStyle"
        @keydown.esc.prevent="closePopover"
      >
        <slot
          name="popover"
          :close="closePopover"
        />
      </div>
    </Teleport>
  </div>
</template>

<style lang="scss" scoped>
* {
  box-sizing: border-box;
}

.av-popover {
  position: absolute;
  background: var(--dialog);
  border: 1px solid var(--dark-background-primary2);
  box-shadow: 0 var(--spacing-xxs) var(--spacing-xs) rgba(0, 0, 0, 0.15);
  z-index: 9999;
  width: v-bind('width');
  max-width: calc(100dvw - 2rem);
  max-width: calc(100vw - 2rem);
  overflow: auto;
  padding: v-bind('padding');
  animation: fadeIn 0.2s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-0.5rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
