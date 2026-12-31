// The Signal as a piece: a round black plate seen from above, a ring of studs, a dome in
// its middle carrying our bat. Unlit, the dome is dark glass under the cave's blue; lit, it glows
// yellow from inside. 96x96 at 5x, transparent; the glow round it is CSS, inside the window's 16px.
import { THREE, shoot, plastic, studioEnv, STUD_R, STUD_H } from '../lib.js'
import { BAT_2017 } from '../../../src/shared/emblems.ts'

function domeTex(lit) {
  const c = document.createElement('canvas')
  c.width = c.height = 512
  const g = c.getContext('2d')
  if (lit) {
    const gr = g.createRadialGradient(256, 256, 0, 256, 256, 256)
    gr.addColorStop(0, '#fff6c0')
    gr.addColorStop(0.5, '#ffd21f')
    gr.addColorStop(0.92, '#f0a300')
    gr.addColorStop(1, '#a86400')
    g.fillStyle = gr
  } else g.fillStyle = '#0a1228'
  g.fillRect(0, 0, 512, 512)
  // The Theme's bat, on its 120x48 grid, across the dome as across its oval.
  g.translate(256 - 60 * 5.3, 256 - 24 * 5.3 + 6)
  g.scale(5.3, 5.3)
  g.fillStyle = lit ? '#060608' : '#b98a10'
  g.fill(new Path2D(BAT_2017))
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}
function build(lit) {
  return ({ scene, camera, renderer }) => {
    scene.environment = studioEnv(renderer, [
      { at: [-9, 8, 2], w: 8, h: 8, color: 0x3a7dff, power: 5 },
      { at: [3, 10, -6], w: 5, h: 3, color: 0xffffff, power: 6 },
      { at: [9, 5, 5], w: 5, h: 7, color: 0xffc21a, power: lit ? 3 : 1.2 },
    ])
    const black = plastic(0x090a0e, { roughness: 0.25 })
    const base = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 0.4, 96), black)
    base.position.y = 0.2
    scene.add(base)
    const lip = new THREE.Mesh(new THREE.TorusGeometry(2.57, 0.035, 12, 96), black)
    lip.rotation.x = Math.PI / 2
    lip.position.y = 0.4
    scene.add(lip)
    const pts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(STUD_R, 0),
      new THREE.Vector2(STUD_R, STUD_H - 0.035),
      new THREE.Vector2(STUD_R - 0.035, STUD_H),
      new THREE.Vector2(0, STUD_H),
    ]
    const studGeo = new THREE.LatheGeometry(pts, 32)
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + Math.PI / 12
      const m = new THREE.Mesh(studGeo, black)
      m.position.set(Math.cos(a) * 2.18, 0.4, Math.sin(a) * 2.18)
      scene.add(m)
    }
    // The dome: a flattened cap, the texture laid on it from above.
    const R = 1.72,
      geo = new THREE.SphereGeometry(R, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2)
    const pos = geo.attributes.position,
      uv = geo.attributes.uv
    for (let i = 0; i < pos.count; i++) uv.setXY(i, 0.5 + pos.getX(i) / (2 * R), 0.5 - pos.getZ(i) / (2 * R))
    const tex = domeTex(lit)
    const dome = new THREE.Mesh(
      geo,
      lit
        ? new THREE.MeshPhysicalMaterial({
            color: 0x000000,
            emissive: 0xffffff,
            emissiveMap: tex,
            emissiveIntensity: 1.15,
            roughness: 0.15,
            clearcoat: 1,
            clearcoatRoughness: 0.05,
          })
        : new THREE.MeshPhysicalMaterial({
            map: tex,
            roughness: 0.12,
            clearcoat: 1,
            clearcoatRoughness: 0.04,
            envMapIntensity: 1.3,
          }),
    )
    dome.scale.y = 0.42
    dome.position.y = 0.4
    scene.add(dome)
    const collar = new THREE.Mesh(new THREE.TorusGeometry(R + 0.04, 0.07, 12, 96), black)
    collar.rotation.x = Math.PI / 2
    collar.position.y = 0.42
    scene.add(collar)
    const key = new THREE.DirectionalLight(0xbfd4ff, 1.4)
    key.position.set(-5, 10, 3)
    key.userData.jitter = 1.5
    scene.add(key)
    scene.add(new THREE.AmbientLight(0x1a3a8a, 0.6))
    camera.fov = 30
    camera.updateProjectionMatrix()
    camera.position.set(0, 14.2, 3.6)
    return { focus: new THREE.Vector3(0, 0.4, 0.08) }
  }
}
export const run = async () => ({
  ...(await shoot({
    width: 480,
    height: 480,
    samples: 64,
    aperture: 0.03,
    transparent: true,
    exposure: 1,
    out: { 'disc-lit.png': { type: 'image/png' } },
    build: build(true),
  })),
  ...(await shoot({
    width: 480,
    height: 480,
    samples: 64,
    aperture: 0.03,
    transparent: true,
    exposure: 1,
    out: { 'disc-unlit.png': { type: 'image/png' } },
    build: build(false),
  })),
})
