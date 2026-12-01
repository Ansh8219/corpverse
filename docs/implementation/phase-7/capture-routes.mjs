import { spawn } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'

const outputRoot = process.env.CAPTURE_OUTPUT
  ? `${process.cwd()}/${process.env.CAPTURE_OUTPUT.replace(/^\/+|\/+$/g, '')}/`
  : new URL('./', import.meta.url).pathname
const port = 9447
const chrome = spawn('google-chrome', [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
  '--disable-dev-shm-usage', `--remote-debugging-port=${port}`,
  '--user-data-dir=/tmp/corpverse-phase7-cdp', 'about:blank',
], { stdio: 'ignore' })

const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
let pages
for (let attempt = 0; attempt < 40 && !pages; attempt += 1) {
  try { pages = await fetch(`http://127.0.0.1:${port}/json/list`).then((response) => response.json()) } catch { await pause(200) }
}
if (!pages?.[0]?.webSocketDebuggerUrl) throw new Error('Chrome DevTools endpoint unavailable')

const socket = new WebSocket(pages[0].webSocketDebuggerUrl)
await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject })
let sequence = 0
const pending = new Map()
socket.onmessage = ({ data }) => {
  const message = JSON.parse(data)
  if (!message.id || !pending.has(message.id)) return
  const task = pending.get(message.id)
  pending.delete(message.id)
  if (message.error) task.reject(new Error(message.error.message))
  else task.resolve(message.result)
}
const send = (method, params = {}) => {
  const id = ++sequence
  socket.send(JSON.stringify({ id, method, params }))
  return new Promise((resolve, reject) => pending.set(id, { resolve, reject }))
}

await send('Page.enable')
await send('Runtime.enable')
await send('Network.enable')
await send('Network.setCacheDisabled', { cacheDisabled: true })

const routes = [
  ['home', '/'], ['tournaments', '/tournaments'],
  ['padel-cup-5', '/tournaments/padel-cup-5'], ['padel-cup-4', '/tournaments/padel-cup-4'],
  ['padel-cup-3', '/tournaments/padel-cup-3'], ['season-2', '/tournaments/season-2'],
  ['cricket-cup', '/tournaments/sports-fiesta-cricket-cup'],
  ['for-companies', '/for-companies'], ['about', '/about'], ['media', '/media'],
  ['contact', '/contact'], ['not-found', '/route-that-does-not-exist'],
]
const viewports = [
  ['1920x1080', 1920, 1080, 1, false], ['1440x900', 1440, 900, 1, false],
  ['820x1180', 820, 1180, 1, false], ['390x844', 390, 844, 2, true],
]
const runs = [
  ['before', [['1440x900', 1440, 900, 1, false]]],
  ['after', viewports],
].filter(([state]) => !process.env.CAPTURE_STATE || state === process.env.CAPTURE_STATE)
const activeStates = new Set(runs.map(([state]) => state))
let metrics = []
try {
  const previous = JSON.parse(await readFile(`${outputRoot}route-metrics.json`, 'utf8'))
  metrics = previous.filter(({ state }) => !activeStates.has(state))
} catch {
  // The first evidence run has no previous metrics to preserve.
}

for (const [state, sizes] of runs) {
  for (const [name, path] of routes) {
    for (const [viewport, width, height, scale, mobile] of sizes) {
      await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile, screenWidth: width, screenHeight: height })
      const query = path.includes('?') ? '&' : '?'
      const legacy = state === 'before' && path !== '/' ? '&legacy=1' : ''
      await send('Page.navigate', { url: `http://127.0.0.1:5174${path}${query}capture=1${legacy}` })
      await pause(1500)
      for (let attempt = 0; attempt < 20; attempt += 1) {
        const ready = await send('Runtime.evaluate', { expression: '!!document.querySelector("h1")', returnByValue: true })
        if (ready.result.value) break
        await pause(150)
      }
      // Instagram's embed script briefly uses a wide measurement element.
      // Capture only after that external layout has settled.
      if (path === '/media') await pause(4000)
      const result = await send('Runtime.evaluate', {
        expression: `(() => ({title:document.title,h1:document.querySelector('h1')?.textContent?.trim()||'',width:document.documentElement.scrollWidth,viewport:innerWidth,height:document.documentElement.scrollHeight,internal:!!document.querySelector('.internal-page')}))()`,
        returnByValue: true,
      })
      const folder = `${outputRoot}${state}/${viewport}`
      await mkdir(folder, { recursive: true })
      const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 88, fromSurface: true, captureBeyondViewport: false })
      await writeFile(`${folder}/${name}.jpeg`, Buffer.from(shot.data, 'base64'))
      metrics.push({ state, route: path, viewport, ...result.result.value })
    }
  }
}

await writeFile(`${outputRoot}route-metrics.json`, JSON.stringify(metrics, null, 2))
socket.close()
chrome.kill('SIGTERM')
