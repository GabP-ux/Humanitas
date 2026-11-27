// Schemi dell'ondata 3.
import { K, Lbl, Arrow, ArrowQ, Box, Bubble, Person, Stages } from './kit'

const Fig1 = ({ x, y, c = K.ink, fill = K.fill, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op} class="k-ease">
    <circle cx="0" cy="-14" r="5" fill={fill} stroke={c} stroke-width="1.3" />
    <path d="M-7 8 C-7 -4 -4 -7 0 -7 C4 -7 7 -4 7 8 Z" fill={fill} stroke={c} stroke-width="1.3" />
  </g>
)
const Bar = ({ x, base, h, w = 34, c, label, val, on = true }) => (
  <g opacity={on ? 1 : 0.35} class="k-ease">
    <rect x={x} y={h >= 0 ? base - h : base} width={w} height={Math.abs(h)} fill={c} opacity=".8" />
    <Lbl x={x + w / 2} y={(h >= 0 ? base - h : base - h) + (h >= 0 ? -5 : 13)} s={10.5} c={K.ink} b>{val}</Lbl>
    {label && <Lbl x={x + w / 2} y={base + (h >= 0 ? 14 : -6)} s={10} c={K.ink2}>{label}</Lbl>}
  </g>
)
const Gift = ({ x, y, c = K.R }) => (
  <g transform={`translate(${x} ${y})`}><rect x="-12" y="-9" width="24" height="18" rx="1.5" fill={K.paper} stroke={c} stroke-width="1.5" />
    <path d="M0 -9 V9 M-12 -1 H12" stroke={c} stroke-width="1.3" /><path d="M0 -9 C-7 -18 -12 -11 0 -9 C12 -11 7 -18 0 -9" fill="none" stroke={c} stroke-width="1.3" /></g>
)

// ---------- Tre sguardi ----------
export function TreSguardi ({ mode }) {
  const d = [
    ['Psicologia', 'esperimenti, misure', K.R, ['Che cosa prova', 'chi regala?']],
    ['Antropologia', 'lavoro sul campo', K.plus, ['Che regole ha il dono', 'in questa società?']],
    ['Filosofia', 'argomentazione', K.S, ['Esiste un dono', 'disinteressato?']]
  ]
  const phases = [{ k: 'La domanda', note: 'Una domanda semplice: perché le persone si fanno regali? Tre discipline la guardano da lati diversi.' },
    ...d.map(([n, m]) => ({ k: n, note: { Psicologia: 'La psicologia guarda le persone: emozioni, motivazioni, relazioni. Lo studia con esperimenti e misure.', Antropologia: 'L\'antropologia guarda le regole e i significati di una società: chi regala a chi, quando, con quali obblighi. Lo studia vivendo con le persone.', Filosofia: 'La filosofia si chiede che cosa sia davvero un dono e che cosa dobbiamo agli altri. Lo affronta con il ragionamento.' }[n] }))]
  return <Stages mode={mode} phases={phases} h={176} ms={2600} label="La stessa domanda vista da psicologia, antropologia e filosofia"
    caption="Le tre discipline non si escludono: ognuna aggiunge un pezzo alla risposta."
    draw={(i) => <g>
      <Gift x={130} y={24} />
      <Lbl x={150} y={29} a="start" s={12.5} b>Perché ci facciamo regali?</Lbl>
      {d.map(([n, m, c, a], j) => {
        const x = 6 + j * 110, on = i === 0 || i === j + 1
        return <g key={n} opacity={on ? 1 : 0.35} class="k-ease">
          <Arrow x1={168} y1={40} x2={x + 51} y2={60} c={c} w={1.2} head={5} />
          <Box x={x} y={62} w={102} h={46} c={c} label={n} sub={m} s={12} />
          {i === j + 1 && <g class="k-fade-in"><Lbl x={x + 51} y={130} s={10.5} it c={c}>{a[0]}</Lbl><Lbl x={x + 51} y={144} s={10.5} it c={c}>{a[1]}</Lbl></g>}
        </g>
      })}
    </g>} />
}

// ---------- Memoria di lavoro ----------
export function MemoriaLavoro ({ mode }) {
  const phases = [
    { k: 'Le parti', note: 'L\'esecutivo centrale dirige l\'attenzione e coordina tre sistemi: il ciclo fonologico (parole e suoni), il taccuino visuo-spaziale (immagini e posizioni) e il buffer episodico, che collega tutto alla memoria a lungo termine.' },
    { k: 'Raggruppare', note: 'Dieci lettere sparse sono troppe da tenere. Raggruppate in tre sigle conosciute diventano tre soli blocchi: è il chunking.' },
    { k: 'Capacità', note: 'Senza poter ripetere, teniamo circa quattro blocchi alla volta. Se ne arrivano di più, i primi si perdono.' }
  ]
  const letters = 'FBICIANASA'.split('')
  return <Stages mode={mode} phases={phases} h={180} ms={2800} label="Il modello della memoria di lavoro di Baddeley e Hitch"
    caption="Modello di Baddeley e Hitch (1974), con il buffer episodico aggiunto nel 2000. Schema semplificato."
    draw={(i) => <g key={i} class="k-fade-in">
      {i === 0 && <g>
        <Box x={108} y={10} w={120} h={40} c={K.priv} label="esecutivo centrale" sub="dirige l'attenzione" s={11.5} />
        <Box x={6} y={84} w={100} h={44} c={K.S} label="ciclo fonologico" sub="parole, suoni" s={11} />
        <Box x={118} y={84} w={100} h={44} c={K.priv} label="buffer episodico" sub="collega" s={11} />
        <Box x={230} y={84} w={100} h={44} c={K.R} label="taccuino visivo" sub="immagini, posizioni" s={11} />
        {[56, 168, 280].map(x => <Arrow key={x} x1={168} y1={52} x2={x} y2={82} c={K.priv} w={1.2} head={5} />)}
        <rect x={6} y={150} width={324} height={22} rx="3" fill={K.fill} stroke={K.ink} stroke-width="1.2" />
        <Lbl x={168} y={165} s={11}>memoria a lungo termine</Lbl>
        <path d="M168 130 V148" stroke={K.priv} stroke-width="1.4" stroke-dasharray="3 3" />
      </g>}
      {i === 1 && <g>
        <Lbl x={168} y={24} s={11} it>dieci elementi</Lbl>
        {letters.map((l, j) => <g key={j}><rect x={18 + j * 30} y={34} width={26} height={28} rx="3" fill={K.paper} stroke={K.R} /><Lbl x={31 + j * 30} y={53} s={14} c={K.R}>{l}</Lbl></g>)}
        <Arrow x1={168} y1={70} x2={168} y2={96} c={K.ink} anim />
        {['FBI', 'CIA', 'NASA'].map((t, j) => <Box key={t} x={30 + j * 100} y={102} w={80} h={36} c={K.plus} label={t} s={15} />)}
        <Lbl x={168} y={160} s={11} it c={K.plus}>tre blocchi con un significato</Lbl>
      </g>}
      {i === 2 && <g>
        <Lbl x={168} y={22} s={11} it>circa quattro posti</Lbl>
        {[0, 1, 2, 3].map(j => <rect key={j} x={60 + j * 56} y={34} width={46} height={46} rx="4" fill={K.paper} stroke={K.priv} stroke-width="1.6" />)}
        {['7', '3', '9', '1'].map((t, j) => <Lbl key={t} x={83 + j * 56} y={64} s={18} c={K.priv} d>{t}</Lbl>)}
        <g class="k-drip" style={{ animationDuration: '2s' }}><Lbl x={40} y={110} s={18} c={K.muted} d>4</Lbl><Lbl x={300} y={120} s={18} c={K.muted} d>8</Lbl></g>
        <Lbl x={168} y={120} s={11} c={K.R} it>i nuovi spingono fuori i vecchi</Lbl>
      </g>}
    </g>} />
}

