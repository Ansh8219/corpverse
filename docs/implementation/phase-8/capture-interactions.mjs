import { spawn } from 'node:child_process'
import { mkdir, writeFile } from 'node:fs/promises'

const state = process.env.CAPTURE_STATE || 'after'
const output = new URL(`./${state}/`, import.meta.url).pathname
await mkdir(output, { recursive: true })

const port = 9458
const chrome = spawn('google-chrome', [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
  '--disable-dev-shm-usage', `--remote-debugging-port=${port}`,
  `--user-data-dir=/tmp/corpverse-phase8-${state}`, 'about:blank',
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
const navigate = async (path, wait = 2200) => {
  await send('Page.navigate', { url: `http://127.0.0.1:5174${path}${path.includes('?') ? '&' : '?'}capture=1` })
  await pause(wait)
}
const viewport = (width, height, scale = 1, mobile = false) => send('Emulation.setDeviceMetricsOverride', {
  width, height, deviceScaleFactor: scale, mobile, screenWidth: width, screenHeight: height,
})
const screenshot = async (name) => {
  const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 90, fromSurface: true, captureBeyondViewport: false })
  await writeFile(`${output}${name}.jpeg`, Buffer.from(shot.data, 'base64'))
}

await send('Page.enable')
await send('Runtime.enable')
await send('Network.enable')
await send('Network.setCacheDisabled', { cacheDisabled: true })
const observations = {}

await viewport(390, 844, 2, true)
await navigate('/about')
await evaluate(`document.querySelector('.nav__menu')?.click(); new Promise(r=>setTimeout(r,900))`)
observations.menu = await evaluate(`(() => ({
  expanded: document.querySelector('.nav__menu')?.getAttribute('aria-expanded'),
  focus: document.activeElement?.textContent?.trim(), bodyOverflow: getComputedStyle(document.body).overflow,
  dialog: document.querySelector('.menu')?.getAttribute('role'), width: document.documentElement.scrollWidth,
}))()`)
await screenshot('menu-mobile')

await viewport(1440, 900)
await navigate('/tournaments')
await evaluate(`(() => { const b=[...document.querySelectorAll('.filters button')].at(-1); b?.click(); b?.scrollIntoView({block:'center'}); return new Promise(r=>setTimeout(r,500)); })()`)
observations.filters = await evaluate(`(() => ({
  active: [...document.querySelectorAll('.filters button')].find(x=>x.classList.contains('is-on'))?.textContent.trim(),
  rows: document.querySelectorAll('.erow').length, focus: document.activeElement?.textContent?.trim(),
}))()`)
await screenshot('filters-desktop')

await navigate('/media', 6000)
await evaluate(`(() => { const b=document.querySelector('.gal__item'); b?.scrollIntoView({block:'center'}); b?.click(); return new Promise(r=>setTimeout(r,500)); })()`)
observations.lightbox = await evaluate(`(() => ({
  open: !!document.querySelector('.lightbox'), role: document.querySelector('.lightbox')?.getAttribute('role'),
  focus: document.activeElement?.className, bodyOverflow: getComputedStyle(document.body).overflow,
}))()`)
await screenshot('lightbox-desktop')

await navigate('/contact')
await evaluate(`(() => { const f=document.querySelector('form'); f?.scrollIntoView({block:'start'}); f?.requestSubmit(); return new Promise(r=>setTimeout(r,300)); })()`)
observations.form = await evaluate(`(() => ({
  errors: document.querySelectorAll('.field--err').length,
  focus: document.activeElement?.id || document.activeElement?.name || document.activeElement?.tagName,
  invalid: document.querySelectorAll('[aria-invalid="true"]').length,
}))()`)
await screenshot('form-validation-desktop')

await writeFile(`${output}observations.json`, JSON.stringify(observations, null, 2))
socket.close()
chrome.kill('SIGTERM')
