// The pieces that mark a card's urgency: a red 2x2 brick (permission, error), and a round 1x1 plate
// in gold (waiting), blue (new reply) and silver
// (stalled). 26 CSS px at 4x, transparent.
import { THREE, shoot, plastic, piece, studioEnv, STUD_R, STUD_H } from '../lib.js'
const build =
  (kind) =>
  ({ scene, camera, renderer }) => {
    scene.environment = studioEnv(renderer, [
      { at: [-8, 7, 5], w: 8, h: 8, color: 0x8fb4ff, power: 7 },
      { at: [2, 10, -3], w: 7, h: 4, color: 0xffffff, power: 7 },
      { at: [8, 3, 4], w: 5, h: 7, color: 0xffc21a, power: 3 },
    ])
    scene.environmentIntensity = 1.1
    if (kind === 'brick')
      piece(scene, plastic(0xe01208, { roughness: 0.26 }), 2, 2, 1.2, 0, -0.6, 0, { ry: 0.62, radius: 0.05 })
    else {
      const mat =
        kind === 'silver'
          ? plastic(0xc3cbdb, { roughness: 0.2, metalness: 0.25 })
          : plastic(kind === 'gold' ? 0xffb400 : 0x1f6dff, { roughness: 0.24 })
      const pts = [
        new THREE.Vector2(0, 0),
        new THREE.Vector2(0.44, 0),
        new THREE.Vector2(0.5, 0.06),
        new THREE.Vector2(0.5, 0.36),
        new THREE.Vector2(0.47, 0.4),
        new THREE.Vector2(STUD_R, 0.4),
        new THREE.Vector2(STUD_R, 0.4 + STUD_H - 0.03),
        new THREE.Vector2(STUD_R - 0.03, 0.4 + STUD_H),
        new THREE.Vector2(0, 0.4 + STUD_H),
      ]
      const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 64), mat)
      m.position.y = -0.45
      m.scale.setScalar(2.1)
      scene.add(m)
    }
    const key = new THREE.DirectionalLight(0xdfe9ff, 2.4)
    key.position.set(-4, 9, 5)
    key.userData.jitter = 1
    scene.add(key)
    const rim = new THREE.DirectionalLight(0xffc21a, 1.2)
    rim.position.set(5, 3, -5)
    scene.add(rim)
    scene.add(new THREE.AmbientLight(0x2a4a9a, 0.8))
    camera.fov = 18
    camera.updateProjectionMatrix()
    camera.position.set(0, 5.6, 8.2)
    return { focus: new THREE.Vector3(0, 0.15, 0) }
  }
export const run = async () => {
  const out = {}
  for (const k of ['brick', 'gold', 'blue', 'silver'])
    Object.assign(
      out,
      await shoot({
        width: 104,
        height: 104,
        samples: 96,
        transparent: true,
        exposure: 1.1,
        out: { [`piece-${k}.png`]: { type: 'image/png' } },
        build: build(k),
      }),
    )
  return out
}
