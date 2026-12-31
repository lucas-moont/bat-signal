import { describe, expect, it } from 'vitest'
import type { Pose, Suit } from '../src/shared/suits'
import { THEME_IDS, THEMES, type ThemeId } from '../src/shared/themes'
import type { MascotMood } from '../src/shared/view'
import { CSS_COLOR_NAMES } from './cssColorNames'
import { channels, resolved, themeVariables } from './rendererSources'

/** A Mood's poses: its own, and its reel's if it has one. */
const moodPoses = (suit: Suit, mood: MascotMood): Pose[] => {
  const reel = suit.reels?.[mood]
  return [...suit.poses[mood], ...[...(reel?.arrive ?? []), ...(reel?.loop ?? [])].map((step) => step.pose)]
}
/** The poses he wears awake: flying, alarmed, his Signature pose's steps and his watch on the perch. */
const awakePoses = (suit: Suit): Pose[] => [
  ...moodPoses(suit, 'flying'),
  ...moodPoses(suit, 'alarmed'),
  ...[...(suit.signature ?? []), ...suit.watch].map((step) => step.pose),
]
const allPoses = (suit: Suit): Pose[] => [...moodPoses(suit, 'sleeping'), ...awakePoses(suit)]
/** Whether a pose is off duty: asleep, or on the perch, neither working nor alarmed. */
const offDuty = (suit: Suit, pose: Pose) =>
  !moodPoses(suit, 'flying').includes(pose) && !moodPoses(suit, 'alarmed').includes(pose)

/** The letter that paints Clawd's own orange in a pose's map. */
const bodyLetter = (pose: Pose) =>
  Object.entries(pose.map.legend).find(([, value]) => value === 'var(--clawd)')?.[0]

/** A pose's map from grid row y (inclusive) to row `to` (exclusive), as its half-rows. */
const rowsBetween = (pose: Pose, y: number, to: number) =>
  pose.map.rows.slice((y - pose.map.top) * 2, (to - pose.map.top) * 2)

/** A color's hue, in degrees. */
function hue(hex: string): number {
  const [r, g, b] = channels(hex)
  const max = Math.max(r, g, b)
  const span = max - Math.min(r, g, b) || 1
  const h = max === r ? (g - b) / span : max === g ? 2 + (b - r) / span : 4 + (r - g) / span
  return (h * 60 + 360) % 360
}

/** A color's saturation, 0 to 1, as HSL measures it. */
function saturation(hex: string): number {
  const [max, min] = [Math.max(...channels(hex)) / 255, Math.min(...channels(hex)) / 255]
  const light = (max + min) / 2
  return max === min ? 0 : (max - min) / (1 - Math.abs(2 * light - 1))
}

/**
 * Whether a color is neutral beside a Theme's Alarm colors: a grey (its channels within 32 of each
 * other), or a muted hue (half saturated at most) at least 30 degrees off every alarm shade, so it
 * can't read as the alarm at his size (Burton's steel against gold; Knightmare's dust against Heat
 * Vision). A loud color passes neither way.
 */
function isNeutralBeside(alarms: readonly string[], hex: string): boolean {
  const [r, g, b] = channels(hex)
  if (Math.max(r, g, b) - Math.min(r, g, b) <= 32) return true
  if (saturation(hex) > 0.5) return false
  return alarms.every((alarm) => {
    const apart = Math.abs(hue(hex) - hue(alarm))
    return Math.min(apart, 360 - apart) >= 30
  })
}

