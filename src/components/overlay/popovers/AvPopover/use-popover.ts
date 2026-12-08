import type { Ref } from 'vue'
import { nextTick } from 'vue'

/** Minimal distance (px) kept between the popover and the viewport edges */
const VIEWPORT_MARGIN = 16
/** Distance (px) between the trigger and the popover */
const TRIGGER_GAP = 4
/** Ratio between pixels and REM */
const PX_REM_RATIO = 16

/**
 * Result returned by the usePopover composable.
 */
export interface UsePopoverReturn {
  /** Indicates whether the popover is visible */
  showPopover: Ref<boolean>
  /** Position of the popover in rem */
  popoverPosition: Ref<{ top: number, left: number }>
  /** Maximum height (rem) the popover can take on its side of the trigger, `null` until computed */
  popoverMaxHeight: Ref<number | null>
  /** Indicates whether the popover has been positioned since it was last opened */
  isPositioned: Ref<boolean>
  /** Function to open/close the popover */
  togglePopover: () => Promise<void>
  /** Function to close the popover */
  closePopover: () => void
}

/**
 * Vue composable to manage the display state and position of a popover.
 *
 * This function provides:
 * - a reactive `showPopover` state indicating whether the popover is visible,
 * - a `popoverPosition` object calculating the top/left position in REM,
 * - a `popoverMaxHeight` value (REM) limiting the popover to the space available on its side,
 * - an `isPositioned` flag, false between opening and the first position computation,
 * - a `togglePopover` function to open or close the popover,
 * - a `closePopover` function to explicitly close the popover,
 *
 * It also ensures that the popover is closed when an outside click is detected.
 *
 * The popover position is calculated based on the trigger element position,
 * taking into account the viewport size to prevent the popover from overflowing:
 * it is shifted horizontally, opened above the trigger when there is more room there and
 * limited in height to the space on the chosen side (at most the viewport height).
 * This layout is recomputed on window resize and whenever the popover itself is resized
 * (e.g. content loaded after opening). On scroll, the popover only follows its trigger,
 * keeping its side and max height.
 *
 * @param {Ref<HTMLElement | null>} triggerRef Reference to the popover trigger element.
 * @param {Ref<HTMLElement | null>} popoverRef Reference to the popover DOM element.
 *
 * @returns {UsePopoverReturn} Object containing:
 * - `showPopover` (Ref<boolean>): Visible state of the popover,
 * - `popoverPosition` (Ref<{ top: number, left: number }>): Position calculated in rem,
 * - `popoverMaxHeight` (Ref<number | null>): Max height calculated in rem,
 * - `isPositioned` (Ref<boolean>): Whether the popover has been positioned since opening,
 * - `togglePopover` (function): Function to toggle the popover display,
 * - `closePopover` (function): Function to close the popover.
 */
