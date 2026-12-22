import { cleanup } from "@testing-library/react"
import { afterEach } from "bun:test"

Object.defineProperty(globalThis, "__UI_SDK_STRICT__", { value: true })

Object.assign(HTMLElement.prototype, {
  showPopover() {
    return null
  },
  hidePopover() {
    return null
  },
})

Object.assign(Element.prototype, {
  getAnimations: () => [],
  scrollIntoView() {
    return null
  },
  checkVisibility: () => true,
})

Object.assign(document, {
  elementFromPoint: () => null,
  elementsFromPoint: () => [],
})

globalThis.ResizeObserver = class ResizeObserver {
  observe() {
    return this
  }
  unobserve() {
    return this
  }
  disconnect() {
    return this
  }
}

document.head.append(
  Object.assign(document.createElement("style"), {
    textContent: "[popover] { display: block !important }",
  }),
)

afterEach(cleanup)
