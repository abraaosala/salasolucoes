import '@testing-library/jest-dom/vitest'

// Polyfill for IntersectionObserver (used by framer-motion whileInView)
class IntersectionObserver {
  constructor(callback) {
    this.callback = callback
    this.elements = new Set()
  }
  observe(element) {
    this.elements.add(element)
    // Simulate intersection immediately for tests
    setTimeout(() => this.callback([{ target: element, isIntersecting: true }]), 0)
  }
  unobserve(element) {
    this.elements.delete(element)
  }
  disconnect() {
    this.elements.clear()
  }
  takeRecords() {
    return []
  }
}

globalThis.IntersectionObserver = IntersectionObserver

// Polyfill for ResizeObserver (used by framer-motion)
class ResizeObserver {
  constructor(callback) {
    this.callback = callback
  }
  observe() {}
  unobserve() {}
  disconnect() {}
}

globalThis.ResizeObserver = ResizeObserver