// Helpers for the baked renders: plastic, pieces of our own geometry, and a sampler that
// averages many jittered frames (thin-lens depth of field, soft shadows from jittered lights).
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
export { THREE, RoundedBoxGeometry }

/** One stud pitch is one unit. */
export const STUD_R = 0.3,
  STUD_H = 0.21,
  PLATE_H = 0.4,
  BRICK_H = 1.2

let scuffs
/** A faint roughness map: fine scratches and smudges, so highlights break up as on handled plastic. */
function scuffMap() {
  if (scuffs) return scuffs
  const c = document.createElement('canvas')
  c.width = c.height = 512
  const g = c.getContext('2d')
  g.fillStyle = '#808080'
  g.fillRect(0, 0, 512, 512)
  let s = 7
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 900; i++) {
    g.strokeStyle = `rgba(${rnd() > 0.5 ? 255 : 0},${rnd() > 0.5 ? 255 : 0},${rnd() > 0.5 ? 255 : 0},${0.04 + rnd() * 0.1})`
    g.lineWidth = 0.4 + rnd()
    g.beginPath()
    const x = rnd() * 512,
      y = rnd() * 512,
      a = rnd() * 6.28,
      l = 6 + rnd() * 60
    g.moveTo(x, y)
    g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l)
    g.stroke()
  }
  for (let i = 0; i < 60; i++) {
    const x = rnd() * 512,
      y = rnd() * 512,
      r = 10 + rnd() * 40
    const gr = g.createRadialGradient(x, y, 0, x, y, r)
    gr.addColorStop(0, 'rgba(255,255,255,0.10)')
    gr.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = gr
    g.fillRect(x - r, y - r, 2 * r, 2 * r)
  }
  scuffs = new THREE.CanvasTexture(c)
  scuffs.wrapS = scuffs.wrapT = THREE.RepeatWrapping
  scuffs.repeat.set(0.5, 0.5)
  return scuffs
}
/** Moulded plastic: a glossy coat over the colour, scuffed. */
export function plastic(color, o = {}) {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.34,
    roughnessMap: scuffMap(),
    metalness: 0,
    clearcoat: 0.55,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1,
    ...o,
  })
}
/** A lit piece: translucent plastic glowing from inside. */
export function lit(color, intensity = 3, o = {}) {
  return new THREE.MeshStandardMaterial({
    color: 0x000000,
    emissive: color,
    emissiveIntensity: intensity,
    roughness: 0.3,
    ...o,
  })
}
const studGeo = (() => {
  const pts = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(STUD_R, 0),
    new THREE.Vector2(STUD_R, STUD_H - 0.035),
    new THREE.Vector2(STUD_R - 0.012, STUD_H - 0.012),
    new THREE.Vector2(STUD_R - 0.035, STUD_H),
    new THREE.Vector2(0, STUD_H),
  ]
  return new THREE.LatheGeometry(pts, 28)
})()
/** A w x d piece, h tall, its base at y, studs on top unless `smooth`. Centred on (x, z). */
export function piece(group, mat, w, d, h, x, y, z, o = {}) {
  const g = new THREE.Group()
  const gap = 0.012
  const body = new THREE.Mesh(new RoundedBoxGeometry(w - gap, h, d - gap, 3, o.radius ?? 0.035), mat)
  body.position.y = h / 2
  body.castShadow = body.receiveShadow = true
  g.add(body)
  if (!o.smooth) {
    const n = Math.round(w) * Math.round(d)
    const studs = new THREE.InstancedMesh(studGeo, o.studMat ?? mat, n)
    const m = new THREE.Matrix4()
    let i = 0
    for (let a = 0; a < Math.round(w); a++)
      for (let b = 0; b < Math.round(d); b++) {
        m.makeTranslation(a - (Math.round(w) - 1) / 2, h, b - (Math.round(d) - 1) / 2)
        studs.setMatrixAt(i++, m)
      }
    studs.castShadow = studs.receiveShadow = true
    g.add(studs)
  }
  g.position.set(x, y, z)
  if (o.ry) g.rotation.y = o.ry
  group.add(g)
  return g
}
/** A single round stud-sized piece (a 1x1 round plate), for small lamps. */
export function roundLamp(group, mat, x, y, z, r = 0.3, h = 0.25) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 24), mat)
  m.position.set(x, y + h / 2, z)
  group.add(m)
  return m
}
/** Softboxes for the reflections: a dark room with a few coloured panels, as a studio lights a toy. */
export function studioEnv(renderer, panels) {
  const s = new THREE.Scene()
  s.background = new THREE.Color(0x000000)
  for (const p of panels) {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(p.w, p.h),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(p.color).multiplyScalar(p.power ?? 1),
        side: THREE.DoubleSide,
      }),
    )
    m.position.set(...p.at)
    m.lookAt(0, 0, 0)
    s.add(m)
  }
  const pm = new THREE.PMREMGenerator(renderer)
  const env = pm.fromScene(s, 0.02).texture
  pm.dispose()
  return env
}
const disc = (i, n) => {
  const r = Math.sqrt((i + 0.5) / n),
    a = i * 2.399963
  return [r * Math.cos(a), r * Math.sin(a)]
}

