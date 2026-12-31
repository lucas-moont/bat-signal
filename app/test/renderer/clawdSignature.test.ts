import '../fixtures/hiddenPage'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { CalmContext } from '../../src/renderer/src/calm'
import { BatClawd } from '../../src/renderer/src/components/BatClawd'
import { BatSignalIntro } from '../../src/renderer/src/components/BatSignalIntro'
import { VENGEANCE_SUIT } from '../../src/shared/suits'
import { markedPose, standInTheme } from '../fixtures/themes'

// A Theme in the jury's style stands in for VENGEANCE: a homage in place of a pose, a Signature
// pose in three ticks, its watch kept on the final one, and an aura.
const held = markedPose('4.44')
standInTheme({
  suit: {
    ...VENGEANCE_SUIT,
    poses: { ...VENGEANCE_SUIT.poses, sleeping: [markedPose('1.11')] },
    signature: [
      { pose: markedPose('2.22'), look: 0 },
      { pose: markedPose('3.33'), look: 0 },
      { pose: held, look: 0 },
    ],
    watch: [{ pose: held, look: 0 }],
    aura: true,
  },
})

const draw = (props: Parameters<typeof BatClawd>[0], calm = false) =>
  renderToStaticMarkup(createElement(CalmContext, { value: calm }, createElement(BatClawd, props)))

describe("a Theme's poses", () => {
  it('may swap any pose for a homage', () => {
    expect(draw({ mood: 'sleeping' })).toContain('M0 0 L1.11 0 Z')
  })

  // Burton's Signature looks up at the Signal: a pose may set where his eyes are, still white.
  describe('with eyes of their own', () => {
    standInTheme({
      suit: {
        ...VENGEANCE_SUIT,
        poses: {
          ...VENGEANCE_SUIT.poses,
          flying: [
            {
              ...markedPose('5.55'),
              eyes: [
                [6, 2.5, 2, 1],
                [10, 2.5, 2, 1],
              ],
            },
          ],
        },
      },
    })

    it('draws his eyes where the pose puts them', () => {
      const eyes = draw({ mood: 'flying' }).match(/<g class="clawd__eyes"[^>]*>(.*?)<\/g>/)?.[1] ?? ''
      expect(eyes).toBe(
        '<rect x="6" y="2.5" width="2" height="1"></rect><rect x="10" y="2.5" width="2" height="1"></rect>',
      )
    })
  })
})

// WATCHFUL PROTECTOR's sonar ring fades as it spreads: a layer may be drawn at a strength.
describe('a faint layer', () => {
  standInTheme({
    suit: {
      ...VENGEANCE_SUIT,
      poses: {
        ...VENGEANCE_SUIT.poses,
        flying: [
          {
            ...markedPose('5.56'),
            front: [
              { kind: 'path', d: 'M1 1 L2 2 Z', className: 'clawd__ping', opacity: 0.28 },
              { kind: 'rects', px: [[4.6, 2.7, 6.8, 1.6]], fill: 'var(--bone)', opacity: 0.25 },
            ],
          },
        ],
      },
    },
  })

  it('draws a path or rects at its strength', () => {
    const drawn = draw({ mood: 'flying' })
    expect(drawn).toContain('<path class="clawd__ping" d="M1 1 L2 2 Z" opacity="0.28">')
    expect(drawn).toContain('<g fill="var(--bone)" opacity="0.25">')
  })
})

describe("a Theme's Signature pose", () => {
  it('shows on the perch, in place of the watch', () => {
    expect(draw({ mood: 'sleeping', perched: true })).toContain('M0 0 L2.22 0 Z')
  })

  it('shows its final step on the perch under reduced motion', () => {
    expect(draw({ mood: 'sleeping', perched: true }, true)).toContain('M0 0 L4.44 0 Z')
  })

  // Something needs the user: the alarm's open cape and shiver win over any reveal.
  it('gives way to the alarm on the perch', () => {
    const alarmed = draw({ mood: 'alarmed', perched: true })
    expect(alarmed).not.toContain('M0 0 L2.22 0 Z')
    expect(alarmed).toContain('needs you')
  })

  it('opens the intro', () => {
    expect(renderToStaticMarkup(createElement(BatSignalIntro))).toContain('M0 0 L2.22 0 Z')
  })
})

