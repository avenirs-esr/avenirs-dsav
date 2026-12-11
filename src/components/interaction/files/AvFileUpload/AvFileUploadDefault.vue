<script setup lang="ts">
import type { Slot } from 'vue'
import AvIcon from '@/components/base/AvIcon/AvIcon.vue'
import AvButton from '@/components/interaction/buttons/AvButton/AvButton.vue'
import { useFileUploadContext } from '@/components/interaction/files/AvFileUpload/AvFileUploadContext'
import AvTooltip from '@/components/overlay/tooltips/AvTooltip/AvTooltip.vue'
import { useTextTruncation } from '@/composables/use-text-truncation/use-text-truncation'
import { MDI_ICONS } from '@/tokens'

defineSlots<{
  left?: Slot
  hint?: Slot
}>()

const { props, modelValue, realId, acceptTypes, uploadLabelAttrs, onChange, onClear } = useFileUploadContext()

const isPreview = computed(() =>
  !!props.fileName
  || (modelValue.value && modelValue.value.length > 0)
  || (props.enableMultiple && modelValue.value && modelValue.value.length >= (props.maxFiles ?? Infinity))
)

const countPreviewLabel = computed(() => {
  return props.countLabel
    ? `${(modelValue.value ?? []).length} ${props.countLabel}`
    : ''
})

const previewLabel = computed(() => {
  if (props.enableMultiple) {
    return props.countLabel
      ? countPreviewLabel.value
      : (modelValue.value ?? []).map(f => f.name).join(', ')
  }
  return props.fileName ?? (modelValue.value ?? []).map(f => f.name).join(', ')
})

const previewLabelRef = ref<HTMLElement>()
const { isTruncated } = useTextTruncation(previewLabelRef)
</script>

<template>
  <div class="av-default-upload">
    <component
      :is="isPreview ? 'div' : 'label'"
      v-bind="isPreview ? {} : uploadLabelAttrs"
      :class="isPreview ? 'file-preview-container av-radius-lg av-p-xs' : ''"
    >
      <div :class="isPreview ? '' : 'file-upload-container av-radius-lg av-p-xs'">
        <div class="av-row av-align-center av-gap-xs">
          <div class="left-content-container av-row av-align-center av-justify-center av-radius-md">
            <slot name="left">
              <AvIcon
                :size="2.5"
                :name="MDI_ICONS.ATTACHMENT_PLUS"
                color="var(--icon)"
              />
            </slot>
          </div>
          <div class="content-container av-col">
            <AvTooltip
              v-if="isPreview"
              :content="previewLabel"
              :disabled="!isTruncated"
              :force-focusable="isTruncated"
              full-width
            >
              <div class="av-col av-ellipsis-container">
                <span
                  ref="previewLabelRef"
                  class="b2-bold av-ellipsis"
                >{{ previewLabel }}</span>
              </div>
            </AvTooltip>
            <div
              v-else
              class="av-col av-gap-xxs"
            >
              <span class="b2-regular">{{ props.title }}</span>
              <span class="caption-light">{{ props.description }}</span>
              <span
                v-if="(modelValue ?? []).length > 0 && !!props.countLabel"
                class="b2-bold"
              >{{ countPreviewLabel }}</span>
            </div>

            <AvMessage
              v-if="props.validMessage"
              :id="`${realId}-desc`"
              type="success"
              :message="props.validMessage"
            />
            <AvMessage
              v-if="props.error"
              :id="`${realId}-desc`"
              type="error"
              :message="props.error"
            />
          </div>

          <div
            v-if="!props.disabled"
            class="av-px-xs"
          >
            <AvButton
              v-if="isPreview"
              :icon="props.enableMultiple ? MDI_ICONS.DELETE_SWEEP_OUTLINE : MDI_ICONS.TRASH_CAN_OUTLINE"
              :label="props.deleteButtonLabel ?? 'Remove'"
              icon-only
              size="LG"
              :icon-scale="props.enableMultiple ? 1.9 : undefined"
              @click="() => onClear()"
            />
            <AvIcon
              v-else
              :size="1.5"
              :name="MDI_ICONS.TRAY_UPLOAD"
              color="var(--color-primary-text)"
            />
          </div>
          <input
            v-if="!isPreview"
            :id="realId"
            class="av-upload"
            type="file"
            :aria-describedby="props.error || props.validMessage ? `${realId}-desc` : ''"
            :disabled="props.disabled"
            :aria-disabled="props.disabled"
            :accept="acceptTypes"
            :multiple="props.enableMultiple"
            @change="onChange($event as InputEvent)"
          >
        </div>
      </div>
    </component>
    <span class="caption-light">
      <slot name="hint" />
    </span>
  </div>
</template>

<style lang="scss" scoped>
.file-preview-container {
  border: 1px solid var(--divider);
}

.file-upload-container {
  border: 1px dashed var(--divider);
}

.file-upload-container:focus-within {
  outline: 2px solid #005fcc;
  outline-offset: 2px;
}

.drag-over .file-upload-container {
  background-color: var(--light-background-primary1);
  border-color: var(--dark-background-primary1);
}

.left-content-container {
  height: var(--dimension-4xl);
  width: var(--dimension-4xl);
  overflow: hidden;
}

.content-container {
  flex: 1 1 auto;
  min-width: 0;
}

.left-content-container, .right-icon-container {
  flex: 0 0 auto;
}
</style>
