<script lang="ts" setup>
import type AvButton from '@/components/interaction/buttons/AvButton/AvButton.vue'
import type {
  AvSelectItem,
  AvSelectOption,
  AvSelectOptionGroup,
  AvSelectSelectedOption,
} from '@/components/interaction/selects/AvSelect/AvSelect.types'
import { useEventListener } from '@vueuse/core'
import { nextTick } from 'vue'
import { generateId, isGroupDisabled, isGroupPartiallySelected, isGroupSelected, isOptionGroup } from '@/components/interaction/selects/AvSelect/components/SelectCollapse/SelectCollapse.utils'
import { MDI_ICONS } from '@/tokens/icons'

export interface SelectCollapseProps {
  isVisible: boolean
  selected: AvSelectSelectedOption[] | AvSelectSelectedOption | null
  options: AvSelectItem[]
  hint?: string
  id: string
  selectAll?: boolean
  search?: boolean
  searchPlaceholder?: string
  selectAllLabel?: [string, string]
  noResultLabel?: string
  maxHeight?: string
  multiple?: boolean
  required?: boolean
  teleport?: boolean
  anchor?: HTMLElement | null
}

const props = withDefaults(defineProps<SelectCollapseProps>(), {
  hint: 'Utilisez la tabulation (ou les touches flèches) pour naviguer dans la liste des suggestions',
  selectAll: false,
  search: false,
  searchPlaceholder: 'Rechercher...',
  selectAllLabel: () => ['Tout sélectionner', 'Tout désélectionner'],
  noResultLabel: 'Pas de résultat',
  multiple: false,
  required: false,
  teleport: false,
  anchor: null,
})

const emit = defineEmits<{
  (e: 'close'): void
}>()

/**
 * Normalize the public selection to an array.
 */
const selectedOptions = computed<AvSelectSelectedOption[]>(() => {
  if (Array.isArray(props.selected)) {
    return props.selected
  }

  return props.selected ? [props.selected] : []
})

const host = ref<InstanceType<typeof AvButton> | null>(null)
const collapse = ref<HTMLElement | null>(null)

let skipNextClickOutside = false

/**
 * Internal model is always an array, including single-select mode.
 */
const model = defineModel<(string | number)[]>({ required: true })

const hostWidth = ref(0)
const floatingStyle = ref<Record<string, string>>({})

/**
 * Teleported to the body, the collapse is fixed and aligned under the anchor.
 */
function updatePosition () {
  if (!props.teleport || !props.anchor) {
    return
  }

  const { bottom, left, width } = props.anchor.getBoundingClientRect()

  floatingStyle.value = {
    position: 'fixed',
    zIndex: '9999',
    top: `${bottom}px`,
    left: `${left}px`,
    width: `${width}px`,
  }
}

useEventListener(window, 'scroll', updatePosition, { capture: true, passive: true })
useEventListener(window, 'resize', updatePosition, { passive: true })
const searchInput = ref('')

function handleClickOutside (event: MouseEvent) {
  if (skipNextClickOutside) {
    skipNextClickOutside = false
    return
  }

  const element = event.target as HTMLElement
  const hostEl = host.value && host.value.$el
    ? host.value.$el
    : null

  if (hostEl?.contains(element)) {
    return
  }

  if (collapse.value?.contains(element)) {
    return
  }

  emit('close')
}

function clean () {
  document.removeEventListener('click', handleClickOutside)
}

watch(
  () => props.isVisible,
  (visible) => {
    if (visible) {
      updatePosition()
      nextTick(() => {
        skipNextClickOutside = true
        document.addEventListener('click', handleClickOutside)
      })
    }
    else {
      clean()
    }
  },
)

/**
 * Handle an individual option selection.
 *
 * In single-select mode, only the clicked option can remain selected.
 */
function handleOptionUpdate (
  values: (string | number)[],
  option: AvSelectOption,
) {
  if (option.disabled) {
    return
  }

  if (props.multiple) {
    model.value = values
    return
  }

  if (props.required && values.length === 0) {
    return
  }

  model.value = values.includes(option.value)
    ? [option.value]
    : []
}

function handleEnter () {
  if (!props.multiple) {
    emit('close')
  }
}

const filteredOptions = computed<AvSelectItem[]>(() => {
  const searchValue = searchInput.value.toLowerCase()
  const filtered: AvSelectItem[] = []

  const optionMatchSearchValue = (option: AvSelectOption) =>
    option.label.toLowerCase().includes(searchValue)

  for (const option of props.options) {
    if (isOptionGroup(option)) {
      const children = option.children.filter(optionMatchSearchValue)

      if (children.length > 0) {
        filtered.push({ ...option, children })
      }

      continue
    }

    if (optionMatchSearchValue(option)) {
      filtered.push(option)
    }
  }

  return filtered
})

const selectableOptions = computed(() =>
  filteredOptions.value.flatMap(option =>
    isOptionGroup(option)
      ? option.children.filter(child => !child.disabled)
      : option.disabled ? [] : [option],
  ),
)