// ---------- Zona di sviluppo prossimale ----------
export function ZonaSviluppo ({ mode }) {
  const phases = [
    { k: 'Le zone', note: 'Al centro ciò che il bambino fa da solo; intorno la zona di sviluppo prossimale, ciò che fa con un aiuto; fuori, ciò che è ancora troppo difficile.' },
    { k: 'Con aiuto', note: 'Un compito nella zona (per esempio leggere una parola nuova) riesce con una guida: una domanda, un esempio, una mano su un passaggio. L\'aiuto è un\'impalcatura.' },
    { k: 'Dopo', note: 'Ciò che stava nella zona è diventato autonomo: il cerchio interno si è allargato e la zona si è spostata più in là. L\'impalcatura si toglie.' }
  ]
  const r0 = [38, 38, 62]
  return <Stages mode={mode} phases={phases} h={180} ms={2700} label="La zona di sviluppo prossimale di Vygotskij"
    caption="Schema concettuale: le zone non hanno confini netti e cambiano da compito a compito."
    draw={(i) => <g>
      <circle cx={110} cy={92} r="86" fill={K.paper} stroke={K.muted} stroke-width="1.2" stroke-dasharray="4 4" />
      <circle cx={110} cy={92} r={r0[i] + 30} fill={K.plus} opacity=".14" stroke={K.plus} stroke-width="1.6" class="k-ease" />
      <circle cx={110} cy={92} r={r0[i]} fill={K.fill} stroke={K.ink} stroke-width="1.6" class="k-ease" />
      <Lbl x={110} y={96} s={11.5} b>da solo</Lbl>
      <Lbl x={110} y={92 - r0[i] - 10} s={10.5} c={K.plus} b>con aiuto</Lbl>
      <Lbl x={214} y={18} a="start" s={10.5} c={K.muted}>non ancora</Lbl>
      {i === 1 && <g class="k-fade-in"><circle cx={152} cy={104} r="7" fill={K.R} /><Person x={270} y={88} s={0.85} flip mouth />
        <ArrowQ x1={246} y1={86} cx={200} cy={70} x2={160} y2={100} c={K.R} anim />
        <Lbl x={270} y={154} s={10.5} it>guida esperta</Lbl></g>}
      {i === 2 && <g class="k-fade-in"><circle cx={140} cy={104} r="7" fill={K.R} /><Lbl x={270} y={92} s={11} c={K.plus} b>ora lo fa</Lbl><Lbl x={270} y={108} s={11} c={K.plus} b>da solo</Lbl></g>}
      {i === 0 && <g><circle cx={152} cy={104} r="7" fill={K.R} opacity=".6" /><Lbl x={270} y={100} s={10.5} it c={K.R}>• un compito nuovo</Lbl></g>}
    </g>} />
}

// ---------- Attaccamento ----------
export function Attaccamento ({ mode }) {
  const phases = [
    { k: 'Harlow', note: 'Harlow: i piccoli di scimmia passavano quasi tutto il tempo sulla madre di stoffa, che non dava latte, e andavano da quella di filo solo per mangiare. Il conforto conta più del cibo.' },
    { k: 'Sicuro', note: 'Al ritorno della madre il bambino sicuro la cerca, si fa consolare in fretta e torna a giocare: la madre è una base sicura.' },
    { k: 'Evitante', note: 'Il bambino evitante sembra non reagire all\'uscita e al ritorno ignora o evita la madre, anche se è agitato.' },
    { k: 'Ambivalente', note: 'Il bambino ambivalente è molto turbato; al ritorno cerca il contatto ma resta arrabbiato e fatica a calmarsi.' }
  ]
  return <Stages mode={mode} phases={phases} h={176} ms={2800} label="Le scimmie di Harlow e la situazione strana di Ainsworth"
    caption="Gli ultimi tre schemi mostrano il momento del ritorno della madre nella «situazione strana». Semplificato."
    draw={(i) => i === 0
      ? <g class="k-fade-in">
        <g><rect x={30} y={40} width={50} height={90} rx="20" fill="none" stroke={K.muted} stroke-width="1.4" stroke-dasharray="2 3" />
          {[52, 68, 84, 100, 116].map(y => <path key={y} d={`M30 ${y} H80`} stroke={K.muted} />)}
          <rect x={74} y={66} width={10} height={24} rx="3" fill={K.paper} stroke={K.S} stroke-width="1.4" /><Lbl x={55} y={148} s={10.5}>filo + latte</Lbl></g>
        <g><rect x={200} y={40} width={56} height={90} rx="24" fill={K.fill} stroke={K.minus} stroke-width="1.8" /><Lbl x={228} y={148} s={10.5}>stoffa, niente latte</Lbl></g>
        <circle cx={252} cy={98} r="12" fill={K.paper} stroke={K.ink} stroke-width="1.3" />
        <Lbl x={140} y={34} s={10.5} it>tempo passato sopra</Lbl>
        <path d="M104 102 H176" stroke={K.ink} />
        <rect x={110} y={92} width={14} height={10} fill={K.S} opacity=".8" /><rect x={156} y={44} width={14} height={58} fill={K.minus} opacity=".8" />
        <Lbl x={117} y={116} s={9.5}>filo</Lbl><Lbl x={163} y={116} s={9.5}>stoffa</Lbl>
      </g>
      : <g>
        <Person x={272} y={86} s={0.95} flip />
        <Lbl x={272} y={152} s={10.5} it>la madre rientra</Lbl>
        <circle cx={120} cy={150} r="6" fill={K.gold} /><rect x={140} y={144} width={12} height={12} fill={K.S} opacity=".6" />
        {i === 1 && <g class="k-fade-in"><Person x={190} y={98} s={0.62} /><Arrow x1={210} y1={110} x2={238} y2={104} c={K.plus} anim /><Lbl x={120} y={40} s={11.5} c={K.plus} b>la cerca, si calma, torna a giocare</Lbl>
          <ArrowQ x1={176} y1={130} cx={150} cy={140} x2={132} y2={150} c={K.plus} w={1.2} head={5} dash="3 3" /></g>}
        {i === 2 && <g class="k-fade-in"><Person x={110} y={108} s={0.62} flip /><Lbl x={120} y={40} s={11.5} c={K.minus} b>la ignora, guarda altrove</Lbl></g>}
        {i === 3 && <g class="k-fade-in"><Person x={200} y={98} s={0.62} mouth /><g stroke={K.R} stroke-width="1.4"><path d="M176 72 l-6 -6 M182 66 l-2 -8 M192 66 l2 -8" /></g>
          <Arrow x1={220} y1={110} x2={238} y2={106} c={K.R} w={1.4} /><Lbl x={120} y={40} s={11.5} c={K.R} b>la cerca, ma resta arrabbiato</Lbl></g>}
      </g>} />
}

