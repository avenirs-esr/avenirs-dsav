import type { Meta, StoryFn } from '@storybook/vue3'
import type { AvRadioButtonListItemProps } from '@/components/interaction/lists/AvRadioButtonListItem/AvRadioButtonListItem.vue'
import AvList from '@/components/interaction/lists/AvList/AvList.vue'
import AvRadioButtonListItem from '@/components/interaction/lists/AvRadioButtonListItem/AvRadioButtonListItem.vue'
import { MDI_ICONS } from '@/tokens'
import { iconMappingWithDataUrl, iconOptionsWithDataUrl } from '@/utils/storybook'

/**
 * <h1 class="n1">Lists - <code>AvRadioButtonListItem</code></h1>
 *
 * <h2 class="n2">✨ Introduction</h2>
 *
 * <p>
 *   <span class="b2-regular">
 *     The <code>AvRadioButtonListItem</code> component represents an individual radio button item within a
 *     list container.
 *   </span>
 * </p>
 *
 * <p>
 *   <span class="b2-regular">
 *     It provides a flexible and accessible way to display selectable options with optional icons, labels,
 *     descriptions, and custom content, while maintaining consistent styling and behavior patterns.
 *   </span>
 * </p>
 *
 * <p>
 *   <span class="b2-regular">
 *     The component is designed to work seamlessly within <code>AvList</code> containers and allows users to
 *     select a single option from a group of related items.
 *   </span>
 * </p>
 *
 * <p>
 *   <span class="b2-regular">
 *     Each item belonging to the same radio button list shares a common <code>name</code>, generated from the
 *     parent list ID. This ensures that only one option can be selected within the group.
 *   </span>
 * </p>
 *
 * <p>
 *   <span class="b2-regular">
 *     It supports comprehensive interaction states (hover, focus, active, disabled, and selected), ARIA
 *     attributes, and custom label content through its default slot.
 *   </span>
 * </p>
 *
 * <h2 class="n2">🏗️ Structure</h2>
 *
 * <p>
 *   <span class="b2-regular">
 *     The radio button list item consists of the following elements:
 *   </span>
 * </p>
 *
 * <ul>
 *   <li>
 *     <span class="b2-regular">
 *       An <code>AvListItem</code> wrapper.
 *     </span>
 *   </li>
 *   <li>
 *     <span class="b2-regular">
 *       An <code>AvRadioButton</code> component responsible for selection and interaction.
 *     </span>
 *   </li>
 *   <li>
 *     <span class="b2-regular">
 *       An optional icon displayed alongside the radio button.
 *     </span>
 *   </li>
 *   <li>
 *     <span class="b2-regular">
 *       A label provided through the <code>label</code> prop.
 *     </span>
 *   </li>
 *   <li>
 *     <span class="b2-regular">
 *       An optional default slot allowing full customization of the radio button label.
 *     </span>
 *   </li>
 * </ul>
 *
 * <p>
 *   <span class="b2-regular">
 *     The component also integrates the following features:
 *   </span>
 * </p>
 *
 * <ul>
 *   <li>
 *     <span class="b2-regular">
 *       Single selection through <code>v-model</code>.
 *     </span>
 *   </li>
 *   <li>
 *     <span class="b2-regular">
 *       Automatic generation of unique radio button IDs.
 *     </span>
 *   </li>
 *   <li>
 *     <span class="b2-regular">
 *       Automatic grouping of radio buttons using the parent list ID.
 *     </span>
 *   </li>
 *   <li>
 *     <span class="b2-regular">
 *       Accessibility support through ARIA attributes.
 *     </span>
 *   </li>
 *   <li>
 *     <span class="b2-regular">
 *       Disabled states and associated tooltips.
 *     </span>
 *   </li>
 *   <li>
 *     <span class="b2-regular">
 *       Customizable label content through slots.
 *     </span>
 *   </li>
 * </ul>
 */
