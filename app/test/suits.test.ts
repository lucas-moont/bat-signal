import { describe, expect, it } from 'vitest'
import {
  ANCIENT_GRACE_SUIT,
  BECOME_A_BAT_SUIT,
  BLUE_COLLAR_SUIT,
  chestPlate,
  DARK_DECO_SUIT,
  GAZE,
  HOLIDAY_SUIT,
  PALE_MOONLIGHT_SUIT,
  SAME_BAT_TIME_SUIT,
  SILENT_PREDATOR_SUIT,
  reelAt,
  scriptAt,
  stillStep,
  VENGEANCE_SUIT,
  VERY_DARK_GREY_SUIT,
  watchOn,
  type Layer,
  type Pose,
  type Px,
  type Script,
} from '../src/shared/suits'
import { emblem, OVAL_1989, WINGS } from '../src/shared/emblems'
import { THEME_IDS, THEMES } from '../src/shared/themes'

const pose = VENGEANCE_SUIT.poses.flying[0]
const steps: Script = [
  { pose, look: 0 },
  { pose, look: 0.1 },
  { pose, look: 0.2 },
]

describe('a script on the clock', () => {
  it('plays its steps in order, then holds the last', () => {
    expect([0, 1, 2, 5].map((i) => scriptAt(steps, i))).toEqual([steps[0], steps[1], steps[2], steps[2]])
  })

  it('gives its final step for Infinity, as under reduced motion', () => {
    expect(scriptAt(steps, Infinity)).toBe(steps[2])
  })
})

describe("a Mood's reel on the clock", () => {
  const [land, stand] = [steps[0], steps[1]!]
  const reel = { every: 2, arrive: [land, stand], loop: steps }

  it('plays its arrival once, then goes round its loop', () => {
    const shown = [0, 1, 2, 3, 4, 5, 6].map((n) => reelAt(reel, n))
    expect(shown).toEqual([land, stand, steps[0], steps[1], steps[2], steps[0], steps[1]])
  })

  it('goes straight to its loop without one', () => {
    expect(reelAt({ every: 2, loop: steps }, 1)).toBe(steps[1])
  })

  // The perch redraws a see-through window: its loop holds each step longer, its arrival does not.
  it('holds each step of its loop longer where it is asked to', () => {
    const shown = [0, 1, 2, 3, 4, 5].map((n) => reelAt(reel, n, 2))
    expect(shown).toEqual([land, stand, steps[0], steps[0], steps[1], steps[1]])
  })
})

describe("a Theme's still portrait", () => {
  it('is the final step of its Signature pose', () => {
    expect(stillStep({ ...VENGEANCE_SUIT, signature: steps })).toBe(steps[2])
  })

  it('is its flying pose, looking ahead, without one', () => {
    const plain = { ...VENGEANCE_SUIT, signature: undefined }
    expect(stillStep(plain)).toEqual({ pose: VENGEANCE_SUIT.poses.flying[0], look: 0 })
  })
})

// WATCHFUL PROTECTOR's perch pings once a cycle (nolan.md, section 7). The reveal has just pinged
// as the watch begins, so its own ping comes last, not a few seconds after that one.
describe("WATCHFUL PROTECTOR's watch", () => {
  const { watch, signature } = THEMES['the-dark-knight-2008'].suit
  const held = scriptAt(signature!, Infinity).pose
  const pings = watch.flatMap((step, i) => (step.pose === held ? [] : [i]))

  it('pings once, at the end of its cycle', () => {
    expect(pings).toEqual([8, 9, 10, 11])
  })
})

// On the perch his watch takes over once his Signature pose is revealed: it starts on that pose, so
// the reveal ends where the watch begins (and under reduced motion, the watch's first step shows).
describe("a Theme's watch on the perch", () => {
  it.each(THEME_IDS.filter((id) => THEMES[id].suit.signature))(
    "%s keeps its watch on its Signature pose's final step",
    (id) => {
      const suit = THEMES[id].suit
      expect(suit.watch[0].pose).toEqual(stillStep(suit).pose)
    },
  )
})

