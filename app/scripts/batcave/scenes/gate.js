// The frame of film behind the masthead (54px) and the tabs row (37px), in two layers. (The
// list's ground, the same lane seen close, is scenes/lane.js.)
//   gate   720x91 CSS px at 2x, anchored left: the Batcave's gate where the app's emblem sits, 5px left of its
//          middle (34,28) so the ring clears the wordmark.
//          A long ring of red blocks with dark slots, the bat cut through it, one fine violet line on
//          the cut, a tunnel inside (two red lines falling in a V from the ears to the vanishing point,
//          rows of small teal lamps along its walls; tunnel.js), and two pale blue rails coming out through its
//          flat bottom to the lens.
//   gantry 240x91 at 2x, transparent, anchored right, so it follows Bat-Clawd as the panel widens:
//          a red truss gantry seen side on, a dark deck, one pale blue lamp on its tip, under his feet.
// Calm, the red pieces are unlit, deep brick red, and the blue mist leads; alarmed, the red lights up
// and the cave floods. After the film's cave (frames 1581, 1600, 1610). The geometry is our own; the
// gate's cut follows the film's as our own vector (ADR 0001).
import { THREE, shoot, plastic, lit, piece, roundLamp, studioEnv, PLATE_H, BRICK_H } from '../lib.js'
import { paintTunnel } from '../tunnel.js'

const H = 91,
  LX = 34,
  LY = 28,
  FEET = 40.6,
  K = 3
/** The gate's cut, after frame 1600: straight lines and chamfers, no curve. Right half, x out from the
 *  middle and y up from the wings' top edge, both in half-widths. Short horns, vertical outside and
 *  sloping inside to a flat head; wings flat on top and widest at the top corners; the outer edges
 *  slanting in; a flat bottom. The horns are a little thicker than the film's, to hold at 1x. */
const HALF = [
  [0, -0.03],
  [0.12, -0.03],
  [0.2, 0.09],
  [0.2, -0.12],
  [0.33, -0.12],
  [0.45, 0],
  [1, 0],
  [0.83, -0.35],
  [0.61, -0.35],
  [0.53, -0.42],
  [0.53, -0.49],
  [0, -0.49],
]
const TOP = 0.09,
  BOTTOM = -0.49
const batPts = (s) => [
  ...HALF.map(([x, y]) => new THREE.Vector2(x * s, y * s)),
  ...HALF.slice(1, -1)
    .reverse()
    .map(([x, y]) => new THREE.Vector2(-x * s, y * s)),
]
const env = (scene, renderer, alarm) => {
  scene.environment = studioEnv(renderer, [
    { at: [-14, 10, 6], w: 10, h: 14, color: alarm ? 0xff1a34 : 0x2a6cff, power: 5 },
    { at: [14, 4, 10], w: 6, h: 10, color: alarm ? 0xff1030 : 0x2a6cff, power: alarm ? 6 : 2.5 },
    { at: [0, 9, -24], w: 16, h: 8, color: alarm ? 0xff2840 : 0x6fb0ff, power: 5 },
  ])
  scene.environmentIntensity = 0.5
}
const mats = (alarm) => ({
  black: plastic(0x07080b, { roughness: 0.28 }),
  red: plastic(0xa0122e, { roughness: 0.3 }),
  dark: plastic(0x3a0818),
  navy: plastic(0x0b1f4d),
  rail: lit(0x73abc3, 0.6),
  hot: lit(0xf01838, alarm ? 2.2 : 0.6),
})
const MIST = (alarm) => (alarm ? 0x4a0820 : 0x0a2a6e),
  BG = (alarm) => (alarm ? 0x2a0518 : 0x061a4a)
const flat = (color) => new THREE.MeshBasicMaterial({ color, fog: false })
/** The ring's reds, as they are seen (unlit materials, so the figures hold): the film's crimson and
 *  wine (frame 1600), brighter when alarmed. */
const RING = (alarm) => (alarm ? [0xb41634, 0x9a102e, 0xc81e3c] : [0x7a1528, 0x600f30, 0x8a1a34])

