import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest'

// The frame counter alone, on a stand-in for React's hooks: the renderer's tests draw static markup,
// which never leaves frame 0, and this is about what happens after it.
const hooks = vi.hoisted(() => {
  let slots: unknown[] = []
  let next = 0
  let stale = false
  let effects: (() => void)[] = []
  const slot = () => next++
  return {
    reset: () => {
      slots = []
    },
    render: <T>(hook: () => T): T => {
      let shown: T
      do {
        next = 0
        stale = false
        effects = []
        shown = hook()
      } while (stale)
      effects.forEach((run) => run())
      return shown
    },
    useState: (initial: unknown) => {
      const at = slot()
      if (!(at in slots)) slots[at] = initial
      const set = (to: unknown) => {
        slots[at] = typeof to === 'function' ? (to as (was: unknown) => unknown)(slots[at]) : to
        stale = true
      }
      return [slots[at], set]
    },
    useEffect: (effect: () => (() => void) | undefined, deps: unknown[]) => {
      const at = slot()
      const was = slots[at] as { deps: unknown[]; undo?: () => void } | undefined
      if (was && deps.every((dep, i) => Object.is(dep, was.deps[i]))) return
      effects.push(() => {
        was?.undo?.()
        slots[at] = { deps, undo: effect() }
      })
    },
    useRef: (current: unknown) => ({ current }),
  }
})
vi.mock('react', () => hooks)
vi.stubGlobal('document', { hidden: false, addEventListener: () => {} })
vi.useFakeTimers()
afterAll(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

const { useFrame } = await import('../../src/renderer/src/ticker')
const { FPS } = await import('../../src/renderer/src/clockRate')

const frame = (active: boolean, script?: unknown) => hooks.render(() => useFrame(active, 1, script))
const pass = (ticks: number) => vi.advanceTimersByTime((ticks * 1000) / FPS)

describe('useFrame', () => {
  beforeEach(() => {
    hooks.render(() => useFrame(false))
    hooks.reset()
  })

  it('plays a new script from its start when it takes a running one’s place', () => {
    const working = {}
    const landing = {}
    expect(frame(true, working)).toBe(0)
    pass(5)
    expect(frame(true, working)).toBe(5)
    expect(frame(true, landing)).toBe(0)
    pass(2)
    expect(frame(true, landing)).toBe(2)
    frame(false)
  })

  it('holds its last frame when stopped, and starts over when it runs again', () => {
    frame(true)
    pass(3)
    expect(frame(false)).toBe(3)
    pass(3)
    expect(frame(false)).toBe(3)
    expect(frame(true)).toBe(0)
    frame(false)
  })
})