// The perch's watch loops back to its first step: a bat that crossed in the last one must not jump
// back into the cloud. Every step keeps the held swarm; a crossing bat only adds to it.
describe("BECOME A BAT's watch", () => {
  const swarm = (pose: Pose) =>
    pose.front.find((layer) => layer.kind === 'path' && layer.fill === 'var(--swarm)')
  const held = swarm(stillStep(BECOME_A_BAT_SUIT).pose)

  it('keeps the held swarm in every step', () => {
    expect(held?.kind).toBe('path')
    for (const step of BECOME_A_BAT_SUIT.watch) {
      const here = swarm(step.pose)
      expect(here?.kind === 'path' && held?.kind === 'path' && here.d.startsWith(held.d)).toBe(true)
    }
  })
})

// The watch holds his Signature pose's final step, its nudge included: a tilt there (ANCIENT GRACE's
// leap) must not leave him standing upright on the perch.
describe("ANCIENT GRACE's watch", () => {
  it('holds the leap tilted in every step', () => {
    for (const step of ANCIENT_GRACE_SUIT.watch)
      expect([step.transform, step.pose.transform].join(' ')).toMatch(/rotate\(12deg\)/)
  })
})

// A watch holds the Signature pose's final nudge through every step, its glances and its beat too:
// a beat of its own (a ping, a crossing bat) must not snap a tilted pose level.
describe('a watch on a nudged Signature pose', () => {
  it('keeps the nudge in its glances and its beat', () => {
    const tilted: Script = [
      { pose, look: 0 },
      { pose, look: 0, transform: 'rotate(-15deg)' },
    ]
    const watch = watchOn(tilted, [{ look: 0.3 }, { look: -0.3 }], [{ pose, look: 0 }])
    for (const step of watch) expect(step.transform).toBe('rotate(-15deg)')
  })
})

// BLUE COLLAR's working suit (absolute-batman.md, section 7, and its built note): his black shoulder
// pads in every pose; the block on his chest until it comes off as the axe; and the stand on the #1
// cover as his Signature pose, his head lowered at the end.
describe("BLUE COLLAR's suit", () => {
  const { poses, watch } = BLUE_COLLAR_SUIT
  const signature = BLUE_COLLAR_SUIT.signature!
  const every = [...poses.sleeping, ...poses.flying, ...poses.alarmed, ...signature.map((step) => step.pose)]
  /** The plate a pose's pads begin with: its last layer, in front of everything, is the pads. */
  const padPlate = (p: Pose) => {
    const pads = p.front.at(-1)
    return pads?.kind === 'path' && pads.mirrored ? pads.d.split(' M')[0] : undefined
  }
  /** The block on his chest: the emblem in the chest's ink (the axe's head wears the cape's). */
  const hasBlock = (p: Pose) => p.front.some((layer) => layer.kind === 'emblem' && !layer.className)

  it('wears the same shoulder pads over everything in every pose', () => {
    const plates = new Set(every.map(padPlate))
    expect(plates.size).toBe(1)
    expect([...plates][0]).toBeDefined()
  })

  it('takes the block off his chest only when it is the axe he raises', () => {
    expect(poses.flying.every(hasBlock)).toBe(true)
    expect(signature.every((step) => hasBlock(step.pose))).toBe(true)
    expect(poses.alarmed.some(hasBlock)).toBe(false)
  })

  // The perch holds the stand the reveal ends on, glancing along the street from it.
  it('holds his stand on the perch', () => {
    const stand = scriptAt(signature, Infinity).pose
    for (const step of watch) expect(step.pose).toBe(stand)
    expect(watch.filter((step) => step.look !== 0)).toHaveLength(2)
  })
})

