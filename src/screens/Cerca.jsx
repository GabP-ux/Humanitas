// Cerca e Glossario: ricerca libera in schede, lessico e fili conduttori; glossario in ordine alfabetico.
import { useMemo, useState, useEffect, useRef } from 'preact/hooks'
import { cards, glossary, index, plain, breadcrumb, areaColor } from '../data'
import { termOpen } from '../components/rich'
import { Back } from '../components/ui'
import { routeReplace } from '../router'

// minuscole e senza accenti, per trovare «perche» e «perché»
const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[«»"'’]/g, ' ')

function buildEntries () {
  const out = []
  for (const c of cards.value) {
    out.push({
      kind: 'card', id: c.id, name: c.name, sub: breadcrumb(c), color: areaColor(c), def: plain(c.short),
      f: [norm(c.name), norm(c.aka), norm(plain(c.hook)), norm([plain(c.short), ...(c.steps || []).map(plain), ...(c.variants || []).map(v => v.name + ' ' + plain(v.text)), plain(c.formula)].join(' '))]
    })
  }
  for (const [id, g] of Object.entries(glossary.value)) out.push({ kind: 'gloss', id, name: g.name, sub: 'lessico', def: g.text, f: [norm(g.name), '', '', norm(g.text)] })
  for (const p of index.value?.principles || []) out.push({ kind: 'principle', id: p.id, name: p.name, sub: 'filo conduttore', def: p.text, f: [norm(p.name), '', '', norm(p.text)] })
  return out
}

// punteggio: nome > altri nomi > frase d'apertura > testo; tutte le parole devono comparire
function score (e, words) {
  let s = 0
  for (const w of words) {
    const i = e.f.findIndex(t => t.includes(w))
    if (i < 0) return 0
    s += [40, 20, 10, 3][i] + (e.f[0].startsWith(w) ? 20 : 0)
  }
  return s + (e.kind === 'card' ? 2 : 0)
}

function snippet (text, words) {
  const n = norm(text); let at = -1
  for (const w of words) { at = n.indexOf(w); if (at >= 0) break }
  if (at < 0) return text.slice(0, 120) + (text.length > 120 ? '…' : '')
  const a = Math.max(0, at - 50), b = Math.min(text.length, at + 90)
  return (a > 0 ? '…' : '') + text.slice(a, b) + (b < text.length ? '…' : '')
}

const Tag = ({ e }) => <span class="mono" style={{ display: 'block', marginTop: '2px', fontSize: '12px', color: e.kind === 'card' ? e.color : 'var(--muted)' }}>{e.kind === 'card' ? e.sub : e.sub}</span>

function Row ({ e, words }) {
  const body = <>
    <b style="font-size:16px">{e.name}</b>
    <Tag e={e} />
    {words && <small style="display:block;line-height:1.45;margin-top:3px">{snippet(e.def, words)}</small>}
  </>
  if (e.kind === 'card') return <a class="list-row" style="display:block" href={'#/t/' + e.id}>{body}</a>
  return <button class="list-row" style="display:block;width:100%;text-align:left;background:none;border:0;border-bottom:1px solid var(--line-soft);font:inherit;cursor:pointer" onClick={() => { termOpen.value = (e.kind === 'principle' ? 'filo:' : '') + e.id }}>{body}</button>
}

function Search ({ entries, q0 }) {
  const [q, setQ] = useState(q0 || '')
  const inp = useRef()
  useEffect(() => { inp.current?.focus() }, [])
  const words = norm(q).split(/\s+/).filter(w => w.length > 1)
  const res = words.length ? entries.map(e => [score(e, words), e]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, 40).map(x => x[1]) : []
  return (
    <>
      <input ref={inp} type="search" class="search" placeholder="Cerca un concetto, una persona, un esperimento…" value={q} aria-label="Cerca"
        onInput={(ev) => { setQ(ev.currentTarget.value); routeReplace('cerca/' + encodeURIComponent(ev.currentTarget.value)) }} />
      {!words.length && <p class="muted" style="margin:4px 2px;font-size:15px;line-height:1.5">Cerca tra {entries.length} voci: schede, persone del lessico e fili conduttori. Puoi scrivere anche senza accenti.</p>}
      {words.length > 0 && <div class="mono muted" style="font-size:13px">{res.length ? res.length + (res.length === 40 ? '+' : '') + ' risultati' : 'Nessun risultato. Prova con un\'altra parola.'}</div>}
      {res.length > 0 && <div class="list">{res.map(e => <Row key={e.kind + e.id} e={e} words={words} />)}</div>}
    </>
  )
}

function Glossary ({ entries }) {
  const [kind, setKind] = useState('all')
  const list = entries.filter(e => kind === 'all' || e.kind === kind).sort((a, b) => norm(a.name).localeCompare(norm(b.name), 'it'))
  const groups = {}
  for (const e of list) { const L = norm(e.name).replace(/[^a-z]/g, '')[0]?.toUpperCase() || '#'; (groups[L] = groups[L] || []).push(e) }
  const letters = Object.keys(groups)
  return (
    <>
      <div class="seg" role="group" aria-label="Tipo di voce">
        {[['all', 'Tutto'], ['card', 'Schede'], ['gloss', 'Lessico'], ['principle', 'Fili']].map(([k, l]) => <button key={k} aria-pressed={kind === k} onClick={() => setKind(k)}>{l}</button>)}
      </div>
      <nav class="chips" aria-label="Lettere">{letters.map(L => <a key={L} class="chip" href={'#g-' + L} onClick={(ev) => { ev.preventDefault(); document.getElementById('g-' + L)?.scrollIntoView({ behavior: 'smooth' }) }}>{L}</a>)}</nav>
      {letters.map(L => <section key={L} id={'g-' + L} style="display:flex;flex-direction:column;gap:6px">
        <div style="font-family:var(--display);font-size:24px">{L}</div>
        <div class="list">{groups[L].map(e => <Row key={e.kind + e.id} e={e} />)}</div>
      </section>)}
    </>
  )
}

export function Cerca ({ mode, q }) {
  const entries = useMemo(buildEntries, [cards.value.length, index.value])
  const tab = mode === 'glossario' ? 'glossario' : 'cerca'
  return (
    <div class="screen">
      <header class="topbar"><Back to="feed" label="Indietro" /></header>
      <main class="scroll hide-sb" style="padding:4px 16px 24px;display:flex;flex-direction:column;gap:12px">
        <div class="seg" role="group" aria-label="Sezione">
          <button aria-pressed={tab === 'cerca'} onClick={() => routeReplace('cerca')}>Cerca</button>
          <button aria-pressed={tab === 'glossario'} onClick={() => routeReplace('glossario')}>Glossario</button>
        </div>
        {tab === 'cerca' ? <Search entries={entries} q0={q} /> : <Glossary entries={entries} />}
      </main>
    </div>
  )
}