/** The corridor inside the gate, on a canvas the size of the cut's box (see tunnel.js). */
function insideTex(alarm) {
  const c = document.createElement('canvas')
  c.width = 1040
  c.height = 302
  paintTunnel(c.getContext('2d'), { w: 1040, h: 302, cx: 520, cy: 150, alarm })
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

/** The gate and the cave. */
function base(alarm) {
  const W = 720
  return ({ scene, camera, renderer }) => {
    const M = mats(alarm)
    env(scene, renderer, alarm)
    scene.fog = new THREE.FogExp2(MIST(alarm), 0.016)
    const fullW = 2 * (W - LX),
      fullH = 2 * (H - LY)
    // Level with the lane's horizon, so the rails' vanishing point is the middle of the gate.
    camera.fov = 40
    camera.aspect = fullW / fullH
    camera.position.set(0, 3.4, 12)
    const vp = new THREE.Vector3(0, 3.4, -60)
    camera.lookAt(vp)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    const fpx = fullH / 2 / Math.tan((20 * Math.PI) / 180),
      u = 72 / fpx // world units a CSS px, at the wall
    // The cut: 52px wide, its flat bottom on the lane, so the rails come out through it.
    const GW = 26 * u,
      y0 = PLATE_H - BOTTOM * GW,
      at = (x, y, z) => new THREE.Vector3(x, y0 + y, vp.z + z)
    const cut = batPts(GW)
    // The ring: 1.13 times the cut's width (it stops short of the wordmark), chamfered ends, in blocks of three reds, dark slots above
    // and below. Built as a wall with the cut through it, then blocks laid over its face.
    const RW = 29.5 * u,
      top = TOP * GW + 9 * u,
      bot = BOTTOM * GW - 9 * u,
      ch = 6 * u,
      reds = RING(alarm).map(flat)
    const ring = new THREE.Shape([
      new THREE.Vector2(-RW + ch, bot),
      new THREE.Vector2(RW - ch, bot),
      new THREE.Vector2(RW, bot + ch),
      new THREE.Vector2(RW, top - ch),
      new THREE.Vector2(RW - ch, top),
      new THREE.Vector2(-RW + ch, top),
      new THREE.Vector2(-RW, top - ch),
      new THREE.Vector2(-RW, bot + ch),
    ])
    ring.holes.push(new THREE.Path(cut))
    const wall = new THREE.Mesh(new THREE.ExtrudeGeometry(ring, { depth: 2.4, bevelEnabled: false }), reds[0])
    wall.position.copy(at(0, 0, 0))
    scene.add(wall)
    const bw = 6 * u,
      slot = flat(0x1a0612)
    for (const [yb, hb] of [
      [TOP * GW + 1.5 * u, 7.5 * u],
      [bot, 7.5 * u],
    ])
      for (let i = -6, n = 0; i < 6; i++, n++) {
        const x = (i + 0.5) * bw
        if (Math.abs(x) + bw / 2 > RW - ch * 0.6) continue
        const b = new THREE.Mesh(
          new THREE.BoxGeometry(bw - 0.5 * u, hb, 0.4),
          reds[(n * 7 + (yb > 0 ? 1 : 0)) % 3],
        )
        b.position.copy(at(x, yb + hb / 2, 2.6))
        scene.add(b)
        if (n % 2 === 0) {
          const sl = new THREE.Mesh(new THREE.BoxGeometry(3.4 * u, 1.6 * u, 0.2), slot)
          sl.position.copy(at(x, yb + hb / 2, 2.9))
          scene.add(sl)
        }
      }
    // One fine violet line on the cut.
    const violet = flat(alarm ? 0xa040d0 : 0x7c2c95),
      lw = 0.85 * u
    for (let i = 0; i < cut.length; i++) {
      const a = cut[i],
        b = cut[(i + 1) % cut.length],
        m = new THREE.Mesh(new THREE.BoxGeometry(a.distanceTo(b) + lw, lw, 0.1), violet)
      m.position.copy(at((a.x + b.x) / 2, (a.y + b.y) / 2, 2.5))
      m.rotation.z = Math.atan2(b.y - a.y, b.x - a.x)
      scene.add(m)
    }
    // The tunnel inside.
    const inside = new THREE.Mesh(
      new THREE.PlaneGeometry(GW * 2, (TOP - BOTTOM) * GW + 2 * u),
      new THREE.MeshBasicMaterial({ map: insideTex(alarm), fog: false }),
    )
    inside.position.copy(at(0, ((TOP + BOTTOM) / 2) * GW, 0.4))
    scene.add(inside)
    // The lane from the gate to the lens: black studded plates, two pale blue rails on it.
    for (let z = 16; z > -58; z -= 8) piece(scene, M.black, 10, 8, PLATE_H, 0, 0, z - 4)
    for (let z = 16; z > -58; z -= 4)
      for (const sx of [-1, 1]) {
        {
          const r = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.3, 4), M.rail)
          r.position.set(sx * 1.7, PLATE_H + 0.15, z - 2)
          scene.add(r)
        }
        piece(scene, M.dark, 1, 4, BRICK_H, sx * 5.5, -PLATE_H * 2, z - 2, { smooth: true })
      }
    for (let z = 10; z > -56; z -= 6)
      for (const sx of [-1, 1]) roundLamp(scene, M.hot, sx * 5.5, BRICK_H - PLATE_H * 2, z)
    // The cave: towers of red and dark pieces in the mist, thinning toward the open middle of the frame.
    let s = 9
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647
    const screenX = (x, y, z) => ((new THREE.Vector3(x, y, z).project(camera).x + 1) / 2) * W
    for (let i = 0; i < 120; i++) {
      const z = -8 - rnd() * 60,
        x = (rnd() > 0.25 ? 1 : -1) * (9 + rnd() * 150),
        w = 2 + Math.floor(rnd() * 3) * 2,
        h = BRICK_H * (3 + Math.floor(rnd() * 12)),
        sx = screenX(x, 0, z)
      const tp = new THREE.Vector3(x, -6 + h, z).project(camera),
        topY = ((1 - tp.y) / 2) * H
      if (sx > 100 && topY < 50) continue
      piece(scene, rnd() > 0.45 ? M.red : rnd() > 0.5 ? M.dark : M.black, w, w, h, x, -6, z)
      if (rnd() > 0.5)
        piece(scene, rnd() > 0.5 ? M.rail : M.hot, 1, 1, 0.3, x, -6 + h - 2, z + w / 2 + 0.2, {
          smooth: true,
        })
    }
    const back = new THREE.Mesh(
      new THREE.PlaneGeometry(900, 400),
      new THREE.MeshBasicMaterial({ color: BG(alarm), fog: false }),
    )
    back.position.set(100, 10, -100)
    scene.add(back)
    // Light: the mist's blue leads when calm; red floods when something needs you.
    const key = new THREE.DirectionalLight(alarm ? 0xff3a4a : 0x5f9dff, alarm ? 0.9 : 1.0)
    key.position.set(-10, 26, 4)
    key.castShadow = true
    key.shadow.mapSize.set(2048, 2048)
    Object.assign(key.shadow.camera, { left: -60, right: 60, top: 40, bottom: -40, near: 1, far: 100 })
    key.shadow.bias = -0.0005
    key.userData.jitter = 2.5
    scene.add(key)
    const wash = new THREE.PointLight(alarm ? 0xff1a34 : 0x4f8dff, alarm ? 30 : 150, 80, 1.3)
    wash.position.set(0, 14, -44)
    scene.add(wash)
    if (alarm)
      for (const [x, z] of [
        [-14, -6],
        [16, 0],
        [40, -30],
      ]) {
        const r = new THREE.PointLight(0xff1238, 150, 70, 1.5)
        r.position.set(x, 6, z)
        scene.add(r)
      }
    scene.add(new THREE.AmbientLight(alarm ? 0x5a1018 : 0x10307a, 0.7))
    const axis = vp.clone().sub(camera.position).normalize()
    return {
      focus: camera.position.clone().addScaledVector(axis, 40),
      clear: BG(alarm),
      view: { fullW: fullW * K, fullH: fullH * K, x: (fullW / 2 - LX) * K, y: (fullH / 2 - LY) * K },
    }
  }
}

