// Kit per disegnare gli schemi di Humanitas (regole in docs/skill-humanitas-schemi.md).
// Stile "incisione": tratto d'inchiostro, campiture color carta, pochi colori di rubrica con un significato fisso.
// I colori sono variabili CSS: lo stesso schema si adatta da solo a "pergamena" e "lume di candela".
import { useEffect, useState } from 'preact/hooks'
import { prefs } from '../settings'
import './kit.css'

export const K = {
  ink: 'var(--text)', ink2: 'var(--text-2)', muted: 'var(--muted)', paper: 'var(--paper)', fill: 'var(--surface-2)', line: 'var(--line)',
  S: 'var(--d-stim)',     // stimolo, antecedente, ciò che arriva dall'ambiente
  R: 'var(--d-resp)',     // risposta, comportamento, azione
  plus: 'var(--d-plus)',  // rinforzo, conseguenza che fa aumentare il comportamento
  minus: 'var(--d-minus)',// punizione, conseguenza che fa diminuire il comportamento
  priv: 'var(--d-priv)',  // ciò che è privato / interno: pensiero, mente, significato
  gold: 'var(--gold)'
}
export const T = { fontFamily: 'Literata, Georgia, serif' }
export const TD = { fontFamily: "'IM Fell English', Georgia, serif" }

const motion = () => prefs.value.motion

export const Svg = ({ w = 336, h = 190, label, children }) =>
  <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label}>{children}</svg>

export const Lbl = ({ x, y, c = K.ink2, s = 12, a = 'middle', it, b, d, children, ...r }) =>
  <text x={x} y={y} fill={c} style={d ? TD : T} font-size={s} text-anchor={a} font-style={it ? 'italic' : undefined} font-weight={b ? 600 : undefined} {...r}>{children}</text>

// Freccia dritta; anim = tratteggio che scorre nel verso della freccia (un "passaggio" che avviene)
export function Arrow ({ x1, y1, x2, y2, c = K.ink, w = 1.8, head = 7, anim, dash, op = 1 }) {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const p = (s) => `${(x2 - head * Math.cos(a + s)).toFixed(1)} ${(y2 - head * Math.sin(a + s)).toFixed(1)}`
  return <g opacity={op}>
    <path d={`M${x1} ${y1} L${x2 - Math.cos(a) * 2} ${y2 - Math.sin(a) * 2}`} stroke={c} stroke-width={w} fill="none" class={anim ? 'k-flow' : undefined} stroke-dasharray={dash} />
    <path d={`M${p(-0.42)} L${x2} ${y2} L${p(0.42)}`} fill="none" stroke={c} stroke-width={w} stroke-linejoin="round" stroke-linecap="round" />
  </g>
}
// Freccia curva (quadratica): da (x1,y1) a (x2,y2) passando vicino a (cx,cy)
export function ArrowQ ({ x1, y1, cx, cy, x2, y2, c = K.ink, w = 1.8, head = 7, anim, dash, op = 1 }) {
  const a = Math.atan2(y2 - cy, x2 - cx)
  const p = (s) => `${(x2 - head * Math.cos(a + s)).toFixed(1)} ${(y2 - head * Math.sin(a + s)).toFixed(1)}`
  return <g opacity={op}>
    <path d={`M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`} stroke={c} stroke-width={w} fill="none" class={anim ? 'k-flow' : undefined} stroke-dasharray={dash} />
    <path d={`M${p(-0.42)} L${x2} ${y2} L${p(0.42)}`} fill="none" stroke={c} stroke-width={w} stroke-linejoin="round" stroke-linecap="round" />
  </g>
}

// Cartiglio: riquadro a doppio filetto con titolo e sottotitolo
export const Box = ({ x, y, w, h, c = K.ink, fill = K.paper, label, sub, s = 12.5, op = 1, dash, children }) => (
  <g opacity={op} class="k-ease">
    <rect x={x} y={y} width={w} height={h} rx="4" fill={fill} stroke={c} stroke-width="1.6" stroke-dasharray={dash} />
    <rect x={x + 3} y={y + 3} width={w - 6} height={h - 6} rx="2" fill="none" stroke={c} stroke-width=".6" opacity=".6" stroke-dasharray={dash} />
    {label && <Lbl x={x + w / 2} y={y + h / 2 + (sub ? -2 : 4.5)} c={c} s={s} b>{label}</Lbl>}
    {sub && <Lbl x={x + w / 2} y={y + h / 2 + 13} c={K.ink2} s={10.5} it>{sub}</Lbl>}
    {children}
  </g>
)

