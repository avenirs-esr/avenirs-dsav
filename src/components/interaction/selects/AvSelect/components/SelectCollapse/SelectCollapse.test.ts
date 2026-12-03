import type { VueWrapper } from '@vue/test-utils'
import type {
  AvSelectOption,
  AvSelectOptionGroup,
  AvSelectSelectedOption,
} from '@/components/interaction/selects/AvSelect/AvSelect.types'
import type { SelectCollapseProps } from '@/components/interaction/selects/AvSelect/components/SelectCollapse/SelectCollapse.vue'
import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, expect, vi } from 'vitest'
import { nextTick } from 'vue'
import { AvCheckboxStub } from '@/components/interaction/checkboxes/AvCheckbox/AvCheckbox.stub'
import SelectCollapse from '@/components/interaction/selects/AvSelect/components/SelectCollapse/SelectCollapse.vue'
import { SelectCollapseOptionStub } from '@/components/interaction/selects/AvSelect/components/SelectCollapseOption/SelectCollapseOption.stub'
import { AvButtonStub } from '@/tests'
import { BddTest } from '@/tests/utils'

const defaultOptions: AvSelectOption[] = [
  { label: 'Option 1', value: '1' },
  { label: 'Option 2', value: '2' },
  { label: 'Option 3', value: '3' },
]

const groupedOptions: AvSelectOptionGroup[] = [
  {
    id: 'group-1',
    label: 'Group 1',
    children: [
      { label: 'Option 1', value: '1' },
      { label: 'Option 2', value: '2' },
    ],
  },
  {
    id: 'group-2',
    label: 'Group 2',
    children: [
      { label: 'Disabled option', value: '3', disabled: true },
      { label: 'Option 4', value: '4' },
    ],
  },
]

const groupedSelectedOptions: AvSelectSelectedOption[] = [
  {
    label: 'Option 1',
    value: '1',
    parentId: 'group-1',
  },
]

const defaultProps: SelectCollapseProps = {
  isVisible: true,
  selected: [],
  options: defaultOptions,
  id: 'test-collapse',
  multiple: true,
}

type SelectCollapseTestProps = Partial<SelectCollapseProps> & {
  modelValue?: (string | number)[]
}

function mountComponent (
  props: SelectCollapseTestProps = {},
  attrs: Record<string, unknown> = {},
): VueWrapper<InstanceType<typeof SelectCollapse>> {
  return mount<typeof SelectCollapse>(SelectCollapse, {
    props: {
      modelValue: [],
      ...defaultProps,
      ...props,
    },
    attrs,
    global: {
      stubs: {
        AvButton: AvButtonStub,
        AvCheckbox: AvCheckboxStub,
        SelectCollapseOption: SelectCollapseOptionStub,
        transition: false,
      },
    },
    attachTo: document.body,
  })
}

