import type { AvSelectItem, AvSelectOption, AvSelectOptionGroup } from '@/components/interaction/selects/AvSelect/AvSelect.types'

export function isGroupSelected (group: AvSelectOptionGroup, selectedOptions: AvSelectOption[]): boolean {
  const children = group.children.filter(child => !child.disabled)
  const selectedValues = new Set(selectedOptions.map(option => option.value))

  return children.length > 0
    && children.every(child => selectedValues.has(child.value))
}

export function isGroupPartiallySelected (group: AvSelectOptionGroup, selectedOptions: AvSelectOption[]): boolean {
  const children = group.children.filter(child => !child.disabled)
  const selectedValues = new Set(selectedOptions.map(option => option.value))
  const selectedChildren = children.filter(child => selectedValues.has(child.value))

  return selectedChildren.length > 0
    && selectedChildren.length < children.length
}

export function isGroupDisabled (group: AvSelectOptionGroup): boolean {
  return group.children.every(child => child.disabled)
}

export function generateId (option: AvSelectOption, id: string, multiple: boolean): string {
  return `${id}-${option.value}-${multiple ? 'multiple' : 'single'}`
}

export function isOptionGroup (
  option: AvSelectItem,
): option is AvSelectOptionGroup {
  return 'children' in option && Array.isArray(option.children)
}
