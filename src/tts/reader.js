// Lettura ad alta voce con la sintesi vocale del dispositivo (Web Speech API).
// Il testo viene diviso in frasi: così si può mettere in pausa e riprendere con precisione,
// e si evita il limite di alcuni browser che interrompono le frasi lunghe.
import { signal, effect } from '@preact/signals'
import { perVoce } from './pronunce'

export const ttsOk = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window

const KEY = 'humanitas-voce'
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch (e) { return {} } }
export const voicePrefs = signal({ voice: '', rate: 1, ...load() })
export const setVoicePref = (k, v) => { voicePrefs.value = { ...voicePrefs.value, [k]: v } }
effect(() => { try { localStorage.setItem(KEY, JSON.stringify(voicePrefs.value)) } catch (e) {} })

// stato visibile dall'interfaccia: quale scheda, quale blocco di testo, se sta parlando
export const reading = signal({ id: null, block: null, playing: false, i: 0, n: 0 })

// voci italiane disponibili sul dispositivo
export const itVoices = signal([])
const BUONE = /(natural|neural|enhanced|premium|online|google|siri|alice|federica|elsa|isabella|diego)/i
function refreshVoices () {
  if (!ttsOk) return
  const vs = speechSynthesis.getVoices().filter(v => /^it([-_]|$)/i.test(v.lang))
  vs.sort((a, b) => (BUONE.test(b.name) - BUONE.test(a.name)) || (b.localService === false) - (a.localService === false))
  itVoices.value = vs
}
if (ttsOk) { refreshVoices(); speechSynthesis.addEventListener?.('voiceschanged', refreshVoices) }
const pickVoice = () => itVoices.value.find(v => v.voiceURI === voicePrefs.value.voice) || itVoices.value[0] || null

// blocchi letti di una scheda: [chiave del blocco nell'interfaccia, testo]
export function blocksOf (c) {
  const b = [['head', `${c.name}. ${c.short}`]]
  c.steps.forEach((s, i) => b.push(['step-' + i, s]))
  c.variants.forEach((v, i) => b.push(['var-' + i, `${v.name}. ${v.text}`]))
  if (c.note) b.push(['note', 'Da sapere. ' + c.note])
  return b
}
const frasi = (t) => perVoce(t).split(/(?<=[.!?…])\s+(?=\S)/).map(s => s.trim()).filter(Boolean)

let queue = []; let pos = 0; let token = 0
function speakNext () {
  const my = ++token
  if (pos >= queue.length) { stop(); return }
  const it = queue[pos]
  const u = new SpeechSynthesisUtterance(it.text)
  u.lang = 'it-IT'
  const v = pickVoice(); if (v) u.voice = v
  u.rate = voicePrefs.value.rate || 1
  u.onend = () => { if (my !== token) return; pos++; speakNext() }
  u.onerror = (e) => { if (my !== token) return; if (e.error === 'interrupted' || e.error === 'canceled') return; pos++; speakNext() }
  reading.value = { ...reading.value, block: it.block, playing: true, i: pos, n: queue.length }
  speechSynthesis.speak(u)
}

export function play (c) {
  if (!ttsOk) return
  if (reading.value.id === c.id && queue.length) { resume(); return }
  stop()
  queue = blocksOf(c).flatMap(([block, t]) => frasi(t).map(text => ({ block, text })))
  pos = 0
  reading.value = { id: c.id, block: queue[0]?.block, playing: true, i: 0, n: queue.length }
  speakNext()
}
// la pausa ferma la voce e ricorda la frase: alla ripresa si ricomincia da lì (più affidabile di pause/resume su Android)
export function pause () { token++; speechSynthesis.cancel(); reading.value = { ...reading.value, playing: false } }
export function resume () { if (!queue.length) return; speechSynthesis.cancel(); speakNext() }
export function stop () { token++; if (ttsOk) speechSynthesis.cancel(); queue = []; pos = 0; reading.value = { id: null, block: null, playing: false, i: 0, n: 0 } }
// salta al blocco successivo o precedente (passaggio, approfondimento…)
export function skip (dir) {
  if (!queue.length) return
  const cur = queue[pos]?.block
  if (dir > 0) { let p = pos; while (p < queue.length && queue[p].block === cur) p++; pos = p }
  else {
    let p = pos; while (p > 0 && queue[p - 1].block === cur) p--
    if (pos - p < 2 && p > 0) { const prev = queue[p - 1].block; p--; while (p > 0 && queue[p - 1].block === prev) p-- }
    pos = p
  }
  speechSynthesis.cancel(); speakNext()
}
export function setRate (r) { setVoicePref('rate', r); if (reading.value.playing) { speechSynthesis.cancel(); speakNext() } }
export function testVoice () {
  if (!ttsOk) return
  stop()
  const u = new SpeechSynthesisUtterance(perVoce('Ciao! Questa è la voce che leggerà le schede: Freud, Wittgenstein, Lévi-Strauss e Csikszentmihalyi.'))
  u.lang = 'it-IT'; const v = pickVoice(); if (v) u.voice = v; u.rate = voicePrefs.value.rate || 1
  speechSynthesis.speak(u)
}

// cambiando pagina la lettura si ferma
if (typeof window !== 'undefined') {
  window.addEventListener('hashchange', () => { if (reading.value.id && !location.hash.endsWith('/' + reading.value.id)) stop() })
  window.addEventListener('pagehide', stop)
}
