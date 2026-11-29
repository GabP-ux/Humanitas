// Percorso di apprendimento: moduli in ordine, lezioni in ordine, verifica di fine modulo.
import { byId, modules, principleById } from '../data'
import { state, lessonState } from '../store'
import { route } from '../router'
import { Back, Icon } from '../components/ui'
import { termOpen } from '../components/rich'
import { start } from './Quiz'

const ready = (m) => m.lessons.filter(l => !l.planned)
const progress = (m) => {
  const r = ready(m); const st = r.map(l => lessonState(byId.value[l.id]))
  return { total: r.length, read: st.filter(s => s >= 1).length, done: st.filter(s => s === 2).length, soon: m.lessons.length - r.length }
}
// prossima lezione consigliata: la prima non letta, nell'ordine del percorso
function nextLesson () {
  for (const m of modules.value) for (const l of ready(m)) if (lessonState(byId.value[l.id]) === 0) return { m, l }
  for (const m of modules.value) for (const l of ready(m)) if (lessonState(byId.value[l.id]) === 1) return { m, l }
  return null
}

const Mark = ({ s, planned: p }) => p
  ? <span class="ls pl" aria-label="in arrivo">…</span>
  : <span class={'ls s' + s} aria-label={['da studiare', 'studiata', 'studiata e verificata'][s]}>{s === 2 ? '✓' : s === 1 ? '•' : ''}</span>

function Home () {
  const mods = modules.value
  const nx = nextLesson()
  const all = mods.reduce((a, m) => { const p = progress(m); return { total: a.total + p.total, read: a.read + p.read, done: a.done + p.done, soon: a.soon + p.soon } }, { total: 0, read: 0, done: 0, soon: 0 })
  return (
    <main class="scroll hide-sb" style="padding:4px 16px 24px;display:flex;flex-direction:column;gap:14px">
      <p style="margin:0;font-size:16px;line-height:1.55;color:var(--text-2)">Un cammino per chi parte da zero: {mods.length} moduli, ognuno intorno a una grande domanda. Le lezioni sono le schede, in un ordine pensato perché ogni idea prepari la successiva.</p>
      {nx && <a class="card mod" href={'#/t/' + nx.l.id} style="border-color:var(--accent)">
        <span class="crumb" style="display:block">continua · {nx.m.title}</span>
        <span style="font-family:var(--display);font-size:24px;line-height:1.15">{byId.value[nx.l.id]?.name}</span>
        <span class="btn primary" style="align-self:flex-start">Vai alla lezione →</span>
      </a>}
      <div class="mono muted" style="font-size:13.5px">{all.read} studiate · {all.done} verificate · {all.total} pronte · {all.soon} in arrivo</div>
      {mods.map((m, n) => {
        const p = progress(m)
        return (
          <a key={m.id} class="card mod" href={'#/percorso/' + m.id}>
            <span style="display:flex;gap:10px;align-items:flex-start">
              <span class="mod-n">{n + 1}</span>
              <span style="display:flex;flex-direction:column;gap:4px;min-width:0">
                <b style="font-size:17px">{m.title}</b>
                <span style="font-size:14.5px;line-height:1.45;color:var(--text-2);font-style:italic">{m.question}</span>
              </span>
            </span>
            <div class="bar"><div style={{ width: (p.total ? p.read / p.total * 100 : 0) + '%', background: 'var(--accent)' }} /></div>
            <span class="mono muted" style="font-size:13px">{p.read}/{p.total} studiate{p.done ? ` · ${p.done} verificate` : ''}{p.soon ? ` · ${p.soon} in arrivo` : ''}</span>
          </a>
        )
      })}
    </main>
  )
}