// ---------- Asch ----------
export function Asch ({ mode }) {
  const phases = [
    { k: 'Da soli', note: 'Quale delle tre linee è lunga come quella a sinistra? Da soli quasi nessuno sbaglia: è la B.' },
    { k: 'Il gruppo', note: 'Sei complici, uno dopo l\'altro, rispondono «A». Il vero partecipante (in rosso) parla per ultimo. In circa un terzo dei casi dice anche lui «A».' },
    { k: 'Un alleato', note: 'Se un solo complice dice la risposta giusta, il gruppo non è più unanime e il conformismo crolla.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={2800} label="L'esperimento di Asch sulle linee"
    caption="Le lunghezze sono come nell'esperimento: la linea giusta è la B. I complici sono d'accordo con lo sperimentatore."
    draw={(i) => <g>
      <rect x={10} y={10} width={150} height={82} rx="3" fill={K.paper} stroke={K.ink} stroke-width="1.2" />
      <path d="M30 26 V76" stroke={K.ink} stroke-width="4" />
      {[['A', 40], ['B', 50], ['C', 64]].map(([l, h], j) => <g key={l}><path d={`M${80 + j * 26} 76 V${76 - h}`} stroke={K.ink} stroke-width="4" /><Lbl x={80 + j * 26} y={88} s={11} b>{l}</Lbl></g>)}
      {i === 0
        ? <g class="k-fade-in"><Fig1 x={250} y={60} s={1.1} c={K.R} fill={K.R} /><Bubble x={268} y={18} w={50} h={26} tx={262} ty={44} text="«B»" c={K.plus} s={13} /></g>
        : [0, 1, 2, 3, 4, 5, 6].map(j => {
          const me = j === 6, ally = i === 2 && j === 2
          const ans = me ? (i === 1 ? 'A?' : 'B') : ally ? 'B' : 'A'
          const x = 26 + j * 46
          return <g key={j}><Fig1 x={x} y={156} s={1} c={me ? K.R : K.ink} fill={me ? K.R : K.fill} />
            <Bubble x={x - 18} y={106} w={36} h={22} tx={x} ty={134} text={'«' + ans + '»'} c={ans === 'B' ? K.plus : me ? K.minus : K.ink} s={11} /></g>
        })}
      {i === 0 && <Lbl x={250} y={110} s={11} it>da solo: quasi nessun errore</Lbl>}
    </g>} />
}

// ---------- Milgram ----------
export function Milgram ({ mode }) {
  const phases = [
    { k: 'Il ruolo', note: 'Lo sperimentatore (in camice) assegna i ruoli: il partecipante fa l\'«insegnante» e sta al generatore; l\'«allievo», un attore, è legato nella stanza accanto.' },
    { k: 'Le scosse', note: 'A ogni errore la scossa sale di 15 volt. L\'allievo protesta, grida, poi tace. Se l\'insegnante esita, lo sperimentatore insiste: «L\'esperimento richiede che lei continui».' },
    { k: 'Risultati', note: 'Nella versione base il 65% arrivò a 450 volt. Con la vittima nella stessa stanza, con la mano da tenere sulla piastra o con lo sperimentatore al telefono, l\'obbedienza calò molto.' }
  ]
  const res = [['base', 65], ['vittima vicina', 40], ['mano sulla piastra', 30], ['ordini al telefono', 20.5]]
  return <Stages mode={mode} phases={phases} h={180} ms={3000} label="L'esperimento di Milgram sull'obbedienza"
    caption="Le scosse erano finte, ma i partecipanti non lo sapevano. Percentuali da Milgram (1974): quanti arrivarono a 450 volt."
    draw={(i) => i < 2
      ? <g>
        <Person x={46} y={86} s={0.9} mouth={i === 1} />
        <Lbl x={46} y={150} s={10.5} it>sperimentatore</Lbl>
        <Person x={130} y={96} s={0.8} />
        <Lbl x={130} y={150} s={10.5} it>insegnante</Lbl>
        <rect x={160} y={110} width={100} height={26} rx="2" fill={K.fill} stroke={K.ink} stroke-width="1.2" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map(j => <rect key={j} x={164 + j * 12} y={116} width={8} height={10} fill={i === 1 && j < 6 ? K.minus : K.paper} stroke={K.ink} stroke-width=".6" />)}
        <Lbl x={164} y={148} a="start" s={9.5}>15 V</Lbl><Lbl x={258} y={148} a="end" s={9.5}>450 V</Lbl>
        <rect x={270} y={14} width={4} height={160} fill={K.ink} />
        <Person x={308} y={96} s={0.7} flip />
        <Lbl x={306} y={150} s={10.5} it>allievo</Lbl>
        {i === 1 && <g class="k-fade-in"><Bubble x={8} y={8} w={150} h={26} tx={52} ty={50} text="«Lei deve continuare»" c={K.ink} s={11} />
          <Bubble x={240} y={8} w={86} h={26} tx={300} ty={60} text="«Basta!»" c={K.R} s={12} />
          <Arrow x1={226} y1={106} x2={286} y2={86} c={K.minus} anim /></g>}
      </g>
      : <g class="k-fade-in">
        <path d="M40 150 H326" stroke={K.ink} />
        {res.map(([l, v], j) => <g key={l}><Bar x={56 + j * 70} base={150} h={v * 1.6} w={38} c={j ? K.muted : K.R} val={String(v).replace('.', ',') + '%'} />
          <Lbl x={75 + j * 70} y={166} s={9.5}>{l.split(' ')[0]}</Lbl><Lbl x={75 + j * 70} y={177} s={9.5}>{l.split(' ').slice(1).join(' ')}</Lbl></g>)}
      </g>} />
}

// ---------- Dissonanza cognitiva ----------
export function Dissonanza ({ mode }) {
  const phases = [
    { k: 'Il compito', note: 'Un\'ora a girare pioli su una tavola: un compito noiosissimo.' },
    { k: 'La bugia', note: 'Poi si chiede di dire al prossimo partecipante che è stato interessante. Alcuni ricevono 1 dollaro, altri 20.' },
    { k: 'Il risultato', note: 'Quanto è stato piacevole il compito? Chi ha preso 20 dollari ha una giustificazione e lo giudica noioso. Chi ha preso 1 dollaro no: per ridurre la dissonanza, cambia idea e lo giudica più piacevole.' }
  ]
  const data = [['nessuna bugia', -0.45, K.muted], ['1 dollaro', 1.35, K.R], ['20 dollari', -0.05, K.S]]
  return <Stages mode={mode} phases={phases} h={180} ms={2900} label="L'esperimento di Festinger e Carlsmith sulla dissonanza cognitiva"
    caption="Valori medi di gradimento del compito su una scala da −5 a +5 (Festinger e Carlsmith, 1959)."
    draw={(i) => <g>
      {i === 0 && <g class="k-fade-in">
        <rect x={100} y={60} width={136} height={70} rx="3" fill={K.fill} stroke={K.ink} stroke-width="1.3" />
        {Array.from({ length: 12 }, (_, j) => <circle key={j} cx={116 + (j % 6) * 21} cy={80 + Math.floor(j / 6) * 28} r="6" fill={K.paper} stroke={K.ink} />)}
        <Lbl x={168} y={44} s={12} it>girare i pioli, per un'ora</Lbl>
        <Lbl x={168} y={156} s={18} d c={K.muted}>z z z</Lbl>
      </g>}
      {i === 1 && <g class="k-fade-in">
        <Person x={90} y={88} s={0.95} mouth />
        <Bubble x={110} y={20} w={150} h={26} tx={112} ty={64} text="«Era interessante!»" c={K.R} s={12} />
        <Person x={270} y={96} s={0.8} flip />
        <rect x={20} y={152} width={50} height={24} rx="3" fill={K.paper} stroke={K.plus} stroke-width="1.4" /><Lbl x={45} y={168} s={11} c={K.plus} b>$1</Lbl>
        <Lbl x={92} y={168} s={11}>oppure</Lbl>
        <rect x={116} y={152} width={50} height={24} rx="3" fill={K.paper} stroke={K.plus} stroke-width="1.4" /><Lbl x={141} y={168} s={11} c={K.plus} b>$20</Lbl>
      </g>}
      {i === 2 && <g class="k-fade-in">
        <path d="M30 100 H316" stroke={K.ink} /><Lbl x={26} y={104} a="end" s={9.5}>0</Lbl>
        <Lbl x={30} y={22} a="start" s={10.5} it>quanto è piacevole il compito?</Lbl>
        {data.map(([l, v, c], j) => <Bar key={l} x={60 + j * 90} base={100} h={v * 36} w={50} c={c} val={(v > 0 ? '+' : '') + String(v).replace('.', ',')} label={l} />)}
      </g>}
    </g>} />
}

// ---------- Euristiche e bias ----------
export function Euristiche ({ mode }) {
  const phases = [
    { k: 'Ancoraggio', note: 'Una ruota truccata si ferma su 10 o su 65. Poi: quanti paesi africani ci sono all\'ONU, in percentuale? Stime medie: 25% dopo il 10, 45% dopo il 65. Il numero casuale fa da ancora.' },
    { k: 'Disponibilità', note: 'Giudichiamo frequente ciò che ci viene in mente facilmente. Gli incidenti aerei fanno notizia, quelli stradali molto meno: così l\'aereo sembra più pericoloso, anche se per chilometro percorso è molto più sicuro.' },
    { k: 'Linda', note: 'Linda è impegnata nelle cause sociali. È più probabile che sia «bancaria» o «bancaria e femminista»? Molti scelgono la seconda, ma le bancarie femministe sono solo una parte delle bancarie.' }
  ]
  return <Stages mode={mode} phases={phases} h={180} ms={3000} label="Tre euristiche di Tversky e Kahneman"
    caption="Esperimenti di Tversky e Kahneman (1974, 1983). Le barre della disponibilità sono qualitative."
    draw={(i) => <g key={i} class="k-fade-in">
      {i === 0 && <g>
        {[[70, '10', '25%', K.S], [250, '65', '45%', K.R]].map(([x, n, s, c]) => <g key={n}>
          <circle cx={x} cy={62} r="38" fill={K.paper} stroke={c} stroke-width="1.6" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map(j => <path key={j} d={`M${x} 62 L${x + 38 * Math.cos(j * 0.785)} ${62 + 38 * Math.sin(j * 0.785)}`} stroke={c} opacity=".3" />)}
          <path d={`M${x} 16 l-5 -8 h10 z`} fill={c} />
          <Lbl x={x} y={70} s={22} d c={c}>{n}</Lbl>
          <Arrow x1={x} y1={104} x2={x} y2={124} c={c} />
          <Lbl x={x} y={146} s={11}>stima media</Lbl><Lbl x={x} y={166} s={18} c={c} b>{s}</Lbl>
        </g>)}
      </g>}
      {i === 1 && <g>
        {[['aereo', 'in TV', 'rischio reale', 118, 22, 112], ['auto', 'in TV', 'rischio reale', 238, 20, 22]].map(([t, , , x, h1, h2]) => <g key={t}>
          <Lbl x={x} y={20} s={12} b>{t}</Lbl>
          <rect x={x - 40} y={140 - (t === 'aereo' ? 100 : 30)} width={30} height={t === 'aereo' ? 100 : 30} fill={K.minus} opacity=".75" />
          <rect x={x + 10} y={140 - (t === 'aereo' ? 12 : 90)} width={30} height={t === 'aereo' ? 12 : 90} fill={K.S} opacity=".75" />
        </g>)}
        <path d="M60 140 H300" stroke={K.ink} />
        <rect x={64} y={156} width={10} height={10} fill={K.minus} /><Lbl x={78} y={165} a="start" s={10.5}>quanto se ne parla</Lbl>
        <rect x={210} y={156} width={10} height={10} fill={K.S} /><Lbl x={224} y={165} a="start" s={10.5}>rischio reale</Lbl>
      </g>}
      {i === 2 && <g>
        <ellipse cx={136} cy={92} rx="112" ry="70" fill={K.paper} stroke={K.S} stroke-width="1.6" />
        <Lbl x={96} y={60} s={13} c={K.S} b>bancarie</Lbl>
        <ellipse cx={180} cy={110} rx="52" ry="32" fill={K.R} opacity=".15" stroke={K.R} stroke-width="1.6" />
        <Lbl x={180} y={106} s={11} c={K.R} b>bancarie</Lbl><Lbl x={180} y={120} s={11} c={K.R} b>e femministe</Lbl>
        <Lbl x={254} y={30} a="start" s={10} it>una parte</Lbl><Lbl x={254} y={43} a="start" s={10} it>non può essere</Lbl><Lbl x={254} y={56} a="start" s={10} it>più grande</Lbl><Lbl x={254} y={69} a="start" s={10} it>del tutto</Lbl>
      </g>}
    </g>} />
}