const meta: Meta<AvRadioButtonListItemProps> = {
  title: 'Components/Interaction/Lists/AvRadioButtonListItem',
  component: AvRadioButtonListItem,
  tags: ['autodocs'],
  argTypes: {
    id: { control: 'text' },
    listId: { control: 'text' },
    label: { control: 'text' },
    icon: {
      control: 'select',
      options: ['', ...iconOptionsWithDataUrl],
      mapping: {
        '': '',
        ...iconMappingWithDataUrl,
      },
    },
    disabled: { control: 'boolean' },
    disabledTooltip: { control: 'text' },
    ariaLabel: { control: 'text' },
    ariaDescribedby: { control: 'text' },
  },
  args: {
    id: 'radio-button-list-item',
    listId: 'radio-button-list',
  },
}

export default meta

const Template: StoryFn<AvRadioButtonListItemProps> = args => ({
  components: { AvList, AvRadioButtonListItem },
  setup () {
    const selected = ref('')

    return {
      args,
      selected,
    }
  },
  template: `
    <div style="max-width: 20rem;">
      <AvList>
        <AvRadioButtonListItem v-bind="args" v-model="selected" />
      </AvList>
    </div>
  `,
})

export const Default = Template.bind({})
Default.args = {
  label: 'Default List Item',
  id: 'default-item',
  listId: 'default-list',
}

const TemplateRadioButtonListItemCustom: StoryFn<AvRadioButtonListItemProps> = args => ({
  components: { AvList, AvRadioButtonListItem },
  setup () {
    const selected = ref('')

    return {
      args,
      selected,
    }
  },
  template: `
    <AvList>
      <AvRadioButtonListItem v-model="selected" v-bind="args">
        <span class="b2-bold">
          Custom item
          <span class="caption-light">with caption light description</span>
        </span>
      </AvRadioButtonListItem>
    </AvList>
  `,
})

export const WithCustomContent = TemplateRadioButtonListItemCustom.bind({})
WithCustomContent.args = {
  id: 'custom-content-item',
  listId: 'custom-content-list',
  label: 'Custom Content',
  icon: MDI_ICONS.DOTS_VERTICAL,
}

const TemplateAccessibility: StoryFn<AvRadioButtonListItemProps> = args => ({
  components: { AvList, AvRadioButtonListItem },
  setup () {
    const selected = ref('')

    return {
      args,
      selected,
    }
  },
  template: `
    <div style="max-width: 20rem;">
      <AvList>
        <AvRadioButtonListItem v-bind="args" v-model="selected" />
      </AvList>

      <p
        id="helper-text"
        style="margin-top: 0.5rem; font-size: 0.875rem; color: #6b7280;"
      >
        This text provides additional context for screen readers.
      </p>
    </div>
  `,
})

export const WithAccessibility = TemplateAccessibility.bind({})
WithAccessibility.args = {
  label: 'Accessible Item',
  icon: MDI_ICONS.INFORMATION_OUTLINE,
  ariaLabel: 'Custom accessible label for screen readers',
  ariaDescribedby: 'helper-text',
  id: 'accessible-item',
  listId: 'accessible-list',
}

const TemplateRadioButtonList: StoryFn<AvRadioButtonListItemProps> = args => ({
  components: { AvList, AvRadioButtonListItem },
  setup () {
    const selected = ref('second-item')

    return {
      args,
      selected,
    }
  },
  template: `
    <div style="max-width: 20rem;">
      <AvList>
        <AvRadioButtonListItem
          v-for="item in [
            { id: 'first-item', label: 'First option' },
            { id: 'second-item', label: 'Second option' },
            { id: 'third-item', label: 'Third option' },
          ]"
          :key="item.id"
          :id="item.id"
          :list-id="args.listId"
          :label="item.label"
          v-model="selected"
        />
      </AvList>

      <p style="margin-top: 0.5rem;">
        Selected value: {{ selected }}
      </p>
    </div>
  `,
})

export const RadioButtonGroup = TemplateRadioButtonList.bind({})
RadioButtonGroup.args = {
  id: 'radio-button-list-item',
  listId: 'radio-button-group',
}
