<script setup lang="ts">
import type { Slot } from 'vue'
import AvIconText from '@/components/base/AvIconText/AvIconText.vue'
import AvCard from '@/components/cards/AvCard/AvCard.vue'
import AvTooltip from '@/components/overlay/tooltips/AvTooltip/AvTooltip.vue'
import { useAvBreakpoints } from '@/composables/use-av-breakpoints/use-av-breakpoints'
import { useTextTruncation } from '@/composables/use-text-truncation/use-text-truncation'
import { MDI_ICONS } from '@/tokens'

/**
 * AvFloatingPanel component props.
 */
export interface AvFloatingPanelProps {
  /**
   * Title displayed in the panel header.
   */
  title: string

  /**
   * Subtitle displayed in the panel header.
   */
  subtitle?: string

  /**
   * Icon name (MDI or other iconify icon) displayed next to the title.
   */
  icon?: string

  /**
   * Controls the initial collapsed state of the panel.
   * @default true
   */
  defaultCollapsed?: boolean

  /**
   * Width of the panel.
   * @default 'var(--dimension-8xl)'
   */
  width?: string

  /**
   * ARIA label for the collapse button when the panel is expanded.
   * @default 'Collapse panel'
   */
  collapseLabel?: string

  /**
   * ARIA label for the expand button when the panel is collapsed.
   * @default 'Expand panel'
   */
  expandLabel?: string
}

const {
  title,
  subtitle,
  icon,
  defaultCollapsed = true,
  width = 'var(--dimension-8xl)',
  collapseLabel = 'Collapse panel',
  expandLabel = 'Expand panel',
} = defineProps<AvFloatingPanelProps>()

/**
 * Slots available in AvFloatingPanel.
 */
defineSlots<{
  /**
   * Main content of the panel.
   */
  default?: Slot
}>()

const cardRef = ref<InstanceType<typeof AvCard> | null>(null)

const subtitleRef = ref<HTMLElement | null>(null)
const { isTruncated } = useTextTruncation(subtitleRef)
const { isMobile } = useAvBreakpoints()

function toggleCollapsed () {
  cardRef.value?.toggleCollapsed()
}

defineExpose({
  toggleCollapsed
})
</script>

<template>
  <div
    class="av-floating-panel av-floating-right"
    data-testid="av-floating-panel"
  >
    <AvCard
      ref="cardRef"
      collapsible
      :collapsed="defaultCollapsed"
      role="region"
      :aria-label="title"
      :collapse-label="collapseLabel"
      :expand-label="expandLabel"
      :radius="isMobile ? 'var(--radius-none)' : undefined"
      data-testid="av-floating-panel-card"
    >
      <template #title>
        <div
          class="av-row av-gap-sm av-align-center av-flex-fill av-wrap-anywhere"
          data-testid="av-floating-panel-title"
        >
          <div class="av-row">
            <AvIconText
              :icon="icon ?? MDI_ICONS.CHAT_BUBBLE_OUTLINE"
              :text="title"
              icon-color="var(--dark-background-primary1)"
              text-color="var(--dark-background-primary1)"
              gap="var(--spacing-sm)"
              typography-class="n6"
              inline
            />
          </div>
          <div
            v-if="subtitle"
            class="av-flex-fill av-wrap-anywhere"
          >
            <AvTooltip
              :disabled="!isTruncated"
              :content="subtitle"
              force-focusable
            >
              <span
                ref="subtitleRef"
                class="av-max-lines av-text-primary1 s2-light"
                style="--max-lines: 1;"
                data-testid="av-floating-panel-subtitle"
              >
                {{ subtitle }}
              </span>
            </AvTooltip>
          </div>
        </div>
      </template>

      <div data-testid="av-floating-panel-content">
        <slot />
      </div>
    </AvCard>
  </div>
</template>

<style lang="scss" scoped>
@use '@/styles/settings/breakpoints' as *;

@include max-width(md) {
  .av-floating-panel {
    width: 100%;
    bottom: 0 !important;
    left: 0 !important;
    right: 0 !important;
  }

  .av-card[data-collapsed='false'] {
    height: 100vh !important;
    height: 100dvh !important;
    max-height: 100dvh;
    overflow: hidden;
    overscroll-behavior: contain;
    padding-bottom: calc(var(--spacing-sm) + env(safe-area-inset-bottom, 0px)) !important;
  }

  .av-card[data-collapsed='false'] > :deep(.av-card__title) {
    flex-shrink: 0;
  }

  .av-card[data-collapsed='false'] > :deep(.av-card__content-collapsible) {
    flex: 1 1 auto;
    height: auto;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }
}

@include min-width(md) {
  .av-floating-panel {
    width: v-bind('width');
  }
}
</style>
