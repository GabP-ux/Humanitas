// Schemi del pacchetto Psicologia (parte 2): Skinner e l'analisi del comportamento.
import { K, Svg, Lbl, Arrow, ArrowQ, Box, Bubble, Person, Rat, Fig, Readout, Stages, Seg, useAuto } from './kit'

const P = (pts) => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L')

// ---------- Skinner box con registro cumulativo ----------
export function SkinnerBox ({ mode }) {
  const phases = [
    { k: 'Base', note: 'Linea di base: nessun premio. Il ratto esplora e preme la leva solo ogni tanto, per caso: la linea del registro sale piano.' },
    { k: 'Rinforzo', note: 'Ogni pressione fa cadere un bocconcino (i trattini sulla linea). Le pressioni diventano sempre più frequenti: la linea si impenna.' },
    { k: 'Estinzione', note: 'Il cibo smette di arrivare. Dopo un breve scatto di pressioni, il comportamento rallenta fino quasi a fermarsi.' },
    { k: 'Segnale', note: 'Il cibo arriva solo quando la luce è accesa (fasce chiare). Il ratto impara a premere soprattutto allora: la luce è uno stimolo discriminativo.' }
  ]
  const gx = (t) => 224 + t * 1.04, gy = (r) => 150 - r * 1.05
  const curve = (i) => {
    const pts = []; let r = 0; const ticks = []
    for (let t = 0; t <= 100; t += 2) {
      let rate = 0.12
      if (i === 1) rate = 0.15 + 1.0 * Math.min(1, t / 70)
      if (i === 2) rate = t < 14 ? 1.3 : Math.max(0.03, 1.0 * Math.exp(-(t - 14) / 14))
      if (i === 3) rate = (Math.floor(t / 20) % 2 === 0) ? 1.1 : 0.08
      const prev = r; r += rate * 2 * 0.5
      if ((i === 1 || (i === 3 && Math.floor(t / 20) % 2 === 0)) && Math.floor(r / 6) > Math.floor(prev / 6) && t > 4) ticks.push([gx(t), gy(r)])
      pts.push([gx(t), gy(r)])
    }
    return { pts, ticks }
  }
  return <Stages mode={mode} phases={phases} h={176} ms={3000} label="Skinner box e registro cumulativo delle pressioni sulla leva"
    caption="A destra il registro cumulativo: sale di un gradino a ogni pressione, quindi più è ripido, più il ratto preme. Curve qualitative."
    draw={(i) => {
      const { pts, ticks } = curve(i)
      const light = i === 3
      return <g>
        <rect x={8} y={22} width={198} height={136} rx="3" fill={K.paper} stroke={K.ink} stroke-width="1.6" />
        {/* luce */}
        <circle cx={186} cy={52} r="8" fill={light ? K.gold : K.fill} stroke={K.ink} stroke-width="1.3" class={light ? 'k-blink' : undefined} />
        <Lbl x={168} y={56} a="end" s={10.5}>luce</Lbl>
        {/* distributore e tubo */}
        <rect x={20} y={2} width={22} height={18} rx="2" fill={K.fill} stroke={K.ink} stroke-width="1.3" />
        <path d="M31 20 V140" stroke={K.ink} stroke-width="1" stroke-dasharray="2 3" opacity=".6" />
        <path d="M16 140 H46 V154 H16 Z" fill={K.fill} stroke={K.ink} stroke-width="1.3" />
        <Lbl x={50} y={151} a="start" s={10.5}>vaschetta</Lbl>
        {(i === 1 || i === 3) && <circle cx={31} cy={32} r="4" fill={K.minus} class="k-drop" />}
        {/* leva */}
        <rect x={194} y={120} width={12} height={8} fill={K.ink} />
        <path d={i === 0 || i === 2 ? 'M194 124 L166 126' : 'M194 124 L166 133'} stroke={K.R} stroke-width="3" stroke-linecap="round" class="k-ease" />
        <Lbl x={184} y={112} c={K.R} s={10.5}>leva</Lbl>
        <Rat x={136} y={146} s={0.95} paw={i === 1 || i === 3} />
        {/* registro */}
        {light && [0, 40, 80].map(t => <rect key={t} x={gx(t)} y={34} width={20 * 1.04} height={116} fill={K.gold} opacity=".16" />)}
        <path d="M222 34 V150 H330" fill="none" stroke={K.ink} stroke-width="1.2" />
        <Lbl x={226} y={30} a="start" s={10}>pressioni</Lbl>
        <Lbl x={330} y={166} a="end" s={10}>tempo →</Lbl>
        <path key={'c' + i} d={P(pts)} fill="none" stroke={K.R} stroke-width="1.8" class="k-draw" style={{ '--len': 1400, '--dur': '2.4s' }} />
        {ticks.map(([x, y], j) => <path key={j} d={`M${x} ${y} l4 5`} stroke={K.plus} stroke-width="1.6" class="k-fade-in" style={{ animationDelay: (x - 224) / 104 * 2.4 + 's' }} />)}
      </g>
    }} />
}