export function usePopover (triggerRef: Ref<HTMLElement | null>, popoverRef: Ref<HTMLElement | null>): UsePopoverReturn {
  const showPopover = ref(false)
  const popoverPosition = ref({ top: 0, left: 0 })
  const popoverMaxHeight = ref<number | null>(null)
  const isPositioned = ref(false)

  /**
   * Measures the popover at its natural size, ignoring the max height currently applied,
   * so that a previously constrained popover can still pick the side with the most room.
   *
   * Lifting the max height lets scrollable areas inside the popover grow to their content:
   * the browser then clamps their scroll position to 0, so it is saved and restored.
   */
  const measurePopover = (el: HTMLElement) => {
    const scrolledElements = [el, ...el.querySelectorAll<HTMLElement>('*')]
      .filter(element => element.scrollTop !== 0 || element.scrollLeft !== 0)
      .map(element => ({ element, top: element.scrollTop, left: element.scrollLeft }))

    const appliedMaxHeight = el.style.maxHeight
    el.style.maxHeight = 'none'
    const { width, height } = el.getBoundingClientRect()
    el.style.maxHeight = appliedMaxHeight

    scrolledElements.forEach(({ element, top, left }) => {
      element.scrollTop = top
      element.scrollLeft = left
    })

    return { width, height }
  }

  /** Whether the last layout opened the popover above the trigger */
  let isAbove = false

  /**
   * Places the popover against the trigger, on the side chosen by the last layout,
   * shifted horizontally to stay inside the viewport.
   */
  const placeAgainstTrigger = (triggerRect: DOMRect, width: number, height: number) => {
    const viewportWidth = window.innerWidth
    let left = triggerRect.left

    if (left + width > viewportWidth - VIEWPORT_MARGIN) {
      left = viewportWidth - width - VIEWPORT_MARGIN
    }

    if (left < 0) {
      left = VIEWPORT_MARGIN
    }

    const top = isAbove ? triggerRect.top - TRIGGER_GAP - height : triggerRect.bottom + TRIGGER_GAP

    popoverPosition.value = {
      top: (top + window.scrollY) / 16,
      left: (left + window.scrollX) / 16
    }
  }

  /**
   * Full layout: chooses the side of the trigger with the most room, limits the max height
   * to the space on that side, then places the popover. Run on opening, window resize and
   * popover resize, not on scroll: the popover would grow or flip while the page moves.
   */
  const updateLayout = () => {
    if (!showPopover.value) {
      return
    }

    if (!triggerRef.value) {
      isPositioned.value = true
      return
    }

    const triggerRect = triggerRef.value.getBoundingClientRect()

    if (!popoverRef.value) {
      isAbove = false
      placeAgainstTrigger(triggerRect, 0, 0)
      isPositioned.value = true
      return
    }

    const { width, height } = measurePopover(popoverRef.value)
    const viewportHeight = window.innerHeight
    // A trigger partly or fully out of view must not give the popover more room than the viewport.
    const maxSpace = Math.max(0, viewportHeight - 2 * VIEWPORT_MARGIN)
    const spaceBelow = Math.min(maxSpace, Math.max(0, viewportHeight - triggerRect.bottom - TRIGGER_GAP - VIEWPORT_MARGIN))
    const spaceAbove = Math.min(maxSpace, Math.max(0, triggerRect.top - TRIGGER_GAP - VIEWPORT_MARGIN))

    isAbove = height > spaceBelow && spaceAbove > spaceBelow
    const available = isAbove ? spaceAbove : spaceBelow

    popoverMaxHeight.value = available / PX_REM_RATIO
    placeAgainstTrigger(triggerRect, width, Math.min(height, available))
    isPositioned.value = true
  }

  /**
   * Keeps the popover attached to its trigger while the page or one of its ancestors scrolls,
   * without changing its side nor its max height.
   */
  const followTrigger = () => {
    if (!showPopover.value || !isPositioned.value || !triggerRef.value || !popoverRef.value) {
      return
    }

    const { width, height } = popoverRef.value.getBoundingClientRect()
    placeAgainstTrigger(triggerRef.value.getBoundingClientRect(), width, height)
  }

  const togglePopover = async () => {
    if (!showPopover.value) {
      isPositioned.value = false
    }

    showPopover.value = !showPopover.value

    if (showPopover.value) {
      await nextTick()
      updateLayout()
    }
  }

  const closePopover = () => {
    showPopover.value = false
  }

  const handleResize = () => updateLayout()

  const handleScroll = (event: Event) => {
    // The scroll listener is registered in the capture phase to catch scrolling ancestors of the
    // trigger, so it also receives scrolls happening inside the popover: they don't move it.
    if (event.target instanceof Node && popoverRef.value?.contains(event.target)) {
      return
    }

    followTrigger()
  }

  const handleClickOutside = (event: MouseEvent) => {
    const target = event.target as Node
    const clickedOutsideTrigger = !triggerRef.value || !triggerRef.value.contains(target)
    const clickedOutsidePopover = !popoverRef.value || !popoverRef.value.contains(target)
    if (clickedOutsideTrigger && clickedOutsidePopover) {
      closePopover()
    }
  }

  let resizeObserver: ResizeObserver | null = null

  const stopObservingPopover = () => {
    resizeObserver?.disconnect()
    resizeObserver = null
  }

  watch(popoverRef, (el) => {
    stopObservingPopover()

    if (el && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => updateLayout())
      resizeObserver.observe(el)
    }
  })

  onMounted(() => {
    document.addEventListener('click', handleClickOutside)
    window.addEventListener('resize', handleResize)
    window.addEventListener('scroll', handleScroll, true)
  })

  onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside)
    window.removeEventListener('resize', handleResize)
    window.removeEventListener('scroll', handleScroll, true)
    stopObservingPopover()
  })

  return {
    showPopover,
    popoverPosition,
    popoverMaxHeight,
    isPositioned,
    togglePopover,
    closePopover
  }
}