function Module ({ id }) {
  const mods = modules.value
  const n = mods.findIndex(m => m.id === id); const m = mods[n]
  if (!m) return <div class="empty">Modulo non trovato.</div>
  const p = progress(m)
  const seenIds = ready(m).map(l => l.id).filter(x => state.value.learned?.[x])
  return (
    <main class="scroll hide-sb" style="padding:4px 16px 24px;display:flex;flex-direction:column;gap:14px">
      <section class="card detail-head">
        <span class="crumb" style="display:block">modulo {n + 1} di {mods.length}</span>
        <h1 style="margin:0;font-family:var(--display);font-size:32px;font-weight:400;line-height:1.1">{m.title}</h1>
        <p style="margin:0;font-size:16px;font-style:italic;color:var(--text-2)">{m.question}</p>
        <p class="lead" style="margin-top:4px">{m.intro}</p>
      </section>
      {m.threads?.length > 0 && <div style="display:flex;flex-direction:column;gap:8px">
        <h2 class="section-title" style="margin:6px 0 0">Fili conduttori</h2>
        <div class="chips">{m.threads.map(t => principleById.value[t] && <a key={t} class="chip" style="text-decoration:none" href={'#/mappa/' + t}>{principleById.value[t].name}</a>)}</div>
        <p class="muted" style="margin:0;font-size:14px;line-height:1.45">I temi che questo modulo condivide con altre discipline: sulla mappa vedi tutte le schede collegate.</p>
      </div>}
      <h2 class="section-title" style="margin:6px 0 0">Lezioni</h2>
      <div class="list">
        {m.lessons.map((l, k) => {
          if (l.planned) return (
            <button key={l.id} class="lesson planned" style="all:unset;box-sizing:border-box;display:flex;align-items:center;gap:12px;padding:12px 14px;border-bottom:1px solid var(--line-soft);cursor:pointer;width:100%" onClick={() => { termOpen.value = l.id }}>
              <Mark planned /><span><span style="font-size:15.5px">{k + 1}. {l.title}</span><small>in arrivo · ondata {l.wave}</small></span>
            </button>)
          const c = byId.value[l.id]; const s = lessonState(c)
          return (
            <a key={l.id} class="lesson" href={'#/t/' + l.id}>
              <Mark s={s} /><span><b style="font-size:15.5px;font-weight:600">{k + 1}. {c.name}</b><small>{c.hook}</small></span>
            </a>)
        })}
      </div>
      <div class="card" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px">
        <b style="font-size:16px">Verifica del modulo</b>
        <span style="font-size:14.5px;color:var(--text-2);line-height:1.45">{seenIds.length ? `Domande sulle lezioni che hai segnato come studiate (${seenIds.length}). Le sbagliate tornano nel ripasso.` : 'Segna almeno una lezione come studiata (la spunta in fondo alla scheda) per sbloccare la verifica.'}</span>
        <button class="btn primary" disabled={!seenIds.length} onClick={() => { start('modulo', { ids: seenIds, title: m.title }); route('quiz') }}>Inizia la verifica</button>
      </div>
      <div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px">
        {n > 0 ? <a class="btn small" href={'#/percorso/' + mods[n - 1].id}>← {mods[n - 1].title}</a> : <span />}
        {n < mods.length - 1 && <a class="btn small" href={'#/percorso/' + mods[n + 1].id}>{mods[n + 1].title} →</a>}
      </div>
      <p class="muted" style="margin:0;font-size:13.5px">{p.soon ? `Le lezioni «in arrivo» sono già nella mappa degli argomenti: toccale per leggerne la descrizione.` : ''}</p>
    </main>
  )
}

export function Percorso ({ mod }) {
  return (
    <div class="screen">
      <header class="topbar">{mod ? <Back to="percorso" label="Percorso" /> : <h1>Percorso</h1>}<span style="display:flex;gap:2px"><a class="icon-btn" href="#/glossario" aria-label="Glossario" style="font-family:var(--display);font-size:17px;text-decoration:none;width:auto;padding:0 8px">A–Z</a><a class="icon-btn" href="#/cerca" aria-label="Cerca"><Icon.search /></a></span></header>
      {mod ? <Module id={mod} /> : <Home />}
    </div>
  )
}