function gantry(alarm) {
  const W = 240,
    TIP = 112,
    s = 8,
    th = (8 * Math.PI) / 180
  return ({ scene, renderer }) => {
    const M = mats(alarm)
    env(scene, renderer, alarm)
    const hh = H / s / 2,
      cam = new THREE.OrthographicCamera(-W / s / 2, W / s / 2, hh, -hh, 0.1, 200)
    const up = new THREE.Vector3(0, Math.cos(th), -Math.sin(th)),
      backV = new THREE.Vector3(0, Math.sin(th), Math.cos(th)),
      uc = (FEET - H / 2) / s
    cam.position.copy(up.clone().multiplyScalar(uc)).addScaledVector(backV, 40)
    cam.up.copy(up)
    cam.lookAt(up.clone().multiplyScalar(uc))
    cam.updateProjectionMatrix()
    const x0 = (TIP - W / 2) / s,
      x1 = W / 2 / s + 2,
      red = plastic(alarm ? 0xc01634 : 0xb41430, { roughness: 0.3 })
    // The deck, dark, 4 deep, and the truss under it: two chords and the diagonals between them.
    for (let x = Math.floor(x0); x < x1; x += 4) piece(scene, M.black, 4, 4, PLATE_H, x + 2, -PLATE_H, 0)
    const bar = (len, x, y, rot) => {
      for (const z of [-1.7, 1.7]) {
        const m = new THREE.Mesh(new THREE.BoxGeometry(len, 0.42, 0.42), red)
        m.position.set(x, y, z)
        m.rotation.z = rot
        m.castShadow = true
        scene.add(m)
      }
    }
    const L = x1 - x0,
      TH = 2.2
    bar(L, x0 + L / 2, -PLATE_H - 0.25, 0)
    bar(L - 1.5, x0 + 1.5 + (L - 1.5) / 2, -PLATE_H - 0.25 - TH, 0)
    for (let x = x0, i = 0; x < x1; x += TH, i++) {
      bar(Math.hypot(TH, TH), x + TH / 2, -PLATE_H - 0.25 - TH / 2, i % 2 ? Math.PI / 4 : -Math.PI / 4)
      bar(TH, x + TH, -PLATE_H - 0.25 - TH / 2, Math.PI / 2)
    }
    // The tip: one pale blue lamp bar across the deck's end.
    {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 3.6), M.rail)
      m.position.set(x0 - 0.15, -PLATE_H / 2, 0)
      scene.add(m)
    }
    for (let x = x0 + 3.5; x < x1; x += 3) roundLamp(scene, M.hot, x, 0, 1.6, 0.18, 0.18)
    const key = new THREE.DirectionalLight(alarm ? 0xff5a6a : 0xaac8ff, alarm ? 1.2 : 2.6)
    key.position.set(-8, 14, 10)
    scene.add(key)
    const under = new THREE.PointLight(alarm ? 0xff1238 : 0x4f8dff, alarm ? 50 : 40, 30, 1.5)
    under.position.set(x0 + 6, -6, 6)
    scene.add(under)
    scene.add(new THREE.AmbientLight(alarm ? 0x5a1018 : 0x16388a, 0.9))
    return { camera: cam }
  }
}

export const run = async () => {
  const out = {}
  for (const alarm of [false, true]) {
    const st = alarm ? 'alarm' : 'calm'
    Object.assign(
      out,
      await shoot({
        width: 720 * K,
        height: H * K,
        samples: 96,
        aperture: 0.015,
        exposure: 1.0,
        bloom: 0.1,
        out: { [`gate-${st}.webp`]: { quality: 0.92 } },
        build: base(alarm),
      }),
    )
    Object.assign(
      out,
      await shoot({
        width: 240 * K,
        height: H * K,
        samples: 64,
        aperture: 0,
        transparent: true,
        exposure: 1.0,
        out: { [`gantry-${st}.png`]: { type: 'image/png' } },
        build: gantry(alarm),
      }),
    )
  }
  return out
}
