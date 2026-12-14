import type { VueWrapper } from '@vue/test-utils'
import type { Slot } from 'vue'
import type { AvFileUploadProps } from '@/components/interaction/files/AvFileUpload/AvFileUpload.vue'
import { mount } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import { h } from 'vue'
import { AvMessageStub } from '@/components/base/AvMessage/AvMessage.stub'
import AvFileUpload from '@/components/interaction/files/AvFileUpload/AvFileUpload.vue'
import { AvModalStub } from '@/components/overlay/modals/AvModal/AvModal.stub'
import { AvTooltipStub } from '@/components/overlay/tooltips/AvTooltip/AvTooltip.stub'
import { BddTest } from '@/tests/utils'

const mockIsTruncated = ref(false)

vi.mock('@/composables/use-text-truncation/use-text-truncation', () => ({
  useTextTruncation: () => ({ isTruncated: mockIsTruncated }),
}))

BddTest().given('a file uploader', () => {
  let wrapper: VueWrapper<InstanceType<typeof AvFileUpload>>

  const stubs = {
    AvMessage: AvMessageStub,
    AvModal: AvModalStub,
    AvTooltip: AvTooltipStub,
  }

  const mountComponent = (
    props?: Partial<AvFileUploadProps>,
    slots?: Partial<Record<'confirmDeleteModalBody', Slot>>,
  ) => mount<typeof AvFileUpload>(AvFileUpload, {
    props: {
      title: 'Ajouter un document',
      description: 'ou glisser et déposer ici',
      deleteButtonLabel: 'delete',
      ...props,
    },
    global: { stubs },
    slots: {
      default: '<span>Upload a file</span>',
      hint: '<span>Accepted files: .pdf, .jpg</span>',
      ...slots,
    },
  })

  const makeFile = (name: string, type = 'application/pdf', size = 10) => {
    const file = new File(['content'], name, { type })
    Object.defineProperty(file, 'size', { value: size, configurable: true })
    return file
  }

  const selectFiles = async (files: File[]) => {
    const input = wrapper.find('input.av-upload')

    const fileList = {
      ...files,
      length: files.length,
      item: (index: number) => files[index] ?? null,
    } as unknown as FileList

    const event = new Event('change')
    Object.defineProperty(event, 'target', {
      value: { value: files.map(file => file.name).join(','), files: fileList },
    })

    await input.element.dispatchEvent(event)
    await wrapper.vm.$nextTick()
  }

  const dropFiles = async (files: File[], target = '.av-default-upload label') => {
    const element = wrapper.find(target)
    const dataTransfer = { files } as unknown as DataTransfer

    await element.element.dispatchEvent(new DragEvent('drop', { dataTransfer }))
    await wrapper.vm.$nextTick()
  }

  beforeAll(() => {
    globalThis.DragEvent = class extends Event {
      dataTransfer: DataTransfer | null

      constructor (type: string, eventInitDict?: { dataTransfer?: DataTransfer }) {
        super(type)
        this.dataTransfer = eventInitDict?.dataTransfer ?? null
      }
    } as unknown as typeof DragEvent
  })

  beforeEach(() => {
    vi.clearAllMocks()
    mockIsTruncated.value = false
  })

  BddTest().when('the component is mounted with default props', () => {
    beforeEach(() => {
      wrapper = mountComponent()
    })

    BddTest().then('it should render the upload content and hint', () => {
      expect(wrapper.text()).toContain('Ajouter un document')
      expect(wrapper.text()).toContain('ou glisser et déposer ici')
      expect(wrapper.text()).toContain('Accepted files: .pdf, .jpg')
    })

    BddTest().then('it should not render the file pills list when multiple files are disabled', () => {
      expect(wrapper.find('.av-compact-files-list').exists()).toBe(false)
    })
  })

  BddTest().and('with a disabled tooltip', () => {
    beforeEach(() => {
      wrapper = mountComponent({ disabled: true, disabledTooltip: 'Upload unavailable' })
    })

    BddTest().when('the component is mounted', () => {
      BddTest().then('it should enable the tooltip with the disabled message', () => {
        const tooltip = wrapper.findComponent(AvTooltipStub)
        expect(tooltip.props('content')).toBe('Upload unavailable')
        expect(tooltip.props('disabled')).toBe(false)
        expect(tooltip.props('forceFocusable')).toBe(true)
      })
    })
  })

  BddTest().and('with error and valid message props', () => {
    beforeEach(() => {
      wrapper = mountComponent({ error: 'Error', validMessage: 'Valid file' })
    })

    BddTest().when('the component is mounted', () => {
      BddTest().then('it should render both messages with their corresponding types', () => {
        const messages = wrapper.findAllComponents({ name: 'AvMessage' })
        expect(messages).toHaveLength(2)
        expect(messages[0].props('type')).toBe('success')
        expect(messages[0].props('message')).toBe('Valid file')
        expect(messages[1].props('type')).toBe('error')
        expect(messages[1].props('message')).toBe('Error')
      })
    })
  })

  BddTest().and('with accepted file types', () => {
    BddTest().when('accept is provided as an array', () => {
      beforeEach(() => {
        wrapper = mountComponent({ accept: ['.jpg', '.png', '.webp'] })
      })

      BddTest().then('it should serialize the accepted types into the input attribute', () => {
        expect(wrapper.find('input[type="file"]').attributes('accept')).toBe('.jpg,.png,.webp')
      })
    })

    BddTest().when('an accepted file is selected', () => {
      beforeEach(() => {
        wrapper = mountComponent({ accept: ['.pdf'] })
      })

      BddTest().then('it should update the model and emit change', async () => {
        const file = makeFile('document.pdf')
        await selectFiles([file])

        expect(wrapper.emitted('update:modelValue')?.[0][0]).toEqual([file])
        expect(wrapper.emitted('change')?.[0][0]).toEqual([file])
      })
    })

    BddTest().when('a file with a rejected type is selected', () => {
      beforeEach(() => {
        wrapper = mountComponent({ accept: ['.png'] })
      })

      BddTest().then('it should emit acceptTypeError without updating the model', async () => {
        await selectFiles([makeFile('document.pdf')])

        expect(wrapper.emitted('acceptTypeError')).toBeTruthy()
        expect(wrapper.emitted('update:modelValue')).toBeFalsy()
        expect(wrapper.emitted('change')).toBeFalsy()
      })
    })
  })

  BddTest().and('with file size validation', () => {
    BddTest().when('a selected file exceeds the maximum size', () => {
      beforeEach(() => {
        wrapper = mountComponent({ maxFileSizeMb: 1 })
      })

      BddTest().then('it should emit fileSizeError without updating the model', async () => {
        await selectFiles([makeFile('large.pdf', 'application/pdf', 2 * 1024 * 1024)])

        expect(wrapper.emitted('fileSizeError')).toBeTruthy()
        expect(wrapper.emitted('update:modelValue')).toBeFalsy()
        expect(wrapper.emitted('change')).toBeFalsy()
      })
    })

    BddTest().when('the maximum size is provided as a function', () => {
      beforeEach(() => {
        wrapper = mountComponent({
          enableMultiple: true,
          maxFileSizeMb: file => file.type.startsWith('video/') ? 10 : 1,
        })
      })

      BddTest().then('it should apply the limit independently to each file', async () => {
        const mb = 1024 * 1024
        const image = makeFile('large.png', 'image/png', 2 * mb)
        const video = makeFile('video.mp4', 'video/mp4', 5 * mb)

        await selectFiles([image, video])

        expect((wrapper.emitted('update:modelValue')?.[0][0] as File[]).map(file => file.name)).toEqual(['video.mp4'])
        expect(wrapper.emitted('fileSizeError')).toBeTruthy()
      })
    })

    BddTest().when('the size function returns undefined', () => {
      beforeEach(() => {
        wrapper = mountComponent({ maxFileSizeMb: () => undefined })
      })

      BddTest().then('it should not apply a size limit', async () => {
        await selectFiles([makeFile('large.pdf', 'application/pdf', 100 * 1024 * 1024)])

        expect(wrapper.emitted('update:modelValue')).toBeTruthy()
        expect(wrapper.emitted('fileSizeError')).toBeFalsy()
      })
    })
  })

  BddTest().and('with multiple file selection', () => {
    BddTest().when('multiple files are selected with enableMultiple', () => {
      beforeEach(() => {
        wrapper = mountComponent({
          enableMultiple: true,
          compact: true,
        })
      })

      BddTest().then('it should append newly selected files to the model', async () => {
        const firstFile = makeFile('first.pdf')
        const secondFile = makeFile('second.pdf')

        await selectFiles([firstFile])
        await wrapper.setProps({ modelValue: [firstFile] })
        await selectFiles([secondFile])

        expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toEqual([firstFile, secondFile])
      })
    })

    BddTest().when('more files than maxFiles are dropped', () => {
      beforeEach(() => {
        wrapper = mountComponent({ enableMultiple: true, maxFiles: 2 })
      })

      BddTest().then('it should keep files up to the limit and emit maxFilesError', async () => {
        await dropFiles([makeFile('a.pdf'), makeFile('b.pdf'), makeFile('c.pdf')])

        expect((wrapper.emitted('update:modelValue')?.[0][0] as File[]).map(file => file.name)).toEqual(['a.pdf', 'b.pdf'])
        expect(wrapper.emitted('maxFilesError')).toBeTruthy()
      })
    })

    BddTest().when('maxFiles is already reached', () => {
      beforeEach(() => {
        wrapper = mountComponent({
          compact: true,
          enableMultiple: true,
          maxFiles: 1,
          modelValue: [makeFile('existing.pdf')],
        })
      })

      BddTest().then('it should reject additional files', async () => {
        await dropFiles([makeFile('new.pdf')], '.av-compact-add-pill')

        expect(wrapper.emitted('maxFilesError')).toBeTruthy()
        expect(wrapper.emitted('update:modelValue')).toBeFalsy()
        expect(wrapper.emitted('change')).toBeFalsy()
      })
    })

    BddTest().when('multiple files are dropped while enableMultiple is disabled', () => {
      beforeEach(() => {
        wrapper = mountComponent()
      })

      BddTest().then('it should keep only the first file and emit maxFilesError', async () => {
        await dropFiles([makeFile('first.pdf'), makeFile('second.pdf')])

        expect((wrapper.emitted('update:modelValue')?.[0][0] as File[]).map(file => file.name)).toEqual(['first.pdf'])
        expect(wrapper.emitted('maxFilesError')).toBeTruthy()
      })
    })

    BddTest().when('maxFiles is set while enableMultiple is disabled', () => {
      beforeEach(() => {
        wrapper = mountComponent({ maxFiles: 1 })
      })

      BddTest().then('it should ignore maxFiles', async () => {
        await dropFiles([makeFile('first.pdf')])

        expect(wrapper.emitted('maxFilesError')).toBeFalsy()
        expect(wrapper.emitted('update:modelValue')).toBeTruthy()
      })
    })
  })

  BddTest().and('with drag and drop', () => {
    beforeEach(() => {
      wrapper = mountComponent()
    })

    BddTest().when('a file is dropped', () => {
      BddTest().then('it should update the model and emit change', async () => {
        const file = makeFile('dropped.pdf')
        await dropFiles([file])

        expect(wrapper.emitted('update:modelValue')?.[0][0]).toEqual([file])
        expect(wrapper.emitted('change')?.[0][0]).toEqual([file])
      })
    })

    BddTest().when('a dragover event occurs', () => {
      BddTest().then('it should add the drag-over class', async () => {
        const label = wrapper.find('label')
        await label.trigger('dragover')

        expect(label.classes()).toContain('drag-over')
      })
    })

    BddTest().when('a dragleave event occurs', () => {
      BddTest().then('it should remove the drag-over class', async () => {
        const label = wrapper.find('label')
        await label.trigger('dragover')
        await label.trigger('dragleave')

        expect(label.classes()).not.toContain('drag-over')
      })
    })

    BddTest().when('the uploader is disabled', () => {
      BddTest().then('it should ignore dropped files', async () => {
        await wrapper.setProps({ disabled: true })
        await dropFiles([makeFile('dropped.pdf')])

        expect(wrapper.emitted('update:modelValue')).toBeFalsy()
        expect(wrapper.emitted('change')).toBeFalsy()
        expect(wrapper.emitted('acceptTypeError')).toBeFalsy()
      })
    })
  })

  BddTest().and('with a single file preview', () => {
    BddTest().when('fileName is provided without modelValue', () => {
      beforeEach(() => {
        wrapper = mountComponent({ fileName: 'server.pdf', modelValue: null })
      })

      BddTest().then('it should render the persisted file name', () => {
        expect(wrapper.html()).toContain('server.pdf')
      })
    })

    BddTest().when('modelValue contains a file', () => {
      beforeEach(() => {
        wrapper = mountComponent({ modelValue: [makeFile('document.pdf')] })
      })

      BddTest().then('it should render the file name and delete button', () => {
        expect(wrapper.html()).toContain('document.pdf')
        expect(wrapper.find('.av-button').exists()).toBe(true)
      })
    })

    BddTest().when('the uploader is disabled', () => {
      beforeEach(() => {
        wrapper = mountComponent({ modelValue: [makeFile('document.pdf')], disabled: true })
      })

      BddTest().then('it should hide the delete button', () => {
        expect(wrapper.find('.av-button').exists()).toBe(false)
      })
    })

    BddTest().when('no file is provided', () => {
      beforeEach(() => {
        wrapper = mountComponent({ modelValue: null, fileName: undefined })
      })

      BddTest().then('it should render the file input', () => {
        expect(wrapper.find('input[type="file"]').exists()).toBe(true)
      })
    })
  })

  BddTest().and('with file pills', () => {
    const fileA = makeFile('a.pdf')
    const fileB = makeFile('b.png', 'image/png')

    BddTest().when('multiple files are enabled and modelValue contains files', () => {
      beforeEach(() => {
        wrapper = mountComponent({ enableMultiple: true, modelValue: [fileA, fileB] })
      })

      BddTest().then('it should render one pill per file even outside compact mode', () => {
        expect(wrapper.findAllComponents({ name: 'AvFilePill' })).toHaveLength(2)
        expect(wrapper.find('.av-compact-upload').exists()).toBe(false)
      })

      BddTest().then('it should pass each file name, size and extension to its pill', () => {
        const pills = wrapper.findAllComponents({ name: 'AvFilePill' })

        expect(pills[0].props('name')).toBe('a.pdf')
        expect(pills[0].props('size')).toBe(fileA.size)
        expect(pills[0].props('type')).toBe('PDF')
        expect(pills[1].props('name')).toBe('b.png')
        expect(pills[1].props('type')).toBe('PNG')
      })

      BddTest().then('it should disable renaming by default', () => {
        expect(wrapper.findAllComponents({ name: 'AvFilePill' }).every(pill => pill.props('renamable') === false)).toBe(true)
      })
    })

    BddTest().when('only a persisted fileName is provided', () => {
      beforeEach(() => {
        wrapper = mountComponent({ enableMultiple: true, fileName: 'server.pdf' })
      })

      BddTest().then('it should render a pill that cannot be renamed', () => {
        const pill = wrapper.findComponent({ name: 'AvFilePill' })

        expect(pill.exists()).toBe(true)
        expect(pill.props('name')).toBe('server.pdf')
        expect(pill.props('renamable')).toBe(false)
        expect(pill.props('size')).toBeUndefined()
        expect(pill.props('type')).toBeUndefined()
      })
    })

    BddTest().when('enableMultiple is disabled', () => {
      BddTest().then('it should not render the pills list', () => {
        wrapper = mountComponent({ modelValue: [fileA] })

        expect(wrapper.find('.av-compact-files-list').exists()).toBe(false)
        expect(wrapper.findAllComponents({ name: 'AvFilePill' })).toHaveLength(0)
      })
    })

    BddTest().when('the uploader is disabled', () => {
      BddTest().then('it should keep pills visible but disable deletion and renaming', () => {
        wrapper = mountComponent({
          enableMultiple: true,
          renamable: true,
          disabled: true,
          modelValue: [fileA],
        })
        const pill = wrapper.findComponent({ name: 'AvFilePill' })

        expect(pill.exists()).toBe(true)
        expect(pill.props('deletable')).toBe(false)
        expect(pill.props('renamable')).toBe(false)
      })
    })

    BddTest().when('renaming is enabled', () => {
      BddTest().then('it should pass the rename labels and input props to each pill', () => {
        const renameInputProps = [{ label: 'New name' }]
        wrapper = mountComponent({
          enableMultiple: true,
          renamable: true,
          modelValue: [fileA, fileB],
          filePillRenamePrefixLabel: 'Modifier',
          filePillConfirmRenameLabel: 'Valider',
          filePillCancelRenameLabel: 'Annuler',
          filePillRenameInputsProps: renameInputProps,
        })

        const pills = wrapper.findAllComponents({ name: 'AvFilePill' })
        expect(pills[0].props('renamable')).toBe(true)
        expect(pills[0].props('renamePrefixLabel')).toBe('Modifier')
        expect(pills[0].props('confirmRenameLabel')).toBe('Valider')
        expect(pills[0].props('cancelRenameLabel')).toBe('Annuler')
        expect(pills[0].props('renameInputProps')).toEqual(renameInputProps[0])
      })

      BddTest().then('it should update the corresponding file name and emit change', async () => {
        wrapper = mountComponent({
          enableMultiple: true,
          renamable: true,
          modelValue: [fileA, fileB],
        })

        await wrapper.findAllComponents({ name: 'AvFilePill' })[1].vm.$emit('update:name', 'renamed.png')

        const updatedFiles = wrapper.emitted('update:modelValue')?.[0][0] as File[]
        expect(updatedFiles).toHaveLength(2)
        expect(updatedFiles[0]).toBe(fileA)
        expect(updatedFiles[1].name).toBe('renamed.png')
        expect(updatedFiles[1].type).toBe(fileB.type)
        expect(updatedFiles[1].lastModified).toBe(fileB.lastModified)
        expect(wrapper.emitted('change')?.[0][0]).toEqual(updatedFiles)
      })

      BddTest().then('it should ignore a rename when the target is not a model file', async () => {
        wrapper = mountComponent({
          enableMultiple: true,
          renamable: true,
          fileName: 'server.pdf',
        })

        await wrapper.findComponent({ name: 'AvFilePill' }).vm.$emit('update:name', 'renamed.pdf')

        expect(wrapper.emitted('update:modelValue')).toBeFalsy()
        expect(wrapper.emitted('change')).toBeFalsy()
      })
    })

    BddTest().when('a pill is deleted', () => {
      BddTest().then('it should emit deleteFile with the file and remove it from modelValue', async () => {
        wrapper = mountComponent({ enableMultiple: true, modelValue: [fileA, fileB] })

        await wrapper.findAllComponents({ name: 'AvFilePill' })[0].vm.$emit('delete')

        expect(wrapper.emitted('deleteFile')?.[0][0]).toBe(fileA)
        expect(wrapper.emitted('update:modelValue')?.[0][0]).toEqual([fileB])
        expect(wrapper.emitted('update:validMessage')?.[0][0]).toBeNull()
        expect(wrapper.emitted('update:error')?.[0][0]).toBeNull()
      })
    })

    BddTest().when('the last pill is deleted', () => {
      BddTest().then('it should set modelValue to null', async () => {
        wrapper = mountComponent({ enableMultiple: true, modelValue: [fileA] })

        await wrapper.findComponent({ name: 'AvFilePill' }).vm.$emit('delete')

        expect(wrapper.emitted('update:modelValue')?.[0][0]).toBeNull()
      })
    })

    BddTest().when('a persisted file pill is deleted', () => {
      BddTest().then('it should emit deleteFile with its index', async () => {
        wrapper = mountComponent({ enableMultiple: true, fileName: 'server.pdf' })

        await wrapper.findComponent({ name: 'AvFilePill' }).vm.$emit('delete')

        expect(wrapper.emitted('deleteFile')?.[0][0]).toBe(0)
      })
    })
  })

  BddTest().and('with pending file names', () => {
    BddTest().when('files are provided initially', () => {
      beforeEach(() => {
        wrapper = mountComponent({
          enableMultiple: true,
          modelValue: [makeFile('first.pdf'), makeFile('second.pdf')],
        })
      })

      BddTest().then('it should initialize each pill pending name from the file name', () => {
        const pills = wrapper.findAllComponents({ name: 'AvFilePill' })

        expect(pills[0].props('pendingName')).toBe('first.pdf')
        expect(pills[1].props('pendingName')).toBe('second.pdf')
      })
    })

    BddTest().when('modelValue changes', () => {
      beforeEach(() => {
        wrapper = mountComponent({ enableMultiple: true, modelValue: [makeFile('first.pdf')] })
      })

      BddTest().then('it should synchronize pending names with the new files', async () => {
        await wrapper.setProps({ modelValue: [makeFile('renamed.pdf'), makeFile('added.pdf')] })

        const pills = wrapper.findAllComponents({ name: 'AvFilePill' })
        expect(pills[0].props('pendingName')).toBe('renamed.pdf')
        expect(pills[1].props('pendingName')).toBe('added.pdf')
      })
    })
  })

  BddTest().and('with delete confirmation enabled', () => {
    const file = makeFile('document.pdf')

    BddTest().when('the delete button is clicked', () => {
      beforeEach(() => {
        wrapper = mountComponent({ modelValue: [file], confirmDelete: true })
      })

      BddTest().then('it should open the confirmation modal without deleting the file', async () => {
        await wrapper.find('.av-button').trigger('click')

        expect(wrapper.findComponent(AvModalStub).props('opened')).toBe(true)
        expect(wrapper.find('.confirm-delete-modal').text()).toContain(file.name)
        expect(wrapper.emitted('update:modelValue')).toBeFalsy()
      })

      BddTest().then('it should delete the file after confirmation', async () => {
        await wrapper.find('.av-button').trigger('click')
        wrapper.findComponent(AvModalStub).vm.$emit('confirm')
        await wrapper.vm.$nextTick()

        expect(wrapper.emitted('update:modelValue')?.[0][0]).toBeNull()
      })

      BddTest().then('it should keep the file when confirmation is cancelled', async () => {
        await wrapper.find('.av-button').trigger('click')
        wrapper.findComponent(AvModalStub).vm.$emit('close')
        await wrapper.vm.$nextTick()

        expect(wrapper.emitted('update:modelValue')).toBeFalsy()
      })
    })

    BddTest().when('a pill is deleted in multiple mode', () => {
      BddTest().then('it should ask for confirmation for the targeted file only', async () => {
        const otherFile = makeFile('other.pdf')
        wrapper = mountComponent({
          modelValue: [file, otherFile],
          enableMultiple: true,
          confirmDelete: true,
        })

        await wrapper.findAllComponents({ name: 'AvFilePill' })[1].vm.$emit('delete')

        expect(wrapper.findComponent(AvModalStub).props('opened')).toBe(true)
        expect(wrapper.find('.confirm-delete-modal').text()).toContain(otherFile.name)
        expect(wrapper.find('.confirm-delete-modal').text()).not.toContain(file.name)
        expect(wrapper.emitted('update:modelValue')).toBeFalsy()
      })
    })

    BddTest().when('the confirmation modal is customized', () => {
      BddTest().then('it should expose the target files to the body slot and apply custom labels', async () => {
        wrapper = mountComponent(
          {
            modelValue: [file],
            confirmDelete: true,
            confirmDeleteModalConfirmLabel: 'Remove now',
            confirmDeleteModalCancelLabel: 'Keep file',
          },
          {
            confirmDeleteModalBody: ({ files }: { files: File[] }) => [
              h('p', files.map(item => item.name).join(', ')),
            ],
          },
        )

        await wrapper.find('.av-button').trigger('click')
        const modal = wrapper.findComponent(AvModalStub)

        expect(modal.props('confirmButtonLabel')).toBe('Remove now')
        expect(modal.props('closeButtonLabel')).toBe('Keep file')
        expect(wrapper.text()).toContain(file.name)
      })
    })
  })

  BddTest().and('with compact mode', () => {
    beforeEach(() => {
      wrapper = mountComponent({ compact: true, title: 'Joindre un/des document(s)', description: '' })
    })

    BddTest().when('the component is mounted', () => {
      BddTest().then('it should render the compact upload layout', () => {
        expect(wrapper.find('.av-compact-upload').exists()).toBe(true)
        expect(wrapper.find('.av-compact-add-pill').exists()).toBe(true)
      })
    })

    BddTest().when('files are provided', () => {
      BddTest().then('it should render the file pills as well as the compact upload control', () => {
        wrapper = mountComponent({
          compact: true,
          enableMultiple: true,
          modelValue: [makeFile('first.pdf'), makeFile('second.pdf')],
        })

        expect(wrapper.findAllComponents({ name: 'AvFilePill' })).toHaveLength(2)
        expect(wrapper.find('.av-compact-upload').exists()).toBe(true)
      })
    })
  })
})
