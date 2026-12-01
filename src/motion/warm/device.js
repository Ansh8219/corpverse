import { shaders, vertex } from './shaders'
import { print } from '../../config/motion'

export function createDevice(canvas) {
  const gl = canvas.getContext('webgl2', {
    alpha: false, depth: false, stencil: false, antialias: false, powerPreference: 'low-power',
  })
  if (!gl) throw new Error('WebGL2 unavailable')
  const resources = new Map()
  function own(object, release) {
    if (!object) throw new Error('WebGL allocation failed')
    resources.set(object, release)
    return object
  }
  function free(object) {
    resources.get(object)?.call(gl, object)
    resources.delete(object)
  }
  function destroy() {
    for (const object of resources.keys()) free(object)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
  function compile(type, source) {
    const shader = own(gl.createShader(type), gl.deleteShader)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader))
    return shader
  }
  function program(vs, source) {
    const fs = compile(gl.FRAGMENT_SHADER, source)
    const id = own(gl.createProgram(), gl.deleteProgram)
    gl.attachShader(id, vs)
    gl.attachShader(id, fs)
    gl.linkProgram(id)
    if (!gl.getProgramParameter(id, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(id))
    free(fs)
    const uniforms = {}
    for (let i = 0; i < gl.getProgramParameter(id, gl.ACTIVE_UNIFORMS); i++) {
      const { name } = gl.getActiveUniform(id, i)
      uniforms[name] = gl.getUniformLocation(id, name)
    }
    return { id, uniforms }
  }
  function texture() {
    const id = own(gl.createTexture(), gl.deleteTexture)
    gl.bindTexture(gl.TEXTURE_2D, id)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    return id
  }
  const linearFloat = !!gl.getExtension('OES_texture_float_linear')
  function target(w, h, floating) {
    const tex = texture()
    if (floating && !linearFloat) {
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
    }
    gl.texImage2D(gl.TEXTURE_2D, 0, floating ? gl.RGBA16F : gl.RGBA8, w, h, 0,
      gl.RGBA, floating ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null)
    const fb = own(gl.createFramebuffer(), gl.deleteFramebuffer)
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0)
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error('Incomplete fluid target')
    gl.clearColor(0, 0, 0, 1)
    gl.clear(gl.COLOR_BUFFER_BIT)
    return { w, h, tex, fb }
  }
  function upload(image) {
    const tex = texture()
    try {
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
      gl.generateMipmap(gl.TEXTURE_2D)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
      return tex
    } catch (error) {
      free(tex)
      throw error
    }
  }

  try {
    const vs = compile(gl.VERTEX_SHADER, vertex)
    const programs = Object.fromEntries(Object.entries(shaders).map(([name, source]) => [name, program(vs, source)]))
    free(vs)
    const floating = !!gl.getExtension('EXT_color_buffer_float')
    const empty = target(1, 1, false)
    let flow, pressure, dye, divergence, buffers = [], iterations, stepUV
    gl.disable(gl.BLEND)
    gl.disable(gl.DEPTH_TEST)
    function resize(low) {
      for (const b of buffers) { free(b.fb); free(b.tex) }
      buffers = []
      const aspect = innerWidth / innerHeight
      function alloc(size, float) {
        const b = target(Math.round(size * Math.max(1, aspect)), Math.round(size * Math.max(1, 1 / aspect)), float)
        buffers.push(b)
        return b
      }
      const grid = low ? 48 : 72
      iterations = low ? 6 : 10
      flow = floating ? [alloc(grid, true), alloc(grid, true)] : null
      pressure = floating ? [alloc(grid, true), alloc(grid, true)] : null
      divergence = floating ? alloc(grid, true) : null
      stepUV = flow ? [1 / flow[0].w, 1 / flow[0].h] : [0, 0]
      // The visible mask only needs 8-bit intensity and remains filterable on
      // devices that expose float render targets without float interpolation.
      dye = [alloc(low ? 128 : 192, false), alloc(low ? 128 : 192, false)]
    }
    function draw(kind, dest, textures, variables, ints = {}) {
      const { id, uniforms } = programs[kind]
      gl.useProgram(id)
      gl.bindFramebuffer(gl.FRAMEBUFFER, dest?.fb ?? null)
      gl.viewport(0, 0, dest?.w ?? canvas.width, dest?.h ?? canvas.height)
      Object.entries(textures).forEach(([name, tex], unit) => {
        gl.activeTexture(gl.TEXTURE0 + unit)
        gl.bindTexture(gl.TEXTURE_2D, tex)
        gl.uniform1i(uniforms[name], unit)
      })
      for (const [name, v] of Object.entries(variables)) {
        if (typeof v === 'number') gl.uniform1f(uniforms[name], v)
        else if (v.length === 2) gl.uniform2fv(uniforms[name], v)
        else gl.uniform3fv(uniforms[name], v)
      }
      for (const [name, v] of Object.entries(ints)) gl.uniform1i(uniforms[name], v)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    function advance(dt, input) {
      const brush = { dt, stepUV, viewport: [innerWidth, innerHeight], radius: print.radius,
        pointer: input?.point ?? [0, 0], previous: input?.previous ?? [0, 0],
        delta: input?.delta ?? [0, 0], deposit: input?.amount ?? 0 }
      if (flow) {
        draw('transport', flow[1], { field: flow[0].tex, flow: flow[0].tex }, { ...brush, decay: 1.2 }, { velocityPass: 1 })
        flow.reverse()
        const project = (pass, dest, field) => draw('solve', dest, {
          field, flow: flow[0].tex, divergenceMap: pass === 1 ? divergence.tex : empty.tex,
        }, { stepUV }, { pass })
        project(0, divergence, flow[0].tex)
        for (let i = 0; i < iterations; i++) {
          project(1, pressure[1], pressure[0].tex)
          pressure.reverse()
        }
        project(2, flow[1], pressure[0].tex)
        flow.reverse()
      }
      draw('transport', dye[1], { field: dye[0].tex, flow: flow?.[0].tex ?? empty.tex },
        { ...brush, decay: 3 / print.fade }, { velocityPass: 0 })
      dye.reverse()
    }
    function present(item, rect, focus, trail, dpr) {
      const width = Math.min(4096, Math.max(1, Math.round(rect.width * dpr)))
      const height = Math.min(4096, Math.max(1, Math.round(rect.height * dpr)))
      if (canvas.width !== width) canvas.width = width
      if (canvas.height !== height) canvas.height = height
      const ratio = rect.width / rect.height / (item.image.naturalWidth / item.image.naturalHeight)
      draw('print', null, { field: item.tex, mask: trail ? dye[0].tex : empty.tex }, {
        crop: [Math.min(1, ratio), Math.min(1, 1 / ratio)], focal: [item.focal[0], 1 - item.focal[1]],
        origin: [rect.left, innerHeight - rect.bottom], extent: [rect.width, rect.height],
        viewport: [innerWidth, innerHeight], ink: print.ink, paper: print.paper, seed: item.seed, focus,
      })
      const output = item.ctx.canvas
      if (output.width !== width) output.width = width
      if (output.height !== height) output.height = height
      item.ctx.drawImage(canvas, 0, 0)
    }
    function sample(point) {
      const pixel = new Uint8Array(4)
      gl.bindFramebuffer(gl.FRAMEBUFFER, dye[0].fb)
      gl.readPixels(Math.floor(point[0] * dye[0].w), Math.floor(point[1] * dye[0].h), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel)
      return [...pixel]
    }
    return { advance, present, resize, upload, free, destroy, floating, sample }
  } catch (error) {
    destroy()
    throw error
  }
}
