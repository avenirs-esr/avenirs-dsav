import type { VueWrapper } from '@vue/test-utils'
import type { VNode } from 'vue'
import type { AvRadioButtonSetProps } from '@/components/interaction/radios/AvRadioButtonSet/AvRadioButtonSet.vue'
import { mount } from '@vue/test-utils'
import { beforeEach, expect } from 'vitest'
import { h } from 'vue'
import { AvFieldsetStub } from '@/components/base/AvFieldset/AvFieldset.stub'
import AvRadioButton from '@/components/interaction/radios/AvRadioButton/AvRadioButton.vue'
import AvRadioButtonSet from '@/components/interaction/radios/AvRadioButtonSet/AvRadioButtonSet.vue'
import { AvTooltipStub } from '@/components/overlay/tooltips/AvTooltip/AvTooltip.stub'
import { BddTest } from '@/tests/utils'

BddTest().given('an AvRadioButtonSet component', () => {
  let wrapper: VueWrapper<InstanceType<typeof AvRadioButtonSet>>

  const stubs = {
    AvFieldset: AvFieldsetStub,
    AvTooltip: AvTooltipStub,
  }

  const props: AvRadioButtonSetProps = {
    name: 'test-radio-set',
    modelValue: 'Radio 1',
  }

  const radioButtons = (): VNode[] => [
    h(AvRadioButton, { value: 'Radio 1', modelValue: props.modelValue }, { default: () => 'Choice 1' }),
    h(AvRadioButton, { value: 'Radio 2', modelValue: props.modelValue }, { default: () => 'Choice 2' }),
    h(AvRadioButton, { value: 'Radio 3', modelValue: props.modelValue }, { default: () => 'Choice 3' }),
  ]

  const slots = {
    default: () => radioButtons(),
  }

  BddTest().and('provided with multiple radio buttons', () => {
    beforeEach(() => {
      wrapper = mount(AvRadioButtonSet, {
        props,
        slots,
        global: { stubs },
      })
    })

    BddTest().when('the radio button set is mounted', () => {
      BddTest().then('it should render all radio buttons', () => {
        const radios = wrapper.findAll('input[type="radio"]')

        expect(radios).toHaveLength(3)
        expect((radios[0].element as HTMLInputElement).checked).toBe(true)
        expect((radios[1].element as HTMLInputElement).checked).toBe(false)
        expect((radios[2].element as HTMLInputElement).checked).toBe(false)
      })

      BddTest().then('it should forward the shared props to every radio button', () => {
        const radioComponents = wrapper.findAllComponents(AvRadioButton)

        expect(radioComponents).toHaveLength(3)

        radioComponents.forEach((radio) => {
          expect(radio.props('name')).toBe('test-radio-set')
          expect(radio.props('modelValue')).toBe('Radio 1')
        })
      })
    })

    BddTest().when('a radio button is selected', () => {
      BddTest().then('it should emit update:modelValue with the selected value', async () => {
        const radios = wrapper.findAll('input[type="radio"]')

        await radios[1].setValue()

        expect(wrapper.emitted('update:modelValue')).toEqual([['Radio 2']])
      })
    })

    BddTest().when('the modelValue prop changes from the parent', () => {
      BddTest().then('it should update the selected radio button accordingly', async () => {
        await wrapper.setProps({ modelValue: 'Radio 3' })

        const radios = wrapper.findAll('input[type="radio"]')

        expect((radios[0].element as HTMLInputElement).checked).toBe(false)
        expect((radios[2].element as HTMLInputElement).checked).toBe(true)
      })
    })

    BddTest().when('an errorMessage is provided', () => {
      BddTest().then('it should render the error message with the correct class', async () => {
        await wrapper.setProps({ errorMessage: 'Error message' })

        const message = wrapper.find('.av-message--error')

        expect(message.exists()).toBe(true)
        expect(message.text()).toBe('Error message')
      })
    })

    BddTest().when('a validMessage is provided', () => {
      BddTest().then('it should render the valid message with the correct class', async () => {
        await wrapper.setProps({ validMessage: 'Valid message' })

        const message = wrapper.find('.av-message--success')

        expect(message.exists()).toBe(true)
        expect(message.text()).toBe('Valid message')
      })
    })
  })

  BddTest().and('mounted without a default slot', () => {
    beforeEach(() => {
      wrapper = mount(AvRadioButtonSet, {
        props,
        global: { stubs },
      })
    })

    BddTest().when('it is mounted', () => {
      BddTest().then('it should not render any radio button', () => {
        expect(wrapper.findAllComponents(AvRadioButton)).toHaveLength(0)
        expect(wrapper.findAll('input[type="radio"]')).toHaveLength(0)
      })
    })
  })

  BddTest().and('disabled with a tooltip message', () => {
    beforeEach(() => {
      wrapper = mount(AvRadioButtonSet, {
        props: {
          ...props,
          disabled: true,
          disabledTooltip: 'Group unavailable',
        },
        slots,
        global: { stubs },
      })
    })

    BddTest().when('the radio button set is mounted', () => {
      BddTest().then('it should forward disabled props to AvFieldset', () => {
        const fieldset = wrapper.findComponent(AvFieldsetStub)

        expect(fieldset.props('disabled')).toBe(true)
        expect(fieldset.props('disabledTooltip')).toBe('Group unavailable')
      })

      BddTest().then('it should disable every radio button', () => {
        const radios = wrapper.findAll('input[type="radio"]')

        radios.forEach((radio) => {
          expect((radio.element as HTMLInputElement).disabled).toBe(true)
        })
      })
    })
  })

  BddTest().and('provided with a radio button having its own disabled prop', () => {
    beforeEach(() => {
      wrapper = mount(AvRadioButtonSet, {
        props: {
          ...props,
          disabled: true,
        },
        slots: {
          default: () => [
            h(AvRadioButton, { value: 'Radio 1', modelValue: props.modelValue, disabled: false }, () => 'Choice 1'),
            h(AvRadioButton, { value: 'Radio 2', modelValue: props.modelValue, disabled: true }, () => 'Choice 2'),
          ],
        },
        global: { stubs },
      })
    })

    BddTest().when('the group is disabled', () => {
      BddTest().then('it should preserve an explicitly defined radio disabled prop', () => {
        const radios = wrapper.findAll('input[type="radio"]')

        expect((radios[0].element as HTMLInputElement).disabled).toBe(false)
        expect((radios[1].element as HTMLInputElement).disabled).toBe(true)
      })
    })
  })

  BddTest().and('provided with the small prop', () => {
    beforeEach(() => {
      wrapper = mount(AvRadioButtonSet, {
        props: {
          ...props,
          small: true,
        },
        slots,
        global: { stubs },
      })
    })

    BddTest().when('the radio button set is mounted', () => {
      BddTest().then('it should forward the small prop to every radio button', () => {
        const radioComponents = wrapper.findAllComponents(AvRadioButton)

        radioComponents.forEach((radio) => {
          expect(radio.props('small')).toBe(true)
        })
      })
    })
  })
})