/**
 * Renders `samples` frames, the camera moved over its aperture and aimed at the focus point each
 * time, lights shaken by their `userData.jitter`, and averages them in a float target.
 * `out` maps file names to { type, quality }. Two runs may differ by a shade, never by eye.
 */
export async function shoot({
  width,
  height,
  build,
  samples = 64,
  aperture = 0,
  focus,
  transparent = false,
  exposure = 1,
  bloom = 0,
  out,
}) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  document.body.appendChild(canvas)
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: true,
    preserveDrawingBuffer: true,
    premultipliedAlpha: false,
  })
  renderer.setSize(width, height, false)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.toneMapping = THREE.NoToneMapping
  const scene = new THREE.Scene()
  let camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 400)
  const ctx = build({ scene, camera, renderer }) || {}
  if (ctx.camera) camera = ctx.camera
  const focusAt = focus ?? ctx.focus ?? new THREE.Vector3()
  const lights = []
  scene.traverse((o) => {
    if (o.isLight && o.userData.jitter) {
      o.userData.home = o.position.clone()
      lights.push(o)
    }
  })
  const type = THREE.HalfFloatType
  const rtScene = new THREE.WebGLRenderTarget(width, height, { type, samples: 4 })
  const rtAcc = new THREE.WebGLRenderTarget(width, height, { type })
  const quadScene = new THREE.Scene()
  const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const addMat = new THREE.ShaderMaterial({
    uniforms: { t: { value: rtScene.texture }, w: { value: 1 / samples } },
    vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader:
      'uniform sampler2D t; uniform float w; varying vec2 v; void main(){ gl_FragColor = texture2D(t, v) * w; }',
    blending: THREE.CustomBlending,
    blendEquation: THREE.AddEquation,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneFactor,
    blendSrcAlpha: THREE.OneFactor,
    blendDstAlpha: THREE.OneFactor,
    depthTest: false,
    depthWrite: false,
  })
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), addMat)
  quadScene.add(quad)
  renderer.setClearColor(0x000000, transparent ? 0 : 1)
  renderer.setRenderTarget(rtAcc)
  renderer.setClearColor(0x000000, 0)
  renderer.clear()
  const home = camera.position.clone()
  const right = new THREE.Vector3(),
    up = new THREE.Vector3()
  if (!ctx.camera) camera.lookAt(focusAt)
  camera.updateMatrixWorld()
  right.setFromMatrixColumn(camera.matrixWorld, 0)
  up.setFromMatrixColumn(camera.matrixWorld, 1)
  let s = 11
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < samples; i++) {
    const [dx, dy] = disc(i, samples)
    if (aperture) {
      camera.position
        .copy(home)
        .addScaledVector(right, dx * aperture)
        .addScaledVector(up, dy * aperture)
      camera.lookAt(focusAt)
    }
    // Sub-pixel jitter for antialiasing.
    const vw = ctx.view ?? { fullW: width, fullH: height, x: 0, y: 0 }
    camera.setViewOffset(vw.fullW, vw.fullH, vw.x + rnd() - 0.5, vw.y + rnd() - 0.5, width, height)
    for (const l of lights) {
      const j = l.userData.jitter
      l.position
        .copy(l.userData.home)
        .add(new THREE.Vector3((rnd() - 0.5) * j, (rnd() - 0.5) * j, (rnd() - 0.5) * j))
    }
    renderer.setRenderTarget(rtScene)
    renderer.setClearColor(ctx.clear ?? 0x000000, transparent ? 0 : 1)
    renderer.clear()
    renderer.render(scene, camera)
    renderer.setRenderTarget(rtAcc)
    renderer.autoClear = false
    renderer.render(quadScene, quadCam)
    renderer.autoClear = true
    if (i % 16 === 15) await new Promise((r) => setTimeout(r, 0))
  }
  // Tone map to the canvas.
  const outMat = new THREE.ShaderMaterial({
    uniforms: { t: { value: rtAcc.texture }, e: { value: exposure } },
    vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: `uniform sampler2D t; uniform float e; varying vec2 v;
    vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14),0.,1.); }
    void main(){ vec4 c = texture2D(t, v); vec3 rgb = c.a > 0.0001 ? c.rgb / c.a : vec3(0.); rgb = aces(rgb * e); rgb = pow(rgb, vec3(1./2.2)); gl_FragColor = vec4(rgb, c.a); }`,
    depthTest: false,
  })
  quad.material = outMat
  renderer.setRenderTarget(null)
  renderer.setClearColor(0x000000, 0)
  renderer.clear()
  renderer.render(quadScene, quadCam)
  let final = canvas
  if (bloom > 0) {
    const c2 = document.createElement('canvas')
    c2.width = width
    c2.height = height
    const g = c2.getContext('2d')
    g.drawImage(canvas, 0, 0)
    g.globalCompositeOperation = 'lighter'
    for (const [r, a] of [
      [width / 160, 0.5],
      [width / 40, 0.45],
      [width / 12, 0.3],
    ]) {
      g.filter = `blur(${r}px) contrast(2.2) brightness(0.75)`
      g.globalAlpha = a * bloom
      g.drawImage(canvas, 0, 0)
    }
    final = c2
  }
  const res = {}
  for (const [file, o] of Object.entries(out)) {
    res[file] = final.toDataURL(o.type ?? 'image/webp', o.quality ?? 0.9)
  }
  renderer.dispose()
  return res
}