function handleGroupSelection (
  group: AvSelectOptionGroup,
  values: (string | number | boolean | undefined)[],
) {
  if (!props.multiple) {
    return
  }

  const modelSet = new Set<string | number>(model.value)
  const groupValues = group.children
    .filter(child => !child.disabled)
    .map(child => child.value)

  if (values.includes(true)) {
    groupValues.forEach(value => modelSet.add(value))
  }
  else {
    groupValues.forEach(value => modelSet.delete(value))
  }

  model.value = Array.from(modelSet)
}

const isAllSelected = computed(() => {
  const selectedValues = new Set(selectedOptions.value.map(option => option.value))

  return selectableOptions.value.length > 0
    && selectableOptions.value.every(option => selectedValues.has(option.value))
})

function handleClickSelectAllClick () {
  if (!props.multiple) {
    return
  }

  const modelSet = new Set<string | number>(model.value)

  if (isAllSelected.value) {
    selectableOptions.value.forEach((option) => {
      modelSet.delete(option.value)
    })
  }
  else {
    selectableOptions.value.forEach((option) => {
      modelSet.add(option.value)
    })
  }

  model.value = Array.from(modelSet)
}

function handleSelect () {
  if (!props.multiple) {
    emit('close')
  }
}

onUnmounted(clean)
</script>

<template>
  <Teleport
    to="body"
    :disabled="!teleport"
  >
    <div
      v-if="isVisible"
      :id="`${id}-collapse`"
      ref="collapse"
      :style="[{ '--width-host': `${hostWidth}px` }, floatingStyle]"
      class="av-select__collapse"
      data-testid="av-select-collapse"
      @keydown.enter="handleEnter"
    >
      <p
        :id="`${id}-text-hint`"
        class="av-sr-only"
      >
        {{ hint }}
      </p>

      <ul
        v-if="multiple && selectAll"
        class="av-btns-group"
      >
        <li>
          <AvButton
            name="select-all"
            :disabled="selectableOptions.length === 0"
            :label="selectAllLabel[isAllSelected ? 1 : 0]"
            :icon="isAllSelected ? MDI_ICONS.CLOSE_CIRCLE_OUTLINE : MDI_ICONS.CHECK_CIRCLE_OUTLINE"
            :data-testid="isAllSelected ? 'deselect-all-button' : 'select-all-button'"
            @click="handleClickSelectAllClick"
          />
        </li>
      </ul>

      <div v-if="search">
        <AvInput
          v-model="searchInput"
          :aria-describedby="`${id}-text-hint`"
          :aria-controls="`${id}-checkboxes`"
          :prefix-icon="MDI_ICONS.MAGNIFY"
          aria-live="polite"
          :placeholder="searchPlaceholder"
          type="search"
          data-testid="av-select-search-input"
        />
      </div>

      <AvList
        background-color="var(--dialog)"
        bordered
        border-color="var(--stroke)"
        border-radius="var(--radius-lg)"
        size="xsmall"
        class="select-collapse-options-list"
        data-testid="av-select-options-list"
      >
        <template
          v-for="(option, index) in filteredOptions"
          :key="`${id}-option-${index}`"
        >
          <template v-if="isOptionGroup(option)">
            <div class="av-row av-justify-between av-align-center av-px-xs av-pt-xs av-pb-xxs">
              <span
                class="av-text-title b2-bold"
                data-testid="av-select-group-label"
                :data-group-id="option.id"
              >
                {{ option.label }}
              </span>

              <AvCheckbox
                v-if="multiple"
                :id="`${id}-group-${index}`"
                :model-value="isGroupSelected(option, selectedOptions) ? [true] : []"
                :name="`${id}-group-${index}`"
                :value="true"
                small
                :disabled="isGroupDisabled(option)"
                :aria-checked="isGroupPartiallySelected(option, selectedOptions) ? 'mixed' : undefined"
                :aria-label="`Sélectionner tout le groupe ${option.label}`"
                data-testid="av-select-group-option"
                :data-group-id="option.id"
                @update:model-value="handleGroupSelection(option, $event)"
              />
            </div>

            <SelectCollapseOption
              v-for="child in option.children"
              :key="generateId(child, id, multiple)"
              :option="child"
              :model-value="model"
              :multiple="multiple"
              list-id="select-collapse-options-list"
              :group-id="option.id"
              @update:model-value="handleOptionUpdate($event, child)"
              @select="handleSelect"
            />
          </template>

          <template v-else>
            <SelectCollapseOption
              :option="option"
              :model-value="model"
              :multiple="multiple"
              list-id="select-collapse-options-list"
              @update:model-value="handleOptionUpdate($event, option)"
              @select="handleSelect"
            />
          </template>
        </template>
      </AvList>

      <div v-if="filteredOptions.length === 0">
        {{ noResultLabel }}
      </div>
    </div>
  </Teleport>
</template>

<style lang="scss" scoped>
.av-select__collapse {
  z-index: 1;
  position: absolute;
  transform-origin: left top;
  width: auto;
  max-width: 100%;
  border: 2px solid var(--stroke);
  border-top-width: 1px;
  overflow: auto;
  max-height: v-bind('maxHeight');
  background-color: var(--dialog);
}

.select-collapse-options-list {
  overflow-x: hidden;
  border: none;
}
</style>
