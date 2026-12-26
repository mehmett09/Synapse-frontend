// Particle Drift — Originkit
import { useEffect, useRef } from 'react'

const MAX_DPR = 2
const MAX_LINES = 8000
const EDGE = 20 // px a particle must clear before it re-enters on the far side
const CORNERS = [[0,-1], [1,-1], [1,1], [0,-1], [1,1], [0,1]]
const background = '#000000'
const baseColor = '#FFFFFF'
const accentColor = '#FFFFFF'
const dotSize = 2, linkThickness = 0.6, hover = 50

const LINE_VERT = `
precision highp float;
attribute vec2 a_p0, a_p1, a_corner;
attribute vec3 a_shade;
uniform vec2 uSize;
varying float v_alpha, v_mix, v_off, v_half;
void main(){
  vec2 d = a_p1 - a_p0;
  float len = max(length(d), 1e-5);
  vec2 nrm = vec2(-d.y, d.x) / len;
  float half_ = max(a_shade.z * 0.5, 0.35);
  float ext = half_ + 0.75;
  vec2 p = mix(a_p0, a_p1, a_corner.x);
  p += nrm * a_corner.y * ext;
  v_alpha = a_shade.x;
  v_mix = a_shade.y;
  v_off = a_corner.y * ext;
  v_half = half_;
  gl_Position = vec4(p.x / uSize.x * 2.0 - 1.0, 1.0 - p.y / uSize.y * 2.0, 0.0, 1.0);
}`

const LINE_FRAG = `
precision mediump float;
uniform vec3 uBase, uAccent;
varying float v_alpha, v_mix, v_off, v_half;
void main(){
  float cov = clamp((v_half - abs(v_off)) / 0.75 + 0.5, 0.0, 1.0);
  float a = v_alpha * cov;
  vec3 col = mix(uBase, uAccent, v_mix);
  gl_FragColor = vec4(col * a, a);
}`

const DOT_VERT = `
precision highp float;
attribute vec2 a_pos;
attribute float a_lit;
uniform vec2 uSize;
uniform float uDpr, uDot;
varying float v_lit;
void main(){
  gl_PointSize = max(1.0, uDot * uDpr);
  v_lit = a_lit;
  gl_Position = vec4(a_pos.x / uSize.x * 2.0 - 1.0, 1.0 - a_pos.y / uSize.y * 2.0, 0.0, 1.0);
}`

const DOT_FRAG = `
precision mediump float;
uniform vec3 uBase, uAccent;
uniform float uRestAlpha;
varying float v_lit;
void main(){
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float disc = 1.0 - smoothstep(0.72, 1.0, d);
  vec3 col = mix(uBase, uAccent, v_lit);
  float a = disc * mix(uRestAlpha, 1.0, v_lit);
  if (a <= 0.004) discard;
  gl_FragColor = vec4(col * a, a);
}`

function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a += 0x6d2b79f5
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function rgb(hex: string) {
  return [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
}

// Each pass owns one interleaved vertex buffer.
function createPass(gl: WebGLRenderingContext, vertex: string, fragment: string,
  layout: Record<string, number>, capacity: number) {
  const program = gl.createProgram()
  if (!program) return
  for (const [type, src] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)
    if (!shader) {
      gl.deleteProgram(program)
      return
    }
    gl.shaderSource(shader, src)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader) // released when the program is deleted
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return
  }
  const buffer = gl.createBuffer()
  if (!buffer) {
    gl.deleteProgram(program)
    return
  }
  let stride = 0
  const attributes = Object.entries(layout).map(([name, size]) => {
    const offset = stride
    stride += size
    return { index: gl.getAttribLocation(program, name), size, offset }
  })
  const data = new Float32Array(capacity * stride)
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW)
  gl.useProgram(program)
  const uniform = (name: string) => gl.getUniformLocation(program, name)
  gl.uniform3fv(uniform('uBase'), rgb(baseColor))
  gl.uniform3fv(uniform('uAccent'), rgb(accentColor))
  const dimensions = uniform('uSize')
  const dpr = uniform('uDpr')
  if (dpr) {
    gl.uniform1f(uniform('uDot'), dotSize)
    gl.uniform1f(uniform('uRestAlpha'), 0.72)
  }
  return {
    data,
    draw(mode: number, count: number, w: number, h: number, ratio: number) {
      if (!count) return
      gl.useProgram(program)
      gl.uniform2f(dimensions, w, h)
      if (dpr) gl.uniform1f(dpr, ratio)
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, data.subarray(0, count * stride))
      for (const { index, size, offset } of attributes) {
        gl.enableVertexAttribArray(index)
        gl.vertexAttribPointer(index, size, gl.FLOAT, false, stride * 4, offset * 4)
      }
      gl.drawArrays(mode, 0, count)
      for (const { index } of attributes) gl.disableVertexAttribArray(index)
    },
    dispose() {
      gl.useProgram(null)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    },
  }
}

