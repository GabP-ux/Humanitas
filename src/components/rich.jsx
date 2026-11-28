// Testo con approfondimenti cliccabili: [[id|parola]] diventa un collegamento.
// - se esiste una scheda: porta alla scheda
// - altrimenti (voce del lessico o argomento del percorso ancora da scrivere): apre un foglio con la definizione
import { signal } from '@preact/signals'
import { useEffect, useRef } from 'preact/hooks'
import { byId, glossary, planned, modules, plain, principleById } from '../data'
import { state } from '../store'

const RE = /\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g
export const termOpen = signal(null)

export const termInfo = (id) => {
  if (id && id.startsWith('filo:')) { const p = principleById.value[id.slice(5)]; return p ? { kind: 'principle', name: p.name, text: p.text, id } : null }
  const c = byId.value[id]
  if (c) return { kind: 'card', name: c.name, text: plain(c.short), id }
  const g = glossary.value[id]
  if (g) return { kind: 'gloss', name: g.name, text: g.text, id }
  const p = planned.value[id]
  if (p) return { kind: 'planned', name: p.title, text: p.line, id, module: modules.value.find(m => m.id === p.module), wave: p.wave }
  return null
}

export function Term ({ id, label }) {
  const c = byId.value[id]
  if (c) {
    const seen = !!state.value.learned?.[id]
    return <a class={'term card-term' + (seen ? '' : ' new')} href={'#/t/' + id}>{label || c.name}</a>
  }
  return <button class="term gloss-term" onClick={(e) => { e.preventDefault(); termOpen.value = id }} aria-haspopup="dialog">{label || id}</button>
}

export function Rich ({ t }) {
  if (!t) return null
  const out = []; let last = 0; let m; RE.lastIndex = 0
  while ((m = RE.exec(t))) {
    if (m.index > last) out.push(t.slice(last, m.index))
    out.push(<Term key={m.index} id={m[1]} label={m[2]} />)
    last = m.index + m[0].length
  }
  if (last < t.length) out.push(t.slice(last))
  return <>{out}</>
}

// Foglio con la definizione (uno solo per tutta l'app)
export function TermSheet () {
  const ref = useRef()
  const id = termOpen.value
  const info = id && termInfo(id)
  useEffect(() => { const d = ref.current; if (!d) return; if (info && !d.open) d.showModal(); if (!info && d.open) d.close() }, [id])
  return (
    <dialog ref={ref} class="sheet-dlg" aria-label="Approfondimento" onClose={() => { termOpen.value = null }} onClick={(e) => { if (e.target === ref.current) termOpen.value = null }}>
      {info && <div class="dlg">
        <div class="mono muted" style="font-size:13px">{info.kind === 'gloss' ? 'lessico' : info.kind === 'planned' ? 'argomento in arrivo' : info.kind === 'principle' ? 'filo conduttore' : 'scheda'}</div>
        <div style="font-family:var(--display);font-size:26px;line-height:1.1">{info.name}</div>
        <p style="margin:0;font-size:16px;line-height:1.55;color:var(--text-2)">{info.text}</p>
        {info.kind === 'planned' && <p class="muted" style="margin:0;font-size:14px">Ancora da scrivere: è nel percorso, modulo «{info.module?.title}». La scheda arriverà con l'ondata {info.wave}.</p>}
        {info.kind === 'card' && <a class="btn primary" href={'#/t/' + info.id} onClick={() => { termOpen.value = null }}>Apri la scheda</a>}
        <button class="btn" onClick={() => { termOpen.value = null }}>Chiudi</button>
      </div>}
    </dialog>
  )
}

// cambiando pagina il foglio si chiude
if (typeof window !== 'undefined') window.addEventListener('hashchange', () => { termOpen.value = null })