// ---------- Rinforzo e punizione: la tabella 2×2 ----------
export function RinforzoPunizione ({ mode }) {
  const cells = [
    { k: 'R+', t: 'Rinforzo positivo', ex: ['complimento, premio', '→ lo rifà più spesso'], c: K.plus, col: 0, row: 0, note: 'Si AGGIUNGE qualcosa di gradito e il comportamento AUMENTA. Il cane si siede, riceve un bocconcino: si siederà più volentieri.' },
    { k: 'R−', t: 'Rinforzo negativo', ex: ['smette il cicalino', '→ allaccia la cintura'], c: K.plus, col: 1, row: 0, note: 'Si TOGLIE qualcosa di sgradito e il comportamento AUMENTA. Allacci la cintura e il cicalino smette: la allaccerai più spesso. Non è una punizione!' },
    { k: 'P+', t: 'Punizione positiva', ex: ['un rimprovero', '→ lo fa meno'], c: K.minus, col: 0, row: 1, note: 'Si AGGIUNGE qualcosa di sgradito e il comportamento DIMINUISCE. Dice che cosa non fare, ma non che cosa fare.' },
    { k: 'P−', t: 'Punizione negativa', ex: ['niente gioco stasera', '→ lo fa meno'], c: K.minus, col: 1, row: 1, note: 'Si TOGLIE qualcosa di gradito e il comportamento DIMINUISCE: un privilegio sospeso, un time-out, una multa.' }
  ]
  return <Stages mode={mode} phases={cells} h={190} label="Tabella di rinforzo e punizione positivi e negativi"
    caption="Colonne: aggiungere (+) o togliere (−). Righe: il comportamento aumenta (rinforzo) o diminuisce (punizione)."
    draw={(i) => <g>
      <Lbl x={132} y={18} c={K.ink} s={12.5} b>+ aggiungere</Lbl>
      <Lbl x={264} y={18} c={K.ink} s={12.5} b>− togliere</Lbl>
      <Lbl x={2} y={70} a="start" c={K.plus} s={11} b>↑ aumenta</Lbl>
      <Lbl x={2} y={84} a="start" c={K.plus} s={10.5} it>rinforzo</Lbl>
      <Lbl x={2} y={142} a="start" c={K.minus} s={11} b>↓ dimi-</Lbl><Lbl x={2} y={155} a="start" c={K.minus} s={11} b>nuisce</Lbl>
      <Lbl x={2} y={169} a="start" c={K.minus} s={10.5} it>punizione</Lbl>
      {cells.map((c, j) => {
        const x = 68 + c.col * 132, y = 28 + c.row * 80, on = i === j
        return <g key={c.k} opacity={on ? 1 : 0.5} class="k-ease">
          <rect x={x} y={y} width={128} height={76} rx="4" fill={on ? K.paper : 'none'} stroke={c.c} stroke-width={on ? 2.4 : 1.2} />
          <Lbl x={x + 64} y={y + 22} c={c.c} s={12.5} b>{c.t}</Lbl>
          <Lbl x={x + 64} y={y + 44} s={11}>{c.ex[0]}</Lbl>
          <Lbl x={x + 64} y={y + 60} s={11} it>{c.ex[1]}</Lbl>
        </g>
      })}
    </g>} />
}

