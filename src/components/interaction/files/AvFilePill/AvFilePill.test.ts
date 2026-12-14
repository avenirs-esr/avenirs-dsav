import type { VueWrapper } from '@vue/test-utils'
import type { AvFilePillProps } from '@/components/interaction/files/AvFilePill/AvFilePill.vue'
import { mount } from '@vue/test-utils'
import { expect } from 'vitest'
import { AvIconStub } from '@/components/base/AvIcon/AvIcon.stub'
import AvFilePill from '@/components/interaction/files/AvFilePill/AvFilePill.vue'
import { AvButtonStub, AvInputStub } from '@/tests'
import { BddTest } from '@/tests/utils'

const defaultProps = {
  name: 'report.pdf',
  size: 5123456,
  type: 'pdf',
}

function mountWithProps (props: Partial<AvFilePillProps> & { name?: string } = {}): VueWrapper<InstanceType<typeof AvFilePill>> {
  return mount<typeof AvFilePill>(AvFilePill, {
    props: { ...defaultProps, ...props },
    global: {
      stubs: {
        AvButton: AvButtonStub,
        AvIcon: AvIconStub,
        AvInput: AvInputStub,
      },
    },
  })
}

function findButtonByLabel (wrapper: VueWrapper<InstanceType<typeof AvFilePill>>, label: string) {
  return wrapper.findAllComponents(AvButtonStub).find(button => button.props('label') === label)
}

BddTest().given('an AvFilePill with default props', () => {
  BddTest().when('the component is mounted', () => {
    BddTest().then('it should display the file name', () => {
      const wrapper = mountWithProps()
      expect(wrapper.text()).toContain('report.pdf')
    })

    BddTest().then('it should not display the file details', () => {
      const wrapper = mountWithProps()
      expect(wrapper.text()).not.toContain('MB')
    })

    BddTest().then('it should display the delete button', () => {
      const wrapper = mountWithProps()
      expect(findButtonByLabel(wrapper, 'Delete report.pdf')).toBeDefined()
    })

    BddTest().then('it should not display the download button', () => {
      const wrapper = mountWithProps()
      expect(findButtonByLabel(wrapper, 'Download report.pdf')).toBeUndefined()
    })

    BddTest().then('it should not display the rename button', () => {
      const wrapper = mountWithProps()
      expect(findButtonByLabel(wrapper, 'Rename report.pdf')).toBeUndefined()
    })
  })
})

BddTest().given('an AvFilePill with showDetails enabled', () => {
  BddTest().when('both the type and the size are provided', () => {
    BddTest().then('it should display the uppercase type and the formatted size', () => {
      const wrapper = mountWithProps({ showDetails: true })
      expect(wrapper.text()).toContain('PDF · 4.89 MB')
    })
  })

  BddTest().when('only the type is provided', () => {
    BddTest().then('it should display the type alone', () => {
      const wrapper = mountWithProps({ size: undefined, showDetails: true })
      expect(wrapper.text()).toContain('PDF')
      expect(wrapper.text()).not.toContain('·')
    })
  })

  BddTest().when('only the size is provided', () => {
    BddTest().then('it should display the formatted size alone', () => {
      const wrapper = mountWithProps({ type: undefined, showDetails: true })
      expect(wrapper.text()).toContain('4.89 MB')
      expect(wrapper.text()).not.toContain('·')
    })
  })

  BddTest().when('neither the type nor the size is provided', () => {
    BddTest().then('it should not display the details', () => {
      const wrapper = mountWithProps({ size: undefined, type: undefined, showDetails: true })
      expect(wrapper.find('.caption-light').exists()).toBe(false)
    })
  })

  BddTest().when('the size is zero', () => {
    BddTest().then('it should not display the size', () => {
      const wrapper = mountWithProps({ size: 0, type: undefined, showDetails: true })
      expect(wrapper.find('.caption-light').exists()).toBe(false)
    })
  })
})

