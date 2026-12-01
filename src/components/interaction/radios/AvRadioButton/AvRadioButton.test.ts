import type { VueWrapper } from '@vue/test-utils'
import type { AvRadioButtonProps } from '@/components/interaction/radios/AvRadioButton/AvRadioButton.vue'
import { mount } from '@vue/test-utils'
import { beforeEach, expect } from 'vitest'
import { AvFieldsetElementStub } from '@/components/base/AvFieldsetElement/AvFieldsetElement.stub'
import AvIcon from '@/components/base/AvIcon/AvIcon.vue'
import AvRadioButton from '@/components/interaction/radios/AvRadioButton/AvRadioButton.vue'
import { BddTest } from '@/tests/utils'
import { FLUENT_ICONS } from '@/tokens'

const SMALL_SIZE = 1.25
const DEFAULT_SIZE = 1.75

BddTest().given('an AvRadioButton component', () => {
  let wrapper: VueWrapper<InstanceType<typeof AvRadioButton>>

  const props: AvRadioButtonProps = {
    value: 'Radio 1',
    modelValue: 'Radio 1',
    name: 'test-radio',
  }

  const slots = {
    default: '<span class="custom-label">Custom label</span>',
  }

  const stubs = {
    AvFieldsetElement: AvFieldsetElementStub,
  }

  beforeEach(() => {
    wrapper = mount(AvRadioButton, {
      props,
      slots,
      global: { stubs },
    })
  })

  BddTest().when('the radio button is mounted', () => {
    BddTest().then('it should render the custom slot content', () => {
      expect(wrapper.find('.custom-label').exists()).toBe(true)
      expect(wrapper.find('.custom-label').text()).toBe('Custom label')
    })

    BddTest().then('it should render a radio input with the correct attributes', () => {
      const input = wrapper.find('input[type="radio"]')

      expect(input.exists()).toBe(true)
      expect(input.attributes('name')).toBe('test-radio')
      expect(input.element).toMatchObject({
        value: 'Radio 1',
        checked: true,
        disabled: false,
      })
    })

    BddTest().then('it should associate the label with the radio input', () => {
      const input = wrapper.find('input[type="radio"]')
      const label = wrapper.find('label')

      expect(input.attributes('id')).toBeTruthy()
      expect(label.attributes('for')).toBe(input.attributes('id'))
    })

    BddTest().then('it should display the selected radio icon', () => {
      const icon = wrapper.findAllComponents(AvIcon)[0]

      expect(icon.props('name')).toBe(FLUENT_ICONS.RADIO_BUTTON_16_FILLED)
      expect(icon.props('color')).toBe('var(--dark-background-primary1)')
      expect(icon.props('size')).toBe(DEFAULT_SIZE)
    })

    BddTest().then('it should display the selected label typography', () => {
      expect(wrapper.find('.label').classes()).toContain('b2-bold')
    })
  })

  BddTest().and('with a custom icon', () => {
    beforeEach(async () => {
      await wrapper.setProps({ icon: 'fluent:star-16-regular' })
    })

    BddTest().when('the radio button is mounted', () => {
      BddTest().then('it should render the custom icon', () => {
        const icons = wrapper.findAllComponents(AvIcon)

        expect(icons).toHaveLength(2)
        expect(icons[1].props('name')).toBe('fluent:star-16-regular')
        expect(icons[1].props('color')).toBe('var(--dark-background-primary1)')
        expect(icons[1].props('size')).toBe(DEFAULT_SIZE)
      })
    })
  })

  BddTest().and('with a custom icon and the small prop enabled', () => {
    beforeEach(async () => {
      await wrapper.setProps({
        icon: 'fluent:star-16-regular',
        small: true,
      })
    })

    BddTest().when('the radio button is mounted', () => {
      BddTest().then('it should display both icons with the small size', () => {
        const icons = wrapper.findAllComponents(AvIcon)

        expect(icons).toHaveLength(2)
        expect(icons[0].props('size')).toBe(SMALL_SIZE)
        expect(icons[1].props('size')).toBe(SMALL_SIZE)
      })
    })
  })

  BddTest().and('with a different modelValue', () => {
    beforeEach(async () => {
      await wrapper.setProps({ modelValue: 'Radio 2' })
    })

    BddTest().when('the radio button is mounted', () => {
      BddTest().then('it should not be checked', () => {
        expect((wrapper.find('input').element as HTMLInputElement).checked).toBe(false)
      })

      BddTest().then('it should display the unselected radio icon', () => {
        const icon = wrapper.findAllComponents(AvIcon)[0]

        expect(icon.props('name')).toBe(FLUENT_ICONS.RADIO_BUTTON_16_REGULAR)
        expect(icon.props('color')).toBe('var(--icon)')
      })

      BddTest().then('it should display the regular label typography', () => {
        expect(wrapper.find('.label').classes()).toContain('b2-regular')
      })
    })
  })

  BddTest().and('when the radio input changes', () => {
    BddTest().when('the change event is triggered', () => {
      beforeEach(async () => {
        await wrapper.find('input').trigger('change')
      })

      BddTest().then('it should emit update:modelValue with its value', () => {
        expect(wrapper.emitted('update:modelValue')).toEqual([['Radio 1']])
      })
    })
  })

  BddTest().and('with a fallback label and description', () => {
    BddTest().when('no custom slot is provided', () => {
      BddTest().then('it should render the label and description', () => {
        const fallbackWrapper = mount(AvRadioButton, {
          props: {
            ...props,
            label: 'Fallback label',
            description: 'Additional description',
          },
          global: { stubs },
        })

        expect(fallbackWrapper.find('.label').text()).toContain('Fallback label')
        expect(fallbackWrapper.text()).toContain('Additional description')
      })
    })
  })

  BddTest().and('with only a description', () => {
    BddTest().when('no custom slot is provided', () => {
      BddTest().then('it should render the description', () => {
        const descriptionWrapper = mount(AvRadioButton, {
          props: {
            ...props,
            description: 'Additional description',
          },
          global: { stubs },
        })

        expect(descriptionWrapper.text()).toContain('Additional description')
      })
    })
  })

  BddTest().and('with the small prop enabled', () => {
    beforeEach(async () => {
      await wrapper.setProps({ small: true })
    })

    BddTest().when('the radio button is mounted', () => {
      BddTest().then('it should use the small icon size', () => {
        expect(wrapper.findAllComponents(AvIcon)[0].props('size')).toBe(SMALL_SIZE)
      })

      BddTest().then('it should use the small label typography', () => {
        expect(wrapper.find('.label').classes()).toContain('caption-bold')
      })
    })
  })

  BddTest().and('when disabled', () => {
    beforeEach(async () => {
      await wrapper.setProps({
        disabled: true,
        modelValue: 'Radio 2',
      })
    })

    BddTest().when('the radio button is mounted', () => {
      BddTest().then('it should disable the radio input', () => {
        expect((wrapper.find('input').element as HTMLInputElement).disabled).toBe(true)
      })

      BddTest().then('it should display the disabled unselected icon', () => {
        const icon = wrapper.findAllComponents(AvIcon)[0]

        expect(icon.props('name')).toBe(FLUENT_ICONS.RADIO_BUTTON_OFF_16_REGULAR)
        expect(icon.props('color')).toBe('var(--unselected-disabled-foreground)')
      })

      BddTest().then('it should apply the disabled label class', () => {
        expect(wrapper.find('.label').classes()).toContain('av-radio-label--disabled')
      })
    })
  })

  BddTest().and('when disabled and selected', () => {
    beforeEach(async () => {
      await wrapper.setProps({
        disabled: true,
        modelValue: 'Radio 1',
      })
    })

    BddTest().when('the radio button is mounted', () => {
      BddTest().then('it should display the disabled selected icon', () => {
        const icon = wrapper.findAllComponents(AvIcon)[0]

        expect(icon.props('name')).toBe(FLUENT_ICONS.RADIO_BUTTON_OFF_16_FILLED)
        expect(icon.props('color')).toBe('var(--selected-disabled-foreground)')
      })
    })
  })

  BddTest().and('disabled with a tooltip message', () => {
    beforeEach(async () => {
      await wrapper.setProps({
        disabled: true,
        disabledTooltip: 'Choice unavailable',
      })
    })

    BddTest().when('the radio button is mounted', () => {
      BddTest().then('it should forward the tooltip configuration to AvFieldsetElement', () => {
        const fieldset = wrapper.findComponent(AvFieldsetElementStub)

        expect(fieldset.props('disabled')).toBe(true)
        expect(fieldset.props('disabledTooltip')).toBe('Choice unavailable')
      })
    })
  })
})