// ---------- Programmi di rinforzo: registri cumulativi ----------
const seq = (arr) => { let k = 0; return () => arr[k++ % arr.length] }
function simulate (type) {
  const pts = [[0, 0]]; const ticks = []
  let r = 0, acc = 0, last = 0, pauseUntil = -1, count = 0
  const nextVR = seq([4, 15, 8, 13, 6, 11, 17, 3, 12, 9, 14, 7]); let needVR = nextVR()
  const nextVI = seq([6, 22, 11, 18, 9, 25, 14, 8, 20, 17]); let needVI = nextVI()
  for (let t = 0.25; t <= 100; t += 0.25) {
    let rate = 0
    if (type === 'FR') rate = t < pauseUntil ? 0 : 1.6
    if (type === 'VR') rate = 1.75
    if (type === 'FI') rate = Math.min(2, 2 * ((t - last) / 15) ** 2)
    if (type === 'VI') rate = 0.7
    acc += rate * 0.25
    while (acc >= 1) {
      acc -= 1; r += 1; count += 1
      let rein = false
      if (type === 'FR' && count % 10 === 0) { rein = true; pauseUntil = t + 5 }
      if (type === 'VR' && count >= needVR) { rein = true; count = 0; needVR = nextVR() }
      if (type === 'FI' && t - last >= 15) { rein = true; last = t }
      if (type === 'VI' && t - last >= needVI) { rein = true; last = t; needVI = nextVI() }
      if (rein) ticks.push([t, r])
    }
    pts.push([t, r])
  }
  return { pts, ticks, r }
}
const SIM = { FR: simulate('FR'), VR: simulate('VR'), FI: simulate('FI'), VI: simulate('VI') }
export function Programmi ({ mode }) {
  const phases = [
    { k: 'Rapporto fisso', t: 'FR', note: 'Premio ogni 10 risposte. Si risponde in fretta, poi c\'è una pausa dopo ogni premio: la linea fa «scalini».' },
    { k: 'Rapporto variabile', t: 'VR', note: 'Premio in media ogni 10 risposte, ma non si sa quando. Si risponde moltissimo e senza pause: lo schema delle slot machine.' },
    { k: 'Intervallo fisso', t: 'FI', note: 'Premio alla prima risposta dopo 15 unità di tempo. Subito dopo il premio quasi niente, poi sempre più risposte verso la scadenza: il «festone».' },
    { k: 'Intervallo variabile', t: 'VI', note: 'Premio alla prima risposta dopo un tempo che cambia ogni volta (in media 15). Ritmo moderato e costante, come chi controlla le notifiche.' }
  ]
  const [i, setI] = useAuto(mode, [0, 1, 2, 3], 3200)
  const s = SIM[phases[i].t]
  const X = (t) => 40 + t * 2.8, Y = (r) => 158 - r * 0.68
  return (
    <Fig caption="Registri cumulativi simulati con le regole di ogni programma (stessa scala per tutti): andamento qualitativo, come in Ferster e Skinner (1957)."
      note={mode === 'play' ? phases[i].note : null}
      readout={mode === 'play' && <Readout items={[['risposte', String(s.r)], ['premi', String(s.ticks.length), K.plus]]} />}
      controls={mode === 'play' && <Seg value={i} set={setI} label="Programma di rinforzo" options={phases.map((p, j) => [j, p.k])} />}>
      <Svg h={180} label={'Registro cumulativo: ' + phases[i].k}>
        <Lbl x={12} y={20} a="start" c={K.ink} s={15} d>{phases[i].k}</Lbl>
        <path d="M38 30 V158 H326" fill="none" stroke={K.ink} stroke-width="1.2" />
        <Lbl x={34} y={44} a="end" s={10} transform="rotate(-90 30 94)">risposte totali</Lbl>
        <Lbl x={326} y={174} a="end" s={10}>tempo →</Lbl>
        {Object.keys(SIM).filter(k => k !== phases[i].t).map(k => <path key={k} d={P(SIM[k].pts.filter((_, j) => j % 4 === 0).map(([t, r]) => [X(t), Y(r)]))} fill="none" stroke={K.muted} stroke-width="1" opacity=".25" />)}
        <path key={'p' + i} d={P(s.pts.filter((_, j) => j % 2 === 0).map(([t, r]) => [X(t), Y(r)]))} fill="none" stroke={K.R} stroke-width="2" class="k-draw" style={{ '--len': 1400, '--dur': '2.6s' }} />
        {s.ticks.map(([t, r], j) => <path key={i + '-' + j} d={`M${X(t)} ${Y(r)} l4 5`} stroke={K.plus} stroke-width="1.8" class="k-fade-in" style={{ animationDelay: t / 100 * 2.6 + 's' }} />)}
        <path d="M250 22 l4 5" stroke={K.plus} stroke-width="1.8" /><Lbl x={258} y={28} a="start" c={K.plus} s={10.5}>= premio</Lbl>
      </Svg>
    </Fig>
  )
}