BddTest().given('an AvFilePill with the action props', () => {
  BddTest().when('deletable is false', () => {
    BddTest().then('it should not display the delete button', () => {
      const wrapper = mountWithProps({ deletable: false })
      expect(findButtonByLabel(wrapper, 'Delete report.pdf')).toBeUndefined()
    })
  })

  BddTest().when('downloadable is true', () => {
    BddTest().then('it should display the download button', () => {
      const wrapper = mountWithProps({ downloadable: true })
      expect(findButtonByLabel(wrapper, 'Download report.pdf')).toBeDefined()
    })
  })

  BddTest().when('renamable is true', () => {
    BddTest().then('it should display the rename button', () => {
      const wrapper = mountWithProps({ renamable: true })
      expect(findButtonByLabel(wrapper, 'Rename report.pdf')).toBeDefined()
    })
  })

  BddTest().when('custom action labels are provided', () => {
    BddTest().then('it should use the provided labels', () => {
      const wrapper = mountWithProps({
        cancelRenameLabel: 'Abort',
        confirmRenameLabel: 'Save',
        deletePrefixLabel: 'Remove',
        downloadPrefixLabel: 'Get',
        renamePrefixLabel: 'Edit',
        downloadable: true,
        renamable: true,
      })

      expect(findButtonByLabel(wrapper, 'Get report.pdf')).toBeDefined()
      expect(findButtonByLabel(wrapper, 'Edit report.pdf')).toBeDefined()
      expect(findButtonByLabel(wrapper, 'Remove report.pdf')).toBeDefined()
    })
  })
})

BddTest().given('an AvFilePill emitting its events', () => {
  BddTest().when('an id is provided and the delete button is clicked', () => {
    BddTest().then('it should emit delete with the provided id', async () => {
      const wrapper = mountWithProps({ id: 'pill-1' })
      await findButtonByLabel(wrapper, 'Delete report.pdf')?.trigger('click')

      expect(wrapper.emitted('delete')?.[0]).toEqual(['pill-1'])
    })
  })

  BddTest().when('an id is provided and the download button is clicked', () => {
    BddTest().then('it should emit download with the provided id', async () => {
      const wrapper = mountWithProps({ id: 'pill-1', downloadable: true })
      await findButtonByLabel(wrapper, 'Download report.pdf')?.trigger('click')

      expect(wrapper.emitted('download')?.[0]).toEqual(['pill-1'])
    })
  })

  BddTest().when('no id is provided', () => {
    BddTest().then('it should emit a generated id', async () => {
      const wrapper = mountWithProps()
      await findButtonByLabel(wrapper, 'Delete report.pdf')?.trigger('click')

      expect(wrapper.emitted('delete')?.[0]?.[0] as string).toMatch(/^file-pill-/)
    })
  })
})