// HOLIDAY's suit (long-halloween.md, section 8, and its built note): the long ears in every pose,
// the jack-o'-lantern only while something needs the user, and the long cape's light and folds on
// the cloth, a gust lifting its hem or not.
describe("HOLIDAY's suit", () => {
  const { poses, watch } = HOLIDAY_SUIT
  const signature = HOLIDAY_SUIT.signature!
  const every = [
    ...poses.sleeping,
    ...poses.flying,
    ...poses.alarmed,
    ...signature.map((step) => step.pose),
    ...watch.map((step) => step.pose),
  ]
  const layers = (p: Pose) => [...p.behind, ...p.front]
  /** The ears: the one shape behind him whose path rises above the frame's top. */
  const ears = (p: Pose) =>
    p.behind.filter((layer) => layer.kind === 'path' && /-0\.9/.test(layer.d) && layer.fill)
  const lantern = (p: Pose) => layers(p).some((layer) => 'fill' in layer && layer.fill === 'var(--signal)')
  /** The lowest point a path reaches (its numbers run x, y). */
  const lowest = (d: string) => Math.max(...(d.match(/-?[\d.]+/g) ?? []).map(Number).filter((_, i) => i % 2))

  it('wears the long ears in every pose', () => {
    for (const p of every) expect(ears(p)).toHaveLength(1)
  })

  it('lights the jack-o-lantern only when alarmed', () => {
    expect(poses.alarmed.every(lantern)).toBe(true)
    expect(every.filter(lantern)).toHaveLength(poses.alarmed.length)
  })

  // The sweep's light along its top and its folds end on its hem, the gust's lifted one too.
  it("keeps the swept cape's light and folds on the cloth", () => {
    for (const p of every) {
      const cape = p.behind.find((layer) => layer.kind === 'cape')
      if (cape?.kind !== 'cape') continue
      const on = p.behind.filter(
        (layer) =>
          layer.kind === 'path' && (layer.className === 'clawd__rib' || layer.fill === 'var(--cowl-shine)'),
      )
      for (const layer of on)
        if (layer.kind === 'path') expect(lowest(layer.d)).toBeLessThanOrEqual(lowest(cape.d))
    }
  })
})

// An oval on his chest, as PALE MOONLIGHT wears it and the Wave 3 Themes will (jury-wave-3.md,
// section 6, item 1): a cowl-black rim, the plate, and the Theme's bat across it.
describe('an oval on his chest', () => {
  const fills = (layers: readonly Layer[]) =>
    layers.map((layer) => ('fill' in layer ? layer.fill : undefined))
  const at = { cx: 8, cy: 7, rx: 2.1 }

  it('lights in the Alarm color when lit, and rests in the plate color', () => {
    const plated = emblem(WINGS, 'none', OVAL_1989)
    expect(fills(chestPlate(plated, { ...at, lit: true }))).toContain('var(--signal)')
    expect(fills(chestPlate(plated, at))).toEqual(['var(--cowl)', 'var(--emblem-plate)', undefined])
  })

  it('never lights if its plate never does', () => {
    const plated = emblem(WINGS, 'none', { ...OVAL_1989, lights: false })
    expect(fills(chestPlate(plated, { ...at, lit: true }))).toEqual([
      'var(--cowl)',
      'var(--emblem-plate)',
      undefined,
    ])
  })

  it('has no rim if its plate has none', () => {
    const plated = emblem(WINGS, 'none', { ...OVAL_1989, rim: 0 })
    expect(fills(chestPlate(plated, at))).toEqual(['var(--emblem-plate)', undefined])
  })

  // The bat spans the plate inside its rim as it does on the emblem: a re-trace carries over.
  it("spans the plate as the emblem's bat does", () => {
    const plated = emblem(WINGS, 'none', OVAL_1989)
    const bat = chestPlate(plated, at).at(-1)
    expect(bat).toMatchObject({ kind: 'emblem', cx: 8, cy: 7 })
    expect(bat && 'width' in bat && bat.width).toBeCloseTo(
      (2 * at.rx * plated.bat.width) / (OVAL_1989.box.width - 2 * OVAL_1989.rim),
    )
  })

  it("keeps PALE MOONLIGHT's oval lit only when alarmed", () => {
    const lit = (p: Pose) => fills(p.front).includes('var(--signal)')
    expect(PALE_MOONLIGHT_SUIT.poses.alarmed.every(lit)).toBe(true)
    expect(PALE_MOONLIGHT_SUIT.poses.flying.some(lit)).toBe(false)
  })
})

