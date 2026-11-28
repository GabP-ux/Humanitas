// Correnti 3D: le tre discipline sono tre filamenti luminosi che attraversano il tempo (da sinistra a destra),
// avvolti a spirale come i bracci di una galassia. Ogni scheda è una stella vicino alla sua disciplina,
// all'altezza della data in cui l'idea è nata. Le linee d'oro sono i ponti tra discipline diverse.
import { useEffect, useMemo, useRef } from 'preact/hooks'
import { cards, areaById, index, plain } from '../data'
import { state } from '../store'

const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const DMIN = 380, DMAX = 3000, XMIN = -960, XMAX = 1120
const R = 170, TWIST = 0.0024

// anno → posizione lungo il tempo (scala a tratti: la preistoria è compressa, il Novecento è ampio)
export const yearX = (y) => {
  if (y < -1000) return -700 - 200 * (Math.log10(-y) - 3) / (Math.log10(7e6) - 3)
  if (y < 1800) return -700 + (y + 1000) / 2800 * 500
  return -200 + (y - 1800) / 230 * 1100
}
const TICKS = [[-300000, 'preistoria', 0], [-10000, '10 000 a.C.', 1], [-400, '400 a.C.', 0], [500, '500', 1], [1600, '1600', 1], [1800, '1800', 0], [1850, '1850', 1], [1900, '1900', 0], [1925, '1925', 1], [1950, '1950', 0], [1975, '1975', 1], [2000, '2000', 0], [2025, 'oggi', 1]]
const AREAS = ['psicologia', 'antropologia', 'filosofia']
const linePt = (k, x) => { const a = k * 2 * Math.PI / 3 + x * TWIST; return { x, y: R * Math.cos(a), z: R * Math.sin(a) } }
const hash = (s) => { let h = 2166136261; for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return (h >>> 0) / 4294967296 }

const sprites = {}
function glow (color) {
  if (sprites[color]) return sprites[color]
  const c = document.createElement('canvas'); c.width = c.height = 64
  const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  r.addColorStop(0, color); r.addColorStop(0.25, color + 'AA'); r.addColorStop(1, color + '00')
  g.fillStyle = r; g.fillRect(0, 0, 64, 64)
  return (sprites[color] = c)
}

