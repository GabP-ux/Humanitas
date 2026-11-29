import { useEffect, useState } from 'preact/hooks'
import { byId, breadcrumb, areaColor, principleById, lessonOf } from '../data'
import { state, markSeen, toggleSave, answerQuiz, lessonState, toggleLearned } from '../store'
import { Rich, Term, termInfo } from '../components/rich'
import { VIS, Visual } from '../diagrams/registry'
import { Icon, WImg, Crumb, Back } from '../components/ui'
import { ttsOk, reading, play, pause, resume, stop, skip } from '../tts/reader'

export function Detail ({ id }) {
  const c = byId.value[id]
  useEffect(() => { if (c) { markSeen(c.id); document.querySelector('.detail-scroll')?.scrollTo(0, 0) } }, [id])
  if (!c) return <div class="screen"><div class="topbar"><Back /></div><div class="empty">Scheda non trovata.</div></div>
  const saved = !!state.value.saved[c.id]
  const v = c.diagram && VIS[c.diagram]
  const r = reading.value; const mine = r.id === c.id
  const rd = (b) => mine && r.block === b ? ' reading' : ''
  return (
    <div class="screen">
      <header class="topbar" style="padding:6px 8px;border-bottom:1px solid var(--line-soft)">
        <Back label="Indietro" />
        <span class="mono muted" style="font-size:13.5px;text-transform:uppercase">Scheda</span>
        <span style="display:flex;gap:2px">
        {ttsOk && <button class="icon-btn" style="color:var(--accent)" aria-label={mine ? (r.playing ? 'Metti in pausa la lettura' : 'Riprendi la lettura') : 'Ascolta la scheda'} aria-pressed={mine} onClick={() => mine ? (r.playing ? pause() : resume()) : play(c)}>
          {mine && r.playing ? <Icon.pause /> : <Icon.listen />}
        </button>}
        <button class="icon-btn" style="color:var(--accent)" aria-label={saved ? 'Togli dai salvati' : 'Salva la scheda'} aria-pressed={saved} onClick={() => toggleSave(c.id)}>
          <Icon.bookmark filled={saved} />
        </button>
        </span>
      </header>
      <main class="scroll detail-scroll hide-sb">
        <div class="detail">
          <section class={'card detail-head' + rd('head')} data-tts="head">
            <Crumb color={areaColor(c)} text={breadcrumb(c)} />
            <h1>{c.name}</h1>
            {c.aka && <div class="muted" style="font-size:15px;font-style:italic">{c.aka}</div>}
            <p class="lead"><Rich t={c.short} /></p>
          </section>

          {v && (v.interactive
            ? <section><h2 class="section-title">Lo schema, passo per passo</h2><Visual k={c.diagram} mode="play" /></section>
            : <Visual k={c.diagram} mode="play" />)}

          <section>
            <h2 class="section-title">Spiegazione</h2>
            <div style="display:flex;flex-direction:column;gap:12px">
              {c.steps.map((s, i) => <div class={'step' + rd('step-' + i)} data-tts={'step-' + i} key={i}><span class="n">{i + 1}</span><p><Rich t={s} /></p></div>)}
              {c.formula && <div class="card formula" style="border-radius:14px">{c.formula}</div>}
            </div>
          </section>

          {c.images.length > 0 && (
            <section>
              <h2 class="section-title">Immagini</h2>
              <div class="gallery hide-sb">
                {c.images.map(im => (
                  <figure key={im.file}>
                    <WImg class="gimg" src={im.src} alt={im.cap} style={im.fit === 'contain' ? `object-fit:contain;background:${im.bg};padding:12px` : ''} />
                    <figcaption>{im.cap}<br /><a href={im.page} target="_blank" rel="noopener">Foto: {im.credit} · Wikimedia Commons</a></figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {c.variants.length > 0 && (
            <section>
              <h2 class="section-title">Sviluppi, varianti e critiche</h2>
              <div style="display:flex;flex-direction:column;gap:8px">
                {c.variants.map((v, i) => <div class={'card variant' + rd('var-' + i)} data-tts={'var-' + i} key={v.name}><b>{v.name}</b><span><Rich t={v.text} /></span></div>)}
              </div>
            </section>
          )}

          {c.note && <div class={'card' + rd('note')} data-tts="note" style="padding:12px 14px;border-radius:14px;font-size:14.5px;line-height:1.5;color:var(--text-2);border-color:var(--gold);background:var(--note-bg)"><b style="color:var(--gold)">Da sapere · </b><Rich t={c.note} /></div>}

          {c.uses.length > 0 && (
            <section>
              <h2 class="section-title">Dove lo ritrovi oggi</h2>
              <div class="chips">{c.uses.map(u => <span class="chip" key={u}>{u}</span>)}</div>
            </section>
          )}

          <section>
            <h2 class="section-title">Fili conduttori</h2>
            {c.principles.map(pid => {
              const p = principleById.value[pid]
              return p && (
                <a key={pid} href={'#/mappa/' + pid} class="card" style="display:block;padding:12px 14px;border-radius:14px;text-decoration:none;color:var(--text);margin-bottom:8px">
                  <b style="font-family:var(--display);font-size:19px;font-weight:400">{p.name}</b>
                  <div style="font-size:14.5px;line-height:1.45;color:var(--muted);margin-top:4px">{p.text}</div>
                </a>
              )
            })}
          </section>

          {c.related.length > 0 && (
            <section>
              <h2 class="section-title">Collegato a</h2>
              <div class="rel">
                {c.related.map(r => {
                  const rc = byId.value[r]; if (!rc) return null
                  const seen = !!state.value.learned?.[r]
                  return <a key={r} href={'#/t/' + r} class={seen ? '' : 'unseen'}><b style="font-size:14px">{rc.name}</b><small>{seen ? 'studiata' : 'da studiare'}</small></a>
                })}
              </div>
            </section>
          )}

          {c.terms?.length > 0 && (
            <section>
              <h2 class="section-title">Per approfondire</h2>
              <p class="muted" style="margin:0 0 10px;font-size:14.5px;line-height:1.5">Persone e concetti citati in questa scheda. Le parole sottolineate nel testo si possono toccare.</p>
              <div class="deep">{c.terms.map(t => { const i = termInfo(t); return i && <div key={t} class={'deep-item ' + i.kind}><Term id={t} label={i.name} /><small>{i.kind === 'card' ? (state.value.learned?.[t] ? 'scheda · studiata' : 'scheda · da studiare') : i.kind === 'gloss' ? 'lessico' : 'in arrivo'}</small></div> })}</div>
            </section>
          )}

          <SelfCheck c={c} />
          <LearnedCheck id={c.id} />
          <PathNav id={c.id} />

          <a class="btn" style="border-color:var(--accent);color:var(--accent)" href={'#/mappa/' + c.id}><Icon.map s={18} />Vedi sulla mappa</a>
          <div style="font-size:13.5px;color:var(--muted);border-top:1px solid var(--line-soft);padding-top:14px">
            Testo basato su: <a href={c.source.url} target="_blank" rel="noopener">{c.source.title}</a>
          </div>
        </div>
      </main>
      {mine && <Player r={r} />}
    </div>
  )
}

// Barra della lettura ad alta voce: segue la frase letta e permette di saltare tra i blocchi
function Player ({ r }) {
  useEffect(() => {
    const el = r.block && document.querySelector(`[data-tts="${r.block}"]`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [r.block])
  return (
    <div class="player" role="region" aria-label="Lettura ad alta voce">
      <button class="icon-btn" aria-label="Blocco precedente" onClick={() => skip(-1)}><Icon.prev /></button>
      <button class="icon-btn play" aria-label={r.playing ? 'Pausa' : 'Riprendi'} onClick={() => r.playing ? pause() : resume()}>{r.playing ? <Icon.pause /> : <Icon.play />}</button>
      <button class="icon-btn" aria-label="Blocco successivo" onClick={() => skip(1)}><Icon.next /></button>
      <div class="player-bar" aria-hidden="true"><i style={{ width: (r.n ? (r.i + 1) / r.n * 100 : 0) + '%' }} /></div>
      <button class="icon-btn" aria-label="Ferma la lettura" onClick={stop}><Icon.stop /></button>
    </div>
  )
}

// Mettiti alla prova: le domande della scheda, subito dopo averla letta
function SelfCheck ({ c }) {
  const [picked, setPicked] = useState({})
  useEffect(() => setPicked({}), [c.id])
  return (
    <section>
      <h2 class="section-title">Mettiti alla prova</h2>
      <div style="display:flex;flex-direction:column;gap:18px">
        {c.quiz.map((q, qi) => {
          const p = picked[qi]; const ans = p !== undefined
          return (
            <div key={c.id + qi} style="display:flex;flex-direction:column;gap:8px">
              <div style="font-weight:600;font-size:16px;line-height:1.4">{q.q}</div>
              {q.options.map((o, k) => {
                const cls = !ans ? '' : k === q.correct ? 'right' : k === p ? 'wrong' : 'dim'
                return <button key={k} class={'opt ' + cls} aria-disabled={ans} onClick={() => { if (ans) return; setPicked({ ...picked, [qi]: k }); answerQuiz(c.id + ':' + qi, k === q.correct) }}>{o}</button>
              })}
              {ans && <div class="step-note" role="status"><b style={{ color: p === q.correct ? 'var(--ok)' : 'var(--danger)' }}>{p === q.correct ? 'Esatto. ' : 'Non proprio. '}</b>{q.expl}</div>}
            </div>
          )
        })}
      </div>
    </section>
  )
}

// Posizione della scheda nel percorso, con lezione precedente e successiva
function PathNav ({ id }) {
  const where = lessonOf(id)
  if (!where) return null
  const { m, k } = where
  const ready = m.lessons.filter(l => !l.planned)
  const pos = ready.findIndex(l => l.id === id)
  const prev = ready[pos - 1], next = ready[pos + 1]
  const st = lessonState(byId.value[id])
  return (
    <section class="card" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px">
      <div class="crumb" style="display:block">percorso · {m.title} · lezione {k + 1} di {m.lessons.length}</div>
      <div style="font-size:14.5px;color:var(--text-2)">{st === 2 ? 'Lezione completata: studiata e verificata.' : st === 1 ? 'Studiata. Rispondi giusto alle domande qui sopra per completarla.' : 'Quando l\'hai capita, metti la spunta qui sopra.'}</div>
      <div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px">
        {prev ? <a class="btn small" href={'#/t/' + prev.id}>← {byId.value[prev.id]?.name}</a> : <a class="btn small" href={'#/percorso/' + m.id}>Il modulo</a>}
        {next ? <a class="btn small primary" href={'#/t/' + next.id}>{byId.value[next.id]?.name} →</a> : <a class="btn small primary" href={'#/percorso/' + m.id}>Fine modulo →</a>}
      </div>
    </section>
  )
}

// La spunta di fine scheda: segna (o toglie) la scheda come studiata
function LearnedCheck ({ id }) {
  const on = !!state.value.learned?.[id]
  return (
    <section class={'learned' + (on ? ' on' : '')}>
      <button class="learned-btn" role="checkbox" aria-checked={on} onClick={() => toggleLearned(id)}>
        <span class="learned-box" aria-hidden="true">{on ? '✓' : ''}</span>
        <span><b>{on ? 'Studiata' : 'L\'ho studiata'}</b>
          <small>{on ? 'Tocca di nuovo per toglierla, se vuoi rileggerla. Ora entra nel quiz e nel ripasso.' : 'Segnala solo quando l\'hai capita: entrerà nel quiz e nel ripasso.'}</small></span>
      </button>
    </section>
  )
}
