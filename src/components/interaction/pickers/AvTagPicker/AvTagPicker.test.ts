import type { VueWrapper } from '@vue/test-utils'
import type { AvTagPickerMultipleProps, AvTagPickerOption, AvTagPickerSingleProps } from '@/components/interaction/pickers/AvTagPicker/AvTagPicker.vue'
import { mount } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import { AvTagStub } from '@/components/badges/AvTag/AvTag.stub'
import AvTagPicker from '@/components/interaction/pickers/AvTagPicker/AvTagPicker.vue'
import { BddTest } from '@/tests/utils'

BddTest().given('an AvTagPicker', () => {
  let wrapper: VueWrapper<InstanceType<typeof AvTagPicker>>

  const stubs = { AvTag: AvTagStub }

  const mockOptions: AvTagPickerOption[] = [
    { label: 'Option 1', value: '1' },
    { label: 'Option 2', value: '2' },
    { label: 'Option 3', value: '3' }
  ]

  const getTags = () => wrapper.findAllComponents(AvTagStub)

  function mountSingleMode (props: AvTagPickerSingleProps): void {
    wrapper = mount(AvTagPicker, {
      props,
      global: { stubs }
    })
  }

  function mountMultipleMode (props: AvTagPickerMultipleProps): void {
    wrapper = mount(AvTagPicker, {
      props,
      global: { stubs }
    })
  }

  BddTest().and('without label', () => {
    beforeEach(() => {
      mountSingleMode({
        options: mockOptions,
        handleSelectChange: vi.fn()
      })
    })

    BddTest().when('the component is mounted', () => {
      BddTest().then('it should not render a label', () => {
        expect(wrapper.find('.av-tag-picker__label').exists()).toBe(false)
      })
    })
  })

  BddTest().and('with label', () => {
    const testLabel = 'Test Label'

    beforeEach(() => {
      mountSingleMode({
        label: testLabel,
        options: mockOptions,
        handleSelectChange: vi.fn()
      })
    })

    BddTest().when('the component is mounted', () => {
      BddTest().then('it should render the given label', () => {
        const label = wrapper.find('.av-tag-picker__label')

        expect(label.exists()).toBe(true)
        expect(label.text()).toBe(testLabel)
      })
    })
  })

  BddTest().and('with custom label typography', () => {
    beforeEach(() => {
      mountSingleMode({
        label: 'Test Label',
        labelTypographyClass: 'b1-bold',
        options: mockOptions,
        handleSelectChange: vi.fn()
      })
    })

    BddTest().when('the component is mounted', () => {
      BddTest().then('it should apply the given typography class', () => {
        expect(wrapper.find('.av-tag-picker__label').classes()).toContain('b1-bold')
      })
    })
  })

  BddTest().and('with flexFill disabled', () => {
    beforeEach(() => {
      mountSingleMode({
        options: mockOptions,
        handleSelectChange: vi.fn()
      })
    })

    BddTest().when('the component is mounted', () => {
      BddTest().then('it should render options inside a wrapping container', () => {
        const container = wrapper.find('.av-row.av-wrap.av-gap-xs')

        expect(container.exists()).toBe(true)
        expect(container.findAll('[data-testid="av-tag-picker"]')).toHaveLength(3)
      })

      BddTest().then('it should not render flex-fill containers', () => {
        expect(wrapper.findAll('.av-flex-fill')).toHaveLength(0)
      })
    })
  })

  BddTest().and('with flexFill enabled', () => {
    beforeEach(() => {
      mountSingleMode({
        options: mockOptions,
        flexFill: true,
        handleSelectChange: vi.fn()
      })
    })

    BddTest().when('the component is mounted', () => {
      BddTest().then('it should render each option inside a flex-fill container', () => {
        const containers = wrapper.findAll('[data-testid="av-tag-picker"]')

        expect(containers).toHaveLength(3)
        containers.forEach((container) => {
          expect(container.classes()).toContain('av-flex-fill')
        })
      })

      BddTest().then('it should apply flex-fill to each tag', () => {
        getTags().forEach((tag) => {
          expect(tag.classes()).toContain('av-flex-fill')
        })
      })
    })
  })

  BddTest().and('with duplicated options', () => {
    beforeEach(() => {
      mountSingleMode({
        options: [
          ...mockOptions,
          mockOptions[0],
          mockOptions[0]
        ],
        handleSelectChange: vi.fn()
      })
    })

    BddTest().when('the component is mounted', () => {
      BddTest().then('it should render each option only once', () => {
        expect(getTags()).toHaveLength(3)
      })

      BddTest().then('it should render the duplicated reference only once', () => {
        expect(getTags().filter(tag => tag.props('label') === 'Option 1')).toHaveLength(1)
      })
    })
  })

  BddTest().and('in single mode', () => {
    const handleSelectChange = vi.fn()

    beforeEach(() => {
      handleSelectChange.mockClear()

      mountSingleMode({
        options: mockOptions,
        handleSelectChange,
        multiple: false
      })
    })

    BddTest().when('the component is mounted without a selected option', () => {
      BddTest().then('it should select the first option by default', () => {
        const tags = getTags()

        expect(tags[0].props('selected')).toBe(true)
        expect(tags[0].props('disabled')).toBe(true)
        expect(tags[1].props('selected')).toBe(false)
        expect(tags[1].props('disabled')).toBe(false)
      })
    })

    BddTest().when('an option is selected', () => {
      beforeEach(async () => {
        await getTags()[1].trigger('select')
      })

      BddTest().then('it should call handleSelectChange with the selected option', () => {
        expect(handleSelectChange).toHaveBeenCalledWith(mockOptions[1])
      })

      BddTest().then('it should select and disable the new option', () => {
        const tags = getTags()

        expect(tags[0].props('selected')).toBe(false)
        expect(tags[0].props('disabled')).toBe(false)
        expect(tags[1].props('selected')).toBe(true)
        expect(tags[1].props('disabled')).toBe(true)
      })
    })

    BddTest().and('with an explicitly selected option', () => {
      beforeEach(() => {
        mountSingleMode({
          options: mockOptions,
          selected: mockOptions[2].value,
          handleSelectChange,
          multiple: false
        })
      })

      BddTest().when('the component is mounted', () => {
        BddTest().then('it should select the given option', () => {
          const tags = getTags()

          expect(tags[0].props('selected')).toBe(false)
          expect(tags[1].props('selected')).toBe(false)
          expect(tags[2].props('selected')).toBe(true)
          expect(tags[2].props('disabled')).toBe(true)
        })
      })
    })

    BddTest().and('with no available options', () => {
      beforeEach(() => {
        mountSingleMode({
          options: [],
          handleSelectChange,
          multiple: false
        })
      })

      BddTest().when('the component is mounted', () => {
        BddTest().then('it should not select any option', () => {
          expect(getTags()).toHaveLength(0)
        })
      })
    })
  })

  BddTest().and('in multiple mode', () => {
    const handleSelectChange = vi.fn()

    beforeEach(() => {
      handleSelectChange.mockClear()

      mountMultipleMode({
        options: mockOptions,
        handleSelectChange,
        multiple: true
      })
    })

    BddTest().when('an option is selected', () => {
      beforeEach(async () => {
        await getTags()[0].trigger('select')
      })

      BddTest().then('it should call handleSelectChange with an array containing the selected option', () => {
        expect(handleSelectChange).toHaveBeenCalledWith([mockOptions[0]])
      })

      BddTest().then('it should mark the option as selected but not disabled', () => {
        const tags = getTags()

        expect(tags[0].props('selected')).toBe(true)
        expect(tags[0].props('disabled')).toBe(false)
      })

      BddTest().when('another option is selected', () => {
        beforeEach(async () => {
          await getTags()[1].trigger('select')
        })

        BddTest().then('it should call handleSelectChange with both selected options', () => {
          expect(handleSelectChange).toHaveBeenLastCalledWith([
            mockOptions[0],
            mockOptions[1]
          ])
        })

        BddTest().then('it should mark both options as selected', () => {
          const tags = getTags()

          expect(tags[0].props('selected')).toBe(true)
          expect(tags[1].props('selected')).toBe(true)
          expect(tags[0].props('disabled')).toBe(false)
          expect(tags[1].props('disabled')).toBe(false)
        })
      })
    })

    BddTest().and('with two selected options', () => {
      beforeEach(async () => {
        await getTags()[0].trigger('select')
        await getTags()[1].trigger('select')
      })

      BddTest().when('a selected option is clicked again', () => {
        beforeEach(async () => {
          await getTags()[1].trigger('select')
        })

        BddTest().then('it should remove the option from the selection', () => {
          expect(handleSelectChange).toHaveBeenLastCalledWith([mockOptions[0]])

          const tags = getTags()

          expect(tags[0].props('selected')).toBe(true)
          expect(tags[1].props('selected')).toBe(false)
        })
      })
    })

    BddTest().and('with a selected option provided as a string array', () => {
      beforeEach(() => {
        mountMultipleMode({
          options: mockOptions,
          selected: [mockOptions[0].value],
          multiple: true,
          handleSelectChange
        })
      })

      BddTest().when('the component is mounted', () => {
        BddTest().then('it should display the selected option', () => {
          const tags = getTags()

          expect(tags[0].props('selected')).toBe(true)
          expect(tags[1].props('selected')).toBe(false)
        })
      })
    })

    BddTest().and('with multiple selected options provided', () => {
      beforeEach(() => {
        mountMultipleMode({
          options: mockOptions,
          selected: [mockOptions[0].value, mockOptions[2].value],
          multiple: true,
          handleSelectChange
        })
      })

      BddTest().when('the component is mounted', () => {
        BddTest().then('it should display all selected options', () => {
          const tags = getTags()

          expect(tags[0].props('selected')).toBe(true)
          expect(tags[1].props('selected')).toBe(false)
          expect(tags[2].props('selected')).toBe(true)
        })
      })
    })
  })

  BddTest().and('when the selected prop changes', () => {
    beforeEach(() => {
      mountSingleMode({
        options: mockOptions,
        selected: mockOptions[0].value,
        multiple: false,
        handleSelectChange: vi.fn()
      })
    })

    BddTest().when('the selected option is updated', () => {
      beforeEach(async () => {
        await wrapper.setProps({
          selected: mockOptions[2].value
        })
      })

      BddTest().then('it should update the selected option', () => {
        const tags = getTags()

        expect(tags[0].props('selected')).toBe(false)
        expect(tags[2].props('selected')).toBe(true)
      })
    })
  })
})
