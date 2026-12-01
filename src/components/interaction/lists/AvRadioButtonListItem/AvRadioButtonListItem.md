# Lists - `AvRadioButtonListItem`

## ✨ Introduction

The `AvRadioButtonListItem` component represents an individual radio button item within a list container.

It provides a flexible and accessible way to display selectable options with optional icons, labels, descriptions, and custom content while maintaining consistent styling and behavior patterns.

The component is designed to work seamlessly within `AvList` containers and allows users to select a single option from a group of related items.

Each item belonging to the same radio button list shares a common `name`, generated from the parent list ID. This ensures that only one option can be selected within the group.

It supports comprehensive interaction states (hover, focus, active, disabled, selected), ARIA attributes, and custom label content through its default slot.

## 🏗️ Structure

The radio button list item consists of the following elements:

- The `AvListItem` wrapper.
- An `AvRadioButton` component responsible for selection and interaction.
- An optional icon displayed alongside the radio button.
- A label provided through the `label` prop.
- An optional default slot allowing full customization of the radio button label.

The component integrates:

- Single selection through `v-model`.
- Automatic generation of unique radio button IDs.
- Automatic grouping of radio buttons using the parent list ID.
- Accessibility support through ARIA attributes.
- Disabled states and associated tooltips.
- Customizable label content through slots.

## 🏷️ Props

| Name | Type | Default | Mandatory | Description |
| --- | --- | --- | --- | --- |
| `id` | `string` | | Yes | Unique ID of the radio button list item. |
| `listId` | `string` | | Yes | Unique ID of the parent radio button list. Used to generate radio button IDs and group related radio buttons. |
| `modelValue` | `string` | | Yes | Currently selected item ID. Usually provided through `v-model`. |
| `label` | `string` | | No | Label for the radio button list item. |
| `icon` | `string` | | No | Icon to display alongside the radio button list item. |
| `disabled` | `boolean` | `false` | No | Whether the radio button list item is disabled. |
| `disabledTooltip` | `string` | | No | Tooltip text displayed when the radio button list item is disabled. |
| `ariaLabel` | `string` | | No | ARIA label for the list item when clickable. |
| `ariaDescribedby` | `string` | | No | ID of an element that describes the list item. |

## 🔊 Events

| Name | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `string` | Emitted when the radio button selection changes. The payload is the selected item ID. |

## 🎨 Slots

| Name | Description |
| --- | --- |
| `default` | Allows full customization of the radio button label. When provided, this slot replaces the default `label` prop content. |

## 🚀 Storybook demos

You can find examples of use and demo on the dedicated Storybook page.

## 💡 Examples of use

### Basic Radio Button List

```vue
<script lang="ts" setup>
import { ref } from 'vue'

const selectedItem = ref('')
</script>

<template>
  <AvList>
    <AvRadioButtonListItem
      id="first-item"
      v-model="selectedItem"
      list-id="radio-button-list"
      label="First Item"
    />

    <AvRadioButtonListItem
      id="second-item"
      v-model="selectedItem"
      list-id="radio-button-list"
      label="Second Item"
    />

    <AvRadioButtonListItem
      id="third-item"
      v-model="selectedItem"
      list-id="radio-button-list"
      label="Third Item (disabled)"
      :disabled="true"
    />
  </AvList>
</template>
```

### Radio Button List with Icon

```vue
<script lang="ts" setup>
import { ref } from 'vue'
import { MDI_ICONS } from '@/tokens'

const selectedItem = ref('')
</script>

<template>
  <AvList>
    <AvRadioButtonListItem
      id="first-item"
      v-model="selectedItem"
      list-id="radio-button-list"
      label="First Item"
    />

    <AvRadioButtonListItem
      id="second-item"
      v-model="selectedItem"
      list-id="radio-button-list"
      label="Second Item"
      :icon="MDI_ICONS.STAR"
    />

    <AvRadioButtonListItem
      id="third-item"
      v-model="selectedItem"
      list-id="radio-button-list"
      label="Third Item (disabled)"
      :disabled="true"
    />
  </AvList>
</template>
```

### Radio Button List Item with Custom Content

```vue
<script lang="ts" setup>
import { ref } from 'vue'

const selectedItem = ref('')
</script>

<template>
  <AvList>
    <AvRadioButtonListItem
      id="first-item"
      v-model="selectedItem"
      list-id="radio-button-list"
    >
      <span class="b2-bold">
        First Item
        <span class="caption-light">With additional description</span>
      </span>
    </AvRadioButtonListItem>

    <AvRadioButtonListItem
      id="second-item"
      v-model="selectedItem"
      list-id="radio-button-list"
    >
      <span class="b2-bold">
        Second Item
        <span class="caption-light">Another description</span>
      </span>
    </AvRadioButtonListItem>
  </AvList>
</template>
```

### Radio Button List Item with Accessibility Attributes

```vue
<script lang="ts" setup>
import { ref } from 'vue'

const selectedItem = ref('')
</script>

<template>
  <AvList>
    <AvRadioButtonListItem
      id="accessible-item"
      v-model="selectedItem"
      list-id="accessible-list"
      label="Accessible Item"
      aria-label="Custom accessible label"
      aria-describedby="helper-text"
    />
  </AvList>

  <p id="helper-text">
    This text provides additional context for the radio button.
  </p>
</template>
```
