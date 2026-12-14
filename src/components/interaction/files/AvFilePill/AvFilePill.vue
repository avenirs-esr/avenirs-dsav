<script setup lang="ts">
import type { AvInputProps } from '@/components/interaction/inputs'
import type AvInput from '@/components/interaction/inputs/AvInput/AvInput.vue'
import { nextTick } from 'vue'
import AvIcon from '@/components/base/AvIcon/AvIcon.vue'
import AvButton from '@/components/interaction/buttons/AvButton/AvButton.vue'
import { MDI_ICONS, MS_ICONS } from '@/tokens'
import { formatFileSize } from '@/utils'

/**
 * AvFilePill component props.
 */
export interface AvFilePillProps {
  /**
   * Size of the file in bytes. Only used when `showDetails` is enabled.
   *
   * @default undefined
   */
  size?: number

  /**
   * Extension of the file. Only used when `showDetails` is enabled.
   *
   * @default undefined
   */
  type?: string

  /**
   * Unique identifier returned in the `download` and `delete` payloads.
   *
   * @default `file-pill-${crypto.randomUUID()}`
   */
  id?: string

  /**
   * Display a download button which emits `download` when clicked.
   *
   * @default false
   */
  downloadable?: boolean

  /**
   * Display a rename button which enables rename mode when clicked.
   *
   * @default false
   */
  renamable?: boolean

  /**
   * Display a delete button which emits `delete` when clicked.
   *
   * @default true
   */
  deletable?: boolean

  /**
   * Display the file extension and size below the file name.
   * Ignored when neither of them is provided.
   *
   * @default false
   */
  showDetails?: boolean

  /**
   * Prefix for the download button label. If not provided, the default label will be "Download {name}".
   * @default 'Download'
   */
  downloadPrefixLabel?: string

  /**
   * Prefix for the rename button label. If not provided, the default label will be "Rename {name}".
   * @default 'Rename'
   */
  renamePrefixLabel?: string

  /**
   * Label for the confirm rename button.
   *
   * @default 'Confirm'
   */
  confirmRenameLabel?: string

  /**
   * Label for the cancel rename button.
   *
   * @default 'Cancel'
   */
  cancelRenameLabel?: string

  /**
   * Prefix for the delete button label. If not provided, the default label will be "Delete {name}".
   * @default 'Delete'
   */
  deletePrefixLabel?: string

  /**
   * Props for the rename input field.
   */
  renameInputProps?: AvInputProps
}

const {
  size,
  type,
  id,
  downloadable = false,
  deletable = true,
  renamable = false,
  showDetails = false,
  downloadPrefixLabel = 'Download',
  renamePrefixLabel = 'Rename',
  deletePrefixLabel = 'Delete',
  confirmRenameLabel = 'Confirm',
  cancelRenameLabel = 'Cancel',
  renameInputProps,
} = defineProps<AvFilePillProps>()

/**
 * Events emitted by AvFilePill.
 */
const emit = defineEmits<{
  /**
   * Emitted when the download button is clicked.
   * @event download
   * @param id The identifier of the pill.
   */
  (e: 'download', id: string): void

  /**
   * Emitted when the delete button is clicked.
   * @event delete
   * @param id The identifier of the pill.
   */
  (e: 'delete', id: string): void
}>()

const name = defineModel<string>('name', { default: '' })
const pendingName = defineModel<string>('pendingName', { default: '' })

const avInputRef = ref<InstanceType<typeof AvInput> | null>(null)

const renameMode = ref(false)

const realId = id ?? `file-pill-${crypto.randomUUID()}`

const details = computed(() => [
  type?.toUpperCase(),
  size ? formatFileSize(size) : undefined
].filter(Boolean).join(' · '))

const hasDetails = computed(() => showDetails && details.value.length > 0)

const avInputProps = computed(() => ({
  label: 'New file name',
  labelClass: 'caption-regular',
  ...renameInputProps
}))

const confirmRenameDisabled = computed(() => !!avInputProps.value.errorMessage)
const confirmDisabledTooltip = computed(() => {
  return Array.isArray(avInputProps.value.errorMessage)
    ? avInputProps.value.errorMessage.join(', ')
    : avInputProps.value.errorMessage
})

async function startRename () {
  pendingName.value = name.value
  renameMode.value = true

  await nextTick()
  avInputRef.value?.focus()
}

function confirmRename () {
  if (confirmRenameDisabled.value) {
    return
  }

  name.value = pendingName.value
  renameMode.value = false
}

function cancelRename () {
  pendingName.value = name.value
  renameMode.value = false
}
</script>

<template>
  <div
    class="av-file-pill av-row av-align-center av-gap-xs av-p-xs av-radius-md av-border-width-sm av-border-style-solid av-border-stroke av-background-card"
  >
    <AvIcon
      :size="1.5"
      :name="MDI_ICONS.ATTACH_FILE"
      color="var(--icon)"
    />
    <div class="av-file-pill__content av-col av-ellipsis-container">
      <div
        v-if="renamable && renameMode"
        class="av-row av-w-full av-flex-fill av-align-start av-gap-xs"
      >
        <AvInput
          v-if="renameMode"
          ref="avInputRef"
          v-model="pendingName"
          v-bind="avInputProps"
          width="100%"
          @keydown.enter.stop.prevent="confirmRename"
          @keydown.esc.stop.prevent="cancelRename"
        />
        <div class="av-row av-gap-xs av-pt-lg">
          <AvButton
            :label="confirmRenameLabel"
            :icon="MS_ICONS.CHECK_ROUNDED"
            icon-only
            :disabled="confirmRenameDisabled"
            :disabled-tooltip="confirmDisabledTooltip"
            @click="confirmRename"
          />
          <AvButton
            :label="cancelRenameLabel"
            :icon="MS_ICONS.CLOSE_ROUNDED"
            icon-only
            @click="cancelRename"
          />
        </div>
      </div>
      <span
        v-else
        class="b2-regular av-ellipsis"
      >
        {{ name }}
      </span>
      <span
        v-if="hasDetails"
        class="caption-light av-ellipsis"
      >
        {{ details }}
      </span>
    </div>

    <AvButton
      v-if="downloadable && !renameMode"
      :label="`${downloadPrefixLabel} ${name}`"
      :icon="MDI_ICONS.DOWNLOAD_OUTLINE"
      icon-only
      @click="emit('download', realId)"
    />

    <AvButton
      v-if="renamable && !renameMode"
      :label="`${renamePrefixLabel} ${name}`"
      :icon="MDI_ICONS.PENCIL_OUTLINE"
      icon-only
      @click="startRename"
      @keydown.enter.stop
      @keyup.enter.stop
    />

    <AvButton
      v-if="deletable && !renameMode"
      :label="`${deletePrefixLabel} ${name}`"
      :icon="MDI_ICONS.TRASH_CAN_OUTLINE"
      icon-only
      @click="emit('delete', realId)"
    />
  </div>
</template>

<style lang="scss" scoped>
.av-file-pill {
  position: relative;
}

.av-file-pill__content {
  flex: 1 1 auto;
  min-width: 0;
}
</style>