// ---------- Motivazione intrinseca ----------
export function Motivazione ({ mode }) {
  const phases = [
    { k: 'Tre gruppi', note: 'Bambini a cui piace disegnare. Gruppo 1: disegnano per un attestato promesso. Gruppo 2: ricevono l\'attestato a sorpresa. Gruppo 3: nessun premio.' },
    { k: 'Dopo', note: 'Settimane dopo, nel gioco libero, chi aveva disegnato per il premio promesso usa i pennarelli molto meno; gli altri due gruppi disegnano più o meno come prima.' }
  ]
  const g = [['premio promesso', 8, K.minus, 'molto meno'], ['premio a sorpresa', 17, K.plus, 'come prima'], ['nessun premio', 17, K.S, 'come prima']]
  return <Stages mode={mode} phases={phases} h={176} ms={3200} label="L'esperimento di Lepper, Greene e Nisbett sull'effetto di sovragiustificazione"
    caption="Tempo libero passato a disegnare nelle settimane successive (Lepper, Greene e Nisbett, 1973). Barre qualitative."
    draw={(i) => <g>
      {g.map(([l, v, c, q], j) => {
        const x = 20 + j * 108
        return <g key={l}>
          <Fig1 x={x + 22} y={44} s={0.9} />
          <path d={`M${x + 34} 44 l14 -10`} stroke={c} stroke-width="3" stroke-linecap="round" />
          {j < 2 && <g><rect x={x + 54} y={20} width={22} height={16} fill={K.paper} stroke={c} /><path d={`M${x + 58} 28 h14`} stroke={c} /></g>}
          <Lbl x={x + 44} y={74} s={10.5} c={c} b>{l}</Lbl>
          {i === 1 && <Bar x={x + 26} base={160} h={v * 3.6} w={36} c={c} val={q} />}
        </g>
      })}
      {i === 1 && <path d="M20 160 H326" stroke={K.ink} />}
      {i === 0 && <Lbl x={168} y={130} s={11} it>prima fase: tutti disegnano volentieri</Lbl>}
    </g>} />
}