// ---------- Modellamento ----------
export function Modellamento ({ mode }) {
  const lv = [[15, 30], [80, 100], [170, 200], [320, 345]]   // [livello tipico, criterio] in gradi di rotazione
  const phases = [
    { k: 'Passo 1', note: 'Il piccione si gira appena. Si premia ogni rotazione oltre i 30° (pallini verdi): sono rare ma ci sono.' },
    { k: 'Passo 2', note: 'Le rotazioni sono diventate più ampie. Ora si premia solo oltre i 100°: il criterio si sposta.' },
    { k: 'Passo 3', note: 'Si chiede più di mezzo giro (200°). Le risposte sotto la soglia non vengono premiate e diventano meno frequenti.' },
    { k: 'Obiettivo', note: 'Ora compaiono giri completi, e si premiano solo quelli. Un comportamento che non c\'era è stato costruito a piccoli passi.' }
  ]
  const off = [-0.9, -0.5, -0.2, 0.1, 0.35, 0.6, 0.85, 1, -0.7, 0.45, -0.05, 0.75]
  const ax = (a) => 132 + Math.min(a, 360) / 360 * 190
  const arc = (a, r = 44, cx = 62, cy = 98) => {
    const t = Math.min(a, 359.5) * Math.PI / 180
    return `M${cx} ${cy - r} A${r} ${r} 0 ${a > 180 ? 1 : 0} 1 ${(cx + r * Math.sin(t)).toFixed(1)} ${(cy - r * Math.cos(t)).toFixed(1)}`
  }
  return <Stages mode={mode} phases={phases} h={180} label="Modellamento per approssimazioni successive"
    caption="Ogni pallino è un tentativo: quanto il piccione ha girato. Si premiano (verde) solo quelli oltre la soglia, che a ogni passo si sposta."
    draw={(i) => {
      const [L, C] = lv[i]
      const spread = L * 0.45 + 18
      return <g>
        <circle cx={62} cy={98} r={44} fill={K.paper} stroke={K.line} stroke-width="1.2" stroke-dasharray="3 4" />
        <path d={arc(C)} fill="none" stroke={K.plus} stroke-width="3" class="k-ease" />
        <circle cx={62} cy={98} r="9" fill={K.fill} stroke={K.ink} stroke-width="1.4" />
        <path d="M62 89 l4 -6 l-8 0z" fill={K.ink} />
        <Lbl x={62} y={164} s={11} it>giro richiesto: {C === 345 ? 'completo' : C + '°'}</Lbl>
        <path d={`M132 120 H322`} stroke={K.ink} stroke-width="1.2" />
        {[0, 90, 180, 270, 360].map(a => <g key={a}><path d={`M${ax(a)} 117 V123`} stroke={K.ink} /><Lbl x={ax(a)} y={136} s={10}>{a}°</Lbl></g>)}
        <Lbl x={227} y={156} s={10.5} it>quanto ha girato a ogni tentativo</Lbl>
        <rect x={ax(C)} y={34} width={322 - ax(C)} height={84} fill={K.plus} opacity=".1" class="k-ease" />
        <path d={`M${ax(C)} 30 V120`} stroke={K.plus} stroke-width="2" stroke-dasharray="4 3" class="k-ease" />
        <Lbl x={ax(C) + (i === 3 ? -4 : 4)} y={28} a={i === 3 ? 'end' : 'start'} c={K.plus} s={10.5} b>premio da qui</Lbl>
        {off.map((o, j) => {
          const a = Math.max(2, Math.min(360, L + o * spread)); const ok = a >= C
          return <circle key={j} cx={ax(a)} cy={46 + (j % 6) * 12} r="5" fill={ok ? K.plus : K.paper} stroke={ok ? K.plus : K.muted} stroke-width="1.4" class="k-ease" />
        })}
      </g>
    }} />
}

