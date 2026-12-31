// The list's ground: the masthead's lane seen close and centred, running into the blue mist.
// Dark studs, the same two pale blue rails, red-lipped edges with small red lamps, towers of red and
// dark pieces either side, out-of-focus pieces close to the lens. Our own set; the film's light.
import { THREE, shoot, plastic, lit, piece, roundLamp, studioEnv, PLATE_H, BRICK_H } from '../lib.js'
export const run = () =>
  shoot({
    width: 960,
    height: 1320,
    samples: 220,
    aperture: 0.2,
    exposure: 1.0,
    bloom: 0.3,
    out: { 'lane.webp': { quality: 0.9 } },
    build({ scene, camera, renderer }) {
      scene.fog = new THREE.FogExp2(0x0a2a6e, 0.03)
      scene.environment = studioEnv(renderer, [
        { at: [-14, 10, 6], w: 10, h: 14, color: 0x2a6cff, power: 5 },
        { at: [14, 4, 10], w: 6, h: 10, color: 0x2a6cff, power: 2.5 },
        { at: [0, 16, -20], w: 30, h: 8, color: 0x6fb0ff, power: 5 },
      ])
      scene.environmentIntensity = 0.55
      const black = plastic(0x08090c, { roughness: 0.3 })
      const navy = plastic(0x0b1f4d)
      const brick = plastic(0xa0122e, { roughness: 0.3 }),
        dark = plastic(0x3a0818)
      const rail = lit(0x73abc3, 0.5)
      const red = lit(0xf01838, 0.9)
      // The lane: plates laid end to end, 10 wide, receding; two pale blue rails on it, from
      // under the lens (z 22, behind the camera) so it never ends inside the frame.
      for (let z = 22; z > -70; z -= 8) piece(scene, black, 10, 8, PLATE_H, 0, 0, z - 4)
      for (let z = 22; z > -70; z -= 4)
        for (const sx of [-1, 1]) {
          const r = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.3, 4), rail)
          r.position.set(sx * 1.7, PLATE_H + 0.15, z - 2)
          scene.add(r)
          // Its edges: a dark red lip each side, a small red lamp now and then.
          piece(scene, dark, 1, 4, BRICK_H, sx * 5.5, -PLATE_H * 2, z - 2, { smooth: true })
          if (((z - 6) / 4) % 2 === 0)
            roundLamp(scene, red, sx * 5.5, BRICK_H - PLATE_H * 2, z - 2, 0.22, 0.2)
        }
      // Platforms and towers either side, stepping away into the haze.
      let s = 5
      const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647
      for (let i = 0; i < 46; i++) {
        const side = i % 2 ? 1 : -1,
          z = -4 - rnd() * 70,
          x = side * (9.5 + rnd() * 16),
          w = 2 + Math.floor(rnd() * 3) * 2,
          h = BRICK_H * (1 + Math.floor(rnd() * 9))
        piece(
          scene,
          rnd() > 0.55 ? brick : rnd() > 0.5 ? dark : rnd() > 0.5 ? navy : black,
          w,
          w,
          h,
          x,
          -6 + rnd() * 3,
          z,
        )
        if (rnd() > 0.45) {
          piece(
            scene,
            rnd() > 0.5 ? rail : red,
            1,
            1,
            0.3,
            x - side * (w / 2 - 0.5),
            -6 + h,
            z + w / 2 - 0.5,
            { smooth: true },
          )
          // A draw thrown away: the towers after this one stand where they were approved.
          rnd()
        }
      }
      // Near the lens, far out of focus: a studded mass low on each side, catching the red and the blue.
      piece(scene, dark, 4, 6, BRICK_H * 2, -7.2, 0.2, 11, { ry: 0.25 })
      piece(scene, black, 2, 4, BRICK_H, -6.4, 0.2 + BRICK_H * 2, 11, { ry: 0.25 })
      piece(scene, dark, 4, 6, BRICK_H * 1.5, 7.6, 0.1, 11.5, { ry: -0.3 })
      roundLamp(scene, red, 6.6, 0.1 + BRICK_H * 1.5 + 0.21, 12.2)
      // Light: cold blue from above and behind, red low from the right, a little warm bounce.
      const key = new THREE.DirectionalLight(0x4f8dff, 1.3)
      key.position.set(-10, 26, -6)
      key.castShadow = true
      key.shadow.mapSize.set(2048, 2048)
      Object.assign(key.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 90 })
      key.shadow.bias = -0.0005
      key.userData.jitter = 2.5
      scene.add(key)
      const rim = new THREE.PointLight(0xff1a34, 40, 60, 1.6)
      rim.position.set(13, 3, 4)
      scene.add(rim)
      const fill = new THREE.PointLight(0x2f7dff, 120, 80, 1.5)
      fill.position.set(-12, 8, -18)
      scene.add(fill)
      scene.add(new THREE.AmbientLight(0x10307a, 0.5))
      camera.fov = 34
      camera.updateProjectionMatrix()
      camera.position.set(0, 7.2, 21)
      return { focus: new THREE.Vector3(0, 2.0, -4), clear: 0x061a4a }
    },
  })
