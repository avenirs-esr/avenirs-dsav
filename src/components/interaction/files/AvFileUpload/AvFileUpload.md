# File uploader - `AvFileUpload`

## ✨ Introduction

The `AvFileUpload` component allows you to upload files by clicking on the file upload area or by dragging and dropping files. It supports both single and multiple file uploads with two display variants (default and compact).

It handles file validation, including accepted file types, maximum file size, and maximum number of files. Invalid files are discarded, and appropriate error events are emitted.

## 🏷️ Props

| Name | Type | Default | Mandatory | Description |
| --- | --- | --- | --- | --- |
| `id` | `string` | `file-upload-${crypto.randomUUID()}` | | Unique identifier for the file upload component. If not specified, a random ID is generated. |
| `ariaLabel` | `string` | `''` | | ARIA label for file upload button. |
| `accept` | `string \| string[]` | `undefined` | | Accepted file types, specified as a string (like HTML `accept` attribute) or an array of strings (which will be transformed into a string). Non accepted files are discarded. |
| `maxFileSizeMb` | `number \| ((file: File) => number \| undefined)` | `undefined` | | Maximum allowed file size in megabytes, or a function returning the limit for a given file (`undefined` means no limit). Larger files are discarded. |
| `maxFiles` | `number` | `undefined` | | Maximum number of files allowed (only with `enableMultiple`). Files beyond the limit are discarded. |
| `validMessage` | `string` | `''` | | Message indicating that the uploaded file is valid. Displayed together with `error` when both are set. |
| `error` | `string` | `''` | | Error message to be displayed in case of upload problem. |
| `modelValue` | `File[] \| null` | `null` | | Array of selected files. |
| `maxWidth` | `string` | `'none'` | | Max width of the component. |
| `fileName` | `string` | `undefined` | | Name of the file to display as default (e.g., for server-persisted uploads). |
| `countLabel` | `string` | `undefined` | | Label indicating the count of selected files when multiple files are enabled. You do not need to include the file count in this label; it will be automatically prefixed with the number of selected files. |
| `title` | `string` | | ✅ | Title of the file upload section. |
| `description` | `string` | | ✅ | Description of the file upload section. |
| `deleteButtonLabel` | `string` | `Remove` | | Delete button label. |
| `confirmDelete` | `boolean` | `false` | | Ask for confirmation in a modal before deleting a file. |
| `confirmDeleteModalTitle` | `string` | `Are you sure you want to delete this(these) file(s)?` | | Title displayed in the delete confirmation modal. |
| `confirmDeleteModalConfirmLabel` | `string` | `Delete` | | Confirm button label in the delete confirmation modal. |
| `confirmDeleteModalCancelLabel` | `string` | `Cancel` | | Cancel button label in the delete confirmation modal. |
| `disabled` | `boolean` | `false` | | Whether the file upload input is disabled. |
| `disabledTooltip` | `string` | | | Tooltip text displayed when the file upload is disabled. |
| `compact` | `boolean` | `false` | | Display in compact mode with file pills. |
| `enableMultiple` | `boolean` | `false` | | Enable multiple file uploads. |
| `renamable` | `boolean` | `false` | | Whether file pills allow renaming. Renaming is available for files provided through `modelValue`. |
| `filePillDownloadPrefixLabel` | `string` | `'Download'` | | Prefix label for the download button in file pills. |
| `filePillRenamePrefixLabel` | `string` | `'Rename'` | | Prefix label for the rename button in file pills. |
| `filePillConfirmRenameLabel` | `string` | `'Confirm'` | | Label for the rename confirmation button in file pills. |
| `filePillCancelRenameLabel` | `string` | `'Cancel'` | | Label for the rename cancellation button in file pills. |
| `filePillRenameInputsProps` | `AvInputProps[]` | `[]` | | Props passed to the rename input of each file pill, by file index. Use this to configure input validation and display validation errors. |
| `filePillDeletePrefixLabel` | `string` | `'Delete'` | | Prefix label for the delete button in file pills. |

## 🔊 Events

| Name | Data (*payload*) | Description |
| --- | --- | --- |
| `'update:modelValue'` | The updated files array (`File[] \| null`) | Event emitted when the files array is updated. |
| `'update:pendingFileNames'` | The updated pending file names (`string[]`) | Event emitted when a file pill's name is being edited. Use `v-model:pending-file-names` to observe the names currently entered in the rename inputs. |
| `'update:validMessage'` | The updated message (`string \| null`) | Event emitted when the validMessage is updated. |
| `'update:error'` | The updated error message (`string \| null`) | Event emitted when the error is updated. |
| `'change'` | The new list of accepted files (`File[]`) | Event emitted when the selected file(s) change. |
| `'deleteFile'` | Optional file or index (`File \| number`) | Event emitted when a file is deleted. When confirmation is enabled, emitted after confirmation. |
| `'acceptTypeError'` | | Event emitted when at least one dropped or selected file has an invalid format. Valid files are still accepted. |
| `'fileSizeError'` | | Event emitted when at least one file exceeds the configured max size. Valid files are still accepted. |
| `'maxFilesError'` | | Event emitted when more files are dropped or selected than allowed: more than `maxFiles` with `enableMultiple`, or more than one file without it. Files up to the limit are still accepted. |