// ---------- Comportamento verbale: gli operanti di Skinner ----------
export function ComportamentoVerbale ({ mode }) {
  const ops = [
    { k: 'Mand', a: ['ha sete', '(un bisogno)'], r: '«Acqua!»', c: ['riceve', "l'acqua"], ctrl: 'nasce da un bisogno · lo rinforza ciò che chiede', note: 'Mand (da «demand»): una richiesta. È controllato da uno stato di bisogno ed è rinforzato proprio dalla cosa chiesta.' },
    { k: 'Tact', a: ['vede', 'un cane'], r: '«Cane!»', c: ['«Sì,', 'bravo!»'], ctrl: 'nasce da ciò che si vede o si sente', note: 'Tact (da «contact»): dare un nome a qualcosa presente. Lo rinforza l\'approvazione degli altri, non la cosa nominata.' },
    { k: 'Ecoico', a: ['sente', '«gatto»'], r: '«Gatto»', c: ['«Bravo!»', ''], ctrl: 'ripete un suono, punto per punto', note: 'Ecoico: ripetere ciò che si è appena sentito. È così che i bambini cominciano a imparare le parole.' },
    { k: 'Testuale', a: ['legge', 'MELA'], r: '«Mela»', c: ['«Giusto!»', ''], ctrl: 'legge ad alta voce un testo scritto', note: 'Testuale: leggere. Lo stimolo è scritto e la risposta è detta: forme diverse, ma corrispondenza punto per punto.' },
    { k: 'Intra­verbale', a: ['sente', '«Come stai?»'], r: '«Bene!»', c: ['la conversazione', 'continua'], ctrl: 'parole che rispondono ad altre parole', note: 'Intraverbale: una risposta verbale a parole, senza somiglianza con esse. Conversazioni, «uno, due…» → «tre», «la capitale d\'Italia» → «Roma».' },
    { k: 'Auto­clitico', a: ['si chiede', 'se piove'], r: '«Credo che piova»', c: ['chi ascolta sa', 'quanto fidarsi'], ctrl: '«credo che» modifica la frase stessa', note: 'Autoclitico: parole che commentano o modificano le proprie frasi («credo che», «sicuramente», «non»). Cambiano l\'effetto su chi ascolta.' }
  ]
  return <Stages mode={mode} phases={ops} h={170} ms={2600} label="Operanti verbali di Skinner"
    caption="Ogni operante verbale è una contingenza a tre termini: che cosa lo provoca → che cosa si dice → che cosa ne segue."
    draw={(i) => {
      const o = ops[i]
      return <g key={i} class="k-fade-in">
        <Lbl x={168} y={20} c={K.ink} s={16} d>{o.k.replace('­', '')}</Lbl>
        <Box x={4} y={44} w={98} h={64} c={K.S} />
        <Lbl x={53} y={38} c={K.S} s={10.5} b>antecedente</Lbl>
        <Lbl x={53} y={72} s={o.a[1].length > 9 ? 11 : 12}>{o.a[0]}</Lbl><Lbl x={53} y={88} s={o.a[1].length > 9 ? 11 : 12}>{o.a[1]}</Lbl>
        <Arrow x1={104} y1={76} x2={118} y2={76} c={K.ink} anim />
        <Bubble x={120} y={56} w={100} h={34} tx={150} ty={106} text={o.r} c={K.R} s={o.r.length > 10 ? 11 : 13} />
        <Lbl x={170} y={38} c={K.R} s={10.5} b>risposta verbale</Lbl>
        <Arrow x1={222} y1={76} x2={236} y2={76} c={K.ink} anim />
        <Box x={238} y={44} w={94} h={64} c={K.plus} />
        <Lbl x={285} y={38} c={K.plus} s={10.5} b>conseguenza</Lbl>
        <Lbl x={285} y={72} s={o.c[0].length > 12 ? 10.5 : 12}>{o.c[0]}</Lbl><Lbl x={285} y={88} s={o.c[0].length > 12 ? 10.5 : 12}>{o.c[1]}</Lbl>
        <Lbl x={168} y={140} s={12} it>{o.ctrl}</Lbl>
      </g>
    }} />
}

