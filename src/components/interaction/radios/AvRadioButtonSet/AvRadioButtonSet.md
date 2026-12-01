# Radio button set - `AvRadioButtonSet`

## ✨ Introduction

The `AvRadioButtonSet` groups multiple `AvRadioButton` components provided through its `default` slot.

Radio buttons allow the user to select a single option from a list. The component manages the shared selection state and forwards common properties to each radio button.

The radio button set should contain at least two options. It is generally preferable not to select a default option when the choice is mandatory, so that the user's choice is conscious.

## 🏗️ Structure

The `AvRadioButtonSet` component consists of the following elements:

- An `AvFieldset` element containing the radio buttons and associated messages.
- A legend (`legend`) defined by the `legend` prop.
- An optional hint (`hint`) defined by the `hint` prop.
- A group of individual `AvRadioButton` components provided through the `default` slot.
- An optional error or success message displayed below the group.

## 🏷️ Props

| Name | Type | Default | Mandatory | Description |
| --- | --- | --- | --- | --- |
| `id` | `string` | Generated ID | | ID of the legend element. |
| `name` | `string` | | ✅ | Name of the radio group, applied to each radio `<input name>`. Used for form submission and accessibility. |
| `legend` | `string` | `''` | | Label (legend) for the radio group, rendered visually as a title. Helps screen readers understand the group context. |
| `modelValue` | `string \| number \| boolean \| undefined` | | ✅ | Current selected value in the radio group. Must match one of the options values. |
| `disabled` | `boolean` | `false` | | If true, disables the radio buttons in the group unless an individual radio explicitly overrides this property. |
| `disabledTooltip` | `string` | | | Tooltip text displayed for disabled radio buttons in the group. |
| `required` | `boolean` | `false` | | If true, marks the group as required and shows a required indicator. |
| `small` | `boolean` | `false` | | If true, displays the radio buttons in compact (small) mode. |
| `inline` | `boolean` | `false` | | If true, displays the radio buttons inline (horizontally). |
| `errorMessage` | `string` | `undefined` | | Optional global error message displayed below the group. If set, indicates a validation error. |
| `validMessage` | `string` | `undefined` | | Optional global valid message displayed below the group. If set, confirms successful validation. |
| `hint` | `string` | `''` | | Optional hint text displayed below the legend. Provides guidance or extra information. |

## 🔊 Events

| Name | Data (*payload*) | Description |
| --- | --- | --- |
| `update:modelValue` | `string \| number \| boolean` | Emitted when a radio button is selected. |

## 🎨 Slots

| Name | Description |
| --- | --- |
| `default` | Accepts one or more `AvRadioButton` components. Components can be provided individually or generated using `v-for`. |

## 🚀 Storybook demos

You can find examples of use and demo of the component on its dedicated [Storybook page](https://avenirs-esr.github.io/avenirs-dsav/storybook/?path=/docs/components-interaction-radios-avradiobuttonset--docs).

## 💡 Examples of use

### Basic usage

```vue
<template>
  <AvRadioButtonSet
    v-model="selected"
    name="test-group"
    legend="Choose an option"
    hint="Select one option"
  >
    <AvRadioButton value="option1" label="Option 1" />
    <AvRadioButton value="option2" label="Option 2" />
  </AvRadioButtonSet>
</template>
```

### Using v-for

The component supports `v-for` in its default slot.

```vue
<template>
  <AvRadioButtonSet
    v-model="selected"
    name="test-group"
    legend="Choose an option"
  >
    <AvRadioButton
      v-for="option in options"
      :key="option.value"
      :value="option.value"
      :label="option.label"
    />
  </AvRadioButtonSet>
</template>
```

### Custom content

The default slot of each `AvRadioButton` can contain custom content.

```vue
<template>
  <AvRadioButtonSet
    v-model="selected"
    name="test-group"
    legend="Choose an option"
  >
    <AvRadioButton value="option1">
      <div>
        <span class="b2-bold">Option 1</span>
        <span class="b2-regular">Rich content with a description</span>
      </div>
    </AvRadioButton>

    <AvRadioButton value="option2">
      <div>
        <span class="b2-bold">Option 2</span>
        <span class="b2-regular">Another custom description</span>
      </div>
    </AvRadioButton>
  </AvRadioButtonSet>
</template>
```

### Disabled option

An individual radio button can also be disabled.

```vue
<template>
  <AvRadioButtonSet
    v-model="selected"
    name="test-group"
    legend="Choose an option"
  >
    <AvRadioButton value="option1" label="Available option" />

    <AvRadioButton
      value="option2"
      label="Unavailable option"
      :disabled="true"
      disabled-tooltip="This option is unavailable"
    />
  </AvRadioButtonSet>
</template>
```