## 🎨 Slots

| Name | Description |
|-----------| --- --- --- -|
| `hint` | Slot for the hint description. |
| `left` | Slot for the left content. |
| `default` | Default slot for global content between the left and right icons. |
| `confirmDeleteModalBody` | Confirmation modal body. Receives `files`, the files selected for deletion (`File[]` or `{ name: string }[]` when only `fileName` is provided). |

## 🚀 Storybook demos

You can find examples of use and demo of the component on its dedicated [Storybook page](https://avenirs-esr.github.io/avenirs-dsav/storybook/?path=/docs/components-interaction-files-avfileupload--docs).

## 💡 Examples of use

### i18n wrapper

```vue
<script setup lang="ts">
import type { AvFileUploadProps } from '@avenirs-esr/avenirs-dsav'
import type { ComputedRef, Slot } from 'vue'
import { AvFileUpload } from '@avenirs-esr/avenirs-dsav'
import { useAttrs } from 'vue'
import { useI18n } from 'vue-i18n'

export interface FileUploadProps extends Omit<
  AvFileUploadProps,
  'deleteButtonLabel'
  | 'countLabel'
  | 'filePillDownloadPrefixLabel'
  | 'filePillDeletePrefixLabel'
  | 'confirmDeleteModalTitle'
  | 'confirmDeleteModalConfirmLabel'
  | 'confirmDeleteModalCancelLabel'
> { }

defineOptions({
  inheritAttrs: false
})

const props = defineProps<FileUploadProps>()

defineSlots<{
  default?: Slot<{ active: boolean }>
}>()

const modelValue = defineModel<File[] | null>()

const { t } = useI18n()
const attrs = useAttrs()

const avFileUpload = ref<InstanceType<typeof AvFileUpload> | null>(null)
const acceptTypeError = ref<string | null>(null)
const fileSizeError = ref<string | null>(null)
const maxFilesError = ref<string | null>(null)

const errors = computed(() => {
  return [
    props.error,
    acceptTypeError.value,
    fileSizeError.value,
    maxFilesError.value
  ].filter(Boolean).join(' ')
})

const pendingDeleteFileCount = computed(() => avFileUpload.value?.pendingDeleteFilesCount ?? 0)

const hasLoadedFiles = computed(() => (modelValue.value ?? []).length > 0)

const avFileUploadProps: ComputedRef<AvFileUploadProps> = computed(() => ({
  ...attrs,
  ...props,
  deleteButtonLabel: (modelValue.value ?? []).length > 1 ? t('global.buttons.deleteAll') : t('global.buttons.delete'),
  countLabel: t('global.information.FileUpload.countLabel', { count: (modelValue.value ?? []).length }),
  filePillDownloadPrefixLabel: t('global.buttons.download'),
  filePillDeletePrefixLabel: t('global.buttons.delete'),
  validMessage: hasLoadedFiles.value && !props.disabled ? `${t('global.success.file.loaded')}` : undefined,
  error: errors.value,
  confirmDeleteModalTitle: t('global.information.FileUpload.deleteConfirmationModal', { count: pendingDeleteFileCount.value }),
  confirmDeleteModalConfirmLabel: pendingDeleteFileCount.value > 1 ? t('global.buttons.deleteAll') : t('global.buttons.delete'),
  confirmDeleteModalCancelLabel: t('global.buttons.cancel'),
}))

function resetErrors () {
  acceptTypeError.value = null
  fileSizeError.value = null
  maxFilesError.value = null
}

function onFilesUpdate (newFiles: File[] | null) {
  resetErrors()

  modelValue.value = newFiles ?? []
}

function handleAcceptTypeError () {
  acceptTypeError.value = t('global.error.file.acceptType')
}

function handleFileSizeError () {
  fileSizeError.value = t('global.error.file.size')
}

function handleMaxFilesError () {
  maxFilesError.value = t('global.error.file.maxFiles')
}
</script>

<template>
  <AvFileUpload
    ref="avFileUpload"
    v-bind="avFileUploadProps"
    :model-value="modelValue"
    @update:model-value="onFilesUpdate"
    @accept-type-error="handleAcceptTypeError"
    @file-size-error="handleFileSizeError"
    @max-files-error="handleMaxFilesError"
  />
</template>
```

### Default variant (single file)

```vue
<script setup lang="ts">
import { AvFileUpload } from '@avenirs-esr/avenirs-dsav'
import { ref } from 'vue'

const files = ref<File[] | null>(null)
function handleFileChange (fileList: FileList | File[]) {
  console.log('Files selected:', fileList)
}
</script>

<template>
  <AvFileUpload
    v-model="files"
    title="Upload a document"
    description="or drag and drop here"
    :accept="['.pdf', '.jpg', '.png']"
    @change="handleFileChange"
  >
    <template #hint>
      PDF: <span class="caption-bold">10MB • </span>
      Images: <span class="caption-bold">5MB</span>
    </template>
  </AvFileUpload>
</template>
```

### Handling errors
```vue
<script setup lang="ts">
import { AvFileUpload } from '@avenirs-esr/avenirs-dsav'
import { ref } from 'vue'

const files = ref<File[] | null>(null)
function handleFileChange (fileList: FileList | File[]) {
  console.log('Files selected:', fileList)
}

const acceptTypeError = ref<string | null>(null)
const fileSizeError = ref<string | null>(null)
const maxFilesError = ref<string | null>(null)

function handleAcceptTypeError () {
  acceptTypeError.value = 'The file does not meet the expected format.'
}

function handleFileSizeError () {
  fileSizeError.value = 'The file size exceeds the allowed limit.'
}

function handleMaxFilesError () {
  maxFilesError.value = 'The number of files exceeds the allowed limit.'
}

const errors = computed(() => {
  return [
    acceptTypeError.value,
    fileSizeError.value,
    maxFilesError.value
  ].filter(Boolean).join(' ')
})
</script>

<template>
  <AvFileUpload
    v-model="files"
    title="Upload a document"
    description="or drag and drop here"
    :accept="['.pdf', '.jpg', '.png']"
    :error="errors"
    @change="handleFileChange"
    @accept-type-error="handleAcceptTypeError"
    @file-size-error="handleFileSizeError"
    @max-files-error="handleMaxFilesError"
  >
    <template #hint>
      PDF: <span class="caption-bold">10MB • </span>
      Images: <span class="caption-bold">5MB</span>
    </template>
  </AvFileUpload>
</template>
```

### With file pills

```vue
<script setup lang="ts">
import { AvFileUpload } from '@avenirs-esr/avenirs-dsav'
import { ref } from 'vue'

const files = ref<File[] | null>([new File(['a'], 'a.pdf'), new File(['b'], 'b.pdf')])
</script>

<template>
  <AvFileUpload
    v-model="files"
    enable-multiple
    title="Attach documents"
    :accept="['.pdf', '.doc']"
  />
</template>
```


### Renaming files and validating their names

Set `renamable` to allow users to rename files displayed in file pills. The actual files are updated only when the rename is confirmed.

`AvFileUpload` also exposes the names currently being edited through the `pendingFileNames` model (`v-model:pending-file-names`). This lets the parent component define reactive validation rules and pass the corresponding input props through `filePillRenameInputsProps`. Each entry in this array applies to the file at the same index.

The following example displays an error whenever a rename input is empty:

```vue
<script setup lang="ts">
import { AvFileUpload } from '@avenirs-esr/avenirs-dsav'
import { computed, ref } from 'vue'

const files = ref<File[] | null>([
  new File(['a'], 'a.pdf'),
  new File(['b'], 'b.pdf')
])

const pendingFileNames = ref(files.value.map(file => file.name))

const filePillRenameInputsProps = computed(() =>
  pendingFileNames.value.map(name => ({
    errorMessage: name.trim() ? undefined : 'File name is required.'
  }))
)
</script>

<template>
  <AvFileUpload
    v-model="files"
    v-model:pending-file-names="pendingFileNames"
    :file-pill-rename-inputs-props="filePillRenameInputsProps"
    renamable
    enable-multiple
    title="Rename attached documents"
    description="Attach documents"
  />
</template>
```

The parent can use `pendingFileNames` to implement any validation rule. For example, it can check file extensions, duplicate names, or required naming conventions. The corresponding `errorMessage` is passed to the matching rename input.

### Compact variant (multiple files)

```vue
<script setup lang="ts">
import { AvFileUpload } from '@avenirs-esr/avenirs-dsav'
import { ref } from 'vue'

const files = ref<File[] | null>(null)
</script>

<template>
  <AvFileUpload
    v-model="files"
    compact
    title="Attach documents"
    :enable-multiple="true"
    :accept="['.pdf', '.doc']"
  />
</template>
```

### Confirming file deletion

```vue
<script setup lang="ts">
import { AvFileUpload } from '@avenirs-esr/avenirs-dsav'
import { ref } from 'vue'

const files = ref<File[] | null>([new File(['a'], 'a.pdf'), new File(['b'], 'b.pdf')])
</script>

<template>
  <AvFileUpload
    v-model="files"
    :confirm-delete="true"
    confirm-delete-modal-title="Remove selected files?"
    confirm-delete-modal-confirm-label="Remove"
    confirm-delete-modal-cancel-label="Keep files"
    enable-multiple
    title="Attach documents"
    :accept="['.pdf', '.doc']"
  >
    <template #confirmDeleteModalBody="{ files: filesToDelete }">
      <p>The following files will be removed:</p>
      <ul>
        <li
          v-for="file in filesToDelete"
          :key="file.name"
        >
          {{ file.name }}
        </li>
      </ul>
    </template>
  </AvFileUpload>
</template>
```