// ---------- Eventi privati: dalla voce al pensiero ----------
export function EventiPrivati ({ mode }) {
  const phases = [
    { k: 'Ad alta voce', note: 'Il bambino conta ad alta voce mentre gioca. Il suo comportamento verbale è pubblico: chi è vicino lo sente.' },
    { k: 'Sottovoce', note: 'Parlare piano costa meno ed evita di disturbare: la voce si riduce a un sussurro, che quasi nessuno sente.' },
    { k: 'Tra sé', note: 'Resta una risposta verbale privata: la stessa attività, senza suono. La può osservare solo chi la fa; per l\'altro c\'è solo silenzio.' },
    { k: 'Dare un nome', note: 'Come impariamo a nominare ciò che sentiamo dentro? Gli altri vedono un segno pubblico (la caduta) e dicono «ti sei fatto male»: la parola si lega alla sensazione privata.' }
  ]
  return <Stages mode={mode} phases={phases} h={176} ms={2600} label="Dal parlare ad alta voce al pensiero come comportamento verbale privato"
    caption="Schema semplificato: il pensiero non è solo verbale. Rosso = parole dette, viola tratteggiato = privato."
    draw={(i) => i < 3
      ? <g>
        <Person x={70} y={92} s={1.25} mouth={i < 2} />
        <Person x={278} y={92} s={1.1} flip />
        <Lbl x={70} y={168} s={11} it>chi parla</Lbl>
        <Lbl x={278} y={168} s={11} it>chi è vicino</Lbl>
        {i === 0 && <g class="k-fade-in">
          <Bubble x={104} y={22} w={124} h={30} tx={96} ty={72} text="«…sette, otto!»" c={K.R} s={13} />
          <g fill="none" stroke={K.R} stroke-width="1.6" class="k-pulse"><path d="M104 88 Q112 96 104 104" /><path d="M112 82 Q124 96 112 110" /><path d="M120 76 Q136 96 120 116" /></g>
          <Arrow x1={140} y1={96} x2={244} y2={86} c={K.R} anim />
          <Lbl x={192} y={116} c={K.R} s={11}>sente tutto</Lbl></g>}
        {i === 1 && <g class="k-fade-in">
          <Bubble x={104} y={34} w={96} h={24} tx={96} ty={74} text="«…sette, otto»" c={K.R} s={11} op={0.7} />
          <g fill="none" stroke={K.R} stroke-width="1.2" opacity=".6"><path d="M104 88 Q110 96 104 104" /></g>
          <Arrow x1={124} y1={96} x2={190} y2={92} c={K.R} dash="3 4" op={0.5} />
          <Lbl x={192} y={116} c={K.muted} s={11}>sente appena</Lbl></g>}
        {i === 2 && <g class="k-fade-in">
          <circle cx={84} cy={40} r="4" fill="none" stroke={K.priv} stroke-width="1.3" stroke-dasharray="2 2" />
          <circle cx={92} cy={30} r="6" fill="none" stroke={K.priv} stroke-width="1.3" stroke-dasharray="2 2" />
          <Bubble x={98} y={4} w={116} h={26} tx={96} ty={22} text="«…sette, otto»" c={K.priv} dash="4 3" s={12} />
          <Lbl x={240} y={42} c={K.muted} s={22} d>…</Lbl>
          <Lbl x={192} y={116} c={K.muted} s={11}>non sente niente</Lbl>
          <Lbl x={156} y={46} c={K.priv} s={10.5}>risposta verbale privata</Lbl></g>}
      </g>
      : <g class="k-fade-in">
        <Person x={250} y={66} s={1.1} flip mouth />
        <Bubble x={150} y={10} w={140} h={26} tx={236} ty={52} text="«Ti sei fatto male!»" c={K.R} s={11.5} />
        <g transform="translate(70 120) rotate(-20)"><Person x={0} y={0} s={0.75} /></g>
        <path d="M44 156 l8 -6 l4 8 l6 -10" stroke={K.minus} stroke-width="1.6" fill="none" />
        <Lbl x={70} y={174} s={10.5} it>segno pubblico: la caduta</Lbl>
        <Arrow x1={196} y1={74} x2={118} y2={104} c={K.R} anim />
        <Bubble x={8} y={40} w={104} h={26} tx={60} ty={86} text="«Mi fa male»" c={K.priv} dash="4 3" s={12} />
        <Lbl x={60} y={32} c={K.priv} s={10.5}>poi lo dirà da solo</Lbl>
      </g>} />
}
