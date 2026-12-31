// The piece that holds a screen: a black plastic frame, eighteen studs long, seen from the
// front and a little above, so the studs on its top show side on with their lit tops. Rendered flat on
// (orthographic), 302 CSS px wide at 3x, and cut in nine as a border image: the middle is empty (the
// screen itself is CSS). A stud is 10 CSS px across and stands 3.5 clear, at a 16.8px pitch.
import { THREE, shoot, plastic, studioEnv, STUD_R, STUD_H } from '../lib.js'
const N = 18,
  PX = 906 / N,
  HPX = 120
const H = 2.0,
  D = 0.7,
  T = 0.1,
  B = 0.18,
  S = 0.18
export const run = () =>
  shoot({
    width: 906,
    height: HPX,
    samples: 64,
    aperture: 0,
    transparent: true,
    exposure: 1.1,
    out: { 'frame.png': { type: 'image/png' } },
    build({ scene, renderer }) {
      scene.environment = studioEnv(renderer, [
        { at: [-10, 12, 8], w: 14, h: 6, color: 0x5b96ff, power: 6 },
        { at: [0, 16, 2], w: 40, h: 6, color: 0x3a7dff, power: 3 },
        { at: [0, 6, -10], w: 40, h: 3, color: 0xffc21a, power: 3 },
      ])
      scene.environmentIntensity = 1.2
      const black = plastic(0x10121a, { roughness: 0.3 })
      const bar = (w, h, d, x, y, z) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), black)
        m.position.set(x, y, z)
        scene.add(m)
      }
      bar(N, T, D, 0, H - T / 2, -D / 2)
      bar(N, B, 0.2, 0, B / 2, -0.1)
      bar(S, H, 0.2, -N / 2 + S / 2, H / 2, -0.1)
      bar(S, H, 0.2, N / 2 - S / 2, H / 2, -0.1)
      const pts = [
        new THREE.Vector2(0, 0),
        new THREE.Vector2(STUD_R, 0),
        new THREE.Vector2(STUD_R, STUD_H - 0.03),
        new THREE.Vector2(STUD_R - 0.03, STUD_H),
        new THREE.Vector2(0, STUD_H),
      ]
      const geo = new THREE.LatheGeometry(pts, 40)
      for (let i = 0; i < N; i++) {
        const m = new THREE.Mesh(geo, black)
        m.position.set(i - N / 2 + 0.5, H, -D / 2)
        scene.add(m)
      }
      const key = new THREE.DirectionalLight(0xb9d2ff, 3.4)
      key.position.set(-5, 9, 6)
      scene.add(key)
      const gold = new THREE.DirectionalLight(0xffc21a, 2.2)
      gold.position.set(3, 6, -8)
      scene.add(gold)
      scene.add(new THREE.AmbientLight(0x1a3a8a, 0.9))
      const th = (15 * Math.PI) / 180,
        hh = HPX / PX / 2
      const cam = new THREE.OrthographicCamera(-N / 2, N / 2, hh, -hh, 0.1, 100)
      const up = new THREE.Vector3(0, Math.cos(th), -Math.sin(th)),
        back = new THREE.Vector3(0, Math.sin(th), Math.cos(th))
      // The piece's foot at the picture's foot.
      const mid = hh - 0.02
      cam.position.copy(up.clone().multiplyScalar(mid)).addScaledVector(back, 30)
      cam.up.copy(up)
      cam.lookAt(up.clone().multiplyScalar(mid))
      cam.updateProjectionMatrix()
      return { focus: up.clone().multiplyScalar(mid), camera: cam }
    },
  })