// DARK DECO's suit (animated-series.md, section 8; dark-deco-build.md, section 4): the yellow oval
// never lights, in any pose, and on the perch he stands with his arms crossed over his chest, the
// official key art's pose [76] [77], picked on screen.
describe("DARK DECO's suit", () => {
  const { poses, watch } = DARK_DECO_SUIT
  const signature = DARK_DECO_SUIT.signature!
  const every = [
    ...poses.sleeping,
    ...poses.flying,
    ...poses.alarmed,
    ...signature.map((step) => step.pose),
    ...watch.map((step) => step.pose),
  ]
  const fills = (p: Pose) =>
    [...p.behind, ...p.front].map((layer) => ('fill' in layer ? layer.fill : undefined))

  it('never lights its oval, in any pose: nothing on him in the Alarm color', () => {
    for (const p of every) expect(fills(p).filter((fill) => fill?.includes('--signal'))).toEqual([])
  })

  it('ends its Signature with his arms crossed over his chest, in his black gloves', () => {
    const held = signature.at(-1)!.pose
    expect(held.front.some((layer) => layer.kind === 'rects' && layer.fill === 'var(--gloves)')).toBe(true)
  })

  it('wears the oval on his chest when awake', () => {
    for (const p of [...poses.flying, ...poses.alarmed, signature.at(-1)!.pose])
      expect(fills(p)).toContain('var(--emblem-plate)')
  })
})

// SILENT PREDATOR's suit (arkham-games.md, section 8; silent-predator-build.md, section 4), after Arkham
// Asylum's armour, each part picked on screen beside the references.
describe("SILENT PREDATOR's suit", () => {
  const { poses, watch, aura } = SILENT_PREDATOR_SUIT
  const signature = SILENT_PREDATOR_SUIT.signature!
  const held = signature.at(-1)!
  const layers = (p: Pose) => [...p.behind, ...p.front]
  const every = [
    ...poses.sleeping,
    ...poses.flying,
    ...poses.alarmed,
    ...signature.map((step) => step.pose),
    ...watch.map((step) => step.pose),
  ]

  // Amber is the Alarm color: only the aura, while something needs the user, ever shows it.
  it('wears nothing in the Alarm color, and its aura only when alarmed', () => {
    expect(aura).toBe('alarmed')
    for (const p of every)
      expect(layers(p).filter((l) => 'fill' in l && l.fill?.includes('--signal'))).toEqual([])
  })

  // City's key art [24]: crouched on a stone gargoyle, the cape over its back on the side away from
  // its head, his eyes down past its jaws.
  it('ends its Signature crouched on a stone gargoyle, the cape away from where he looks', () => {
    expect(layers(held.pose).some((l) => 'fill' in l && l.fill === 'var(--stone)')).toBe(true)
    expect(held.look).toBeGreaterThan(0)
    expect(held.lookY).toBeGreaterThan(0)
    // The cape on our left reaches past his side; the gargoyle's head and his gaze are on our right.
    const xs = held.pose.behind
      .filter((l) => l.kind === 'cape' && !l.mirrored)
      .flatMap((l) => ('d' in l ? [...l.d.matchAll(/[ML](-?[\d.]+) /g)].map((m) => Number(m[1])) : []))
    expect(Math.min(...xs)).toBeLessThan(0)
    expect(Math.max(...xs)).toBeLessThanOrEqual(16)
  })

  it('keeps its watch on the gargoyle', () => {
    for (const step of watch) expect(step.pose).toBe(held.pose)
  })
  // One hand up on the line, the other hanging at his side by the belt (the maintainer, on screen).
  it('rises on the grapnel with one glove up and the other down at his side', () => {
    const gloves = layers(poses.flying[0]!)
      .filter((l) => l.kind === 'rects' && l.fill === 'var(--gloves)')
      .flatMap((l) => ('px' in l ? l.px : []))
    expect(gloves.map(([x, y]) => [x < 8 ? 'left' : 'right', y < 2 ? 'up' : 'down'])).toEqual([
      ['left', 'down'],
      ['right', 'up'],
    ])
  })
})

