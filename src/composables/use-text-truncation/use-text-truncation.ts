import type { Ref } from 'vue'

const MEASURE_CLASS = 'av-text-truncation-measure'
const HEIGHT_TOLERANCE = 1

/**
 * Composable for detecting text truncation within an HTML element.
 * This composable observes the element for changes in size or content and updates
 * the truncation status accordingly.
 * It creates a clone of the element without line clamping to measure its natural height.
 * It also creates a clone of the parent element to measure the natural height of the text without line clamping.
 * It uses a custom DSAV CSS class to measure the natural height of the text.
 * @param elementRef The reference to the HTML element to check for text truncation.
 * @returns An object containing `isTruncated`, a ref indicating if the text is truncated.
 */
export function useTextTruncation (elementRef: Ref<HTMLElement | undefined | null>) {
  const isTruncated = ref(false)
  let resizeObserver: ResizeObserver | undefined
  let mutationObserver: MutationObserver | undefined
  let frame: number | undefined
  let observedElement: HTMLElement | null = null
  let observedParent: HTMLElement | null = null

  function checkTruncation () {
    const element = observedElement
    const parent = element?.parentElement

    if (!element || !parent) {
      isTruncated.value = false
      return
    }

    const parentClone = parent.cloneNode(true) as HTMLElement

    const elementIndex = Array.from(parent.children).indexOf(element)
    const clone = parentClone.children[elementIndex] as HTMLElement | undefined

    if (!clone) {
      isTruncated.value = false
      return
    }

    clone.classList.add(MEASURE_CLASS)

    const naturalWidth = element.getBoundingClientRect().width

    const originalStyle = getComputedStyle(element)

    Object.assign(clone.style, {
      display: 'block',
      width: `${naturalWidth}px`,
      height: 'auto',
      maxHeight: 'none',
      overflow: 'visible',
      whiteSpace: originalStyle.whiteSpace,
    })

    Object.assign(parentClone.style, {
      position: 'absolute',
      visibility: 'hidden',
      pointerEvents: 'none',
      width: `${parent.getBoundingClientRect().width}px`,
      height: 'auto',
      maxHeight: 'none',
    })

    document.body.appendChild(parentClone)

    try {
      const naturalHeight = clone.getBoundingClientRect().height
      const displayedHeight = element.getBoundingClientRect().height

      const isHorizontallyTruncated = element.scrollWidth > element.clientWidth
      const isVerticallyTruncated = naturalHeight > displayedHeight + HEIGHT_TOLERANCE

      isTruncated.value = isHorizontallyTruncated || isVerticallyTruncated
    }
    finally {
      parentClone.remove()
    }
  }

  function scheduleCheck () {
    if (frame !== undefined) {
      return
    }

    frame = requestAnimationFrame(() => {
      frame = undefined
      checkTruncation()
    })
  }

  function observeElement () {
    resizeObserver?.disconnect()
    mutationObserver?.disconnect()

    if (frame !== undefined) {
      cancelAnimationFrame(frame)
      frame = undefined
    }

    observedElement = elementRef.value ?? null
    observedParent = observedElement?.parentElement ?? null

    if (!observedElement) {
      isTruncated.value = false
      return
    }

    resizeObserver = new ResizeObserver(scheduleCheck)
    resizeObserver.observe(observedElement)

    if (observedParent) {
      resizeObserver.observe(observedParent)
    }

    mutationObserver = new MutationObserver(scheduleCheck)

    mutationObserver.observe(observedElement, {
      childList: true,
      characterData: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'style'],
    })

    scheduleCheck()
  }

  onMounted(() => {
    observeElement()
    document.fonts?.addEventListener('loadingdone', scheduleCheck)
  })

  watch(elementRef, observeElement, { flush: 'post' })

  onBeforeUnmount(() => {
    resizeObserver?.disconnect()
    mutationObserver?.disconnect()

    document.fonts?.removeEventListener('loadingdone', scheduleCheck)

    if (frame !== undefined) {
      cancelAnimationFrame(frame)
    }

    observedElement = null
    observedParent = null
  })

  return {
    isTruncated,
  }
}
