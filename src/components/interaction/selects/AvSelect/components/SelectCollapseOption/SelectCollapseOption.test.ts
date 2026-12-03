import type { VueWrapper } from '@vue/test-utils'
import type { AvSelectOption } from '@/components/interaction/selects/AvSelect/AvSelect.types'
import type { SelectCollapseOptionProps } from '@/components/interaction/selects/AvSelect/components/SelectCollapseOption/SelectCollapseOption.vue'
import { mount } from '@vue/test-utils'
import { AvCheckboxListItemStub } from '@/components/interaction/lists/AvCheckboxListItem/AvCheckboxListItem.stub'
import { AvRadioButtonListItemStub } from '@/components/interaction/lists/AvRadioButtonListItem/AvRadioButtonListItem.stub'
import SelectCollapseOption from '@/components/interaction/selects/AvSelect/components/SelectCollapseOption/SelectCollapseOption.vue'
import { BddTest } from '@/tests/utils'

const defaultOption: AvSelectOption = {
  label: 'Option 1',
  value: 'option-1',
}

const defaultProps: SelectCollapseOptionProps = {
  option: defaultOption,
  modelValue: [],
  multiple: true,
  listId: 'test-list',
}

type SelectCollapseOptionTestProps = Partial<SelectCollapseOptionProps> & {
  option?: AvSelectOption
}

function mountComponent (
  props: SelectCollapseOptionTestProps = {},
): VueWrapper<InstanceType<typeof SelectCollapseOption>> {
  return mount<typeof SelectCollapseOption>(SelectCollapseOption, {
    props: { ...defaultProps, ...props },
    global: {
      stubs: {
        AvCheckboxListItem: AvCheckboxListItemStub,
        AvRadioButtonListItem: AvRadioButtonListItemStub,
      },
    },
  })
}