// SAME BAT-TIME's suit (adam-west.md, section 8; same-bat-time-build.md, sections 4 and 5), each part
// picked on screen: the satin is the alarm's unlit relative, the Batusi on the perch.
describe("SAME BAT-TIME's suit", () => {
  const { poses, watch, aura } = SAME_BAT_TIME_SUIT
  const signature = SAME_BAT_TIME_SUIT.signature!
  const layers = (p: Pose) => [...p.behind, ...p.front]
  const fills = (p: Pose) => layers(p).flatMap((l) => ('fill' in l && l.fill ? [l.fill] : []))
  const gloves = (p: Pose) =>
    layers(p)
      .filter((l) => l.kind === 'rects' && l.fill === 'var(--gloves)')
      .flatMap((l) => ('px' in l ? l.px : []))
  const atRest = [
    ...poses.sleeping,
    ...poses.flying,
    ...signature.map((step) => step.pose),
    ...watch.map((step) => step.pose),
  ]

  // Violet is the Alarm color: at rest only the satin, its unlit relative in the cowl's and cape's
  // variables, wears it; the fight's burst lights it when something needs the user.
  it('wears the Alarm color only in the fight, and its aura only when alarmed', () => {
    expect(aura).toBe('alarmed')
    for (const p of atRest) expect(fills(p).filter((fill) => fill.includes('--signal'))).toEqual([])
    expect(fills(poses.alarmed[0])).toEqual(expect.arrayContaining(['var(--signal)', 'var(--signal-hot)']))
  })

  it('wears its yellow oval when awake, which never lights', () => {
    for (const p of [...poses.flying, ...poses.alarmed, signature.at(-1)!.pose])
      expect(fills(p)).toContain('var(--emblem-plate)')
  })

  it('paints the brows on the cowl in every pose', () => {
    for (const p of [...atRest, ...poses.alarmed])
      expect(layers(p).some((l) => l.kind === 'path' && l.fill === 'var(--ink)' && l.mirrored)).toBe(true)
  })

  // The episode's order [20]–[22]: an arm up, both arms overhead, the V at his nose, the V held.
  it('dances the Batusi to the V across his eyes, the eyes left clear', () => {
    const tops = signature.map((step) => gloves(step.pose).map(([, y]) => y))
    expect(tops[0]).toHaveLength(1)
    expect(Math.min(...tops[0]!)).toBeLessThan(0)
    expect(tops.at(-1)).toHaveLength(2)
    const eyes: Px[] = [
      [5, 3, 2, 1],
      [9, 3, 2, 1],
    ]
    const overlaps = ([x, y, w = 1, h = 1]: Px, [ex, ey, ew = 1, eh = 1]: Px) =>
      x < ex + ew && ex < x + w && y < ey + eh && ey < y + h
    for (const glove of gloves(signature.at(-1)!.pose))
      for (const eye of eyes) expect(overlaps(glove, eye)).toBe(false)
  })

  // The Bat-climb [63] [64], picked on screen: turned nearly flat out from the wall, on the rope.
  it('flies up the wall on the Bat-climb, the rope above him and the cape hanging', () => {
    for (const p of poses.flying) {
      expect(p.transform).toMatch(/rotate\(80deg\)/)
      expect(fills(p)).toEqual(expect.arrayContaining(['var(--bone)', 'var(--ash)']))
      expect(p.behind.some((l) => l.kind === 'cape')).toBe(true)
    }
  })

  it('sleeps under a nightcap with a Zzz rising beside him', () => {
    const asleep = poses.sleeping[0]
    expect(asleep.eyes).toBe('shut')
    expect(fills(asleep)).toEqual(expect.arrayContaining(['var(--cowl-shine)', 'var(--bone)']))
  })
})