export default function ParticleDrift() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const hero = canvas?.parentElement
    if (!canvas || !hero) return
    const gl = canvas.getContext('webgl', { antialias: false, depth: false, premultipliedAlpha: true })
    if (!gl) return

    const lines = createPass(gl, LINE_VERT, LINE_FRAG,
      { a_p0: 2, a_p1: 2, a_corner: 2, a_shade: 3 }, MAX_LINES * 6)
    const dots = createPass(gl, DOT_VERT, DOT_FRAG, { a_pos: 2, a_lit: 1 }, 100)
    if (!lines || !dots) {
      lines?.dispose()
      dots?.dispose()
      return
    }
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

    const random = rng(20260824)
    const nodes = Array.from({ length: 100 }, () => ({
      x: random(), y: random(), speed: (random() * 0.4 + 0.1) * 60, // source: 0.1..0.5 px per frame
    }))
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let w = 1, h = 1, ratio = 1
    let visible = false, raf = 0, last = 0
    let px = -10000, py = -10000
    let count = 0
    const vertices = lines.data
    function pushLine(x0: number, y0: number, x1: number, y1: number, alpha: number, mix: number) {
      if (count >= MAX_LINES) return
      let k = count++ * 54
      for (const corner of CORNERS) {
        vertices[k++] = x0
        vertices[k++] = y0
        vertices[k++] = x1
        vertices[k++] = y1
        vertices[k++] = corner[0]
        vertices[k++] = corner[1]
        vertices[k++] = alpha
        vertices[k++] = mix
        vertices[k++] = linkThickness
      }
    }

    const render = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0
      last = now
      const mobile = w <= 760
      const density = mobile ? 50 : 100
      const speed = mobile ? 6 : 12
      const linkDistance = mobile ? 96 : 130
      count = 0
      for (let i = 0; i < density; i++) {
        const node = nodes[i]
        node.y += node.speed * dt * speed / 50
        if (node.y > h + EDGE) {
          node.y = -EDGE
          node.x = random() * w
        }
        const { x, y } = node
        const distance = Math.hypot(px - x, py - y)
        const lit = !motion.matches && distance < 180
        if (lit) pushLine(x, y, px, py, 0.5 * (1 - distance / 180) * hover / 100, 1)
        dots.data[i * 3] = x
        dots.data[i * 3 + 1] = y
        dots.data[i * 3 + 2] = Number(lit)

        for (let j = 0; j < i; j++) {
          const other = nodes[j]
          const dd = (x - other.x) ** 2 + (y - other.y) ** 2
          if (dd >= linkDistance ** 2) continue
          const alpha = 0.38 * (1 - Math.sqrt(dd) / linkDistance)
          pushLine(x, y, other.x, other.y, alpha, 0)
        }
      }
      gl.clear(gl.COLOR_BUFFER_BIT)
      lines.draw(gl.TRIANGLES, count * 6, w, h, ratio)
      dots.draw(gl.POINTS, density, w, h, ratio)
      if (!motion.matches) raf = requestAnimationFrame(render)
    }

    const sync = () => {
      cancelAnimationFrame(raf)
      last = 0
      if (!visible || document.hidden || !canvas.clientWidth || !canvas.clientHeight) return
      for (const node of nodes) {
        node.x *= canvas.clientWidth / w
        node.y *= canvas.clientHeight / h
      }
      w = canvas.clientWidth
      h = canvas.clientHeight
      ratio = Math.min(devicePixelRatio, MAX_DPR)
      canvas.width = Math.round(w * ratio)
      canvas.height = Math.round(h * ratio)
      gl.viewport(0, 0, canvas.width, canvas.height)
      render(performance.now())
    }
    const track = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      px = (event.clientX - rect.left) * w / rect.width
      py = (event.clientY - rect.top) * h / rect.height
    }
    const leave = () => { px = py = -10000 }
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    const resize = new ResizeObserver(sync)
    intersection.observe(hero)
    resize.observe(canvas)
    motion.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    hero.addEventListener('pointermove', track)
    hero.addEventListener('pointerenter', track)
    hero.addEventListener('pointerleave', leave)
    hero.addEventListener('pointercancel', leave)

    // Never loseContext(): StrictMode reuses the same context on remount.
    return () => {
      visible = false
      cancelAnimationFrame(raf)
      intersection.disconnect()
      resize.disconnect()
      motion.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
      hero.removeEventListener('pointermove', track)
      hero.removeEventListener('pointerenter', track)
      hero.removeEventListener('pointerleave', leave)
      hero.removeEventListener('pointercancel', leave)
      lines.dispose()
      dots.dispose()
    }
  }, [])
  return <canvas ref={ref} aria-hidden="true" style={{ background }} />
}