// Fumetto (parola detta) con coda verso (tx,ty)
export const Bubble = ({ x, y, w, h = 26, tx, ty, text, c = K.R, dash, op = 1, s = 12 }) => (
  <g opacity={op} class="k-ease">
    <path d={`M${x + 6} ${y} H${x + w - 6} Q${x + w} ${y} ${x + w} ${y + 6} V${y + h - 6} Q${x + w} ${y + h} ${x + w - 6} ${y + h} H${Math.min(x + w - 10, Math.max(x + 18, tx + 8))} L${tx} ${ty} L${Math.min(x + w - 16, Math.max(x + 10, tx - 2))} ${y + h} H${x + 6} Q${x} ${y + h} ${x} ${y + h - 6} V${y + 6} Q${x} ${y} ${x + 6} ${y}z`}
      fill={K.paper} stroke={c} stroke-width="1.5" stroke-dasharray={dash} />
    <Lbl x={x + w / 2} y={y + h / 2 + 4.5} c={c} s={s} it>{text}</Lbl>
  </g>
)

// Persona di profilo rivolta a destra (testa + spalle). mouth: bocca aperta
export const Person = ({ x, y, s = 1, mouth, c = K.ink, fill = K.fill, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-22 44 C-22 26 -12 20 0 20 C12 20 22 26 22 44 Z" fill={fill} stroke={c} stroke-width="1.5" />
    <path d="M-2 20 L-2 13 M4 20 L4 14" stroke={c} stroke-width="1.5" />
    <path d="M-12 -10 C-12 -24 0 -30 9 -24 C15 -20 16 -14 15 -9 L19 -2 L15 0 C16 3 15 6 13 7 C12 11 8 13 3 13 C-6 13 -12 6 -12 -10 Z" fill={fill} stroke={c} stroke-width="1.5" stroke-linejoin="round" />
    {mouth ? <path d="M11.5 4.5 L15.5 3.5 L14 6.5 Z" fill={c} /> : <path d="M12 4.6 L15.4 4" stroke={c} stroke-width="1.2" />}
    <circle cx="9" cy="-11" r="1.3" fill={c} />
  </g>
)

// Cane di profilo rivolto a destra (testa e collo); drool: gocce di saliva (0..1)
export const Dog = ({ x, y, s = 1, drool = 0, c = K.ink }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-30 40 C-32 18 -22 2 -8 -4 C-2 -14 8 -18 18 -16 L36 -10 C42 -8 44 -3 42 1 C40 5 34 6 28 6 L16 8 C10 16 6 26 6 40 Z" fill={K.fill} stroke={c} stroke-width="1.5" stroke-linejoin="round" />
    <path d="M-4 -6 C-10 -16 -6 -26 2 -26 C4 -18 4 -12 2 -6" fill={K.fill} stroke={c} stroke-width="1.5" />
    <circle cx="42" cy="-6" r="2.4" fill={c} />
    <circle cx="16" cy="-9" r="1.6" fill={c} />
    <path d="M28 6 C30 9 34 9 37 6" fill="none" stroke={c} stroke-width="1.3" />
    {drool > 0 && <g fill={K.S} opacity={Math.min(1, drool)}>
      <path class="k-drip" d="M32 9 c-2 4 -2 6 0 7 c2 -1 2 -3 0 -7z" />
      {drool > 0.5 && <path class="k-drip k-drip2" d="M36 8 c-1.6 3 -1.6 5 0 6 c1.6 -1 1.6 -3 0 -6z" />}
    </g>}
  </g>
)

// Campanello (campana) con battaglio; ring: oscilla ed emette archi di suono
export const Bell = ({ x, y, ring, c = K.ink }) => (
  <g transform={`translate(${x} ${y})`}>
    <g class={ring ? 'k-swing' : undefined} style={{ transformOrigin: '0px -16px' }}>
      <path d="M-13 10 C-13 -4 -9 -14 0 -14 C9 -14 13 -4 13 10 L16 13 L-16 13 Z" fill={K.fill} stroke={c} stroke-width="1.5" stroke-linejoin="round" />
      <circle cx="0" cy="16" r="3" fill={c} />
    </g>
    <path d="M0 -14 V-19" stroke={c} stroke-width="1.5" />
    {ring && <g fill="none" stroke={K.S} stroke-width="1.4" class="k-pulse">
      <path d="M20 -6 Q25 0 20 6" /><path d="M25 -10 Q32 0 25 10" /><path d="M-20 -6 Q-25 0 -20 6" /><path d="M-25 -10 Q-32 0 -25 10" />
    </g>}
  </g>
)

// Ciotola con o senza cibo
export const Bowl = ({ x, y, food = true, c = K.ink }) => (
  <g transform={`translate(${x} ${y})`}>
    {food && <g fill={K.minus} stroke={c} stroke-width=".8"><circle cx="-7" cy="-3" r="4" /><circle cx="1" cy="-5" r="4.4" /><circle cx="8" cy="-2.6" r="3.8" /></g>}
    <path d="M-17 -2 H17 C16 8 10 12 0 12 C-10 12 -16 8 -17 -2 Z" fill={K.fill} stroke={c} stroke-width="1.5" />
  </g>
)

// Ratto di profilo rivolto a destra; paw: zampa alzata
export const Rat = ({ x, y, s = 1, paw, c = K.ink }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-30 6 C-44 8 -52 2 -58 -6" fill="none" stroke={c} stroke-width="1.4" />
    <path d="M-30 8 C-34 -8 -20 -18 -2 -16 C8 -15 14 -10 20 -6 L28 -2 C30 0 29 3 26 3 L14 6 C6 10 -18 12 -30 8 Z" fill={K.fill} stroke={c} stroke-width="1.5" stroke-linejoin="round" />
    <circle cx="4" cy="-16" r="5" fill={K.fill} stroke={c} stroke-width="1.3" />
    <circle cx="16" cy="-6" r="1.4" fill={c} />
    <path d={paw ? 'M10 4 L18 -6' : 'M10 6 L12 12'} stroke={c} stroke-width="1.5" stroke-linecap="round" class="k-ease" />
    <path d="M-20 9 L-22 14 M-4 10 L-4 14" stroke={c} stroke-width="1.5" stroke-linecap="round" />
  </g>
)

export const Fig = ({ caption, controls, children, readout, note }) => (
  <div class="vis">
    <figure class="fig">{children}{caption && <figcaption>{caption}</figcaption>}</figure>
    {note && <div class="step-note" aria-live="polite">{note}</div>}
    {readout}
    {controls}
  </div>
)

export const Seg = ({ value, set, options, label }) => (
  <div class="seg" role="group" aria-label={label} style={options.length > 4 ? 'font-size:12.5px' : undefined}>
    {options.map(([k, l]) => <button key={String(k)} aria-pressed={value === k} onClick={() => set(k)}>{l}</button>)}
  </div>
)

export const Slider = ({ id, label, min, max, step = 1, value, set, show }) => (
  <div style="display:flex;flex-direction:column;gap:4px">
    <label for={id} style="font-size:14px;color:var(--text-2)">{label}{show !== undefined && <b style="color:var(--text)"> {show}</b>}</label>
    <input id={id} type="range" min={min} max={max} step={step} value={value} onInput={e => set(+e.currentTarget.value)} />
  </div>
)

export const Readout = ({ items }) => (
  <div class="sim-read" style={{ gridTemplateColumns: `repeat(${items.length},1fr)` }}>
    {items.map(([k, v, c]) => <div key={k}><small>{k}</small><b style={c ? { color: c } : null}>{v}</b></div>)}
  </div>
)

// Valore che in "auto" (feed, quiz) scorre da solo tra i valori; in "play" (scheda) lo sceglie l'utente.
export function useAuto (mode, values, ms = 2400) {
  const [v, setV] = useState(values[0])
  const on = motion()
  useEffect(() => {
    if (mode !== 'auto' || !on) return
    let i = 0
    const t = setInterval(() => { i = (i + 1) % values.length; setV(values[i]) }, ms)
    return () => clearInterval(t)
  }, [mode, on])
  return [v, setV]
}

// Schema a fasi: in "auto" le fasi scorrono da sole, in "play" si sceglie la fase e sotto compare la spiegazione.
// phases: [{ k: etichetta breve, note: spiegazione della fase }]; draw(i) disegna la fase i.
export function Stages ({ mode, phases, ms = 2600, caption, h = 190, label, draw, extra }) {
  const [i, setI] = useAuto(mode, phases.map((_, j) => j), ms)
  return (
    <Fig caption={caption} note={mode === 'play' ? phases[i].note : null}
      controls={mode === 'play' && <>{extra}<Seg value={i} set={setI} label="Fasi dello schema" options={phases.map((p, j) => [j, p.k])} /></>}>
      <Svg h={h} label={label + ' — fase: ' + phases[i].k}>{draw(i)}</Svg>
    </Fig>
  )
}
