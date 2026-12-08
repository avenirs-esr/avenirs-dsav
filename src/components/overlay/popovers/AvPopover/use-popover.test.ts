import type { MockInstance } from 'vitest'
import type { Ref } from 'vue'
import { afterEach, beforeEach, expect, vi } from 'vitest'
import { nextTick } from 'vue'
import { usePopover } from '@/components/overlay/popovers/AvPopover/use-popover'
import { BddTest, mountComposable } from '@/tests/utils'

BddTest().given('a fresh popover instance', () => {
  let addEventListenerSpy: MockInstance
  let removeEventListenerSpy: MockInstance
  let unmount: () => void

  let triggerRef: Ref<HTMLElement | null>
  let popoverRef: Ref<HTMLElement | null>
  let usePopoverResult: ReturnType<typeof usePopover>

  beforeEach(() => {
    vi.clearAllMocks()
    addEventListenerSpy = vi.spyOn(document, 'addEventListener')
    removeEventListenerSpy = vi.spyOn(document, 'removeEventListener')

    popoverRef = ref(null)
    triggerRef = ref(null)
    const mountComposableResult = mountComposable(() => usePopover(triggerRef, popoverRef))
    usePopoverResult = mountComposableResult.result
    unmount = mountComposableResult.unmount
  })

  BddTest().then('the popover should be hidden by default', () => {
    expect(usePopoverResult.showPopover.value).toBe(false)
  })

  BddTest().then('the popover position should be initialized to (0,0)', () => {
    expect(usePopoverResult.popoverPosition.value).toEqual({ top: 0, left: 0 })
  })

  BddTest().then('the popover should not be positioned by default', () => {
    expect(usePopoverResult.isPositioned.value).toBe(false)
    expect(usePopoverResult.popoverMaxHeight.value).toBeNull()
  })

  BddTest().when('the popover element is resized while open', () => {
    let observerCallback: ResizeObserverCallback
    const observe = vi.fn()
    const disconnect = vi.fn()

    beforeEach(async () => {
      vi.stubGlobal('ResizeObserver', class {
        constructor (callback: ResizeObserverCallback) {
          observerCallback = callback
        }

        observe = observe
        disconnect = disconnect
        unobserve = vi.fn()
      })

      triggerRef.value = document.createElement('button')
      vi.spyOn(triggerRef.value, 'getBoundingClientRect').mockReturnValue({
        top: 50,
        left: 100,
        bottom: 100,
        right: 150,
        width: 50,
        height: 50,
        x: 0,
        y: 0,
        toJSON: () => ''
      })
      popoverRef.value = document.createElement('div')
      await nextTick()
      await usePopoverResult.togglePopover()
      triggerRef.value.getBoundingClientRect = vi.fn().mockReturnValue({ top: 150, left: 100, bottom: 200, right: 150, width: 50, height: 50, x: 0, y: 0, toJSON: () => '' })
      observerCallback([], {} as ResizeObserver)
    })

    afterEach(() => {
      vi.unstubAllGlobals()
    })

    BddTest().then('the popover element should be observed', () => {
      expect(observe).toHaveBeenCalledWith(popoverRef.value)
    })

    BddTest().then('the position should be recomputed', () => {
      expect(usePopoverResult.popoverPosition.value.top).toBe((200 + 4 + window.scrollY) / 16)
    })

    BddTest().then('the observer should be disconnected on unmount', () => {
      unmount()
      expect(disconnect).toHaveBeenCalled()
    })
  })

  BddTest().then('document click listener should be registered', () => {
    expect(addEventListenerSpy).toHaveBeenCalledWith('click', expect.any(Function))
  })

  BddTest().when('the popover is toggled open without trigger ref', () => {
    beforeEach(async () => {
      await usePopoverResult.togglePopover()
    })

    BddTest().then('the popover should be visible', () => {
      expect(usePopoverResult.showPopover.value).toBe(true)
    })

    BddTest().then('the popover position should remain unchanged', () => {
      expect(usePopoverResult.popoverPosition.value).toEqual({ top: 0, left: 0 })
    })
  })

  BddTest().when('the popover is toggled open with trigger ref', () => {
    beforeEach(async () => {
      triggerRef.value = document.createElement('button')
      popoverRef.value = document.createElement('div')

      vi.spyOn(triggerRef.value, 'getBoundingClientRect').mockReturnValue({
        top: 50,
        left: 100,
        bottom: 100,
        right: 150,
        width: 50,
        height: 50,
        x: 0,
        y: 0,
        toJSON: () => ''
      })

      vi.spyOn(popoverRef.value, 'getBoundingClientRect').mockReturnValue({
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        width: 200,
        height: 50,
        x: 0,
        y: 0,
        toJSON: () => ''
      })

      await usePopoverResult.togglePopover()
      await nextTick()
    })

    BddTest().then('the popover should be visible', () => {
      expect(usePopoverResult.showPopover.value).toBe(true)
    })

    BddTest().then('the popover should be marked as positioned', () => {
      expect(usePopoverResult.isPositioned.value).toBe(true)
    })

    BddTest().then('the popover position should be updated based on trigger position', () => {
      expect(usePopoverResult.popoverPosition.value).toEqual({
        top: (100 + window.scrollY + 4) / 16,
        left: (100 + window.scrollX) / 16
      })
    })
  })

  BddTest().when('the popover would overflow the viewport', () => {
    beforeEach(async () => {
      triggerRef.value = document.createElement('button')
      popoverRef.value = document.createElement('div')

      vi.spyOn(triggerRef.value, 'getBoundingClientRect').mockReturnValue({
        top: 50,
        left: 1000,
        bottom: 100,
        right: 1050,
        width: 50,
        height: 50,
        x: 0,
        y: 0,
        toJSON: () => ''
      })

      vi.spyOn(popoverRef.value, 'getBoundingClientRect').mockReturnValue({
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        width: 300,
        height: 50,
        x: 0,
        y: 0,
        toJSON: () => ''
      })

      vi.stubGlobal('innerWidth', 1200)

      await usePopoverResult.togglePopover()
      await nextTick()
    })

    BddTest().then('the popover should reposition to stay inside viewport', () => {
      expect(usePopoverResult.popoverPosition.value.left).toBe((1200 - 300 - 16) / 16)
    })
  })

  BddTest().when('the popover would overflow completely on the left', () => {
    beforeEach(async () => {
      triggerRef.value = document.createElement('button')
      popoverRef.value = document.createElement('div')

      vi.spyOn(triggerRef.value, 'getBoundingClientRect').mockReturnValue({
        top: 50,
        left: 10,
        bottom: 100,
        right: 60,
        width: 50,
        height: 50,
        x: 0,
        y: 0,
        toJSON: () => ''
      })

      vi.spyOn(popoverRef.value, 'getBoundingClientRect').mockReturnValue({
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        width: 600,
        height: 50,
        x: 0,
        y: 0,
        toJSON: () => ''
      })

      vi.stubGlobal('innerWidth', 500)

      await usePopoverResult.togglePopover()
      await nextTick()
    })

    BddTest().then('the popover should reposition to minimum margin if left is negative', () => {
      expect(usePopoverResult.popoverPosition.value.left).toBe(1)
    })
  })

  BddTest().when('the popover would overflow the bottom of the viewport', () => {
    beforeEach(async () => {
      triggerRef.value = document.createElement('button')
      popoverRef.value = document.createElement('div')

      vi.spyOn(triggerRef.value, 'getBoundingClientRect').mockReturnValue({
        top: 650,
        left: 100,
        bottom: 700,
        right: 150,
        width: 50,
        height: 50,
        x: 0,
        y: 0,
        toJSON: () => ''
      })

      vi.spyOn(popoverRef.value, 'getBoundingClientRect').mockReturnValue({
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        width: 200,
        height: 200,
        x: 0,
        y: 0,
        toJSON: () => ''
      })

      vi.stubGlobal('innerHeight', 768)

      await usePopoverResult.togglePopover()
      await nextTick()
    })

    BddTest().then('the popover should open above the trigger', () => {
      expect(usePopoverResult.popoverPosition.value.top).toBe((650 - 4 - 200 + window.scrollY) / 16)
    })

    BddTest().then('the max height should be the space above the trigger', () => {
      expect(usePopoverResult.popoverMaxHeight.value).toBe((650 - 4 - 16) / 16)
    })
  })

  BddTest().when('the popover is taller than the space on both sides', () => {
    beforeEach(async () => {
      triggerRef.value = document.createElement('button')
      popoverRef.value = document.createElement('div')

      vi.spyOn(triggerRef.value, 'getBoundingClientRect').mockReturnValue({
        top: 200,
        left: 100,
        bottom: 250,
        right: 150,
        width: 50,
        height: 50,
        x: 0,
        y: 0,
        toJSON: () => ''
      })

      vi.spyOn(popoverRef.value, 'getBoundingClientRect').mockReturnValue({
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        width: 200,
        height: 400,
        x: 0,
        y: 0,
        toJSON: () => ''
      })

      vi.stubGlobal('innerHeight', 500)

      await usePopoverResult.togglePopover()
      await nextTick()
    })

    BddTest().then('the popover should stay below the trigger, where there is more room', () => {
      expect(usePopoverResult.popoverPosition.value.top).toBe((250 + 4 + window.scrollY) / 16)
    })

    BddTest().then('the max height should be limited to the space below the trigger', () => {
      expect(usePopoverResult.popoverMaxHeight.value).toBe((500 - 250 - 4 - 16) / 16)
    })
  })

  BddTest().when('closePopover is called', () => {
    beforeEach(() => {
      usePopoverResult.showPopover.value = true
      usePopoverResult.closePopover()
    })

    BddTest().then('the popover should be hidden', () => {
      expect(usePopoverResult.showPopover.value).toBe(false)
    })
  })

  BddTest().when('a click outside the trigger is detected', () => {
    beforeEach(() => {
      usePopoverResult.showPopover.value = true
      const outsideElement = document.createElement('div')
      const clickEvent = new MouseEvent('click', { bubbles: true })
      Object.defineProperty(clickEvent, 'target', { value: outsideElement })

      const handler = addEventListenerSpy.mock.calls.find(call => call[0] === 'click')?.[1] as EventListener
      handler?.(clickEvent)
    })

    BddTest().then('the popover should be closed', async () => {
      await usePopoverResult.togglePopover()

      const triggerElement = document.createElement('div')
      triggerRef.value = triggerElement
      document.body.appendChild(triggerElement)

      const clickEvent = new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
        composed: true
      })
      Object.defineProperty(clickEvent, 'target', { value: document.body })

      document.dispatchEvent(clickEvent)

      await nextTick()

      expect(usePopoverResult.showPopover.value).toBe(false)

      document.body.removeChild(triggerElement)
    })
  })

  BddTest().when('a click inside the trigger is detected', () => {
    beforeEach(() => {
      const triggerElement = document.createElement('button')
      triggerRef.value = triggerElement

      const clickEvent = new MouseEvent('click', { bubbles: true })
      Object.defineProperty(clickEvent, 'target', { value: triggerElement })

      const handler = addEventListenerSpy.mock.calls.find(call => call[0] === 'click')?.[1] as EventListener
      handler?.(clickEvent)
    })

    BddTest().then('the popover should remain unchanged', () => {
      expect(usePopoverResult.showPopover.value).toBe(false)
    })
  })

  BddTest().when('the popover is open and a scroll happens', () => {
    let scrollableContent: HTMLElement

    beforeEach(async () => {
      triggerRef.value = document.createElement('button')
      popoverRef.value = document.createElement('div')
      scrollableContent = document.createElement('div')
      popoverRef.value.appendChild(scrollableContent)
      document.body.append(triggerRef.value, popoverRef.value)

      vi.spyOn(triggerRef.value, 'getBoundingClientRect').mockReturnValue({
        top: 50,
        left: 100,
        bottom: 100,
        right: 150,
        width: 50,
        height: 50,
        x: 0,
        y: 0,
        toJSON: () => ''
      })

      await usePopoverResult.togglePopover()
      await nextTick()

      triggerRef.value.getBoundingClientRect = vi.fn().mockReturnValue({ top: 150, left: 100, bottom: 200, right: 150, width: 50, height: 50, x: 0, y: 0, toJSON: () => '' })
    })

    afterEach(() => {
      triggerRef.value?.remove()
      popoverRef.value?.remove()
    })

    BddTest().then('a scroll inside the popover should not recompute the position', () => {
      scrollableContent.dispatchEvent(new Event('scroll'))
      expect(usePopoverResult.popoverPosition.value.top).toBe((100 + 4 + window.scrollY) / 16)
    })

    BddTest().then('a scroll outside the popover should make it follow the trigger', () => {
      document.dispatchEvent(new Event('scroll'))
      expect(usePopoverResult.popoverPosition.value.top).toBe((200 + 4 + window.scrollY) / 16)
    })
  })

  BddTest().when('the page is scrolled so that the trigger moves up, out of the viewport', () => {
    beforeEach(async () => {
      triggerRef.value = document.createElement('button')
      popoverRef.value = document.createElement('div')

      vi.spyOn(triggerRef.value, 'getBoundingClientRect').mockReturnValue({
        top: 300,
        left: 100,
        bottom: 350,
        right: 150,
        width: 50,
        height: 50,
        x: 0,
        y: 0,
        toJSON: () => ''
      })

      vi.spyOn(popoverRef.value, 'getBoundingClientRect').mockReturnValue({
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        width: 200,
        height: 600,
        x: 0,
        y: 0,
        toJSON: () => ''
      })

      vi.stubGlobal('innerHeight', 768)

      await usePopoverResult.togglePopover()

      triggerRef.value.getBoundingClientRect = vi.fn().mockReturnValue({ top: -200, left: 100, bottom: -150, right: 150, width: 50, height: 50, x: 0, y: 0, toJSON: () => '' })
      document.dispatchEvent(new Event('scroll'))
    })

    afterEach(() => {
      vi.unstubAllGlobals()
    })

    BddTest().then('the max height should stay the one computed on opening', () => {
      expect(usePopoverResult.popoverMaxHeight.value).toBe((768 - 350 - 4 - 16) / 16)
    })

    BddTest().then('the popover should stay attached below the trigger', () => {
      expect(usePopoverResult.popoverPosition.value.top).toBe((-150 + 4 + window.scrollY) / 16)
    })
  })

  BddTest().when('the layout is computed while the trigger is above the viewport', () => {
    beforeEach(async () => {
      triggerRef.value = document.createElement('button')
      popoverRef.value = document.createElement('div')

      vi.spyOn(triggerRef.value, 'getBoundingClientRect').mockReturnValue({
        top: -300,
        left: 100,
        bottom: -250,
        right: 150,
        width: 50,
        height: 50,
        x: 0,
        y: 0,
        toJSON: () => ''
      })

      vi.spyOn(popoverRef.value, 'getBoundingClientRect').mockReturnValue({
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        width: 200,
        height: 2000,
        x: 0,
        y: 0,
        toJSON: () => ''
      })

      vi.stubGlobal('innerHeight', 768)

      await usePopoverResult.togglePopover()
    })

    afterEach(() => {
      vi.unstubAllGlobals()
    })

    BddTest().then('the max height should be limited to the viewport height', () => {
      expect(usePopoverResult.popoverMaxHeight.value).toBe((768 - 2 * 16) / 16)
    })

    BddTest().then('the popover should stay attached below the trigger', () => {
      expect(usePopoverResult.popoverPosition.value.top).toBe((-250 + 4 + window.scrollY) / 16)
    })
  })

  BddTest().when('the position is recomputed while a scrollable area of the popover is scrolled', () => {
    let scrollableContent: HTMLElement
    let scrollTop: number

    beforeEach(async () => {
      triggerRef.value = document.createElement('button')
      popoverRef.value = document.createElement('div')
      scrollableContent = document.createElement('div')
      popoverRef.value.appendChild(scrollableContent)

      scrollTop = 120
      Object.defineProperty(scrollableContent, 'scrollTop', {
        configurable: true,
        get: () => scrollTop,
        set: (value: number) => { scrollTop = value }
      })

      vi.spyOn(triggerRef.value, 'getBoundingClientRect').mockReturnValue({
        top: 50,
        left: 100,
        bottom: 100,
        right: 150,
        width: 50,
        height: 50,
        x: 0,
        y: 0,
        toJSON: () => ''
      })

      // Measuring without max height lets the content grow: the browser clamps its scroll position.
      vi.spyOn(popoverRef.value, 'getBoundingClientRect').mockImplementation(() => {
        scrollTop = 0
        return { top: 0, left: 0, bottom: 0, right: 0, width: 200, height: 400, x: 0, y: 0, toJSON: () => '' }
      })

      await usePopoverResult.togglePopover()
    })

    BddTest().then('the scroll position should be restored', () => {
      expect(scrollableContent.scrollTop).toBe(120)
    })
  })

  BddTest().when('the component is unmounted', () => {
    BddTest().then('the click listener should be removed', () => {
      unmount()
      expect(removeEventListenerSpy).toHaveBeenCalledWith('click', expect.any(Function))
    })

    BddTest().then('the resize and scroll listeners should be removed', () => {
      const windowRemoveSpy = vi.spyOn(window, 'removeEventListener')
      unmount()
      expect(windowRemoveSpy).toHaveBeenCalledWith('resize', expect.any(Function))
      expect(windowRemoveSpy).toHaveBeenCalledWith('scroll', expect.any(Function), true)
    })
  })

  BddTest().when('the popover would overflow completely on the left (left < 0)', () => {
    beforeEach(async () => {
      triggerRef.value = document.createElement('button')
      popoverRef.value = document.createElement('div')

      vi.spyOn(triggerRef.value, 'getBoundingClientRect').mockReturnValue({
        top: 50,
        left: 10,
        bottom: 100,
        right: 60,
        width: 50,
        height: 50,
        x: 0,
        y: 0,
        toJSON: () => ''
      })

      vi.spyOn(popoverRef.value, 'getBoundingClientRect').mockReturnValue({
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        width: 600,
        height: 50,
        x: 0,
        y: 0,
        toJSON: () => ''
      })

      // Ici on simule un viewport très petit pour que left < 0
      vi.stubGlobal('innerWidth', 500)

      await usePopoverResult.togglePopover()
      await nextTick()
    })

    BddTest().then('the popover position should be adjusted to 16 (minimum margin)', () => {
      expect(usePopoverResult.popoverPosition.value.left).toBe(16 / 16)
    })
  })
})