export function MapLines3D ({ selected, onSelect }) {
  const data = useMemo(() => {
    const pos = {}, color = {}, nb = {}, label = {}
    const list = cards.value.filter(c => c.year != null)
    for (const c of list) {
      const k = Math.max(0, AREAS.indexOf(c.area))
      const x = yearX(c.year) + (hash(c.id + 'x') - 0.5) * 30
      const base = linePt(k, x)
      const a = hash(c.id + 'a') * Math.PI * 2, rr = 22 + hash(c.id + 'r') * 46
      pos[c.id] = { x: base.x, y: base.y + rr * Math.cos(a), z: base.z + rr * Math.sin(a) }
      color[c.id] = areaById.value[c.area]?.color || '#E0B45C'
      label[c.id] = c.name.replace(/ \(.*\)/, '')
    }
    const edges = [], seen = new Set()
    for (const c of list) for (const r of c.related) {
      if (!pos[r]) continue
      const key = [c.id, r].sort().join('|'); if (seen.has(key)) continue; seen.add(key)
      const other = list.find(o => o.id === r)
      edges.push({ a: c.id, b: r, cross: other.area !== c.area });
      (nb[c.id] = nb[c.id] || new Set()).add(r); (nb[r] = nb[r] || new Set()).add(c.id)
    }
    const lines = AREAS.map((id, k) => ({ id, color: areaById.value[id]?.color || '#E0B45C', name: areaById.value[id]?.name || id, pts: Array.from({ length: 181 }, (_, j) => linePt(k, -950 + j * 10.5)) }))
    return { list, pos, color, nb, label, edges, lines }
  }, [cards.value.length])

  const cv = useRef(); const sel = useRef(selected)
  // camera: guarda la linea di fianco. x = punto del tempo al centro, roll = rotazione del fascio attorno al suo asse
  const cam = useRef({ x: 80, roll: 0.5, dist: 2400, goal: { x: 80, roll: 0.5, dist: 2000 } })
  const io = useRef({ ptr: new Map(), moved: false, vx: 0, vr: 0, pinch: null, start: null, F: 400 })
  const proj = useRef([])
  const stars = useMemo(() => Array.from({ length: 160 }, (_, i) => ({ u: (Math.sin(i * 91.7) * 43758.5) % 1, v: (Math.sin(i * 47.3) * 12543.1) % 1, s: 0.4 + ((i * 37) % 10) / 10, p: i })), [])

  useEffect(() => {
    sel.current = selected
    const p = data.pos[selected]; if (!p) return
    const c = cam.current
    // porta la stella al centro e ruota il fascio perché stia sul lato rivolto verso di te
    const phi = Math.atan2(p.z, p.y), want = Math.PI / 2 - 0.3
    let r = want - phi; r += Math.round((c.roll - r) / (2 * Math.PI)) * 2 * Math.PI
    io.current.vx = 0; io.current.vr = 0
    c.goal = { x: p.x, roll: r, dist: Math.min(c.goal.dist, 1100) }
  }, [selected, data])

  useEffect(() => {
    const el = cv.current; const ctx = el.getContext('2d'); let raf, last = performance.now(), W = 0, H = 0, dpr = 1
    const resize = () => { dpr = Math.min(2, devicePixelRatio || 1); W = el.clientWidth; H = el.clientHeight; el.width = W * dpr; el.height = H * dpr }
    resize(); const ro = new ResizeObserver(resize); ro.observe(el)
    const frame = (t) => {
      const dt = Math.min(50, t - last); last = t
      const c = cam.current, s = io.current
      if (!s.ptr.size && (Math.abs(s.vx) > 0.01 || Math.abs(s.vr) > 0.00005)) {
        const f = Math.pow(reduced ? 0.6 : 0.93, dt / 16.7); s.vx *= f; s.vr *= f
        c.goal.x = clamp(c.goal.x + s.vx * dt / 16.7, XMIN, XMAX); c.goal.roll += s.vr * dt / 16.7
        c.x = c.goal.x; c.roll = c.goal.roll
      }
      const e = 1 - Math.pow(0.88, dt / 16.7)
      c.x += (c.goal.x - c.x) * e; c.roll += (c.goal.roll - c.roll) * e; c.dist += (c.goal.dist - c.dist) * e
      draw(ctx, W, H, dpr, t)
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(raf); ro.disconnect() }
  }, [data])

  function draw (ctx, W, H, dpr, t) {
    const c = cam.current, S = sel.current
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H)
    const cr = Math.cos(c.roll), sr = Math.sin(c.roll)
    const F = Math.min(W, H) * 1.15, ox = W / 2, oy = H * 0.46
    io.current.F = F
    const P = (p) => {
      const x = p.x - c.x, y = p.y * cr - p.z * sr, z = p.y * sr + p.z * cr
      const d = c.dist - z; if (d < 60) return null
      const f = F / d; return { x: ox + x * f, y: oy + y * f, f, d }
    }
    for (const st of stars) {
      const x = ((Math.abs(st.u) * W - c.x * 0.15) % W + W) % W, y = ((Math.abs(st.v) * H + c.roll * 50) % H + H) % H
      ctx.globalAlpha = 0.25 + 0.2 * Math.sin(t / 900 + st.p); ctx.fillStyle = '#E8D9B8'; ctx.fillRect(x, y, st.s, st.s)
    }
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'
    // asse del tempo
    ctx.font = '500 11px Literata, Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    let lastX = -1e9
    for (const [y, l, minor] of TICKS) {
      const q = P({ x: yearX(y), y: 0, z: 0 }); if (!q || q.x < -40 || q.x > W + 40) continue
      if (minor && c.dist > 1500) continue
      if (q.x - lastX < 58) continue; lastX = q.x
      ctx.globalAlpha = minor ? 0.1 : 0.18; ctx.strokeStyle = '#E8D9B8'; ctx.lineWidth = 1
      const top = oy - (R + 80) * q.f, bot = oy + (R + 80) * q.f
      ctx.setLineDash([2, 6]); ctx.beginPath(); ctx.moveTo(q.x, top); ctx.lineTo(q.x, bot); ctx.stroke(); ctx.setLineDash([])
      ctx.globalAlpha = minor ? 0.5 : 0.75; ctx.fillStyle = '#E8D9B8'; ctx.fillText(l, q.x, Math.min(H - 52, bot + 12))
    }
    // i tre filamenti
    for (const L of data.lines) {
      const pts = L.pts.map(P)
      for (const [w, al] of [[10, 0.07], [4, 0.18], [1.6, 0.85]]) {
        ctx.globalAlpha = al; ctx.strokeStyle = L.color; ctx.lineWidth = w; ctx.beginPath(); let on = false
        for (const q of pts) { if (!q) { on = false; continue } on ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); on = true }
        ctx.stroke()
      }
      const q = pts[0]; if (q && q.x > 70) { ctx.globalAlpha = 0.95; ctx.fillStyle = L.color; ctx.font = '600 13px Literata, Georgia, serif'; ctx.textAlign = 'right'; ctx.fillText(L.name, q.x - 8, q.y) }
    }
    const pr = {}; for (const n of data.list) pr[n.id] = P(data.pos[n.id])
    // ponti: oro tra discipline diverse, tenui dentro la stessa disciplina
    for (const ed of data.edges) {
      const a = pr[ed.a], b = pr[ed.b]; if (!a || !b) continue
      const on = ed.a === S || ed.b === S
      if (!ed.cross && !on) continue
      ctx.strokeStyle = ed.cross ? '#E0B45C' : '#B8A88C'
      ctx.globalAlpha = on ? 0.95 : 0.13; ctx.lineWidth = on ? 1.8 : 0.8
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 - Math.min(60, Math.hypot(a.x - b.x, a.y - b.y) * 0.18)
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo(mx, my, b.x, b.y); ctx.stroke()
    }
    const order = data.list.filter(n => pr[n.id]).sort((m, n) => pr[n.id].d - pr[m.id].d)
    const out = []
    for (const n of order) {
      const q = pr[n.id], seen = !!state.value.learned?.[n.id], col = data.color[n.id]
      const fade = clamp(1.5 - q.d / (c.dist * 1.25), 0.25, 1)
      const r = clamp(4.2 * q.f * 1.6, 1.6, 9)
      ctx.globalAlpha = fade * (seen ? 1 : 0.6)
      const sz = r * 5; ctx.drawImage(glow(col), q.x - sz / 2, q.y - sz / 2, sz, sz)
      ctx.globalAlpha = fade
      ctx.beginPath(); ctx.arc(q.x, q.y, r * 0.55, 0, 7)
      if (seen) { ctx.fillStyle = '#FFF6E0'; ctx.fill() } else { ctx.strokeStyle = col; ctx.lineWidth = 1.2; ctx.stroke() }
      if (n.id === S) { ctx.globalAlpha = 0.5 + 0.4 * Math.sin(t / 300); ctx.strokeStyle = '#E0B45C'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(q.x, q.y, r + 6, 0, 7); ctx.stroke() }
      out.push({ id: n.id, x: q.x, y: q.y, r, d: q.d })
    }
    proj.current = out
    const near = data.nb[S] || new Set()
    const want = []
    if (pr[S]) want.push([S, 0])
    near.forEach(id => pr[id] && want.push([id, 1]))
    if (c.dist < 1200) order.slice().reverse().forEach(n => { if (n.id !== S && !near.has(n.id)) want.push([n.id, 2]) })
    const boxes = []
    for (const [id, pri] of want) {
      const q = pr[id]; const lab = data.label[id]
      const fade = pri < 2 ? 1 : clamp(1.6 - q.d / (c.dist * 0.9), 0, 0.8); if (fade < 0.15) continue
      ctx.font = (pri === 0 ? '600 12px ' : '500 11px ') + 'Literata, Georgia, serif'
      const w = ctx.measureText(lab).width + 14, h = 20, x = q.x - w / 2, y = q.y + 10
      if (boxes.some(b => x < b.x + b.w && x + w > b.x && y < b.y + b.h && y + h > b.y)) continue
      boxes.push({ x, y, w, h })
      ctx.globalAlpha = fade * 0.85; ctx.fillStyle = id === S ? '#2A2116' : 'rgba(20,15,10,.8)'
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, 10) : ctx.rect(x, y, w, h); ctx.fill()
      if (id === S) { ctx.strokeStyle = '#E0B45C'; ctx.lineWidth = 1; ctx.stroke() }
      ctx.globalAlpha = fade; ctx.fillStyle = '#E6D8BC'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      ctx.fillText(lab, q.x, y + h / 2 + 0.5)
    }
    ctx.globalAlpha = 1
  }

  // gesti: un dito ruota, due dita avvicinano/allontanano, tocco seleziona
  const local = (e) => { const r = cv.current.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top } }
  const onDown = (e) => {
    const s = io.current; s.ptr.set(e.pointerId, local(e)); s.vx = 0; s.vr = 0
    if (s.ptr.size === 1) { s.moved = false; s.start = local(e); s.t = performance.now() }
    if (s.ptr.size === 2) { const [a, b] = [...s.ptr.values()]; s.pinch = { d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, g0: cam.current.goal.dist }; s.moved = true }
  }
  const onMove = (e) => {
    const s = io.current; if (!s.ptr.has(e.pointerId)) return
    const prev = s.ptr.get(e.pointerId), p = local(e); s.ptr.set(e.pointerId, p)
    const c = cam.current
    if (s.ptr.size === 1 && !s.pinch) {
      if (!s.moved && Math.hypot(p.x - s.start.x, p.y - s.start.y) > 7) { s.moved = true; cv.current.setPointerCapture?.(e.pointerId) }
      if (!s.moved) return
      // orizzontale: scorre nel tempo · verticale: ruota il fascio attorno al suo asse
      const dx = -(p.x - prev.x) * c.dist / s.F, dr = (p.y - prev.y) * 0.008
      c.goal.x = clamp(c.goal.x + dx, XMIN, XMAX); c.x = c.goal.x
      c.goal.roll += dr; c.roll = c.goal.roll
      s.vx = s.vx * 0.5 + dx * 0.5; s.vr = s.vr * 0.5 + dr * 0.5
    } else if (s.ptr.size >= 2 && s.pinch) {
      const [a, b] = [...s.ptr.values()]
      c.goal.dist = clamp(s.pinch.g0 * s.pinch.d0 / (Math.hypot(a.x - b.x, a.y - b.y) || 1), DMIN, DMAX); c.dist = c.goal.dist
    }
  }
  const onUp = (e) => {
    const s = io.current; if (!s.ptr.has(e.pointerId)) return
    const p = local(e); s.ptr.delete(e.pointerId)
    if (s.ptr.size < 2) s.pinch = null
    if (s.ptr.size === 1) { s.start = [...s.ptr.values()][0] }
    if (s.ptr.size === 0 && !s.moved) {
      // tocco: la stella più vicina al dito (entro 26 px), preferendo quelle davanti
      let best = null, bd = 26
      for (const q of proj.current) { const d = Math.hypot(q.x - p.x, q.y - p.y) - q.r * 0.5; if (d < bd - 3 || (best && d < bd + 3 && q.d < best.d)) { best = q; bd = Math.min(bd, d) } }
      if (best) onSelect(best.id)
    }
  }
  const onWheel = (e) => {
    e.preventDefault(); const c = cam.current
    if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) c.goal.x = clamp(c.goal.x + (e.deltaX || e.deltaY) * c.dist / io.current.F, XMIN, XMAX)
    else c.goal.dist = clamp(c.goal.dist * Math.exp(e.deltaY * 0.0012), DMIN, DMAX)
  }
  const zoomBtn = (f) => { const c = cam.current; c.goal.dist = clamp(c.goal.dist / f, DMIN, DMAX) }
  const step = (k) => { const c = cam.current; io.current.vx = 0; c.goal.x = clamp(c.goal.x + k * c.dist * 0.35, XMIN, XMAX) }
  const turn = (k) => { const c = cam.current; io.current.vr = 0; c.goal.roll += k * Math.PI / 3 }
  const overview = () => { const c = cam.current; io.current.vx = 0; io.current.vr = 0; c.goal = { x: 80, roll: 0.5, dist: 2000 } }
  const onKey = (e) => {
    const m = { ArrowLeft: () => step(-1), ArrowRight: () => step(1), ArrowUp: () => turn(-1), ArrowDown: () => turn(1), '+': () => zoomBtn(1.35), '-': () => zoomBtn(0.74) }[e.key]
    if (m) { e.preventDefault(); m() }
  }

  return (
    <div class="map-wrap map3d">
      <canvas ref={cv} tabIndex={0} onKeyDown={onKey} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} onWheel={onWheel}
        role="img" aria-label="Correnti 3D: tre filamenti, uno per disciplina, attraversano il tempo da sinistra a destra. Le stelle sono le schede, le linee d'oro i collegamenti tra discipline diverse. Trascina in orizzontale per scorrere nel tempo, in verticale per ruotare il fascio. Frecce della tastiera: sinistra e destra scorrono, su e giù ruotano. Tocca una stella per selezionarla." />
      <div class="map-hint" style="color:#E6D8BC"><span>TRASCINA IN ORIZZONTALE PER SCORRERE NEL TEMPO, IN VERTICALE PER RUOTARE</span>
        <span style="display:flex;gap:10px;flex-wrap:wrap">{(index.value?.areas || []).map(a => <span key={a.id} style="display:flex;align-items:center;gap:4px"><i style={{ width: '14px', height: '3px', background: a.color, display: 'inline-block' }} />{a.name}</span>)}</span>
        <span style="display:flex;align-items:center;gap:4px"><i style="width:14px;height:2px;background:#E0B45C;display:inline-block" />ponte tra discipline</span></div>
      <div class="zoom">
        <button aria-label="Avvicina" onClick={() => zoomBtn(1.35)}>+</button>
        <button aria-label="Allontana" onClick={() => zoomBtn(0.74)}>−</button>
        <button aria-label="Indietro nel tempo" onClick={() => step(-1)}>‹</button>
        <button aria-label="Avanti nel tempo" onClick={() => step(1)}>›</button>
        <button aria-label="Ruota il fascio" onClick={() => turn(1)}>⟳</button>
        <button aria-label="Vista d'insieme" onClick={overview}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg></button>
      </div>
    </div>
  )
}
