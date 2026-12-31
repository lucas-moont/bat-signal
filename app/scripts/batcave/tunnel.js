// The corridor inside the gate, after the film: frame 1578 shows it from within, 1581 and 1600
// through the gate. Everything is placed in depth and projected to one vanishing point, so it narrows by
// itself: two rows of hot lamps on the ceiling, bays of blue light on the walls between teal lamps and
// dark ribs, a red runway with its rails and its edge lights.

/** Paints it on a canvas `w` wide whose vanishing point is (cx, cy). Units: x and y in half widths of the
 *  gate from the vanishing point, z in depths (1 is the gate itself, further is larger). */
export function paintTunnel(g, { w, h, cx, cy, alarm }) {
  const U = w / 2,
    FAR = 14
  const P = (x, y, z) => [cx + (x * U) / z, cy - (y * U) / z]
  const quad = (fill, ...pts) => {
    g.fillStyle = fill
    g.beginPath()
    pts.forEach(([x, y, z], i) => g[i ? 'lineTo' : 'moveTo'](...P(x, y, z)))
    g.closePath()
    g.fill()
  }
  const mix = (a, b, t) => {
    const n = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)),
      A = n(a),
      B = n(b)
    return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`
  }
  const c = {
    wallA: '#62285c',
    wallB: '#38102f',
    ceilA: '#6a1540',
    ceilB: '#480d2e',
    mid: '#560a24',
    floor: '#b0183c',
    side: '#54183f',
    haze: '#f7707f',
  }
  if (alarm) Object.assign(c, { ceilA: '#8a1438', mid: '#700a22', floor: '#d81c38', haze: '#ff8a86' })
  const lampHot = alarm ? '#ff9a5c' : '#ff7a50',
    wash = alarm ? '255,44,52' : '240,36,62',
    teal = '#3cc4b6',
    blue = '#3f74b8'
  // The haze swallows what is far: 0 at the gate, 1 at the end of the corridor.
  const far = (z) => Math.min(1, Math.max(0, (z - 1.6) / 8)) ** 0.9
  const at = (col, z) => mix(col, c.haze, far(z) * 0.7)
  // Half width of the walls, and the ceiling and floor above and below the eye.
  const X = 1,
    TOP = 0.3,
    BOT = -0.3,
    LANE = 0.52
  g.fillStyle = c.haze
  g.fillRect(0, 0, w, h)
  // Rings of the corridor from the far end to the gate, light and dark in turn.
  const zs = []
  for (let z = 0.8; z < FAR; z *= 1.17) zs.push(z)
  for (let i = zs.length - 2; i >= 0; i--) {
    const a = zs[i],
      b = zs[i + 1],
      m = (a + b) / 2,
      rib = a + (b - a) * 0.36
    quad(at(i % 2 ? c.ceilA : c.ceilB, m), [-X, TOP, a], [X, TOP, a], [X, TOP, b], [-X, TOP, b])
    quad(at(c.mid, m), [-0.17, TOP, a], [0.17, TOP, a], [0.17, TOP, b], [-0.17, TOP, b])
    quad(at(c.side, m), [-X, BOT, a], [X, BOT, a], [X, BOT, b], [-X, BOT, b])
    quad(at(c.floor, m), [-LANE, BOT, a], [LANE, BOT, a], [LANE, BOT, b], [-LANE, BOT, b])
    for (const s of [-1, 1]) {
      const k = s * X
      quad(at(c.wallA, m), [k, TOP, a], [k, BOT, a], [k, BOT, b], [k, TOP, b])
      quad(at(c.wallB, m), [k, TOP, a], [k, BOT, a], [k, BOT, rib], [k, TOP, rib])
      // The bay: blue light in the wall, a teal lamp over it and one under it.
      const b0 = rib + (b - rib) * 0.12,
        b1 = b - (b - rib) * 0.12
      quad(at(blue, m), [k, 0.05, b0], [k, -0.05, b0], [k, -0.05, b1], [k, 0.05, b1])
      quad(at(teal, m), [k, 0.115, b0], [k, 0.075, b0], [k, 0.075, b1], [k, 0.115, b1])
      quad(at(teal, m), [k, -0.075, b0], [k, -0.115, b0], [k, -0.115, b1], [k, -0.075, b1])
      // The runway's edge lights.
      quad(
        at(teal, m),
        [s * LANE, BOT, rib],
        [s * (LANE + 0.07), BOT, rib],
        [s * (LANE + 0.07), BOT, b],
        [s * LANE, BOT, b],
      )
    }
  }
  // The rails, the same ones as the lane's outside: 1.7 out for 3.1 down.
  for (const s of [-1, 1]) {
    const x = s * (1.7 / 3.1) * -BOT,
      r = (0.3 / 3.1) * -BOT
    quad('#6fb4d0', [x - r, BOT, 0.8], [x + r, BOT, 0.8], [x + r, BOT, FAR], [x - r, BOT, FAR])
  }
  // The ceiling's lamps: each throws a soft cone, then the lamp itself.
  g.save()
  g.globalCompositeOperation = 'lighter'
  for (const s of [-1, 1]) {
    const grad = g.createLinearGradient(...P(s * 0.23, TOP, 1), cx, cy)
    grad.addColorStop(0, `rgba(${wash},0.55)`)
    grad.addColorStop(1, `rgba(${wash},0.25)`)
    g.fillStyle = grad
    g.beginPath()
    for (const [x, y] of [P(s * 0.2, TOP, 0.8), P(s * 0.62, TOP, 0.8), [cx, cy]]) g.lineTo(x, y)
    g.fill()
  }
  g.restore()
  for (let i = zs.length - 2; i >= 0; i--)
    for (const s of [-1, 1]) {
      const a = zs[i],
        b = a + (zs[i + 1] - a) * 0.62
      quad(
        mix(lampHot, '#ffd0b0', far(a)),
        [s * 0.17, TOP, a],
        [s * 0.25, TOP, a],
        [s * 0.25, TOP, b],
        [s * 0.17, TOP, b],
      )
    }
  // The end of the corridor: a small light, wider than tall, not a ball.
  g.save()
  g.translate(cx, cy)
  g.scale(1, 0.55)
  const end = g.createRadialGradient(0, 0, 0, 0, 0, U * 0.13)
  end.addColorStop(0, 'rgba(255,206,190,0.95)')
  end.addColorStop(0.35, 'rgba(255,120,120,0.5)')
  end.addColorStop(1, 'rgba(255,110,130,0)')
  g.fillStyle = end
  g.fillRect(-U, -U, w, w)
  g.restore()
  // The gate's own doors, drawn back into the wings' tips [1600]: a dark panel each side and a lit edge.
  for (const sx of [-1, 1]) {
    const X0 = (x) => cx + sx * x * U
    g.fillStyle = '#430c28'
    g.beginPath()
    g.moveTo(X0(0.86), 0)
    g.lineTo(X0(1.1), 0)
    g.lineTo(X0(1.1), h)
    g.lineTo(X0(0.66), h)
    g.closePath()
    g.fill()
    g.strokeStyle = '#5fc4d4'
    g.lineWidth = 7
    g.beginPath()
    g.moveTo(X0(0.86), 0)
    g.lineTo(X0(0.66), h)
    g.stroke()
  }
}
