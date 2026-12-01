# Radio buttons - `AvRadioButton`

## ✨ Introduction

The `AvRadioButton` component represents an individual radio button, allowing users to select a single option from a group of choices.

It supports customizable labels, optional descriptions, custom icons, and disabled states.

The component uses `v-model` through the `modelValue` prop and emits `update:modelValue` when selected.

`AvRadioButton` can be used independently or as a child of `AvRadioButtonSet`, which provides shared properties to its radio buttons and manages their selection state.

## 🏗️ Structure

- **Radio input**: Native radio input, visually hidden but accessible.
- **Radio icon**: Visual representation of the selected or unselected state.
- **Custom icon**: Optional icon displayed between the radio button and its label.
- **Label**: Displays the option text or custom content provided through the default slot.
- **Description**: Optional supporting text displayed below the label.

## 🏷️ Props

| Name | Type | Default | Mandatory | Description |
| --- | --- | --- | --- | --- |
| `id` | `string` | `undefined` | | Unique ID of the radio button. Defaults to `av-radio-button-${crypto.randomUUID()}`. |
| `value` | `string \| number \| boolean` | | ✅ | Value associated with the radio button. Emitted when the radio is selected. |
| `modelValue` | `string \| number \| boolean` | | | Current selected value. Determines whether the radio button is checked. Managed by `AvRadioButtonSet` when used inside a group. |
| `icon` | `string` | | | Optional custom icon displayed between the radio button and its label. Uses the Iconify naming convention. |
| `label` | `string` | | | Optional fallback label, displayed when no custom default slot is provided. |
| `description` | `string` | | | Optional description displayed below the label. |
| `disabled` | `boolean` | `false` | | If true, disables the radio button. |
| `disabledTooltip` | `string` | | | Tooltip text displayed when the radio button is disabled. |
| `small` | `boolean` | `false` | | If true, displays the radio button in its small variant. Managed by `AvRadioButtonSet` when used inside a group. |
| `name` | `string` | `''` | | Name of the native radio input. Radio buttons belonging to the same group must share the same name. Managed by `AvRadioButtonSet` when used inside a group. |

**Note:** When using `AvRadioButton` inside an `AvRadioButtonSet`, the parent component manages the `modelValue`, `name`, and `small` properties. They do not need to be provided on individual radio buttons.

When using `AvRadioButton` independently, provide `modelValue` (typically through `v-model`) to manage its selected state, and use the same `name` for radio buttons belonging to the same native group.

## 🔊 Events

| Name | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `string \| number \| boolean` | Emitted when the radio input changes, with its associated `value`. |

## 🎨 Slots

| Name | Description |
| --- | --- |
| `default` | Customizes the radio button label. When provided, replaces the default label and description rendering. |

## 🚀 Storybook demos

You can find examples of use and demo of the component on its dedicated [Storybook page](https://avenirs-esr.github.io/avenirs-dsav/storybook/?path=/docs/components-interaction-radios-avradiobutton--docs).

## 💡 Examples of use

### Basic usage

```vue
<script setup lang="ts">
import { ref } from 'vue'

const selected = ref('option1')
</script>

<template>
  <AvRadioButton
    v-model="selected"
    value="option1"
    name="test-group"
    label="Option 1"
  />
</template>
```

### With description

```vue
<AvRadioButton
  v-model="selected"
  value="option1"
  name="test-group"
  label="Option 1"
  description="Additional information about this option."
/>
```

### With custom icon

```vue
<AvRadioButton
  v-model="selected"
  value="option1"
  name="test-group"
  label="Option 1"
  icon="mdi:administrator"
/>
```

### With custom label

```vue
<AvRadioButton
  v-model="selected"
  value="option1"
  name="test-group"
>
  <div>
    <span class="b2-bold">Option 1</span>
    <span class="b2-regular">Custom content with additional details</span>
  </div>
</AvRadioButton>
```

### Small variant

```vue
<AvRadioButton
  v-model="selected"
  value="option1"
  name="test-group"
  label="Option 1"
  :small="true"
/>
```

### Disabled state

```vue
<AvRadioButton
  v-model="selected"
  value="option1"
  name="test-group"
  label="Option 1"
  :disabled="true"
  disabled-tooltip="This option is unavailable."
/>
```

### Radio button group with `AvRadioButtonSet`

```vue
<script setup lang="ts">
import { ref } from 'vue'

const selected = ref('option1')
</script>

<template>
  <AvRadioButtonSet
    v-model="selected"
    name="test-group"
    :small="false"
  >
    <AvRadioButton
      value="option1"
      label="Option 1"
    />

    <AvRadioButton
      value="option2"
      label="Option 2"
      icon="mdi:administrator"
    />

    <AvRadioButton
      value="option3"
      label="Option 3"
      :disabled="true"
    />
  </AvRadioButtonSet>
</template>
```

### Radio buttons without `AvRadioButtonSet`

```vue
<script setup lang="ts">
import { ref } from 'vue'

const selected = ref('option1')
</script>

<template>
  <div>
    <AvRadioButton
      v-model="selected"
      value="option1"
      name="test-group"
      label="Option 1"
    />

    <AvRadioButton
      v-model="selected"
      value="option2"
      name="test-group"
      label="Option 2"
      icon="mdi:administrator"
    />

    <AvRadioButton
      v-model="selected"
      value="option3"
      name="test-group"
      label="Option 3"
      :disabled="true"
    />
  </div>
</template>
```