// Burton's perch glances down to the street and back up to the Signal: a step may move his eyes
// up or down as well as along the street.
describe('a step that looks down', () => {
  // On the perch, once the Signature pose is revealed, his watch plays: here at once, in one step.
  standInTheme({
    suit: {
      ...VENGEANCE_SUIT,
      signature: [{ pose: markedPose('6.66'), look: 0 }],
      watch: [{ pose: markedPose('7.77'), look: 0.2, lookY: 0.3 }],
    },
  })

  it('moves his eyes down as well as along', () => {
    expect(draw({ mood: 'sleeping', perched: true })).toContain(
      'class="clawd__eyes" transform="translate(0.2 0.3)"',
    )
  })

  // WATCHFUL PROTECTOR's sonar pings from the perch: a watch step may draw a pose of its own.
  it("draws the watch's own pose once the Signature pose is revealed", () => {
    expect(draw({ mood: 'sleeping', perched: true })).toContain('M0 0 L7.77 0 Z')
  })
})

describe("a Theme's aura", () => {
  // In the Alarm color, only while something needs the user (CONTEXT.md, Aura).
  it('glows while he is alarmed', () => {
    expect(draw({ mood: 'alarmed' })).toContain('clawd--aura')
  })

  // The other iconic moment the verdict names: a Signature pose being revealed, wherever.
  it('glows while he reveals his Signature pose on the perch', () => {
    expect(draw({ mood: 'sleeping', perched: true })).toContain('clawd--aura')
  })

  it('stays off at rest', () => {
    expect(draw({ mood: 'flying' })).not.toContain('clawd--aura')
    expect(draw({ mood: 'sleeping' })).not.toContain('clawd--aura')
  })
})

// PALE MOONLIGHT's gold is its Alarm color and never shows at rest: its aura glows only while
// something needs the user, not as its Signature pose plays.
describe('an aura kept for the alarm', () => {
  standInTheme({
    suit: {
      ...VENGEANCE_SUIT,
      signature: [
        { pose: markedPose('8.88'), look: 0 },
        { pose: markedPose('9.99'), look: 0 },
      ],
      aura: 'alarmed',
    },
  })

  it('stays off while his Signature pose plays', () => {
    expect(draw({ mood: 'sleeping', perched: true })).not.toContain('clawd--aura')
  })

  it('glows while he is alarmed', () => {
    expect(draw({ mood: 'alarmed' })).toContain('clawd--aura')
  })
})

// A Mood may play a scene of its own in place of its poses (a reel): what the first frame shows, and
// what stands still when nothing may move.
describe("a Mood's reel", () => {
  const reel = (arrive: string, loop: string) => ({
    every: 2,
    arrive: [{ pose: markedPose(arrive), look: 0, transform: 'translateY(-11px)' }],
    loop: [{ pose: markedPose(loop) }] as const,
  })
  standInTheme({
    suit: {
      ...VENGEANCE_SUIT,
      poses: { ...VENGEANCE_SUIT.poses, alarmed: [markedPose('6.11')], sleeping: [markedPose('6.12')] },
      signature: [{ pose: held, look: 0 }],
      watch: [{ pose: held, look: 0 }],
      reels: { alarmed: reel('7.11', '7.12'), sleeping: reel('7.21', '7.22'), flying: reel('7.31', '7.32') },
    },
  })

  it('starts with its arrival, in place of the pose', () => {
    const alarmed = draw({ mood: 'alarmed' })
    expect(alarmed).toContain('M0 0 L7.11 0 Z')
    expect(alarmed).toContain('transform:translateY(-11px)')
    expect(alarmed).not.toContain('M0 0 L6.11 0 Z')
  })

  // Never frozen in mid-air, nor on one foot.
  it('stands in its pose instead when calm', () => {
    const alarmed = draw({ mood: 'alarmed' }, true)
    expect(alarmed).toContain('M0 0 L6.11 0 Z')
    expect(alarmed).not.toContain('translateY(-11px)')
    expect(draw({ mood: 'sleeping' }, true)).toContain('M0 0 L6.12 0 Z')
  })

  it('gives way to the watch on the perch, and to his Signature pose in the intro', () => {
    expect(draw({ mood: 'sleeping', perched: true })).toContain('M0 0 L4.44 0 Z')
    expect(draw({ mood: 'flying', reveal: true })).toContain('M0 0 L4.44 0 Z')
    expect(draw({ mood: 'alarmed', perched: true })).toContain('M0 0 L7.11 0 Z')
  })
})
