import { spawn } from 'node:child_process'
import { mkdir, writeFile } from 'node:fs/promises'

const output = new URL('./', import.meta.url).pathname
await mkdir(output, { recursive: true })
const port = 9468
const chrome = spawn('google-chrome', [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--disable-dev-shm-usage',
  `--remote-debugging-port=${port}`, '--user-data-dir=/tmp/corpverse-phase8-lifecycle', 'about:blank',
], { stdio: 'ignore' })
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
let targets
for (let attempt = 0; attempt < 40 && !targets; attempt += 1) {
  try { targets = await fetch(`http://127.0.0.1:${port}/json/list`).then((response) => response.json()) } catch { await pause(200) }
}
if (!targets?.[0]?.webSocketDebuggerUrl) throw new Error('Chrome DevTools endpoint unavailable')
const socket = new WebSocket(targets[0].webSocketDebuggerUrl)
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
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value
const settle = () => pause(1750)
const state = () => evaluate(`(() => ({
  path: location.pathname, scroll: Math.round(scrollY), canvases: document.querySelectorAll('canvas').length,
  motion: window.__motionDiagnostics?.(), lenis: window.__lenisDiagnostics?.(), warm: window.__warmReveal?.diagnostics,
  overflow: document.documentElement.scrollWidth - innerWidth,
}))()`)

await send('Page.enable')
await send('Runtime.enable')
await send('Network.enable')
await send('Network.setCacheDisabled', { cacheDisabled: true })
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false, screenWidth: 1440, screenHeight: 900 })
await send('Page.navigate', { url: 'http://127.0.0.1:5174/?capture=1' })
await settle()

const result = { cycles: [], restoration: {}, reducedMotion: {} }
for (let cycle = 0; cycle < 3; cycle += 1) {
  const home = await state()
  await evaluate(`document.querySelector('.nav__links a[href="/about"]')?.click()`)
  await settle()
  const about = await state()
  await evaluate(`document.querySelector('.nav__logo')?.click()`)
  await settle()
  result.cycles.push({ cycle: cycle + 1, home, about, returned: await state() })
}

await evaluate(`scrollTo(0, 1800); new Promise(r=>setTimeout(r,250))`)
result.restoration.homeBefore = await state()
await evaluate(`document.querySelector('.nav__links a[href="/about"]')?.click()`)
await settle()
await evaluate(`scrollTo(0, 720); new Promise(r=>setTimeout(r,250))`)
result.restoration.aboutBefore = await state()
await evaluate(`history.back()`)
await settle()
result.restoration.afterBack = await state()
await evaluate(`history.forward()`)
await settle()
result.restoration.afterForward = await state()

await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] })
await send('Page.navigate', { url: 'http://127.0.0.1:5174/?capture=1' })
await settle()
result.reducedMotion = await state()

await writeFile(`${output}lifecycle-results.json`, JSON.stringify(result, null, 2))
socket.close()
chrome.kill('SIGTERM')
