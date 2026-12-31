// npm run batcave: renders VERY DARK GREY's images (src/renderer/src/assets/decor/batcave/) from our
// own geometry: plates, studs and a gate, lit as the film lights its cave. Each scene in scenes/ is a
// three.js set, bundled with Vite and run in a hidden Electron window, which averages many jittered
// frames into one picture. Name scenes to render only those: npm run batcave -- gate disc
// Nothing here is copied or traced from the film (docs/research/themes/lego-round-2-film.md).
const { app, BrowserWindow } = require('electron')
const { mkdtempSync, readdirSync, rmSync, writeFileSync } = require('node:fs')
const { tmpdir } = require('node:os')
const { join, parse } = require('node:path')

const SCENES = join(__dirname, 'scenes')
const OUT = join(__dirname, '../../src/renderer/src/assets/decor/batcave')

/** Bundles a scene into a page that leaves its `run` on the window as SCENE. */
async function bundle(name, dir) {
  const { build } = await import('vite')
  await build({
    configFile: false,
    logLevel: 'warn',
    build: {
      outDir: dir,
      emptyOutDir: false,
      lib: {
        entry: join(SCENES, `${name}.js`),
        name: 'SCENE',
        formats: ['iife'],
        fileName: () => 'scene.js',
      },
    },
  })
  writeFileSync(join(dir, 'index.html'), '<!doctype html><body><script src="scene.js"></script>')
}

async function render(win, name) {
  const dir = mkdtempSync(join(tmpdir(), 'batcave-'))
  try {
    await bundle(name, dir)
    await win.loadFile(join(dir, 'index.html'))
    const images = await win.webContents.executeJavaScript('SCENE.run()')
    for (const [file, dataUrl] of Object.entries(images)) {
      writeFileSync(join(OUT, file), Buffer.from(dataUrl.split(',')[1], 'base64'))
      console.log(`  ${file}`)
    }
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

app.whenReady().then(async () => {
  const all = readdirSync(SCENES).map((file) => parse(file).name)
  const asked = process.argv.slice(2)
  const win = new BrowserWindow({ show: false, webPreferences: { backgroundThrottling: false } })
  try {
    const unknown = asked.filter((name) => !all.includes(name))
    if (unknown.length) throw new Error(`no such scene: ${unknown.join(', ')} (there are ${all.join(', ')})`)
    for (const name of asked.length ? asked : all) await render(win, name)
  } catch (err) {
    console.error(err)
    process.exitCode = 1
  }
  app.quit()
})
