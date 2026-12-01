import { spawn } from 'node:child_process'
import { mkdir, writeFile } from 'node:fs/promises'

const root = new URL('./', import.meta.url).pathname
const port = 9333
const chrome = spawn('google-chrome', [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
  '--disable-dev-shm-usage', `--remote-debugging-port=${port}`,
  '--user-data-dir=/tmp/corpverse-phase5-cdp', 'about:blank',
], { stdio: 'ignore' })

const delay = ms => new Promise(resolve => setTimeout(resolve, ms))
let version
for (let i = 0; i < 30 && !version; i++) {
  try { version = await fetch(`http://127.0.0.1:${port}/json/list`).then(r => r.json()) } catch { await delay(200) }
}
if (!version?.[0]?.webSocketDebuggerUrl) throw new Error('Chrome DevTools endpoint unavailable')

const socket = new WebSocket(version[0].webSocketDebuggerUrl)
await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject })
let id = 0
const pending = new Map()
socket.onmessage = ({ data }) => {
  const message = JSON.parse(data)
  if (!message.id) return
  const task = pending.get(message.id)
  if (!task) return
  pending.delete(message.id)
  if (message.error) task.reject(new Error(message.error.message))
  else task.resolve(message.result)
}
function send(method, params = {}) {
  const call = ++id
  socket.send(JSON.stringify({ id: call, method, params }))
  return new Promise((resolve, reject) => pending.set(call, { resolve, reject }))
}

await send('Page.enable')
await send('Runtime.enable')
const viewports = [
  ['desktop-1440', 1440, 900, 1, false],
  ['wide-1920', 1920, 1080, 1, false],
  ['tablet-820', 820, 1180, 1, false],
  ['mobile-390', 390, 844, 2, true],
]
const targets = [
  ['reference', 'https://www.reconnectmethod.fr/'],
  ['after', 'http://127.0.0.1:5174/?capture=0'],
].filter(([target]) => !process.env.CAPTURE_TARGET || process.env.CAPTURE_TARGET === target)

for (const [target, url] of targets) {
  for (const [viewport, width, height, deviceScaleFactor, mobile] of viewports) {
    const output = `${root}${target}/${viewport}`
    await mkdir(output, { recursive: true })
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor, mobile, screenWidth: width, screenHeight: height })
    await send('Page.navigate', { url })
    await delay(target === 'reference' ? 6500 : 5000)
    if (target === 'reference') {
      await send('Runtime.evaluate', { expression: `(() => { const button=[...document.querySelectorAll('button')].find(x=>/accepter|accept/i.test(x.textContent)); button?.click(); return !!button })()` })
      await delay(800)
    }
    const expression = target === 'reference'
      ? `(() => [...document.querySelectorAll('main > section, main section')].filter((s,i,a)=>!a.some((p,j)=>j<i&&p.contains(s))).slice(0,10).map(s=>({top:s.getBoundingClientRect().top+scrollY,height:s.getBoundingClientRect().height})))()`
      : `(() => [...document.querySelectorAll('.cvh-home>section')].map(s=>({top:s.offsetTop,height:s.offsetHeight})))()`
    const measured = await send('Runtime.evaluate', { expression, returnByValue: true })
    const sections = measured.result.value
    await writeFile(`${output}/metrics.json`, JSON.stringify({ width, height, sections }, null, 2))
    for (let index = 0; index < sections.length; index++) {
      const section = sections[index]
      const y = Math.max(0, section.top + section.height * .5 - height * .5)
      await send('Runtime.evaluate', { expression: `window.scrollTo(0,${y}); document.documentElement.scrollTop=${y}; true` })
      await delay(450)
      const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 88, fromSurface: true, captureBeyondViewport: false })
      await writeFile(`${output}/${String(index + 1).padStart(2, '0')}-middle.jpeg`, Buffer.from(shot.data, 'base64'))
    }
  }
}

if (targets.some(([target]) => target === 'after')) {
  const output = `${root}warm-reveal`
  await mkdir(output, { recursive: true })
  const screenshot = async name => {
    const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 92, fromSurface: true, captureBeyondViewport: false })
    await writeFile(`${output}/${name}.jpeg`, Buffer.from(shot.data, 'base64'))
  }
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false, screenWidth: 1440, screenHeight: 900 })
  await send('Page.navigate', { url: 'http://127.0.0.1:5174/?pointer=1' })
  await delay(5000)
  const about = await send('Runtime.evaluate', { expression: `(() => {const e=document.querySelector('.cvh-about .warm-reveal');const r=e.getBoundingClientRect();const top=r.top+scrollY;window.scrollTo(0,top+r.height/2-innerHeight/2);return true})()` })
  void about
  await delay(900)
  const frame = await send('Runtime.evaluate', { expression: `(() => {const r=document.querySelector('.cvh-about .warm-reveal').getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height}})()`, returnByValue: true })
  const box = frame.result.value
  await screenshot('pointer-before')
  for (let i = 0; i <= 14; i++) {
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: box.x + 20 + (box.w - 40) * i / 14, y: box.y + box.h * (.38 + .22 * Math.sin(i * .65)), button: 'none', pointerType: 'mouse' })
    await delay(35)
  }
  await delay(180)
  await screenshot('pointer-during')
  await delay(2600)
  await screenshot('pointer-settled')

  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true, screenWidth: 390, screenHeight: 844 })
  await send('Page.navigate', { url: 'http://127.0.0.1:5174/' })
  await delay(5000)
  const mobileFrame = await send('Runtime.evaluate', { expression: `(() => {const e=document.querySelector('.cvh-about .warm-reveal');const r=e.getBoundingClientRect();return {top:r.top+scrollY,height:r.height}})()`, returnByValue: true })
  const mobileBox = mobileFrame.result.value
  for (const [name, offset] of [['touch-before', -0.45], ['touch-center', 0], ['touch-after', 0.45]]) {
    const y = mobileBox.top + mobileBox.height / 2 - 844 / 2 + offset * 844
    await send('Runtime.evaluate', { expression: `window.scrollTo(0,${y});document.documentElement.scrollTop=${y}` })
    await delay(900)
    await screenshot(name)
  }
}

socket.close()
chrome.kill('SIGTERM')