BddTest().given('a SelectCollapseOption component', () => {
  let wrapper: VueWrapper<InstanceType<typeof SelectCollapseOption>>

  const getCheckbox = () => wrapper.findComponent(AvCheckboxListItemStub)
  const getRadioButton = () => wrapper.findComponent(AvRadioButtonListItemStub)

  BddTest().when('multiple selection is enabled', () => {
    beforeEach(() => {
      wrapper = mountComponent()
    })

    BddTest().then('it should render an AvCheckboxListItem', () => {
      expect(getCheckbox().exists()).toBe(true)
      expect(getRadioButton().exists()).toBe(false)
    })

    BddTest().then('it should forward the option properties', () => {
      expect(getCheckbox().props()).toMatchObject({
        id: 'option-1',
        label: 'Option 1',
        disabled: false,
        modelValue: [],
        listId: 'test-list',
        ariaLabel: 'Option 1',
      })
    })

    BddTest().and('the option has additional properties', () => {
      beforeEach(() => {
        wrapper = mountComponent({
          option: {
            ...defaultOption,
            value: 42,
            label: 'Disabled option',
            icon: 'test-icon',
            disabled: true,
            disabledTooltip: 'Option indisponible',
          },
        })
      })

      BddTest().then('it should forward all option properties', () => {
        expect(getCheckbox().props()).toMatchObject({
          id: '42',
          label: 'Disabled option',
          ariaLabel: 'Disabled option',
          icon: 'test-icon',
          disabled: true,
          disabledTooltip: 'Option indisponible',
        })
      })
    })

    BddTest().then('it should forward the model value', () => {
      wrapper = mountComponent({
        modelValue: ['option-1', 'option-2'],
      })

      expect(getCheckbox().props('modelValue')).toEqual([
        'option-1',
        'option-2',
      ])
    })

    BddTest().then('it should forward the list ID', () => {
      expect(getCheckbox().props('listId')).toBe('test-list')
    })

    BddTest().then('it should forward the child option test ID when it has no group', () => {
      expect(getCheckbox().attributes('data-testid'))
        .toBe('av-select-child-option')
    })

    BddTest().then('it should forward the option test ID when it belongs to a group', () => {
      wrapper = mountComponent({ groupId: 'group-1' })

      expect(getCheckbox().attributes('data-testid'))
        .toBe('av-select-option')
    })

    BddTest().then('it should forward the group ID', () => {
      wrapper = mountComponent({ groupId: 'group-1' })

      expect(getCheckbox().attributes('data-group-id')).toBe('group-1')
    })

    BddTest().then('it should emit the updated model value', async () => {
      const values = ['option-1', 'option-2']

      await getCheckbox().vm.$emit('update:modelValue', values)

      expect(wrapper.emitted('update:modelValue')).toEqual([[values]])
    })

    BddTest().and('the option has no group ID', () => {
      BddTest().then('it should apply the ungroup-option class', () => {
        expect(getCheckbox().classes()).toContain('ungroup-option')
      })
    })

    BddTest().and('the option belongs to a group', () => {
      beforeEach(() => {
        wrapper = mountComponent({ groupId: 'group-1' })
      })

      BddTest().then('it should not apply the ungroup-option class', () => {
        expect(getCheckbox().classes()).not.toContain('ungroup-option')
      })
    })
  })

  BddTest().when('multiple selection is disabled', () => {
    beforeEach(() => {
      wrapper = mountComponent({
        multiple: false,
        modelValue: ['option-1'],
      })
    })

    BddTest().then('it should render an AvRadioButtonListItem', () => {
      expect(getRadioButton().exists()).toBe(true)
      expect(getCheckbox().exists()).toBe(false)
    })

    BddTest().then('it should forward the option properties', () => {
      expect(getRadioButton().props()).toMatchObject({
        id: 'option-1',
        label: 'Option 1',
        ariaLabel: 'Option 1',
        disabled: false,
        listId: 'test-list',
      })
    })

    BddTest().then('it should forward the first selected value', () => {
      expect(getRadioButton().props('modelValue')).toBe('option-1')
    })

    BddTest().then('it should forward the list ID', () => {
      expect(getRadioButton().props('listId')).toBe('test-list')
    })

    BddTest().then('it should forward the child option test ID when it has no group', () => {
      expect(getRadioButton().attributes('data-testid'))
        .toBe('av-select-child-option')
    })

    BddTest().then('it should forward the option test ID when it belongs to a group', () => {
      wrapper = mountComponent({
        multiple: false,
        groupId: 'group-1',
      })

      expect(getRadioButton().attributes('data-testid'))
        .toBe('av-select-option')
    })

    BddTest().then('it should forward the group ID', () => {
      wrapper = mountComponent({
        multiple: false,
        groupId: 'group-1',
      })

      expect(getRadioButton().attributes('data-group-id')).toBe('group-1')
    })

    BddTest().then('it should convert the updated value into an array', async () => {
      await getRadioButton().vm.$emit('update:modelValue', 'option-2')

      expect(wrapper.emitted('update:modelValue')).toEqual([
        [['option-2']],
      ])
    })

    BddTest().then('it should forward the select event', async () => {
      await getRadioButton().vm.$emit('select')

      expect(wrapper.emitted('select')).toEqual([[]])
    })

    BddTest().and('the option has no group ID', () => {
      BddTest().then('it should apply the ungroup-option class', () => {
        expect(getRadioButton().classes()).toContain('ungroup-option')
      })
    })

    BddTest().and('the option belongs to a group', () => {
      beforeEach(() => {
        wrapper = mountComponent({
          multiple: false,
          groupId: 'group-1',
        })
      })

      BddTest().then('it should not apply the ungroup-option class', () => {
        expect(getRadioButton().classes()).not.toContain('ungroup-option')
      })
    })

    BddTest().and('no option is selected', () => {
      beforeEach(() => {
        wrapper = mountComponent({
          multiple: false,
          modelValue: [],
        })
      })

      BddTest().then('it should forward an empty selection as the string undefined', () => {
        expect(getRadioButton().props('modelValue')).toBe('undefined')
      })
    })

    BddTest().and('the selected option has a numeric value', () => {
      beforeEach(() => {
        wrapper = mountComponent({
          multiple: false,
          option: {
            ...defaultOption,
            value: 42,
          },
          modelValue: [42],
        })
      })

      BddTest().then('it should forward the selected value as a string', () => {
        expect(getRadioButton().props('modelValue')).toBe('42')
      })
    })
  })
})
