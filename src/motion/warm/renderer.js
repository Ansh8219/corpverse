import { gsap } from '../runtime'
import { createDevice } from './device'
import { print } from '../../config/motion'

export function createWarmRenderer() {
  const surface = document.createElement('canvas')
  let device
  try {
    device = createDevice(surface)
    device.resize(innerWidth < 800)
  } catch (error) {
    console.info('[WarmReveal] static fallback', error.message)
    return null
  }

  const items = new Set()
  const forcedPointer = import.meta.env.DEV && new URLSearchParams(location.search).has('pointer')
  const hoverless = !forcedPointer && matchMedia('(hover: none)').matches
  let frame = 0
  let last = 0
  let energy = 0
  let pointer = null
  let previous = null
  let lost = false

  function request() {
    if (!frame && !lost) frame = requestAnimationFrame(render)
  }

  function render(now) {
    frame = 0
    const dt = Math.min(.1, Math.max(1 / 240, (now - (last || now)) / 1000))
    last = now
    let changing = false
    let input

    if (pointer && previous) {
      const dx = pointer[0] - previous[0]
      const dy = pointer[1] - previous[1]
      const speed = Math.min(1, Math.hypot(dx * innerWidth, dy * innerHeight) / 36)
      if (speed > .01) {
        input = {
          point: pointer,
          previous,
          delta: [dx * print.push, dy * print.push],
          amount: .18 + .34 * speed,
        }
        energy = Math.min(1, energy + input.amount)
      }
      previous = pointer
    }

    if (energy > print.cutoff || input) {
      device.advance(dt, input)
      energy *= Math.exp(-(3 / print.fade) * dt)
      changing = true
    }

    for (const item of items) {
      if (!item.visible || !item.tex) continue
      const rect = item.canvas.getBoundingClientRect()
      if (hoverless) {
        const distance = Math.abs(rect.top + rect.height / 2 - innerHeight / 2) / innerHeight
        const value = Math.max(0, Math.min(1, (distance - .12) / .26))
        const target = 1 - value * value * (3 - 2 * value)
        const next = item.focus + (target - item.focus) * (1 - Math.exp(-dt / print.damping))
        changing ||= Math.abs(next - item.focus) > .0005
        item.focus = next
      }
      device.present(item, rect, item.focus, energy > print.cutoff, item.dpr)
      if (!item.shown) {
        item.shown = true
        gsap.to(item.canvas, { opacity: 1, duration: .6, ease: 'sine.inOut' })
      }
    }
    if (changing) request()
    else last = 0
  }

  function onPointer(event) {
    if (hoverless || event.pointerType === 'touch') return
    const owner = [...items].find(item => {
      if (!item.visible || !item.tex) return false
      const rect = item.canvas.getBoundingClientRect()
      return event.clientX > rect.left - 38 && event.clientX < rect.right + 38 &&
        event.clientY > rect.top - 38 && event.clientY < rect.bottom + 38
    })
    if (!owner) {
      pointer = previous = null
      return
    }
    const next = [event.clientX / innerWidth, 1 - event.clientY / innerHeight]
    if (!pointer) previous = next
    pointer = next
    request()
  }

  function onScroll() {
    request()
  }

  function onResize() {
    device.resize(innerWidth < 800)
    request()
  }

  function onVisibilityChange() {
    if (document.hidden) {
      cancelAnimationFrame(frame)
      frame = 0
      last = 0
      pointer = previous = null
    } else {
      request()
    }
  }

  surface.addEventListener('webglcontextlost', event => {
    event.preventDefault()
    lost = true
    cancelAnimationFrame(frame)
    frame = 0
    for (const item of items) item.canvas.hidden = true
  })
  addEventListener('pointermove', onPointer, { passive: true })
  addEventListener('scroll', onScroll, { passive: true })
  addEventListener('resize', onResize, { passive: true })
  document.addEventListener('visibilitychange', onVisibilityChange)

  return {
    add(canvas, image, focal) {
      const item = {
        canvas,
        image,
        focal,
        ctx: canvas.getContext('2d', { alpha: false }),
        dpr: Math.min(devicePixelRatio || 1, innerWidth < 800 ? 1.25 : 1.5),
        focus: 0,
        seed: Math.random() * 500,
        shown: false,
        visible: false,
        loading: false,
        removed: false,
        tex: null,
      }
      const visibility = new IntersectionObserver(([entry]) => {
        item.visible = entry.isIntersecting
        if (item.visible) request()
      }, { rootMargin: '30% 0px' })
      visibility.observe(canvas)

      async function load() {
        if (item.tex || item.loading) return
        item.loading = true
        try {
          if (!image.complete) await image.decode()
          if (item.removed) return
          item.tex = device.upload(image)
          request()
        } catch (error) {
          console.info('[WarmReveal] image fallback', error.message)
        } finally {
          item.loading = false
        }
      }
      const residency = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) load()
        else if (item.tex) {
          device.free(item.tex)
          item.tex = null
        }
      }, { rootMargin: '120% 0px' })
      residency.observe(canvas)
      items.add(item)

      return () => {
        item.removed = true
        visibility.disconnect()
        residency.disconnect()
        items.delete(item)
        if (item.tex) device.free(item.tex)
        gsap.killTweensOf(canvas)
        if (!items.size) {
          removeEventListener('pointermove', onPointer)
          removeEventListener('scroll', onScroll)
          removeEventListener('resize', onResize)
          document.removeEventListener('visibilitychange', onVisibilityChange)
          cancelAnimationFrame(frame)
          device.destroy()
        }
      }
    },
    get diagnostics() {
      return { items: items.size, running: !!frame, floatingPoint: device.floating, hoverless, lost, energy, pointer,
        dye: pointer ? device.sample(pointer) : null }
    },
  }
}
