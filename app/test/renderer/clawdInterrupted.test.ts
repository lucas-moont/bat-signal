import type { ReactElement } from 'react'
import { afterAll, afterEach, describe, expect, it, vi } from 'vitest'

// Bat-Clawd on a stand-in for React's hooks: static markup never leaves its first frame, and this is
// about a Signature pose that something needing the user interrupts, and what plays after it.
const hooks = vi.hoisted(() => {
  type Effect = { deps?: unknown[]; undo?: (() => void) | void }
  let slots: unknown[] = []
  let effects = new Map<number, Effect>()
  let next = 0
  let stale = false
  let pending: (() => void)[] = []
  return {
    unmount: () => {
      effects.forEach(({ undo }) => undo?.())
      effects = new Map()
      slots = []
    },
    render: <T>(component: () => T): T => {
      let shown: T
      do {
        next = 0
        stale = false
        pending = []
        shown = component()
      } while (stale)
      pending.forEach((run) => run())
      return shown
    },
    useState: (initial: unknown) => {
      const at = next++
      if (!(at in slots)) slots[at] = initial
      const set = (to: unknown) => {
        slots[at] = typeof to === 'function' ? (to as (was: unknown) => unknown)(slots[at]) : to
        stale = true
      }
      return [slots[at], set]
    },
    useEffect: (effect: () => (() => void) | void, deps?: unknown[]) => {
      const at = next++
      const was = effects.get(at)
      if (was && deps?.every((dep, i) => Object.is(dep, was.deps?.[i]))) return
      pending.push(() => {
        was?.undo?.()
        effects.set(at, { deps, undo: effect() })
      })
    },
    useRef: (current: unknown) => ({ current }),
    useId: () => 'id',
    // Every context at its default: not calm, in VENGEANCE.
    createContext: (value: unknown) => ({ value }),
    useContext: (context: { value: unknown }) => context.value,
  }
})
vi.mock('react', async (original) => ({ ...(await original<typeof import('react')>()), ...hooks }))
vi.stubGlobal('document', { hidden: false, addEventListener: () => {} })
vi.stubGlobal('window', { addEventListener: () => {}, removeEventListener: () => {} })
vi.stubGlobal('cancelAnimationFrame', () => {})
vi.useFakeTimers()
afterEach(hooks.unmount)
afterAll(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

const { BatClawd } = await import('../../src/renderer/src/components/BatClawd')
const { FPS } = await import('../../src/renderer/src/clockRate')
const { VENGEANCE_SUIT } = await import('../../src/shared/suits')
const { markedPose, standInTheme } = await import('../fixtures/themes')

const working = markedPose('1.11')
const alarm = markedPose('2.22')
const opening = markedPose('3.33')
const middle = markedPose('4.44')
const final = markedPose('5.55')
const watch = markedPose('6.66')
standInTheme({
  suit: {
    ...VENGEANCE_SUIT,
    poses: { sleeping: [working], flying: [working], alarmed: [alarm] },
    signature: [
      { pose: opening, look: 0 },
      { pose: middle, look: 0 },
      { pose: final, look: 0 },
    ],
    watch: [{ pose: watch, look: 0 }],
  },
})

type Props = Parameters<typeof BatClawd>[0]
type Drawn = ReactElement<{
  onClick: () => void
  children: ReactElement<{ children: ReactElement<{ pose: unknown }> }>
}>

/** Bat-Clawd as he stands now: his pose, and a click on him. */
function show(props: Props) {
  const drawn = hooks.render(() => {
    const mascot = BatClawd(props) as ReactElement<Props, (props: Props) => Drawn>
    return mascot.type(mascot.props)
  })
  return { pose: drawn.props.children.props.children.props.pose, click: drawn.props.onClick }
}

/** Lets his poses move on by some steps: four a second. */
const pass = (steps: number) => vi.advanceTimersByTime((steps * 2 * 1000) / FPS)

describe('a Signature pose interrupted by something that needs the user', () => {
  it('is forgotten when a click played it', () => {
    show({ mood: 'flying' }).click()
    expect(show({ mood: 'flying' }).pose).toBe(opening)
    pass(1)
    expect(show({ mood: 'flying' }).pose).toBe(middle)

    expect(show({ mood: 'alarmed' }).pose).toBe(alarm)
    pass(1)
    expect(show({ mood: 'flying' }).pose).toBe(working)
    pass(1)
    expect(show({ mood: 'flying' }).pose).toBe(working)

    // The next click plays it again, from its start.
    show({ mood: 'flying' }).click()
    expect(show({ mood: 'flying' }).pose).toBe(opening)
  })

  // Nobody clicked there: he owes the user his reveal, and holds or watches from its final step.
  it.each([
    ['on the perch', { perched: true }, watch],
    ['in the intro', { reveal: true }, final],
  ])('waits for the alarm to pass %s, then plays from its start', (_where, place, settled) => {
    show({ mood: 'flying', ...place })
    pass(1)
    expect(show({ mood: 'flying', ...place }).pose).toBe(middle)

    expect(show({ mood: 'alarmed', ...place }).pose).toBe(alarm)
    pass(1)
    expect(show({ mood: 'flying', ...place }).pose).toBe(opening)
    pass(2)
    expect(show({ mood: 'flying', ...place }).pose).toBe(settled)
  })
})
