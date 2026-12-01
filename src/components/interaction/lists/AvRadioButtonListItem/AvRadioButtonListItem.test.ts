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
      const radioButton = wrapper.findComponent(AvRadioButtonStub)

      expect(radioButton.props('id')).toBe('test-list-test-item-radio-button')
    })

    BddTest().then('it should generate the radio button name from listId', () => {
      const radioButton = wrapper.findComponent(AvRadioButtonStub)

      expect(radioButton.props('name')).toBe('test-list-radio-button')
    })

    BddTest().then('it should use the item id as the radio button value', () => {
      const radioButton = wrapper.findComponent(AvRadioButtonStub)

      expect(radioButton.props('value')).toBe('test-item')
    })

    BddTest().then('it should forward the label and icon props to AvRadioButton', () => {
      const radioButton = wrapper.findComponent(AvRadioButtonStub)

      expect(radioButton.props('label')).toBe('Test Item')
      expect(radioButton.props('icon')).toBeUndefined()
    })

    BddTest().and('the user selects the radio button', () => {
      beforeEach(() => {
        wrapper.findComponent(AvRadioButtonStub).vm.$emit('update:modelValue', 'test-item')
      })

      BddTest().then('it should emit an update:modelValue event with the item id', () => {
        expect(wrapper.emitted('update:modelValue')).toBeTruthy()
        expect(wrapper.emitted('update:modelValue')![0][0]).toBe('test-item')
      })
    })

    BddTest().and('the radio button receives a selected value', () => {
      beforeEach(async () => {
        await wrapper.setProps({ modelValue: 'test-item' })
      })

      BddTest().then('it should forward the selected value to AvRadioButton', () => {
        const radioButton = wrapper.findComponent(AvRadioButtonStub)

        expect(radioButton.props('modelValue')).toBe('test-item')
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

    BddTest().and('the radio button is focused', () => {
      let radioInput: HTMLInputElement

      beforeEach(() => {
        wrapper = mount(AvRadioButtonListItem, {
          props,
          global: { stubs },
          attachTo: document.body,
        })

        radioInput = wrapper.find('input[type="radio"]').element as HTMLInputElement
        radioInput.focus()
      })

      BddTest().then('the radio button should be focused', () => {
        expect(document.activeElement).toBe(radioInput)
      })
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

BddTest().given('multiple AvRadioButtonListItem components mounted in the DOM', () => {
  let wrappers: VueWrapper<InstanceType<typeof AvRadioButtonListItem>>[]

  const baseProps = (id: string) => ({
    id,
    listId: 'list',
    label: `Item ${id}`,
    modelValue: '',
  })

  const stubs = {
    AvRadioButton: AvRadioButtonStub,
    AvListItem: AvListItemStub,
  }

  BddTest().when('the components are mounted with attachTo: document.body', () => {
    beforeEach(() => {
      wrappers = [
        mount(AvRadioButtonListItem, {
          props: baseProps('a'),
          global: { stubs },
          attachTo: document.body,
        }),
        mount(AvRadioButtonListItem, {
          props: baseProps('b'),
          global: { stubs },
          attachTo: document.body,
        }),
        mount(AvRadioButtonListItem, {
          props: baseProps('c'),
          global: { stubs },
          attachTo: document.body,
        }),
      ]
    })

    afterEach(() => {
      wrappers.forEach(wrapper => wrapper.unmount())
    })

    BddTest().then('each radio button should have a unique id', () => {
      const ids = wrappers.map((wrapper) => {
        return wrapper.findComponent(AvRadioButtonStub).props('id')
      })

      expect(new Set(ids).size).toBe(3)
    })

    BddTest().then('all radio buttons should share the same name', () => {
      const names = wrappers.map((wrapper) => {
        return wrapper.findComponent(AvRadioButtonStub).props('name')
      })

      expect(new Set(names).size).toBe(1)
      expect(names[0]).toBe('list-radio-button')
    })

    BddTest().then('each radio button should have its own value', () => {
      const values = wrappers.map((wrapper) => {
        return wrapper.findComponent(AvRadioButtonStub).props('value')
      })

      expect(values).toEqual(['a', 'b', 'c'])
    })

    BddTest().and('the first radio button is focused', () => {
      let firstInput: HTMLInputElement

      beforeEach(() => {
        firstInput = wrappers[0].find('input[type="radio"]').element as HTMLInputElement
        firstInput.focus()
      })

      BddTest().then('the first radio button should be focused', () => {
        expect(document.activeElement).toBe(firstInput)
      })
    })
  })
})