/** The colors a value is made of, once its var() calls are written out: hex, and named ones. */
function colorsIn(value: string) {
  return {
    hexes: value.match(/#[0-9a-f]{3,8}\b/gi) ?? [],
    names: CSS_COLOR_NAMES.filter((name) => new RegExp(`(?<![\\w-])${name}(?![\\w-])`, 'i').test(value)),
  }
}

// DESIGN.md, the Bat-Clawd Costume Rule: the suit over his body, arms and legs, the cowl down to his
// eyes, Clawd's orange as his jaw, and at rest a faint neutral rim (the red only as an aura).
/** VERY DARK GREY's exceptions, each its own (DESIGN.md): heavy lids and a nod off duty, a light for a rim, the robe. */
const ROBED: ThemeId = 'the-lego-batman-movie-2017'

describe('the Bat-Clawd Costume Rule', () => {
  it.each(THEME_IDS)('%s dresses him in its own variables', (id) => {
    for (const pose of allPoses(THEMES[id].suit))
      for (const value of Object.values(pose.map.legend)) expect(value).toMatch(/^var\(--[\w-]+\)$/)
  })

  it.each(THEME_IDS)("%s shows Clawd's orange as his jaw, under the cowl", (id) => {
    for (const pose of awakePoses(THEMES[id].suit)) {
      const body = bodyLetter(pose) ?? '?'
      // Row 3 is his eyes' (drawn over the map): cowl there, and his orange just under it.
      for (const row of rowsBetween(pose, 3, 4)) expect(row.slice(3, 13)).not.toContain(body)
      for (const row of rowsBetween(pose, 4, 5)) expect(row.slice(5, 11)).toBe(body.repeat(6))
    }
  })

  // A pose may move his eyes (looking up, say): they stay a unit at least, inside the cowl above
  // his jaw, so they still read as his. In VERY DARK GREY's robe his lids may droop, down to a line, and
  // his whole head, eyes and cowl together, sink half a unit into his collar as he nods off.
  it.each(THEME_IDS)('%s keeps the eyes a pose moves in the cowl, a unit at least', (id) => {
    const { suit } = THEMES[id]
    for (const pose of allPoses(suit)) {
      if (typeof pose.eyes === 'string') continue
      const [tall, low] = id === ROBED && offDuty(suit, pose) ? [0.25, 4.5] : [1, 4]
      for (const [x, y, w = 1, h = 1] of pose.eyes) {
        expect(w).toBeGreaterThanOrEqual(1)
        expect(h).toBeGreaterThanOrEqual(tall)
        expect(x).toBeGreaterThanOrEqual(3)
        expect(x + w).toBeLessThanOrEqual(13)
        expect(y).toBeGreaterThanOrEqual(2)
        expect(y + h).toBeLessThanOrEqual(low)
      }
    }
  })

  it.each(THEME_IDS)('%s wears its suit over his body, arms and legs', (id) => {
    for (const pose of allPoses(THEMES[id].suit)) {
      const body = bodyLetter(pose)
      expect(body).toBeDefined()
      for (const row of rowsBetween(pose, 5, 11)) expect(row).not.toContain(body)
    }
  })

  // His orange off his jaw is drawn as layers, which the map can't show: the bathrobe's alone.
  it.each(THEME_IDS)('%s bares him nowhere but in the bathrobe', (id) => {
    const { suit } = THEMES[id]
    const bare = (pose: Pose) =>
      [...pose.behind, ...pose.front].some((layer) => 'fill' in layer && layer.fill === 'var(--clawd)')
    for (const pose of allPoses(suit)) expect(bare(pose)).toBe(id === ROBED && offDuty(suit, pose))
  })

  // Followed through its var() calls to the colors it is made of: each one neutral beside the Theme's
  // Alarm color, so neither the alarm written out nor one behind an alias passes.
  it.each(THEME_IDS)('%s rims his cowl and cape in a neutral, never in its Alarm color', (id) => {
    const vars = themeVariables(id)
    const alarms = [resolved(vars, 'var(--signal)'), resolved(vars, 'var(--signal-hot)')]
    for (const name of ['--cowl-edge', '--cape-rim', '--thread']) {
      const value = resolved(vars, vars.get(name) ?? '')
      const { hexes, names } = colorsIn(value)
      expect(value, name).not.toContain('var(')
      // `transparent`: no drawn rim, the Theme's light on his outline doing its work (VERY DARK GREY).
      if (id !== ROBED || value !== 'transparent') expect(hexes.length, name).toBeGreaterThan(0)
      expect(
        hexes.filter((hex) => !isNeutralBeside(alarms, hex)),
        name,
      ).toEqual([])
      expect(
        names.filter((color) => color !== 'transparent'),
        name,
      ).toEqual([])
    }
  })

  it('reads a rim in the Alarm color as the alarm, written out or behind an alias', () => {
    const red = '#e3121b'
    const vars = new Map([
      ['--pen', '#ec2a2a'],
      ['--rim', 'color-mix(in srgb, var(--pen) 40%, transparent)'],
    ])
    const [pen = ''] = colorsIn(resolved(vars, 'var(--rim)')).hexes
    expect(isNeutralBeside([red], pen)).toBe(false)
    expect(isNeutralBeside([red], '#c00')).toBe(false)
    expect(isNeutralBeside([red], '#e8e1d9')).toBe(true)
    expect(colorsIn('crimson').names).toEqual(['crimson'])
  })

  it("lets a Theme rim him in a hue of its own, away from its alarm's", () => {
    expect(isNeutralBeside(['#f0c24b'], '#8fb0d3')).toBe(true)
    expect(isNeutralBeside(['#e60f00'], '#c4aa82')).toBe(true)
    expect(isNeutralBeside(['#f0c24b'], '#d29336')).toBe(false)
  })

  // Far enough in hue is not enough: a loud color reads as a light at his size, whatever its hue.
  it('reads a loud rim as no neutral, whatever its hue', () => {
    expect(isNeutralBeside(['#af0006', '#e3121b'], '#e31290')).toBe(false)
    expect(isNeutralBeside(['#af0006', '#e3121b'], '#e38012')).toBe(false)
  })
})