BddTest().given('an AvFilePill with renaming enabled', () => {
  BddTest().when('the rename button is clicked', () => {
    BddTest().then('it should display the rename input initialized with the current name', async () => {
      const wrapper = mountWithProps({ renamable: true })

      await findButtonByLabel(wrapper, 'Rename report.pdf')?.trigger('click')

      expect(wrapper.findComponent(AvInputStub).exists()).toBe(true)
      expect(wrapper.find('input').element.value).toBe('report.pdf')
    })

    BddTest().then('it should hide the action buttons', async () => {
      const wrapper = mountWithProps({
        downloadable: true,
        renamable: true,
      })

      await findButtonByLabel(wrapper, 'Rename report.pdf')?.trigger('click')

      expect(findButtonByLabel(wrapper, 'Download report.pdf')).toBeUndefined()
      expect(findButtonByLabel(wrapper, 'Delete report.pdf')).toBeUndefined()
    })
  })

  BddTest().when('the pending name is modified and the rename is confirmed', () => {
    BddTest().then('it should update the name model', async () => {
      const wrapper = mountWithProps({ renamable: true })

      await findButtonByLabel(wrapper, 'Rename report.pdf')?.trigger('click')
      await wrapper.find('input').setValue('new-report.pdf')
      await findButtonByLabel(wrapper, 'Confirm')?.trigger('click')

      expect(wrapper.emitted('update:name')?.[0]).toEqual(['new-report.pdf'])
      expect(wrapper.text()).toContain('new-report.pdf')
    })

    BddTest().then('it should exit rename mode', async () => {
      const wrapper = mountWithProps({ renamable: true })

      await findButtonByLabel(wrapper, 'Rename report.pdf')?.trigger('click')
      await wrapper.find('input').setValue('new-report.pdf')
      await findButtonByLabel(wrapper, 'Confirm')?.trigger('click')

      expect(wrapper.findComponent(AvInputStub).exists()).toBe(false)
      expect(findButtonByLabel(wrapper, 'Rename new-report.pdf')).toBeDefined()
    })
  })

  BddTest().when('the rename is cancelled', () => {
    BddTest().then('it should discard the pending name', async () => {
      const wrapper = mountWithProps({ renamable: true })

      await findButtonByLabel(wrapper, 'Rename report.pdf')?.trigger('click')
      await wrapper.find('input').setValue('new-report.pdf')
      await findButtonByLabel(wrapper, 'Cancel')?.trigger('click')

      expect(wrapper.emitted('update:pendingName')?.[0]).toEqual(['report.pdf'])
      expect(wrapper.text()).toContain('report.pdf')
      expect(wrapper.text()).not.toContain('new-report.pdf')
    })

    BddTest().then('it should exit rename mode', async () => {
      const wrapper = mountWithProps({ renamable: true })

      await findButtonByLabel(wrapper, 'Rename report.pdf')?.trigger('click')
      await findButtonByLabel(wrapper, 'Cancel')?.trigger('click')

      expect(wrapper.findComponent(AvInputStub).exists()).toBe(false)
      expect(findButtonByLabel(wrapper, 'Rename report.pdf')).toBeDefined()
    })
  })

  BddTest().when('the Enter key is pressed in the rename input', () => {
    BddTest().then('it should confirm the rename', async () => {
      const wrapper = mountWithProps({ renamable: true })

      await findButtonByLabel(wrapper, 'Rename report.pdf')?.trigger('click')
      await wrapper.find('input').setValue('new-report.pdf')
      await wrapper.find('input').trigger('keydown.enter')

      expect(wrapper.emitted('update:name')?.[0]).toEqual(['new-report.pdf'])
    })
  })

  BddTest().when('the Escape key is pressed in the rename input', () => {
    BddTest().then('it should cancel the rename', async () => {
      const wrapper = mountWithProps({ renamable: true })

      await findButtonByLabel(wrapper, 'Rename report.pdf')?.trigger('click')
      await wrapper.find('input').setValue('new-report.pdf')
      await wrapper.find('input').trigger('keydown.esc')

      expect(wrapper.emitted('update:name')).toBeUndefined()
      expect(wrapper.findComponent(AvInputStub).exists()).toBe(false)
    })
  })

  BddTest().when('the input has a validation error', () => {
    BddTest().then('it should disable the confirmation button', async () => {
      const wrapper = mountWithProps({
        renamable: true,
        renameInputProps: {
          errorMessage: 'Invalid file name',
        },
      })

      await findButtonByLabel(wrapper, 'Rename report.pdf')?.trigger('click')

      expect(findButtonByLabel(wrapper, 'Confirm')?.props('disabled')).toBe(true)
    })

    BddTest().then('it should provide the validation error as the disabled tooltip', async () => {
      const wrapper = mountWithProps({
        renamable: true,
        renameInputProps: {
          errorMessage: 'Invalid file name',
        },
      })

      await findButtonByLabel(wrapper, 'Rename report.pdf')?.trigger('click')

      expect(findButtonByLabel(wrapper, 'Confirm')?.props('disabledTooltip')).toBe('Invalid file name')
    })

    BddTest().then('it should join multiple validation errors in the disabled tooltip', async () => {
      const wrapper = mountWithProps({
        renamable: true,
        renameInputProps: {
          errorMessage: ['Required', 'Invalid file name'],
        },
      })

      await findButtonByLabel(wrapper, 'Rename report.pdf')?.trigger('click')

      expect(findButtonByLabel(wrapper, 'Confirm')?.props('disabledTooltip')).toBe('Required, Invalid file name')
    })

    BddTest().then('it should not update the name', async () => {
      const wrapper = mountWithProps({
        renamable: true,
        renameInputProps: {
          errorMessage: 'Invalid file name',
        },
      })

      await findButtonByLabel(wrapper, 'Rename report.pdf')?.trigger('click')
      await wrapper.find('input').setValue('new-report.pdf')
      await findButtonByLabel(wrapper, 'Confirm')?.trigger('click')

      expect(wrapper.emitted('update:name')).toBeUndefined()
    })
  })
})
