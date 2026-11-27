// Preferenze di lettura: tema (pergamena / notte), dimensione del testo, animazioni.
// Restano su questo dispositivo (localStorage) e si applicano come attributi su <html>.
import { signal, effect } from '@preact/signals'

const KEY = 'humanitas-lettura'
const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || localStorage.getItem('nosce-lettura')) || {} } catch (e) { return {} } }
const sysDark = typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches
const sysReduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

export const prefs = signal({ theme: sysDark ? 'notte' : 'pergamena', size: 'm', motion: !sysReduced, ...load() })
export const setPref = (k, v) => { prefs.value = { ...prefs.value, [k]: v } }

effect(() => {
  const p = prefs.value
  const h = document.documentElement
  h.dataset.theme = p.theme
  h.dataset.size = p.size
  h.dataset.motion = p.motion ? 'on' : 'off'
  const meta = document.querySelector('meta[name=theme-color]')
  if (meta) meta.content = p.theme === 'notte' ? '#17120C' : '#EFE4CC'
  try { localStorage.setItem(KEY, JSON.stringify(p)) } catch (e) {}
})

// usato dagli schemi: animazioni ferme se l'utente le ha spente
export const motionOn = () => prefs.value.motion
