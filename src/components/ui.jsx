import { ttsOk, voicePrefs, itVoices, setVoicePref, setRate, testVoice } from '../tts/reader'
import { useState } from 'preact/hooks'
import { route } from '../router'
import { state, resetProgress } from '../store'

const S = { fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' }
export const Icon = {
  listen: () => <svg width="22" height="22" viewBox="0 0 24 24" {...S}><path d="M4 10v4h4l5 4V6L8 10H4z" /><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" /></svg>,
  play: () => <svg width="22" height="22" viewBox="0 0 24 24" {...S}><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>,
  pause: () => <svg width="22" height="22" viewBox="0 0 24 24" {...S}><path d="M8 5v14M16 5v14" stroke-width="3" /></svg>,
  prev: () => <svg width="20" height="20" viewBox="0 0 24 24" {...S}><path d="M6 5v14M19 5l-10 7 10 7z" /></svg>,
  next: () => <svg width="20" height="20" viewBox="0 0 24 24" {...S}><path d="M18 5v14M5 5l10 7-10 7z" /></svg>,
  stop: () => <svg width="20" height="20" viewBox="0 0 24 24" {...S}><rect x="6" y="6" width="12" height="12" rx="1.5" /></svg>,
  search: () => <svg width="22" height="22" viewBox="0 0 24 24" {...S}><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>,
  path: () => <svg width="22" height="22" viewBox="0 0 24 24" {...S}><circle cx="6" cy="19" r="2" /><circle cx="18" cy="5" r="2" /><path d="M8 19h7.5a3.5 3.5 0 0 0 0-7h-7a3.5 3.5 0 0 1 0-7H16" /></svg>,
  feed: () => <svg width="22" height="22" viewBox="0 0 24 24" {...S}><rect x="5" y="3" width="14" height="18" rx="3" /><path d="M9 8h6M9 12h6M9 16h3" /></svg>,
  map: (p = {}) => <svg width={p.s || 22} height={p.s || 22} viewBox="0 0 24 24" {...S}><circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="7" r="2.5" /><circle cx="12" cy="18" r="2.5" /><path d="M8.3 7.1l7.3.6M7.2 8.2l3.6 7.6M16.9 9.2l-3.8 6.8" /></svg>,
  quiz: () => <svg width="22" height="22" viewBox="0 0 24 24" {...S}><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14" /><path d="M12 17.5h.01" /></svg>,
  bookmark: (p = {}) => <svg width={p.s || 22} height={p.s || 22} viewBox="0 0 24 24" {...S} fill={p.filled ? 'currentColor' : 'none'}><path d="M6 3h12v18l-6-4-6 4z" /></svg>,
  back: () => <svg width="20" height="20" viewBox="0 0 24 24" {...S} stroke-width="2"><path d="M15 6l-6 6 6 6" /></svg>,
  arrow: () => <svg width="18" height="18" viewBox="0 0 24 24" {...S} stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>,
  folder: () => <svg width="20" height="20" viewBox="0 0 24 24" {...S} stroke="var(--accent)"><path d="M4 4.5h6a2 2 0 0 1 2 2V20a1.6 1.6 0 0 0-1.6-1.6H4zM20 4.5h-6a2 2 0 0 0-2 2V20a1.6 1.6 0 0 1 1.6-1.6H20z" /></svg>,
  plus: () => <svg width="16" height="16" viewBox="0 0 24 24" {...S} stroke-width="2"><path d="M12 5v14M5 12h14" /></svg>,
  more: () => <svg width="22" height="22" viewBox="0 0 24 24" {...S}><circle cx="5" cy="12" r="1.3" /><circle cx="12" cy="12" r="1.3" /><circle cx="19" cy="12" r="1.3" /></svg>,
  logo: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="1.6" aria-hidden="true"><path d="M2.5 12s3.6-6 9.5-6 9.5 6 9.5 6-3.6 6-9.5 6-9.5-6-9.5-6z" /><circle cx="12" cy="12" r="3" /><circle cx="12" cy="12" r="1" fill="var(--accent)" /></svg>,
  type: () => <svg width="22" height="22" viewBox="0 0 24 24" {...S}><path d="M3 19 8 5l5 14M4.8 14h6.4M14 19l3.5-9 3.5 9M15.1 16h4.8" /></svg>,
}

export function Nav ({ current }) {
  const items = [['percorso', 'Percorso', Icon.path], ['feed', 'Feed', Icon.feed], ['mappa', 'Mappa', Icon.map], ['quiz', 'Quiz', Icon.quiz], ['salvati', 'Salvati', Icon.bookmark]]
  return (
    <nav class="nav" aria-label="Navigazione principale">
      {items.map(([k, label, I]) => (
        <a key={k} href={'#/' + k} aria-current={current === k ? 'page' : undefined}>
          <span class="pill">{k === 'salvati' ? <I filled={current === k} /> : <I />}</span>{label}
        </a>
      ))}
    </nav>
  )
}

// Immagine da Wikimedia: caricamento pigro e riserva se non si carica
export function WImg ({ src, alt, class: cls, style }) {
  const [err, setErr] = useState(false)
  if (err) return <div class={cls} style={(style || '') + ';display:flex;align-items:center;justify-content:center;color:var(--muted);font-size:13.5px;text-align:center;padding:8px'} role="img" aria-label={alt}>{alt ? 'Immagine non disponibile' : ''}</div>
  return <img src={src} alt={alt} class={cls} style={style} loading="lazy" decoding="async" onError={() => setErr(true)} />
}

export function Crumb ({ color, text }) {
  return <div class="crumb"><span class="dot" style={{ background: color, boxShadow: `0 0 6px ${color}` }} />{text}</div>
}

export function Back ({ to = 'feed', label = 'Indietro' }) {
  return (
    <button class="btn small" style="border:0;padding:0 8px" onClick={() => history.length > 1 ? history.back() : route(to)}>
      <Icon.back />{label}
    </button>
  )
}

// Impostazioni di lettura: tema, dimensione del testo, animazioni
import { prefs, setPref } from '../settings'
export function ReadingPrefs () {
  const p = prefs.value
  const Row = ({ k, label, opts }) => (
    <div class="pref-row"><span>{label}</span>
      <div class="seg" role="group" aria-label={label}>{opts.map(([v, l]) => <button key={String(v)} aria-pressed={p[k] === v} onClick={() => setPref(k, v)}>{l}</button>)}</div>
    </div>)
  return (
    <div style="display:flex;flex-direction:column;gap:14px">
      <div style="font-family:var(--display);font-size:22px">Come preferisci leggere</div>
      <Row k="theme" label="Carta" opts={[['pergamena', 'Pergamena'], ['notte', 'Lume di candela']]} />
      <Row k="size" label="Dimensione del testo" opts={[['m', 'Normale'], ['l', 'Grande'], ['xl', 'Molto grande']]} />
      <Row k="motion" label="Animazioni degli schemi" opts={[[true, 'Attive'], [false, 'Ferme']]} />
      <p class="muted" style="margin:0;font-size:14px;line-height:1.5">Con le animazioni ferme, ogni schema resta leggibile e puoi avanzare a mano, passo per passo.</p>
    </div>
  )
}

// Voce per la lettura ad alta voce: si sceglie tra le voci italiane del dispositivo
export function VoicePrefs () {
  if (!ttsOk) return <div style="border-top:1px solid var(--line);padding-top:14px"><div style="font-family:var(--display);font-size:22px">Lettura ad alta voce</div><p class="muted" style="margin:6px 0 0;font-size:14px">Questo browser non ha la sintesi vocale.</p></div>
  const vp = voicePrefs.value; const vs = itVoices.value
  const cur = vs.find(v => v.voiceURI === vp.voice) || vs[0]
  return (
    <div style="display:flex;flex-direction:column;gap:12px;border-top:1px solid var(--line);padding-top:14px">
      <div style="font-family:var(--display);font-size:22px">Lettura ad alta voce</div>
      {vs.length === 0
        ? <p class="muted" style="margin:0;font-size:14px;line-height:1.5">Nessuna voce italiana trovata. Su Android: Impostazioni › Lingue › Sintesi vocale, e scarica la voce italiana di Google.</p>
        : <label class="pref-row" style="flex-direction:column;align-items:stretch;gap:6px"><span>Voce</span>
            <select class="select" value={cur?.voiceURI} onChange={(e) => setVoicePref('voice', e.currentTarget.value)}>
              {vs.map(v => <option key={v.voiceURI} value={v.voiceURI}>{v.name}{v.localService ? '' : ' · online'}</option>)}
            </select></label>}
      <div class="pref-row"><span>Velocità</span>
        <div class="seg" role="group" aria-label="Velocità">{[[0.85, 'Lenta'], [1, 'Normale'], [1.15, 'Svelta'], [1.3, 'Veloce']].map(([r, l]) => <button key={r} aria-pressed={vp.rate === r} onClick={() => setRate(r)}>{l}</button>)}</div></div>
      <button class="btn" onClick={testVoice}><Icon.listen />Prova la voce</button>
      <p class="muted" style="margin:0;font-size:14px;line-height:1.5">La voce è quella del dispositivo: le voci con «online» o «Google» di solito suonano più naturali. I nomi stranieri vengono letti con una pronuncia corretta a mano.</p>
    </div>
  )
}

// Azzera i progressi, con una conferma in due passi (niente finestre del browser)
export function ResetProgress () {
  const [ask, setAsk] = useState(false)
  const [withSaved, setWithSaved] = useState(false)
  const [done, setDone] = useState('')
  const s = state.value
  const n = Object.keys(s.learned || {}).length, v = Object.keys(s.seen || {}).length, q = Object.keys(s.quiz || {}).length
  return (
    <div style="display:flex;flex-direction:column;gap:10px;border-top:1px solid var(--line);padding-top:14px">
      <div style="font-family:var(--display);font-size:22px">I tuoi progressi</div>
      <p class="muted" style="margin:0;font-size:14px;line-height:1.5">{n} schede segnate come studiate · {v} aperte · {q} risposte ai quiz.</p>
      {!ask && <button class="btn" onClick={() => { setAsk(true); setDone('') }}>Azzera i progressi…</button>}
      {ask && <div style="display:flex;flex-direction:column;gap:10px">
        <p style="margin:0;font-size:15px;line-height:1.5">Le spunte, le schede aperte e i risultati dei quiz verranno cancellati. Non si può annullare: se vuoi, prima esporta un backup da «Salvati».</p>
        <label style="display:flex;gap:8px;align-items:center;font-size:15px"><input type="checkbox" checked={withSaved} onChange={(e) => setWithSaved(e.currentTarget.checked)} />Cancella anche salvati e quaderni</label>
        <div style="display:flex;gap:8px">
          <button class="btn" onClick={() => setAsk(false)}>Annulla</button>
          <button class="btn primary" style="background:var(--d-resp);border-color:var(--d-resp)" onClick={() => { resetProgress(withSaved); setAsk(false); setDone(withSaved ? 'Progressi, salvati e quaderni azzerati.' : 'Progressi azzerati. I salvati sono rimasti.') }}>Sì, azzera</button>
        </div>
      </div>}
      {done && <div role="status" style="font-size:14px">{done}</div>}
    </div>
  )
}
