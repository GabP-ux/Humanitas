import { useEffect, useMemo, useRef, useState } from 'preact/hooks'
import { cards, breadcrumb, areaColor, plain } from '../data'
import { state, markSeen, toggleSave } from '../store'
import { VIS, Visual } from '../diagrams/registry'
import { Icon, WImg, Crumb, ReadingPrefs, VoicePrefs, ResetProgress } from '../components/ui'

const PACK = 5

// Ordine del giorno: prima le schede mai viste (mescolate in modo stabile per la giornata), poi le altre.
function dailyOrder (list, seen) {
  const day = new Date().toISOString().slice(0, 10)
  const h = (s) => { let x = 0; for (const ch of day + s) x = (x * 31 + ch.charCodeAt(0)) >>> 0; return x }
  const unseen = list.filter(c => !seen[c.id]).sort((a, b) => h(a.id) - h(b.id))
  const old = list.filter(c => seen[c.id]).sort((a, b) => seen[a.id] - seen[b.id])
  return [...unseen, ...old]
}

function FeedItem ({ c, next, onSaved }) {
  const ref = useRef()
  const saved = !!state.value.saved[c.id]
  useEffect(() => {
    let t
    const io = new IntersectionObserver(([e]) => {
      clearTimeout(t)
      if (e.intersectionRatio > 0.6) t = setTimeout(() => markSeen(c.id), 1200)
    }, { threshold: [0, 0.6, 1] })
    io.observe(ref.current)
    return () => { io.disconnect(); clearTimeout(t) }
  }, [c.id])
  const hasVis = !!(c.diagram && VIS[c.diagram])
  const img = c.images[0]
  const color = areaColor(c)
  return (
    <section class="feed-item" ref={ref} aria-label={c.name}>
      <article class="card feed-card rise">
        <Crumb color={color} text={breadcrumb(c)} />
        <h2>{c.hook}</h2>
        {hasVis
          ? <Visual k={c.diagram} mode="auto" />
          : img && <WImg src={img.src} alt={img.cap} class="feed-photo" style={img.fit === 'contain' ? `object-fit:contain;background:${img.bg};padding:10px` : ''} />}
        <p>{plain(c.short)}</p>
        <div class="chips">{c.uses.slice(0, 4).map(u => <span class="chip" key={u}>{u}</span>)}</div>
        <div style="margin-top:auto;display:flex;flex-direction:column;gap:10px">
          <a class="btn primary" href={'#/t/' + c.id}>Leggi la scheda <Icon.arrow /></a>
          <div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px">
            <button class={'btn' + (saved ? ' on' : '')} aria-pressed={saved} onClick={() => { if (toggleSave(c.id)) onSaved() }}>
              <Icon.bookmark s={18} filled={saved} />{saved ? 'Salvato' : 'Salva'}
            </button>
            <a class="btn" href={'#/mappa/' + c.id}><Icon.map s={18} />Sulla mappa</a>
          </div>
          <div style="display:flex;justify-content:space-between;gap:10px;font-size:13px;color:var(--muted)">
            <span style="min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Fonte: <a href={c.source.url} target="_blank" rel="noopener">{c.source.title.replace(/^Wikipedia( \(inglese\))? – /, 'Wikipedia$1 · ')}</a></span>
            {next && <span class="mono" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:45%">↓ {next}</span>}
          </div>
        </div>
      </article>
    </section>
  )
}

export function Feed () {
  // l'ordine si calcola una volta sola, così le schede non si spostano mentre scorri
  const order = useMemo(() => dailyOrder(cards.value, state.value.seen), [cards.value.length])
  const [toast, setToast] = useState(0)
  const [prefsOpen, setPrefs] = useState(false)
  const dlg = useRef()
  useEffect(() => { const d = dlg.current; if (!d) return; if (prefsOpen && !d.open) d.showModal(); if (!prefsOpen && d.open) d.close() }, [prefsOpen])
  const today = order.slice(0, PACK)
  const seenToday = today.filter(c => state.value.seen[c.id]).length
  return (
    <div class="screen">
      <header style="padding:14px 20px 8px;display:flex;flex-direction:column;gap:10px">
        <div style="display:flex;align-items:center;justify-content:space-between">
          <span style="display:flex;align-items:center;gap:8px;font-family:var(--display);font-size:clamp(24px,7.6vw,28px);font-weight:400;min-width:0"><Icon.logo />Humanitas</span>
          <span style="display:flex;align-items:center;gap:4px"><span class="mono muted today-count" style="font-size:14px;white-space:nowrap">oggi · {seenToday}/{today.length}</span>
            <a class="icon-btn" href="#/cerca" aria-label="Cerca e glossario"><Icon.search /></a>
            <button class="icon-btn" aria-label="Impostazioni e progressi" onClick={() => setPrefs(true)}><Icon.type /></button></span>
        </div>
        <div class="progress" style={{ gridTemplateColumns: `repeat(${today.length},1fr)` }} aria-hidden="true">
          {today.map((c) => <div key={c.id} class={state.value.seen[c.id] ? 'on' : ''} />)}
        </div>
      </header>
      <main class="feed hide-sb">
        {order.map((c, i) => <FeedItem key={c.id} c={c} next={order[i + 1]?.name} onSaved={() => setToast(Date.now())} />)}
        <section class="feed-item"><div class="card feed-card" style="align-items:center;justify-content:center;text-align:center">
          <div class="ornament">❦</div><h2>Hai letto tutto, per ora</h2>
          <p>Nuove schede arriveranno con i prossimi pacchetti. Intanto ripassa con il quiz o esplora la mappa.</p>
          <div style="display:flex;gap:8px"><a class="btn primary" href="#/quiz">Vai al quiz</a><a class="btn" href="#/mappa">Mappa</a></div>
        </div></section>
      </main>
      <dialog ref={dlg} class="sheet-dlg" aria-label="Impostazioni di lettura" onClose={() => setPrefs(false)} onClick={(e) => { if (e.target === dlg.current) setPrefs(false) }}>
        <div class="dlg"><ReadingPrefs /><VoicePrefs /><ResetProgress /><button class="btn primary" onClick={() => setPrefs(false)}>Fatto</button></div>
      </dialog>
      {toast > 0 && <div class="toast" key={toast} role="status">Salvato tra i "Fogli sparsi" <a href="#/salvati">Scegli quaderno</a></div>}
    </div>
  )
}
