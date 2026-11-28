# Schemi di Humanitas: regole

Ogni scheda ha uno schema che mostra **come funziona** il concetto: la sequenza di cause ed effetti, le fasi di un esperimento, il confronto tra posizioni. È un componente Preact che disegna un SVG in stile incisione: si anima da solo nel feed e nel quiz (`mode="auto"`), si esplora fase per fase nella scheda (`mode="play"`).

## File
- `src/diagrams/kit.jsx` – pezzi riutilizzabili: `Svg`, `Lbl`, `Arrow`, `ArrowQ`, `Box` (cartiglio), `Bubble` (fumetto), `Person`, `Dog`, `Rat`, `Bell`, `Bowl`, `Fig`, `Seg`, `Slider`, `Readout`, `useAuto`, `Stages`
- `src/diagrams/kit.css` – colori degli schemi e animazioni (`k-flow`, `k-draw`, `k-fade-in`, `k-pulse`, `k-swing`, `k-drop`, `k-rot`, `k-flicker`, `k-slide`)
- `src/diagrams/psicologia.jsx`, `skinner.jsx`, `altre.jsx` – gli schemi
- `src/diagrams/registry.jsx` – il registro `VIS` (chiave della scheda → componente)

## 1. Prima di disegnare
1. Rileggi la voce citata in `source` e scrivi in una riga la catena da mostrare (es. «suono + cibo, ripetuti → il suono da solo provoca salivazione»).
2. Dividila in **fasi**: tante quante servono a quel concetto, né una di più né una di meno (da 2 a 6; un'idea semplice può averne 2, un esperimento con più condizioni 5). Non aggiungere fasi di riepilogo che ripetono il testo, né «prove» con numeri inventati: se un dato conta, va nella fase che lo riguarda. Ogni fase ha un'etichetta breve per il pulsante (`k`) e una spiegazione di una o due frasi (`note`), che compare sotto lo schema nella scheda.
3. Usa `Stages` per gli schemi a fasi; `useAuto` + `Slider`/`Seg` quando c'è una grandezza da far variare (es. il numero della prova in Thorndike).

## 2. Linguaggio visivo (uguale in tutta l'app)
| Significato | Colore (variabile CSS) |
|---|---|
| Stimolo, antecedente, ciò che arriva dall'ambiente | blu indaco `K.S` |
| Risposta, comportamento, azione, parole dette | rosso rubrica `K.R` |
| Rinforzo, conseguenza che fa aumentare | verde `K.plus` |
| Punizione, cibo/oggetto offerto, conseguenza che fa diminuire | ocra `K.minus` |
| Privato, interno, mentale (pensiero, significato) | viola `K.priv`, spesso tratteggiato |
| Luce, sole, legame sociale | oro `K.gold` |

I colori sono variabili CSS: lo stesso schema funziona con la carta «pergamena» e con «lume di candela». Non scrivere colori esadecimali negli schemi.
Testi: Literata 10–13 px per le etichette, IM Fell English (`d`) solo per i titoli dello schema.

## 3. Regole di correttezza
- **Ogni freccia indica un passaggio reale** (causa → effetto, oggetto che passa da A a B, tempo). Niente frecce decorative. Il tratteggio animato (`anim`) scorre nel verso della freccia.
- I fatti dello schema devono coincidere con il testo della scheda e con la fonte (nomi, date, ordine delle fasi, versi di rotazione…). Esempi già verificati: kula = collane in senso orario, bracciali in senso antiorario; Bandura 1965 = modello premiato ≈ nessuna conseguenza > punito, e con incentivo tutti riproducono.
- Grafici: se i dati sono **qualitativi** o simulati, la didascalia lo dice («curve qualitative», «curva illustrativa»). Se sono calcolati (proiezione dell'ombra nella caverna, registri cumulativi simulati con le regole dei programmi), la didascalia dice come.
- Se lo schema semplifica una teoria discussa, la didascalia lo dichiara («schema semplificato», «il dibattito è aperto»).
- Nessuna etichetta sopra un'altra; nessuna linea che attraversa un testo.
- Con le animazioni ferme (impostazione «Animazioni: ferme» o `prefers-reduced-motion`) ogni fase deve restare comprensibile: le linee disegnate con `k-draw` compaiono complete.

## 4. Esempio
```jsx
export function Esempio ({ mode }) {
  const phases = [
    { k: 'Prima', note: 'Che cosa succede all\'inizio.' },
    { k: 'Dopo', note: 'Che cosa cambia.' }
  ]
  return <Stages mode={mode} phases={phases} h={180} label="descrizione per i lettori di schermo"
    caption="Didascalia breve: che cosa rappresentano colori e simboli."
    draw={(i) => <g>…</g>} />
}
```
Registra lo schema in `registry.jsx` e scrivi la chiave nella scheda (`diagram="…"`): `tools/build_data.py` si ferma se la chiave non esiste.

## 5. Verifica prima di pubblicare
1. `python3 tools/build_data.py` e `npm run build` senza errori.
2. Screenshot a 390×844 di ogni fase (Playwright con Chrome), in tema chiaro e scuro, uniti in un foglio unico.
3. Controlla: versi delle frecce, etichette leggibili e non sovrapposte, coerenza con il testo, didascalia che dichiara semplificazioni.
4. Nel feed lo schema non deve nascondere i pulsanti della scheda.