// VERY DARK GREY's suit (lego-round-2-film.md), a scene of the film per Mood, picked on screen: the
// microwave at rest, the Batcomputer while Claude works, the landing when something needs you, and
// dinner for one on the perch.
describe("VERY DARK GREY's suit", () => {
  const { poses, reels, watch } = VERY_DARK_GREY_SUIT
  const [rest, work, alarm] = [reels!.sleeping!, reels!.flying!, reels!.alarmed!]
  const layers = (p: Pose) => [...p.behind, ...p.front]
  const fills = (p: Pose) => layers(p).flatMap((l) => ('fill' in l && l.fill ? [l.fill] : []))
  const every = [
    ...[rest, work, alarm].flatMap((reel) => [...(reel.arrive ?? []), ...reel.loop]),
    ...VERY_DARK_GREY_SUIT.signature!,
    ...watch,
  ].map((step) => step.pose)

  it('wears nothing in the Alarm color: red is only the light around him', () => {
    for (const p of [...every, ...poses.sleeping, ...poses.flying, ...poses.alarmed])
      expect(fills(p).filter((fill) => fill.includes('--signal'))).toEqual([])
  })

  it('nods off by the microwave, and wakes when it lights up', () => {
    const lit = (p: Pose) => fills(p).includes('var(--oven-ding)')
    const nodding = (p: Pose) => p.eyes !== 'open' && p.eyes !== 'shut' && p.eyes[0]![1] > 4
    const ding = rest.loop.findIndex((step) => lit(step.pose))
    expect(nodding(rest.loop[ding - 1]!.pose)).toBe(true)
    expect(rest.loop[ding]!.pose.eyes).toBe('open')
    expect(rest.loop[ding]!.look).toBe(GAZE)
  })

  it('looks from one wing of screens to the other as he types', () => {
    expect(new Set(work.loop.map((step) => step.look))).toEqual(new Set([-GAZE, 0, GAZE]))
    for (const step of work.loop) expect(fills(step.pose)).toContain('var(--screen-lit)')
  })

  // He drops in once; then he stomps, his eyes free to follow the pointer as in every Theme.
  it('drops in from above, then stomps where he stands', () => {
    const heights = alarm.arrive!.map((step) =>
      Number(/translateY\((-?\d+)px\)/.exec(step.transform ?? '')?.[1]),
    )
    expect(heights[0]).toBeLessThan(-8)
    expect(Math.abs(heights.at(-1)!)).toBeLessThanOrEqual(2)
    for (const step of alarm.loop) expect(step.look).toBeUndefined()
  })

  it('stomps a boot at a time, the other where it stood', () => {
    const boots = alarm.loop.map((step) => step.pose.map.rows.at(-1))
    expect(boots).toEqual(['.........g.g....', '....g.g..g.g....', '....g.g.........', '....g.g..g.g....'])
  })

  it('stands on both feet where nothing moves', () => {
    expect(poses.alarmed[0].map.rows.at(-1)).toBe('....g.g..g.g....')
  })

  it('lifts the cloche off his lobster once a watch, and starts with it shut', () => {
    const served = watch.map((step) => fills(step.pose).includes('var(--lobster)'))
    expect(served[0]).toBe(false)
    expect(served.lastIndexOf(true) - served.indexOf(true)).toBe(served.filter(Boolean).length - 1)
    expect(served.filter(Boolean).length).toBeGreaterThanOrEqual(3)
  })
})