BddTest().given('a SelectCollapse component', () => {
  let wrapper: VueWrapper<InstanceType<typeof SelectCollapse>>
  let updateModelValue: ReturnType<typeof vi.fn>

  const addSpy = vi.spyOn(document, 'addEventListener')
  const removeSpy = vi.spyOn(document, 'removeEventListener')

  const getAvButton = () => wrapper.findComponent(AvButtonStub)
  const getGroupCheckbox = (index = 0) => wrapper.findAllComponents(AvCheckboxStub)[index]
  const getCollapse = () => wrapper.find(`#${defaultProps.id}-collapse`)
  const getSearchInput = () => wrapper.find('input')
  const getOptions = () => wrapper.findAllComponents(SelectCollapseOptionStub)
  const getGroupLabels = () => wrapper.findAll('[data-testid="av-select-group-label"]')

  const getOption = (value: string | number) =>
    getOptions().find(component => component.props('option').value === value)

  const selectValues = (optionValue: string | number, values: (string | number)[]) => {
    getOption(optionValue)?.vm.$emit('update:modelValue', values)
  }

  beforeEach(() => {
    vi.clearAllMocks()
    updateModelValue = vi.fn()
  })

  afterEach(() => {
    wrapper?.unmount()
  })

  BddTest().when('the collapse is visible', () => {
    beforeEach(() => {
      wrapper = mountComponent({}, {
        'onUpdate:modelValue': updateModelValue,
      })
    })

    BddTest().then('it should render all options', () => {
      expect(getOptions()).toHaveLength(defaultOptions.length)
    })

    BddTest().then('it should pass the expected props to each option', () => {
      expect(getOption('1')?.props()).toMatchObject({
        option: defaultOptions[0],
        modelValue: [],
        multiple: true,
        listId: 'select-collapse-options-list',
      })
    })

    BddTest().then('it should render the collapse with its generated ID', () => {
      expect(getCollapse().exists()).toBe(true)
      expect(getCollapse().attributes('data-testid')).toBe('av-select-collapse')
    })

    BddTest().then('it should render the accessibility hint', () => {
      expect(wrapper.find('#test-collapse-text-hint').text()).toContain(
        'Utilisez la tabulation',
      )
    })

    BddTest().and('select all is enabled', () => {
      beforeEach(async () => {
        await wrapper.setProps({ selectAll: true })
      })

      BddTest().then('it should show the select all button', () => {
        expect(getAvButton().exists()).toBe(true)
        expect(getAvButton().text()).toContain('Tout sélectionner')
      })

      BddTest().then('it should select all available options', async () => {
        await getAvButton().find('button').trigger('click')

        expect(updateModelValue).toHaveBeenCalledWith(
          defaultOptions.map(option => option.value),
        )
      })

      BddTest().then('it should use the select all test ID', () => {
        expect(getAvButton().attributes('data-testid')).toBe('select-all-button')
      })
    })

    BddTest().and('search is enabled', () => {
      beforeEach(async () => {
        await wrapper.setProps({ search: true })
        await getSearchInput().setValue('Option 2')
      })

      BddTest().then('it should only render matching options', () => {
        expect(getOptions()).toHaveLength(1)
        expect(getOption('2')?.props('option').label).toBe('Option 2')
      })

      BddTest().then('it should display the configured placeholder', async () => {
        await wrapper.setProps({ searchPlaceholder: 'Filter options' })

        expect(getSearchInput().attributes('placeholder')).toBe('Filter options')
      })

      BddTest().then('it should associate the search input with the accessibility hint', () => {
        expect(getSearchInput().attributes('aria-describedby')).toBe(
          'test-collapse-text-hint',
        )
      })

      BddTest().then('it should associate the search input with the options list', () => {
        expect(getSearchInput().attributes('aria-controls')).toBe(
          'test-collapse-checkboxes',
        )
      })

      BddTest().then('it should filter options without changing the original options', () => {
        expect(wrapper.props('options')).toEqual(defaultOptions)
        expect(getOptions()).toHaveLength(1)
      })
    })
  })

  BddTest().when('the options contain groups', () => {
    beforeEach(() => {
      wrapper = mountComponent({
        options: groupedOptions,
      })
    })

    BddTest().then('it should render group labels', () => {
      expect(getGroupLabels()).toHaveLength(2)
      expect(wrapper.text()).toContain('Group 1')
      expect(wrapper.text()).toContain('Group 2')
    })

    BddTest().then('it should forward the group IDs to group labels', () => {
      expect(getGroupLabels()[0].attributes('data-group-id')).toBe('group-1')
      expect(getGroupLabels()[1].attributes('data-group-id')).toBe('group-2')
    })

    BddTest().then('it should render grouped options with their group IDs', () => {
      expect(getOption('1')?.props('groupId')).toBe('group-1')
      expect(getOption('2')?.props('groupId')).toBe('group-1')
      expect(getOption('3')?.props('groupId')).toBe('group-2')
      expect(getOption('4')?.props('groupId')).toBe('group-2')
    })

    BddTest().then('it should render all group children', () => {
      expect(getOptions()).toHaveLength(4)
    })

    BddTest().and('search is enabled', () => {
      beforeEach(async () => {
        await wrapper.setProps({ search: true })
        await getSearchInput().setValue('Option 2')
      })

      BddTest().then('it should only render matching children', () => {
        expect(getOptions()).toHaveLength(1)
        expect(getOption('2')?.props('option').label).toBe('Option 2')
      })

      BddTest().then('it should preserve the matching group label', () => {
        expect(wrapper.text()).toContain('Group 1')
        expect(wrapper.text()).not.toContain('Group 2')
      })

      BddTest().then('it should not render groups without matching children', () => {
        expect(getGroupLabels()).toHaveLength(1)
      })

      BddTest().then('it should preserve the group ID after filtering', () => {
        expect(getOption('2')?.props('groupId')).toBe('group-1')
      })
    })
  })

  BddTest().when('there are no results for the search', () => {
    beforeEach(async () => {
      wrapper = mountComponent({ search: true })
      await getSearchInput().setValue('Nothing')
    })

    BddTest().then('it should display the no results message', () => {
      expect(wrapper.text()).toContain('Pas de résultat')
      expect(getOptions()).toHaveLength(0)
    })

    BddTest().then('it should display the configured no results message', async () => {
      await wrapper.setProps({ noResultLabel: 'Aucun résultat trouvé' })

      expect(wrapper.text()).toContain('Aucun résultat trouvé')
    })
  })

  BddTest().when('the component is unmounted', () => {
    beforeEach(() => {
      wrapper = mountComponent()
      wrapper.unmount()
    })

    BddTest().then('it should remove the click event listener', () => {
      expect(removeSpy).toHaveBeenCalledWith('click', expect.any(Function))
    })
  })

  BddTest().when('the collapse becomes visible', () => {
    beforeEach(async () => {
      wrapper = mountComponent({ isVisible: false })

      await wrapper.setProps({ isVisible: true })
      await nextTick()
    })

    BddTest().then('it should add a click event listener on document', () => {
      expect(addSpy).toHaveBeenCalledWith('click', expect.any(Function))
    })
  })

  BddTest().when('the collapse becomes hidden', () => {
    beforeEach(async () => {
      wrapper = mountComponent()

      await wrapper.setProps({ isVisible: false })
    })

    BddTest().then('it should remove the click event listener', () => {
      expect(removeSpy).toHaveBeenCalledWith('click', expect.any(Function))
    })
  })

  BddTest().and('multiple selection is enabled', () => {
    BddTest().when('an option is selected', () => {
      beforeEach(() => {
        wrapper = mountComponent(
          {
            multiple: true,
            modelValue: [],
          },
          { 'onUpdate:modelValue': updateModelValue },
        )

        selectValues('1', ['1'])
      })

      BddTest().then('it should emit the selected values', () => {
        expect(updateModelValue).toHaveBeenCalledWith(['1'])
      })
    })

    BddTest().when('select all is clicked', () => {
      beforeEach(async () => {
        wrapper = mountComponent(
          {
            options: groupedOptions,
            selectAll: true,
            selected: [],
            modelValue: [],
          },
          { 'onUpdate:modelValue': updateModelValue },
        )

        await getAvButton().find('button').trigger('click')
      })

      BddTest().then('it should ignore disabled options', () => {
        expect(updateModelValue).toHaveBeenCalledWith(['1', '2', '4'])
      })
    })

    BddTest().when('all options are selected', () => {
      beforeEach(() => {
        wrapper = mountComponent({
          selected: defaultOptions,
          modelValue: defaultOptions.map(option => option.value),
          selectAll: true,
        })
      })

      BddTest().then('it should show the deselect all label', () => {
        expect(getAvButton().text()).toContain('Tout désélectionner')
        expect(getAvButton().attributes('data-testid')).toBe('deselect-all-button')
      })
    })

    BddTest().when('select all is clicked while all options are selected', () => {
      beforeEach(async () => {
        wrapper = mountComponent(
          {
            selected: defaultOptions,
            modelValue: defaultOptions.map(option => option.value),
            selectAll: true,
          },
          { 'onUpdate:modelValue': updateModelValue },
        )

        await getAvButton().find('button').trigger('click')
      })

      BddTest().then('it should emit an empty selection', () => {
        expect(updateModelValue).toHaveBeenCalledWith([])
      })
    })

    BddTest().when('select all is clicked while some options are selected', () => {
      beforeEach(async () => {
        wrapper = mountComponent(
          {
            selected: [defaultOptions[0]],
            modelValue: ['1'],
            selectAll: true,
          },
          { 'onUpdate:modelValue': updateModelValue },
        )

        await getAvButton().find('button').trigger('click')
      })

      BddTest().then('it should select all options', () => {
        expect(updateModelValue).toHaveBeenCalledWith(['1', '2', '3'])
      })
    })

    BddTest().when('there are no selectable options', () => {
      beforeEach(() => {
        wrapper = mountComponent({
          options: [
            { label: 'Disabled option', value: '1', disabled: true },
          ],
          selectAll: true,
        })
      })

      BddTest().then('it should disable the select all button', () => {
        expect(getAvButton().props('disabled')).toBe(true)
      })
    })

    BddTest().when('a group is selected', () => {
      beforeEach(async () => {
        wrapper = mountComponent(
          {
            options: groupedOptions,
            modelValue: [],
            selected: [],
          },
          { 'onUpdate:modelValue': updateModelValue },
        )

        await getGroupCheckbox().vm.$emit('update:modelValue', [true])
      })

      BddTest().then('it should emit the enabled child values', () => {
        expect(updateModelValue).toHaveBeenCalledWith(['1', '2'])
      })

      BddTest().then('it should forward the group ID to the checkbox', () => {
        expect(getGroupCheckbox().attributes('data-group-id')).toBe('group-1')
      })

      BddTest().then('it should forward the group ID to grouped options', () => {
        expect(getOption('1')?.props('groupId')).toBe('group-1')
      })
    })

    BddTest().when('a group is deselected', () => {
      beforeEach(async () => {
        wrapper = mountComponent(
          {
            options: groupedOptions,
            selected: groupedOptions[0].children,
            modelValue: ['1', '2'],
          },
          { 'onUpdate:modelValue': updateModelValue },
        )

        await getGroupCheckbox().vm.$emit('update:modelValue', [false])
      })

      BddTest().then('it should remove the group values from the selection', () => {
        expect(updateModelValue).toHaveBeenCalledWith([])
      })
    })

    BddTest().when('a group is selected while other options are already selected', () => {
      beforeEach(async () => {
        wrapper = mountComponent(
          {
            options: groupedOptions,
            modelValue: ['4'],
            selected: [],
          },
          { 'onUpdate:modelValue': updateModelValue },
        )

        await getGroupCheckbox().vm.$emit('update:modelValue', [true])
      })

      BddTest().then('it should preserve selections outside the group', () => {
        expect(updateModelValue).toHaveBeenCalledWith(['4', '1', '2'])
      })
    })

    BddTest().when('a group contains selected and unselected children', () => {
      beforeEach(() => {
        wrapper = mountComponent({
          options: groupedOptions,
          selected: [groupedOptions[0].children[0]],
          modelValue: ['1'],
        })
      })

      BddTest().then('its checkbox should expose the mixed state', () => {
        expect(getGroupCheckbox().attributes('aria-checked')).toBe('mixed')
      })
    })

    BddTest().when('a group is fully selected', () => {
      beforeEach(() => {
        wrapper = mountComponent({
          options: groupedOptions,
          selected: groupedOptions[0].children,
          modelValue: ['1', '2'],
        })
      })

      BddTest().then('its checkbox should be checked', () => {
        expect(getGroupCheckbox().props('modelValue')).toEqual([true])
      })
    })

    BddTest().when('a group contains only disabled options', () => {
      beforeEach(() => {
        wrapper = mountComponent({
          options: [
            {
              id: 'disabled-group',
              label: 'Disabled group',
              children: [
                { label: 'Disabled option 1', value: '1', disabled: true },
                { label: 'Disabled option 2', value: '2', disabled: true },
              ],
            },
          ],
        })
      })

      BddTest().then('its checkbox should be disabled', () => {
        expect(getGroupCheckbox().props('disabled')).toBe(true)
      })
    })

    BddTest().when('a group contains a disabled option', () => {
      beforeEach(() => {
        wrapper = mountComponent({
          options: groupedOptions,
          selected: groupedOptions[0].children,
          modelValue: ['1', '2'],
        })
      })

      BddTest().then('it should not include disabled options in its selectable children', () => {
        expect(getOption('3')?.props('option').disabled).toBe(true)
      })
    })
  })

  BddTest().and('single-selection mode', () => {
    BddTest().when('an option is selected', () => {
      beforeEach(() => {
        wrapper = mountComponent(
          {
            multiple: false,
            selected: null,
            modelValue: [],
          },
          { 'onUpdate:modelValue': updateModelValue },
        )

        selectValues('1', ['1'])
      })

      BddTest().then('it should emit only the selected option value', () => {
        expect(updateModelValue).toHaveBeenCalledWith(['1'])
      })

      BddTest().then('it should pass single-selection mode to the option', () => {
        expect(getOption('1')?.props('multiple')).toBe(false)
      })

      BddTest().then('it should emit close when Enter is pressed', async () => {
        await getCollapse().trigger('keydown.enter')

        expect(wrapper.emitted('close')).toHaveLength(1)
      })

      BddTest().then('it should close when the option emits select', async () => {
        await getOption('1')?.vm.$emit('select')

        expect(wrapper.emitted('close')).toHaveLength(1)
      })
    })

    BddTest().when('the selected option is deselected', () => {
      beforeEach(() => {
        wrapper = mountComponent(
          {
            multiple: false,
            selected: defaultOptions[0],
            modelValue: ['1'],
          },
          { 'onUpdate:modelValue': updateModelValue },
        )

        selectValues('1', [])
      })

      BddTest().then('it should emit an empty array', () => {
        expect(updateModelValue).toHaveBeenCalledWith([])
      })
    })

    BddTest().when('the required option is deselected', () => {
      beforeEach(() => {
        wrapper = mountComponent(
          {
            multiple: false,
            required: true,
            selected: defaultOptions[0],
            modelValue: ['1'],
          },
          { 'onUpdate:modelValue': updateModelValue },
        )

        selectValues('1', [])
      })

      BddTest().then('it should keep the current selection', () => {
        expect(updateModelValue).not.toHaveBeenCalled()
      })
    })

    BddTest().when('a disabled option is selected', () => {
      beforeEach(() => {
        wrapper = mountComponent(
          {
            options: [
              { label: 'Disabled option', value: '1', disabled: true },
            ],
            multiple: false,
            modelValue: [],
          },
          { 'onUpdate:modelValue': updateModelValue },
        )

        selectValues('1', ['1'])
      })

      BddTest().then('it should not update the selection', () => {
        expect(updateModelValue).not.toHaveBeenCalled()
      })
    })

    BddTest().when('the selected option is initially an object', () => {
      beforeEach(() => {
        wrapper = mountComponent({
          multiple: false,
          selected: defaultOptions[0],
          modelValue: ['1'],
        })
      })

      BddTest().then('it should accept the selected option as an object', () => {
        expect(wrapper.props('selected')).toEqual(defaultOptions[0])
      })

      BddTest().then('it should pass the selected value to the option', () => {
        expect(getOption('1')?.props('modelValue')).toEqual(['1'])
      })
    })

    BddTest().when('no option is selected initially', () => {
      beforeEach(() => {
        wrapper = mountComponent({
          multiple: false,
          selected: null,
          modelValue: [],
        })
      })

      BddTest().then('it should render all available options', () => {
        expect(getOptions()).toHaveLength(defaultOptions.length)
      })
    })

    BddTest().when('an option is selected in a group', () => {
      beforeEach(() => {
        wrapper = mountComponent(
          {
            options: groupedOptions,
            multiple: false,
            modelValue: [],
          },
          { 'onUpdate:modelValue': updateModelValue },
        )

        selectValues('1', ['1'])
      })

      BddTest().then('it should emit only the selected value', () => {
        expect(updateModelValue).toHaveBeenCalledWith(['1'])
      })

      BddTest().then('it should forward the group ID to the option', () => {
        expect(getOption('1')?.props('groupId')).toBe('group-1')
      })

      BddTest().then('it should close when the option emits select', async () => {
        await getOption('1')?.vm.$emit('select')

        expect(wrapper.emitted('close')).toHaveLength(1)
      })
    })

    BddTest().when('an option is selected while another option is already selected', () => {
      beforeEach(() => {
        wrapper = mountComponent(
          {
            multiple: false,
            selected: defaultOptions[0],
            modelValue: ['1'],
          },
          { 'onUpdate:modelValue': updateModelValue },
        )

        selectValues('2', ['1', '2'])
      })

      BddTest().then('it should keep only the newly selected option', () => {
        expect(updateModelValue).toHaveBeenCalledWith(['2'])
      })
    })

    BddTest().when('an option is selected while its value is not in the updated values', () => {
      beforeEach(() => {
        wrapper = mountComponent(
          {
            multiple: false,
            selected: defaultOptions[0],
            modelValue: ['1'],
          },
          { 'onUpdate:modelValue': updateModelValue },
        )

        selectValues('2', ['1'])
      })

      BddTest().then('it should clear the selection', () => {
        expect(updateModelValue).toHaveBeenCalledWith([])
      })
    })
  })

  BddTest().and('with grouped selected options', () => {
    BddTest().when('the selected option contains a parentId', () => {
      beforeEach(() => {
        wrapper = mountComponent({
          options: groupedOptions,
          selected: groupedSelectedOptions,
          modelValue: ['1'],
        })
      })

      BddTest().then('it should pass the selected value to the child option', () => {
        expect(getOption('1')?.props('modelValue')).toContain('1')
      })
    })

    BddTest().when('the selected option has no parentId', () => {
      beforeEach(() => {
        wrapper = mountComponent({
          options: groupedOptions,
          selected: [{ label: 'Option 1', value: '1' }],
          modelValue: ['1'],
        })
      })

      BddTest().then('it should still pass the selected value to the child option', () => {
        expect(getOption('1')?.props('modelValue')).toContain('1')
      })
    })

    BddTest().when('the selected option is a single object', () => {
      beforeEach(() => {
        wrapper = mountComponent({
          options: groupedOptions,
          selected: groupedSelectedOptions[0],
          modelValue: ['1'],
        })
      })

      BddTest().then('it should pass the selected value to the child option', () => {
        expect(getOption('1')?.props('modelValue')).toContain('1')
      })
    })

    BddTest().when('no option is selected', () => {
      beforeEach(() => {
        wrapper = mountComponent({
          options: groupedOptions,
          selected: null,
          modelValue: [],
        })
      })

      BddTest().then('it should render unchecked group checkboxes', () => {
        expect(getGroupCheckbox().props('modelValue')).toEqual([])
      })
    })
  })

  BddTest().and('with click outside handling', () => {
    let close: ReturnType<typeof vi.fn>

    beforeEach(async () => {
      close = vi.fn()

      wrapper = mountComponent(
        { isVisible: false },
        { onClose: close },
      )

      await wrapper.setProps({ isVisible: true })
      await nextTick()
    })

    BddTest().when('the first click occurs outside the collapse', () => {
      BddTest().then('it should skip closing the collapse', () => {
        const outsideElement = document.createElement('div')
        document.body.append(outsideElement)

        outsideElement.dispatchEvent(new MouseEvent('click', { bubbles: true }))

        expect(close).not.toHaveBeenCalled()

        outsideElement.remove()
      })
    })

    BddTest().when('the user clicks outside after the initial click', () => {
      BddTest().then('it should emit close', () => {
        const outsideElement = document.createElement('div')
        document.body.append(outsideElement)

        outsideElement.dispatchEvent(new MouseEvent('click', { bubbles: true }))
        outsideElement.dispatchEvent(new MouseEvent('click', { bubbles: true }))

        expect(close).toHaveBeenCalledTimes(1)

        outsideElement.remove()
      })
    })

    BddTest().when('the click target is inside the collapse', () => {
      BddTest().then('it should not emit close', () => {
        const insideElement = document.createElement('span')
        getCollapse().element.append(insideElement)

        insideElement.dispatchEvent(new MouseEvent('click', { bubbles: true }))

        expect(close).not.toHaveBeenCalled()

        insideElement.remove()
      })
    })
  })

  BddTest().and('with teleport enabled', () => {
    let anchor: HTMLElement

    const getTeleportedCollapse = () =>
      document.body.querySelector<HTMLElement>('#test-collapse-collapse')

    beforeEach(async () => {
      anchor = document.createElement('button')
      document.body.append(anchor)

      vi.spyOn(anchor, 'getBoundingClientRect').mockReturnValue({
        bottom: 120,
        left: 40,
        width: 200,
      } as DOMRect)

      wrapper = mountComponent({
        teleport: true,
        anchor,
        isVisible: false,
      })

      await wrapper.setProps({ isVisible: true })
      await nextTick()
    })

    afterEach(() => {
      anchor.remove()
    })

    BddTest().then('it should render the collapse in document body', () => {
      expect(getTeleportedCollapse()?.parentElement).toBe(document.body)
    })

    BddTest().then('it should position the collapse below the anchor', () => {
      const collapse = getTeleportedCollapse()

      expect(collapse?.style.position).toBe('fixed')
      expect(collapse?.style.top).toBe('120px')
      expect(collapse?.style.left).toBe('40px')
      expect(collapse?.style.width).toBe('200px')
    })

    BddTest().then('it should update its position on scroll', async () => {
      vi.spyOn(anchor, 'getBoundingClientRect').mockReturnValue({
        bottom: 80,
        left: 40,
        width: 200,
      } as DOMRect)

      window.dispatchEvent(new Event('scroll'))
      await nextTick()

      expect(getTeleportedCollapse()?.style.top).toBe('80px')
    })

    BddTest().then('it should update its position on resize', async () => {
      vi.spyOn(anchor, 'getBoundingClientRect').mockReturnValue({
        bottom: 160,
        left: 60,
        width: 250,
      } as DOMRect)

      window.dispatchEvent(new Event('resize'))
      await nextTick()

      const collapse = getTeleportedCollapse()

      expect(collapse?.style.top).toBe('160px')
      expect(collapse?.style.left).toBe('60px')
      expect(collapse?.style.width).toBe('250px')
    })

    BddTest().then('it should not update its position without an anchor', async () => {
      await wrapper.setProps({ anchor: null })

      window.dispatchEvent(new Event('scroll'))
      await nextTick()

      expect(getTeleportedCollapse()?.style.top).toBe('120px')
    })
  })
})