// ---------- Freud ----------
export function Freud ({ mode }) {
  const phases = [
    { k: 'Iceberg', note: 'Prima topica: il conscio è la punta che emerge; il preconscio è appena sotto la superficie, si può richiamare; l\'inconscio è la parte enorme e profonda.' },
    { k: 'Es, Io, Super-io', note: 'Seconda topica: l\'Es spinge con le pulsioni, il Super-io impone divieti e ideali, la realtà pone i suoi limiti. L\'Io media tra tutti e tre.' },
    { k: 'Difese', note: 'Un desiderio inaccettabile viene rimosso, spinto nell\'inconscio. Ma non sparisce: torna travestito nei sogni, nei lapsus, nei sintomi.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="Il modello della mente di Freud"
    caption="Schema semplificato. L'immagine dell'iceberg non è di Freud, ma è il modo più usato per spiegare la sua prima topica."
    draw={(i) => <g>
      {i === 0 && <g class="k-fade-in">
        <path d="M0 56 H336" stroke={K.S} stroke-width="1.6" stroke-dasharray="6 4" />
        <path d="M150 56 L168 22 L190 56 Z" fill={K.paper} stroke={K.ink} stroke-width="1.5" />
        <path d="M150 56 L96 120 L120 176 L230 180 L256 118 L190 56 Z" fill={K.fill} stroke={K.ink} stroke-width="1.5" />
        <path d="M120 88 H222" stroke={K.ink} stroke-dasharray="3 3" />
        <Lbl x={270} y={42} a="start" s={11.5} b>conscio</Lbl>
        <Lbl x={240} y={78} a="start" s={11.5} b>preconscio</Lbl>
        <Lbl x={176} y={138} s={14} b c={K.priv}>inconscio</Lbl>
      </g>}
      {i === 1 && <g class="k-fade-in">
        <Box x={128} y={66} w={80} h={44} c={K.ink} label="Io" sub="media" s={15} />
        <Box x={8} y={124} w={96} h={44} c={K.R} label="Es" sub="pulsioni" s={14} />
        <Box x={8} y={10} w={96} h={44} c={K.S} label="Super-io" sub="divieti, ideali" s={13} />
        <Box x={232} y={66} w={96} h={44} c={K.plus} label="realtà" sub="limiti" s={13} />
        <Arrow x1={104} y1={140} x2={128} y2={104} c={K.R} anim /><Arrow x1={104} y1={36} x2={128} y2={72} c={K.S} anim /><Arrow x1={230} y1={88} x2={210} y2={88} c={K.plus} anim />
      </g>}
      {i === 2 && <g class="k-fade-in">
        <path d="M0 60 H336" stroke={K.S} stroke-width="1.6" stroke-dasharray="6 4" />
        <Lbl x={8} y={52} a="start" s={10.5} c={K.S}>coscienza</Lbl>
        <Box x={40} y={14} w={110} h={34} c={K.R} label="desiderio" sub="inaccettabile" s={11.5} />
        <Arrow x1={95} y1={52} x2={95} y2={140} c={K.R} w={2} anim />
        <Lbl x={100} y={100} a="start" s={11} c={K.R} b>rimozione</Lbl>
        <circle cx={95} cy={156} r="10" fill={K.R} opacity=".6" />
        <ArrowQ x1={110} y1={152} cx={200} cy={150} x2={220} y2={64} c={K.priv} dash="4 3" />
        {['sogni', 'lapsus', 'sintomi'].map((t, j) => <Box key={t} x={196 + j * 46} y={14} w={44} h={26} c={K.priv} label={t} s={10} />)}
        <Lbl x={260} y={110} s={10.5} it c={K.priv}>ritorna travestito</Lbl>
      </g>}
    </g>} />
}

// ---------- Cultura ----------
export function Cultura ({ mode }) {
  const phases = [
    { k: 'Ciò che si vede', note: 'La parte visibile di una cultura: cibi, abiti, feste, musica, lingua. È ciò che notiamo per primo quando viaggiamo.' },
    { k: 'Ciò che non si vede', note: 'Sotto ci sono valori, regole, idee di tempo, di famiglia, di rispetto, di pudore: date per scontate da chi ci vive, quasi invisibili.' },
    { k: 'Si impara', note: 'La cultura non si eredita con i geni: lo stesso neonato, cresciuto in una famiglia o in un\'altra, parlerà un\'altra lingua e avrà altre abitudini.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={2800} label="L'iceberg della cultura e la cultura come cosa appresa"
    caption="Modello dell'iceberg reso popolare da Edward T. Hall: una semplificazione, perché i due livelli sono collegati."
    draw={(i) => i < 2
      ? <g>
        <path d="M0 64 H336" stroke={K.S} stroke-width="1.6" stroke-dasharray="6 4" />
        <path d="M132 64 L168 14 L204 64 Z" fill={K.paper} stroke={K.ink} stroke-width="1.5" />
        <path d="M132 64 L70 130 L110 182 L238 182 L268 128 L204 64 Z" fill={K.fill} stroke={K.ink} stroke-width="1.5" opacity={i ? 1 : 0.35} class="k-ease" />
        {['cibo', 'abiti', 'feste', 'lingua'].map((t, j) => <Lbl key={t} x={[40, 80, 256, 296][j]} y={[30, 52, 30, 52][j]} s={11.5} c={K.R} b>{t}</Lbl>)}
        {i === 1 && ['valori', 'regole', 'idea di tempo', 'famiglia', 'rispetto'].map((t, j) => <Lbl key={t} x={[130, 214, 120, 222, 168][j]} y={[96, 96, 132, 132, 166][j]} s={11.5} c={K.priv} b class="k-fade-in">{t}</Lbl>)}
      </g>
      : <g class="k-fade-in">
        <circle cx={60} cy={92} r="14" fill={K.paper} stroke={K.ink} stroke-width="1.4" /><Lbl x={60} y={124} s={10.5} it>neonato</Lbl>
        <Arrow x1={78} y1={84} x2={176} y2={46} c={K.R} anim /><Arrow x1={78} y1={100} x2={176} y2={140} c={K.S} anim />
        <Box x={180} y={20} w={150} h={52} c={K.R} label="cresce a Napoli" sub="italiano, pranzo alle 13" s={12} />
        <Box x={180} y={114} w={150} h={52} c={K.S} label="cresce a Tokyo" sub="giapponese, inchino" s={12} />
      </g>} />
}

// ---------- Sapir-Whorf ----------
export function SapirWhorf ({ mode }) {
  const phases = [
    { k: 'Forte o debole', note: 'Versione forte: la lingua è una gabbia, si pensa solo ciò che si può dire (abbandonata). Versione debole: la lingua è una lente, rende più facile notare certe cose.' },
    { k: 'I blu russi', note: 'In italiano c\'è «blu» (e «azzurro», ma come sfumatura); in russo goluboj e sinij sono due colori di base distinti. Chi parla russo distingue un po\' più in fretta due blu che cadono sui due lati del confine.' },
    { k: 'Nord, non sinistra', note: 'In guugu yimithirr non si dice «la tazza a sinistra», ma «la tazza a nord». Chi parla questa lingua sa sempre dove sono i punti cardinali, anche al chiuso.' }
  ]
  const blues = ['#BFD7F2', '#9CC2EC', '#78A9E0', '#4E86CC', '#2E62AA', '#1D4585', '#132E5E']
  return <Stages mode={mode} phases={phases} h={176} ms={3000} label="L'ipotesi della relatività linguistica"
    caption="Esempi da studi sul russo (Winawer e altri, 2007) e sul guugu yimithirr (Haviland, Levinson). Effetti reali ma piccoli."
    draw={(i) => <g key={i} class="k-fade-in">
      {i === 0 && <g>
        <Person x={70} y={88} s={0.9} />
        {[40, 52, 64, 76, 88, 100].map(x => <path key={x} d={`M${x} 40 V150`} stroke={K.R} stroke-width="1.6" />)}
        <path d="M34 40 H106 M34 150 H106" stroke={K.R} stroke-width="2" />
        <Lbl x={70} y={170} s={11} c={K.R} b>gabbia (forte) ✗</Lbl>
        <Person x={250} y={88} s={0.9} />
        <circle cx={280} cy={70} r="14" fill="none" stroke={K.plus} stroke-width="2" /><path d="M290 80 L304 94" stroke={K.plus} stroke-width="3" />
        <Lbl x={250} y={170} s={11} c={K.plus} b>lente (debole) ✓</Lbl>
      </g>}
      {i === 1 && <g>
        {blues.map((b, j) => <rect key={j} x={28 + j * 40} y={60} width={40} height={44} fill={b} />)}
        <path d="M28 52 V46 H308 V52" fill="none" stroke={K.ink} stroke-width="1.4" />
        <Lbl x={168} y={38} s={12} b>italiano: blu</Lbl>
        <path d="M28 112 V118 H146 V112 M150 112 V118 H308 V112" fill="none" stroke={K.ink} stroke-width="1.4" />
        <Lbl x={87} y={136} s={12} b>goluboj</Lbl><Lbl x={229} y={136} s={12} b>sinij</Lbl>
        <Lbl x={168} y={160} s={11} it>russo: due colori di base</Lbl>
      </g>}
      {i === 2 && <g>
        <rect x={50} y={110} width={160} height={8} fill={K.fill} stroke={K.ink} />
        <path d="M80 110 v-16 h18 v16 z" fill={K.paper} stroke={K.ink} /><Person x={150} y={70} s={0.7} />
        <Bubble x={8} y={14} w={130} h={26} tx={70} ty={70} text="«a sinistra»" c={K.muted} s={11.5} />
        <Bubble x={150} y={14} w={130} h={26} tx={160} ty={44} text="«a nord»" c={K.plus} s={12} />
        <g transform="translate(286 110)"><circle r="26" fill={K.paper} stroke={K.ink} /><path d="M0 -20 L6 0 L0 20 L-6 0 Z" fill={K.R} /><Lbl x={0} y={-30} s={11} b>N</Lbl></g>
        <Lbl x={130} y={150} s={11} it>stessa scena, due modi di dirla</Lbl>
      </g>}
    </g>} />
}

// ---------- Hume ----------
export function Hume ({ mode }) {
  const phases = [
    { k: 'Il biliardo', note: 'Una palla colpisce l\'altra, che si muove. Vediamo due movimenti, uno dopo l\'altro. La «forza» che li lega non la vediamo.' },
    { k: 'L\'abitudine', note: 'Dopo molte ripetizioni, appena vediamo il primo evento ci aspettiamo il secondo. Per Hume la causa è questa attesa nata dall\'abitudine.' },
    { k: 'Il pollo', note: 'Ogni giorno il contadino porta il cibo: il pollo si aspetta che succeda sempre. Il centesimo giorno gli tira il collo. La regolarità passata non garantiva il futuro.' }
  ]
  return <Stages mode={mode} phases={phases} h={176} ms={3000} label="Hume, la causalità e il problema dell'induzione"
    caption="L'esempio del pollo è di Bertrand Russell (1912), spesso raccontato con un tacchino."
    draw={(i) => <g key={i} class="k-fade-in">
      {i === 0 && <g>
        <rect x={10} y={40} width={316} height={90} rx="6" fill={K.plus} opacity=".12" stroke={K.plus} />
        <circle cx={70} cy={86} r="14" fill={K.paper} stroke={K.ink} stroke-width="1.5" /><Arrow x1={88} y1={86} x2={140} y2={86} c={K.R} anim />
        <circle cx={160} cy={86} r="14" fill={K.R} opacity=".8" /><Arrow x1={178} y1={86} x2={250} y2={86} c={K.R} anim />
        <Lbl x={70} y={120} s={10.5}>A si muove</Lbl><Lbl x={160} y={120} s={10.5}>poi B si muove</Lbl>
        <Lbl x={160} y={24} s={22} d c={K.priv}>?</Lbl><Lbl x={240} y={28} s={11} it c={K.priv}>la «forza» non si vede</Lbl>
      </g>}
      {i === 1 && <g>
        {[0, 1, 2, 3].map(j => <g key={j}><circle cx={30 + j * 60} cy={60} r="7" fill={K.paper} stroke={K.ink} /><Arrow x1={38 + j * 60} y1={60} x2={56 + j * 60} y2={60} c={K.R} head={5} /><circle cx={64 + j * 60} cy={60} r="7" fill={K.R} opacity=".8" /></g>)}
        <Lbl x={140} y={36} s={11} it>A poi B, A poi B, A poi B…</Lbl>
        <circle cx={60} cy={130} r="9" fill={K.paper} stroke={K.ink} />
        <Arrow x1={72} y1={130} x2={150} y2={130} c={K.priv} dash="4 3" />
        <circle cx={166} cy={130} r="9" fill="none" stroke={K.R} stroke-dasharray="3 2" />
        <Lbl x={250} y={126} s={11} c={K.priv} b>mi aspetto B</Lbl><Lbl x={250} y={142} s={10.5} it>per abitudine</Lbl>
      </g>}
      {i === 2 && <g>
        <path d="M14 120 H322" stroke={K.ink} />
        {[1, 2, 3, 4, 5, 6, 7, 8].map(j => <g key={j}><circle cx={14 + j * 30} cy={106} r="5" fill={K.minus} /><Lbl x={14 + j * 30} y={136} s={9}>{j}</Lbl></g>)}
        <Lbl x={272} y={106} s={14}>…</Lbl>
        <Lbl x={308} y={110} s={20} c={K.R} b>✗</Lbl><Lbl x={308} y={136} s={9}>100</Lbl>
        <Lbl x={140} y={40} s={11.5} it>ogni giorno cibo → «sarà sempre così»</Lbl>
        <Lbl x={140} y={160} s={11} c={K.R} b>la regolarità passata non garantisce il futuro</Lbl>
      </g>}
    </g>} />
}

// ---------- Stoicismo ----------
export function Stoicismo ({ mode }) {
  const phases = [
    { k: 'Due cerchi', note: 'Dipendono da noi giudizi, intenzioni e scelte. Non dipendono (del tutto) da noi il corpo, i beni, la reputazione, gli altri, il tempo che fa. La serenità viene dal dedicarsi al cerchio interno.' },
    { k: 'Un giudizio', note: 'Piove sul picnic. Il giudizio «è una catastrofe, va sempre tutto male» porta rabbia e frustrazione.' },
    { k: 'Un altro', note: 'Stesso evento, altro giudizio: «non dipende da me; posso cambiare programma». L\'emozione cambia. È l\'idea che le terapie cognitive hanno ripreso da Epitteto.' }
  ]
  return <Stages mode={mode} phases={phases} h={180} ms={3000} label="La dicotomia del controllo e il ruolo dei giudizi secondo gli stoici"
    caption="«Non sono le cose a turbare gli uomini, ma i giudizi che essi danno delle cose» (Epitteto, Manuale 5)."
    draw={(i) => i === 0
      ? <g class="k-fade-in">
        <circle cx={168} cy={92} r="84" fill={K.paper} stroke={K.muted} stroke-width="1.4" stroke-dasharray="4 4" />
        <circle cx={168} cy={92} r="40" fill={K.plus} opacity=".18" stroke={K.plus} stroke-width="2" />
        <Lbl x={168} y={86} s={11.5} c={K.plus} b>dipende da me</Lbl><Lbl x={168} y={102} s={10} it>giudizi, scelte</Lbl>
        {[['il corpo', 110, 40], ['i beni', 230, 40], ['gli altri', 96, 150], ['il meteo', 240, 150], ['la reputazione', 168, 26]].map(([t, x, y]) => <Lbl key={t} x={x} y={y} s={10.5} c={K.muted}>{t}</Lbl>)}
        <Lbl x={300} y={92} s={10} it c={K.muted}>non dipende</Lbl><Lbl x={300} y={104} s={10} it c={K.muted}>da me</Lbl>
      </g>
      : <g class="k-fade-in">
        <Box x={6} y={60} w={90} h={52} c={K.S} label="evento" sub="piove sul picnic" s={12} />
        <Arrow x1={98} y1={86} x2={118} y2={86} c={K.ink} anim />
        <Box x={120} y={50} w={110} h={72} c={K.priv} />
        <Lbl x={175} y={44} s={10.5} c={K.priv} b>giudizio</Lbl>
        <Lbl x={175} y={80} s={11} it c={K.priv}>{i === 1 ? '«catastrofe,' : '«non dipende'}</Lbl>
        <Lbl x={175} y={96} s={11} it c={K.priv}>{i === 1 ? 'va tutto male»' : 'da me: cambio piano»'}</Lbl>
        <Arrow x1={232} y1={86} x2={252} y2={86} c={K.ink} anim />
        <Box x={254} y={60} w={76} h={52} c={i === 1 ? K.R : K.plus} label="emozione" sub={i === 1 ? 'rabbia' : 'calma'} s={12} />
        <Lbl x={168} y={160} s={11} it>stesso evento, giudizio diverso, emozione diversa</Lbl>
      </g>} />
}

// ---------- Etica delle virtù ----------
export function EticaVirtu ({ mode }) {
  const phases = [
    { k: 'Coraggio', note: 'Il coraggio è il giusto mezzo tra la viltà (troppa paura) e la temerarietà (troppo poca).' },
    { k: 'Generosità', note: 'La generosità sta tra l\'avarizia e lo spreco. Il mezzo non è una media: dipende dalla situazione, e per trovarlo serve saggezza pratica.' },
    { k: 'L\'abitudine', note: 'Le virtù si formano con la pratica: azioni ripetute diventano abitudini, le abitudini formano il carattere, il carattere rende facili le buone azioni.' }
  ]
  return <Stages mode={mode} phases={phases} h={170} ms={2800} label="Il giusto mezzo e l'abitudine nell'etica di Aristotele"
    caption="Il pallino sul giusto mezzo non è al centro esatto: per Aristotele il mezzo è «relativo a noi»."
    draw={(i) => i < 2
      ? <g key={i} class="k-fade-in">
        <path d="M30 90 H306" stroke={K.ink} stroke-width="2" />
        {[[30, K.minus], [306, K.minus]].map(([x, c]) => <circle key={x} cx={x} cy={90} r="6" fill={c} />)}
        <circle cx={i ? 158 : 176} cy={90} r="11" fill={K.plus} />
        <Lbl x={16} y={120} a="start" s={12} c={K.minus} b>{i ? 'avarizia' : 'viltà'}</Lbl><Lbl x={16} y={136} a="start" s={10} it>difetto</Lbl>
        <Lbl x={i ? 158 : 176} y={62} s={14} c={K.plus} b>{i ? 'generosità' : 'coraggio'}</Lbl><Lbl x={i ? 158 : 176} y={120} s={10} it>giusto mezzo</Lbl>
        <Lbl x={322} y={120} a="end" s={12} c={K.minus} b>{i ? 'spreco' : 'temerarietà'}</Lbl><Lbl x={322} y={136} a="end" s={10} it>eccesso</Lbl>
      </g>
      : <g class="k-fade-in">
        {[['azione', 168, 30], ['ripetizione', 290, 90], ['abitudine', 168, 150], ['carattere', 46, 90]].map(([t, x, y]) => <Box key={t} x={x - 46} y={y - 16} w={92} h={32} c={K.plus} label={t} s={12} />)}
        <ArrowQ x1={216} y1={28} cx={280} cy={30} x2={290} y2={72} c={K.plus} anim />
        <ArrowQ x1={290} y1={108} cx={280} cy={150} x2={216} y2={150} c={K.plus} anim />
        <ArrowQ x1={120} y1={150} cx={50} cy={150} x2={46} y2={108} c={K.plus} anim />
        <ArrowQ x1={46} y1={72} cx={56} cy={30} x2={120} y2={30} c={K.plus} anim />
      </g>} />
}

// ---------- Utilitarismo ----------
export function Utilitarismo ({ mode }) {
  const phases = [
    { k: 'Le scelte', note: 'Due possibili decisioni (per esempio come usare un fondo pubblico). Per ognuna si stima l\'effetto sul benessere di ogni persona coinvolta.' },
    { k: 'Il calcolo', note: 'Ognuno conta uno. Si sommano guadagni e perdite: la scelta B ha un saldo migliore, quindi per l\'utilitarismo è quella giusta.' },
    { k: 'La critica', note: 'Un chirurgo potrebbe salvare cinque malati prelevando gli organi di un paziente sano. Il saldo sembra favorevole, ma quasi tutti lo giudicano inaccettabile: i diritti del singolo contano.' }
  ]
  const A = [2, 2, 1, -1, 0], B = [1, 1, 1, 2, 1]
  const row = (vals, y, c, lab, on) => <g opacity={on ? 1 : 0.4} class="k-ease">
    <Lbl x={20} y={y + 4} a="start" s={13} b c={c}>{lab}</Lbl>
    {vals.map((v, j) => <g key={j}><Fig1 x={70 + j * 40} y={y + 6} s={0.8} /><Lbl x={70 + j * 40} y={y - 16} s={11} b c={v >= 0 ? K.plus : K.minus}>{(v > 0 ? '+' : '') + v}</Lbl></g>)}
  </g>
  return <Stages mode={mode} phases={phases} h={176} ms={3000} label="Il calcolo utilitarista e la sua critica"
    caption="Numeri illustrativi: l'utilitarismo non fornisce misure precise del benessere, è un modo di ragionare."
    draw={(i) => i < 2
      ? <g>
        {row(A, 54, K.R, 'A', i === 0 || false)}
        {row(B, 128, K.S, 'B', true)}
        {i === 1 && <g class="k-fade-in"><Lbl x={300} y={60} s={16} b c={K.R}>= 4</Lbl><Lbl x={300} y={134} s={16} b c={K.plus}>= 6 ✓</Lbl></g>}
      </g>
      : <g class="k-fade-in">
        {[0, 1, 2, 3, 4].map(j => <Fig1 key={j} x={40 + j * 26} y={80} s={0.85} c={K.S} />)}
        <Lbl x={92} y={118} s={11} c={K.S} b>cinque salvati</Lbl>
        <Lbl x={168} y={84} s={18} d>vs</Lbl>
        <Fig1 x={250} y={80} s={0.95} c={K.R} fill={K.R} />
        <Lbl x={250} y={118} s={11} c={K.R} b>un innocente</Lbl>
        <Lbl x={92} y={150} s={11} it>calcolo: +5 −1</Lbl>
        <Lbl x={250} y={150} s={11} it c={K.R}>intuizione: no!</Lbl>
      </g>} />
}

// ---------- Kant ----------
export function KantImperativo ({ mode }) {
  const phases = [
    { k: 'Ipotetico', note: 'Imperativo ipotetico: «se vuoi X, fai Y». Vale solo se vuoi quello scopo. Imperativo categorico: «fai Y», per tutti e senza condizioni.' },
    { k: 'Il test', note: 'Il test di universalizzazione: la mia regola potrebbe valere per tutti? «Faccio una promessa falsa per avere un prestito.» Se lo facessero tutti, nessuno crederebbe più alle promesse: la regola si distrugge da sola.' },
    { k: 'Fine, non mezzo', note: 'Seconda formula: tratta l\'umanità, in te e negli altri, sempre anche come fine e mai solo come mezzo. Usare qualcuno ingannandolo lo riduce a strumento.' }
  ]
  return <Stages mode={mode} phases={phases} h={180} ms={3200} label="L'imperativo categorico di Kant"
    caption="Da Kant, «Fondazione della metafisica dei costumi» (1785). Schema semplificato."
    draw={(i) => <g key={i} class="k-fade-in">
      {i === 0 && <g>
        <Box x={10} y={30} w={150} h={60} c={K.muted} label="«Se vuoi X, fai Y»" sub="solo se vuoi X" s={12} />
        <Box x={176} y={30} w={150} h={60} c={K.S} label="«Fai Y»" sub="per tutti, senza «se»" s={13} />
        <Lbl x={85} y={116} s={11} it>ipotetico</Lbl><Lbl x={251} y={116} s={11} it c={K.S} b>categorico (morale)</Lbl>
        <Lbl x={85} y={140} s={10} c={K.muted}>es. se vuoi dimagrire,</Lbl><Lbl x={85} y={152} s={10} c={K.muted}>mangia meno</Lbl>
        <Lbl x={251} y={140} s={10} c={K.S}>es. non usare gli altri</Lbl><Lbl x={251} y={152} s={10} c={K.S}>come semplici strumenti</Lbl>
      </g>}
      {i === 1 && <g>
        <Box x={6} y={20} w={150} h={46} c={K.R} label="la mia regola" sub="promessa falsa per un prestito" s={12} />
        <Arrow x1={158} y1={43} x2={180} y2={43} c={K.ink} anim />
        <Box x={182} y={20} w={148} h={46} c={K.ink} label="se lo facessero tutti" s={11.5} />
        <Arrow x1={256} y1={68} x2={256} y2={88} c={K.ink} anim />
        <Box x={182} y={90} w={148} h={46} c={K.ink} label="nessuno crede più" sub="alle promesse" s={11.5} />
        <Arrow x1={180} y1={113} x2={158} y2={113} c={K.ink} anim />
        <Box x={6} y={90} w={150} h={46} c={K.R} label="contraddizione ✗" sub="la regola si distrugge" s={12} />
        <Lbl x={168} y={164} s={11} it>non può essere legge universale → non è morale</Lbl>
      </g>}
      {i === 2 && <g>
        <Person x={70} y={88} s={0.95} /><Person x={260} y={88} s={0.95} flip />
        <Box x={120} y={30} w={96} h={34} c={K.plus} label="fine" sub="ha dignità" s={13} />
        <Box x={120} y={100} w={96} h={34} c={K.R} label="solo mezzo ✗" sub="uno strumento" s={12} />
        <Lbl x={168} y={160} s={11} it>chi inganna usa l'altro solo come mezzo</Lbl>
      </g>}
    </g>} />
}
