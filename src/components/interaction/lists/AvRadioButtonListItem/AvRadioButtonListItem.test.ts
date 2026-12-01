import type { VueWrapper } from '@vue/test-utils'
import type { AvRadioButtonListItemProps } from '@/components/interaction/lists/AvRadioButtonListItem/AvRadioButtonListItem.vue'
import { mount } from '@vue/test-utils'
import { beforeEach, expect } from 'vitest'
import AvRadioButtonListItem from '@/components/interaction/lists/AvRadioButtonListItem/AvRadioButtonListItem.vue'
import { AvListItemStub, AvRadioButtonStub } from '@/tests'
import { BddTest } from '@/tests/utils'

BddTest().given('an AvRadioButtonListItem component', () => {
  let wrapper: VueWrapper<InstanceType<typeof AvRadioButtonListItem>>

  const props: AvRadioButtonListItemProps & { modelValue: string } = {
    id: 'test-item',
    listId: 'test-list',
    label: 'Test Item',
    modelValue: '',
  }

  const stubs = {
    AvRadioButton: AvRadioButtonStub,
    AvListItem: AvListItemStub,
  }

  BddTest().when('the component is mounted', () => {
    beforeEach(() => {
      wrapper = mount(AvRadioButtonListItem, { props, global: { stubs } })
    })

    BddTest().then('it should render an AvListItem', () => {
      expect(wrapper.findComponent(AvListItemStub).exists()).toBe(true)
    })

    BddTest().then('it should render an AvRadioButton', () => {
      expect(wrapper.findComponent(AvRadioButtonStub).exists()).toBe(true)
    })

    BddTest().then('it should generate the radio button id from listId and item id', () => {
      expect(wrapper.findComponent(AvRadioButtonStub).props('id')).toBe('test-list-test-item-radio-button')
    })

    BddTest().then('it should generate the radio button name from listId', () => {
      expect(wrapper.findComponent(AvRadioButtonStub).props('name')).toBe('test-list-radio-button')
    })

    BddTest().then('it should use the item id as the radio button value', () => {
      expect(wrapper.findComponent(AvRadioButtonStub).props('value')).toBe('test-item')
    })

    BddTest().then('it should forward the label and icon props to AvRadioButton', () => {
      const radioButton = wrapper.findComponent(AvRadioButtonStub)

      expect(radioButton.props('label')).toBe('Test Item')
      expect(radioButton.props('icon')).toBeUndefined()
    })

    BddTest().and('the radio button receives a selected value', () => {
      beforeEach(async () => {
        await wrapper.setProps({ modelValue: 'test-item' })
      })

      BddTest().then('it should forward the selected value to AvRadioButton', () => {
        expect(wrapper.findComponent(AvRadioButtonStub).props('modelValue')).toBe('test-item')
      })
    })

    BddTest().and('a custom label is provided through the default slot', () => {
      beforeEach(() => {
        wrapper = mount(AvRadioButtonListItem, {
          props,
          slots: {
            default: '<span class="custom-label">Custom label</span>',
          },
          global: { stubs },
        })
      })

      BddTest().then('it should render the custom label', () => {
        expect(wrapper.find('.custom-label').text()).toBe('Custom label')
      })
    })
  })

  BddTest().when('the radio button model is updated', () => {
    beforeEach(() => {
      wrapper = mount(AvRadioButtonListItem, { props, global: { stubs } })
    })

    BddTest().then('it should emit update:modelValue with the stringified value', async () => {
      await wrapper.findComponent(AvRadioButtonStub)
        .vm
        .$emit('update:modelValue', 'test-item')

      expect(wrapper.emitted('update:modelValue')).toEqual([['test-item']])
    })

    BddTest().then('it should not emit select without a pointer interaction', async () => {
      await wrapper.findComponent(AvRadioButtonStub)
        .vm
        .$emit('update:modelValue', 'test-item')

      expect(wrapper.emitted('select')).toBeUndefined()
    })

    BddTest().then('it should emit select after a pointer interaction', async () => {
      await wrapper.findComponent(AvListItemStub).trigger('pointerdown')

      await wrapper.findComponent(AvRadioButtonStub)
        .vm
        .$emit('update:modelValue', 'test-item')

      expect(wrapper.emitted('select')).toEqual([[]])
    })

    BddTest().then('it should emit select only once for a pointer interaction', async () => {
      await wrapper.findComponent(AvListItemStub).trigger('pointerdown')

      const radioButton = wrapper.findComponent(AvRadioButtonStub)

      await radioButton.vm.$emit('update:modelValue', 'test-item')
      await radioButton.vm.$emit('update:modelValue', 'another-item')

      expect(wrapper.emitted('select')).toHaveLength(1)
    })

    BddTest().then('it should reset pointer interaction after selecting', async () => {
      await wrapper.findComponent(AvListItemStub).trigger('pointerdown')

      const radioButton = wrapper.findComponent(AvRadioButtonStub)

      await radioButton.vm.$emit('update:modelValue', 'test-item')
      await radioButton.vm.$emit('update:modelValue', 'another-item')

      expect(wrapper.emitted('select')).toHaveLength(1)
    })
  })
})

BddTest().given('an AvRadioButtonListItem with a disabled tooltip', () => {
  let wrapper: VueWrapper<InstanceType<typeof AvRadioButtonListItem>>

  BddTest().when('disabled and disabledTooltip are provided', () => {
    beforeEach(() => {
      wrapper = mount(AvRadioButtonListItem, {
        props: {
          id: 'disabled-item',
          listId: 'disabled-list',
          label: 'Disabled item',
          modelValue: '',
          disabled: true,
          disabledTooltip: 'Option unavailable',
        },
        global: {
          stubs: {
            AvRadioButton: AvRadioButtonStub,
            AvListItem: AvListItemStub,
          },
        },
      })
    })

    BddTest().then('it should forward both shared props to AvRadioButton', () => {
      const radioButton = wrapper.findComponent(AvRadioButtonStub)

      expect(radioButton.props('disabled')).toBe(true)
      expect(radioButton.props('disabledTooltip')).toBe('Option unavailable')
    })
  })
})

BddTest().given('an AvRadioButtonListItem with accessibility attributes', () => {
  let wrapper: VueWrapper<InstanceType<typeof AvRadioButtonListItem>>

  BddTest().when('ariaLabel and ariaDescribedby are provided', () => {
    beforeEach(() => {
      wrapper = mount(AvRadioButtonListItem, {
        props: {
          id: 'accessible-item',
          listId: 'accessible-list',
          modelValue: '',
          ariaLabel: 'Accessible radio button',
          ariaDescribedby: 'helper-text',
        },
        global: {
          stubs: {
            AvRadioButton: AvRadioButtonStub,
            AvListItem: AvListItemStub,
          },
        },
      })
    })

    BddTest().then('it should forward ariaLabel to AvListItem', () => {
      expect(wrapper.findComponent(AvListItemStub).props('ariaLabel')).toBe('Accessible radio button')
    })

    BddTest().then('it should forward ariaDescribedby to AvListItem', () => {
      expect(wrapper.findComponent(AvListItemStub).props('ariaDescribedby')).toBe('helper-text')
    })
  })
})
