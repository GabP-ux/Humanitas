// Schemi del pacchetto Psicologia (parte 1): comportamentismo, Pavlov, Thorndike, Bandura, cognitivismo, clicker, IA.
import { K, Svg, Lbl, Arrow, ArrowQ, Box, Bubble, Person, Dog, Bell, Bowl, Fig, Readout, Slider, Stages, useAuto } from './kit'

// ---------- Comportamentismo: S → ? → R, poi S-O-R, poi la scatola aperta ----------
export function Comportamentismo ({ mode }) {
  const phases = [
    { k: 'Watson · S→R', note: 'Watson (1913): si studiano solo lo stimolo e la risposta. Quello che c\'è in mezzo è una scatola nera: non si può osservare, quindi non entra nella scienza.' },
    { k: 'S-O-R', note: 'Neocomportamentismo (Tolman, Hull): in mezzo c\'è l\'organismo, con stati interni che si ricavano da ciò che si osserva. Lo stesso suono fa reagire diversamente un animale sazio e uno affamato.' },
    { k: 'Cognitivismo', note: 'Dagli anni \'50 la scatola si apre: la psicologia cognitiva studia con esperimenti attenzione, memoria e decisioni, i processi che trasformano lo stimolo in risposta.' }
  ]
  return <Stages mode={mode} phases={phases} h={180} label="Schema stimolo, mente e risposta"
    caption="Stimolo (blu) → ciò che succede dentro → risposta (rosso). Cambia solo il modo di guardare il centro."
    draw={(i) => <g>
      <Lbl x={168} y={18} c={K.ink} s={15} d>{['S → R', 'S → O → R', 'S → elaborazione → R'][i]}</Lbl>
      <Box x={6} y={62} w={78} h={56} c={K.S} label="Stimolo" sub="es. un suono" />
      <Box x={252} y={62} w={78} h={56} c={K.R} label="Risposta" sub="es. si gira" />
      <Arrow x1={86} y1={90} x2={110} y2={90} c={K.S} anim />
      <Arrow x1={226} y1={90} x2={250} y2={90} c={K.R} anim />
      {i === 0 && <g class="k-fade-in">
        <rect x={112} y={46} width={112} height={88} rx="4" fill={K.ink} />
        <Lbl x={168} y={102} c={K.paper} s={40} d>?</Lbl>
        <Lbl x={168} y={154} s={12} it>scatola nera: non si studia</Lbl>
      </g>}
      {i === 1 && <g class="k-fade-in">
        <Box x={112} y={46} w={112} h={88} c={K.priv} />
        <Lbl x={168} y={78} c={K.priv} s={26} d>O</Lbl>
        <Lbl x={168} y={98} s={11.5}>fame · aspettative</Lbl>
        <Lbl x={168} y={114} s={11.5}>abitudini · pulsioni</Lbl>
        <Lbl x={168} y={154} s={12} it>variabili intervenienti</Lbl>
      </g>}
      {i === 2 && <g class="k-fade-in">
        <rect x={112} y={46} width={112} height={88} rx="4" fill="none" stroke={K.priv} stroke-width="1.6" stroke-dasharray="5 4" />
        <path d="M112 46 L124 34 H236 L224 46" fill="none" stroke={K.priv} stroke-width="1.4" />
        <Box x={118} y={58} w={100} h={20} c={K.priv} label="attenzione" s={11} />
        <Box x={118} y={82} w={100} h={20} c={K.priv} label="memoria" s={11} />
        <Box x={118} y={106} w={100} h={20} c={K.priv} label="decisione" s={11} />
        <Lbl x={168} y={154} s={12} it>la scatola si apre</Lbl>
      </g>}
    </g>} />
}

// ---------- Condizionamento classico (Pavlov) ----------
export function Pavlov ({ mode }) {
  const phases = [
    { k: 'Cibo', note: 'Prima. Il cibo (stimolo incondizionato) fa salivare il cane da solo: è una risposta incondizionata, che non va imparata.' },
    { k: 'Suono', note: 'Prima. Il suono da solo non provoca salivazione: per ora è uno stimolo neutro.' },
    { k: 'Insieme', note: 'Durante. Il suono arriva subito prima del cibo, per molte volte di seguito. I due stimoli si associano.' },
    { k: 'Dopo', note: 'Dopo. Il suono da solo fa salivare il cane: ora è uno stimolo condizionato e la salivazione è una risposta condizionata.' },
    { k: 'Estinzione', note: 'Estinzione. Se il suono continua a presentarsi senza cibo, la salivazione diventa sempre più debole.' }
  ]
  const ring = [false, true, true, true, true]
  const food = [true, false, true, false, false]
  const drool = [1, 0, 1, 1, 0.35]
  const bellLab = ['', 'stimolo neutro', 'stimolo neutro', 'stimolo condizionato', 'stimolo condizionato']
  const respLab = ['risposta incondizionata', 'nessuna risposta', 'risposta incondizionata', 'risposta condizionata', 'risposta sempre più debole']
  return <Stages mode={mode} phases={phases} h={190} ms={2800} label="Condizionamento classico di Pavlov"
    caption="Suono (stimolo) e cibo che si associano; le gocce blu sono la salivazione. Schema semplificato."
    draw={(i) => <g>
      <Lbl x={10} y={20} a="start" c={K.ink} s={15} d>{['Prima', 'Prima', 'Durante  × molte volte', 'Dopo', 'Estinzione  × molte volte'][i]}</Lbl>
      <Dog x={70} y={84} s={1.25} drool={drool[i]} />
      <g opacity={ring[i] ? 1 : 0.25} class="k-ease"><Bell x={232} y={62} ring={ring[i]} /></g>
      <Lbl x={232} y={98} c={K.S} s={11.5} it>{ring[i] ? 'suono' : ''}</Lbl>
      <Lbl x={232} y={111} c={K.S} s={10.5}>{bellLab[i]}</Lbl>
      <g opacity={food[i] ? 1 : 0.2} class="k-ease"><Bowl x={262} y={150} food={food[i]} /></g>
      {food[i] && <Lbl x={262} y={176} c={K.minus} s={10.5}>cibo: stimolo incondizionato</Lbl>}
      {ring[i] && <Arrow x1={210} y1={66} x2={140} y2={76} c={K.S} dash="4 4" />}
      {food[i] && <Arrow x1={240} y1={150} x2={126} y2={100} c={K.minus} dash="4 4" />}
      <Lbl x={14} y={158} a="start" c={drool[i] ? K.S : K.muted} s={11.5} b={drool[i] > 0.5}>{drool[i] ? 'salivazione' : 'niente'}</Lbl>
      <Lbl x={14} y={172} a="start" c={K.ink2} s={10.5} it>{respLab[i]}</Lbl>
    </g>} />
}

// ---------- Legge dell'effetto (Thorndike) ----------
const tFuga = (n) => Math.round(8 + 150 * Math.exp(-(n - 1) / 3.2) + 14 * Math.sin(n * 2.1) * Math.exp(-(n - 1) / 8))
export function LeggeEffetto ({ mode }) {
  const [n, setN] = useAuto(mode, [1, 3, 6, 10, 20], 2000)
  const gx = (k) => 210 + (k - 1) * 6.1, gy = (t) => 160 - t * 0.78
  const pts = Array.from({ length: 20 }, (_, k) => [gx(k + 1), gy(tFuga(k + 1))])
  const early = n <= 4
  return (
    <Fig caption="Curva illustrativa: la discesa graduale e irregolare è quella descritta da Thorndike; i secondi sono indicativi."
      readout={<Readout items={[['prova n°', String(n)], ['tempo per uscire', '≈ ' + tFuga(n) + ' s', K.R]]} />}
      controls={mode === 'play' && <Slider id="prova" label="Numero della prova" min={1} max={20} value={n} set={setN} show={n} />}>
      <Svg h={180} label={`Gabbia-problema di Thorndike: alla prova ${n} il gatto esce in circa ${tFuga(n)} secondi`}>
        {/* gabbia */}
        <rect x={12} y={40} width={150} height={110} rx="3" fill={K.paper} stroke={K.ink} stroke-width="1.6" />
        {[30, 48, 66, 84, 102, 120, 138].map(x => <path key={x} d={`M${x} 40 V150`} stroke={K.ink} stroke-width="1" opacity=".45" />)}
        <path d="M162 70 V150" stroke={K.R} stroke-width="3" />
        <Lbl x={150} y={34} c={K.R} s={10.5}>porta</Lbl>
        <circle cx={92} cy={32} r={6} fill="none" stroke={K.R} stroke-width="1.8" /><path d="M92 38 V48" stroke={K.R} stroke-width="1.4" />
        <Lbl x={70} y={30} a="end" c={K.R} s={10.5}>anello</Lbl>
        {/* gatto stilizzato */}
        <g transform={`translate(${early ? 50 : 82} 124)`} class="k-ease">
          <ellipse cx="0" cy="8" rx="16" ry="10" fill={K.fill} stroke={K.ink} stroke-width="1.4" />
          <circle cx="14" cy="-6" r="8" fill={K.fill} stroke={K.ink} stroke-width="1.4" />
          <path d="M9 -12 L10 -20 L15 -13 M16 -13 L21 -20 L21 -11" fill={K.fill} stroke={K.ink} stroke-width="1.3" stroke-linejoin="round" />
          <path d="M-16 6 C-26 0 -26 -12 -20 -16" fill="none" stroke={K.ink} stroke-width="1.4" />
        </g>
        {early
          ? <g stroke={K.R} fill="none" stroke-width="1.2" stroke-dasharray="3 3" opacity=".8">
            <path d="M60 112 C40 90 30 120 26 80" /><path d="M66 112 C90 96 120 130 140 100" /><path d="M58 110 C70 80 110 70 128 58" />
            <Lbl x={86} y={170} c={K.R} s={11} it stroke="none">tentativi a caso</Lbl></g>
          : <g><Arrow x1={98} y1={110} x2={92} y2={52} c={K.plus} w={2} anim /><Lbl x={86} y={170} c={K.plus} s={11} it>va dritto all'anello</Lbl></g>}
        <Bowl x={184} y={150} />
        {/* grafico */}
        <path d="M204 30 V160 H330" fill="none" stroke={K.ink} stroke-width="1.2" />
        <Lbl x={208} y={22} a="start" s={10.5}>secondi per uscire</Lbl>
        <Lbl x={330} y={174} a="end" s={10.5}>prove →</Lbl>
        <path d={'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join(' L')} fill="none" stroke={K.R} stroke-width="1.4" opacity=".45" />
        <path d={'M' + pts.slice(0, n).map(p => p.map(v => v.toFixed(1)).join(' ')).join(' L')} fill="none" stroke={K.R} stroke-width="2" />
        <circle cx={gx(n)} cy={gy(tFuga(n))} r="4.5" fill={K.R} />
      </Svg>
    </Fig>
  )
}

// ---------- Bandura: la bambola Bobo ----------
const BoboDoll = ({ x, y, tilt = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt} 0 30)`} class="k-ease">
    <path d="M-16 30 C-20 14 -12 2 -8 -2 C-14 -8 -12 -22 0 -22 C12 -22 14 -8 8 -2 C12 2 20 14 16 30 Z" fill={K.paper} stroke={K.R} stroke-width="1.5" />
    <circle cx="-4" cy="-13" r="1.4" fill={K.ink} /><circle cx="4" cy="-13" r="1.4" fill={K.ink} />
    <path d="M-4 -7 Q0 -4 4 -7" fill="none" stroke={K.ink} stroke-width="1.1" />
  </g>
)
export function Bobo ({ mode }) {
  const phases = [
    { k: 'Osserva', note: 'Un bambino guarda un adulto (il modello) che colpisce la bambola gonfiabile con pugni e un martelletto, dicendo frasi particolari.' },
    { k: 'Premiato', note: 'Se il modello viene premiato, il bambino lasciato solo lo imita spesso.' },
    { k: 'Nessuna', note: 'Se al modello non succede niente, l\'imitazione è più o meno come quando è premiato.' },
    { k: 'Punito', note: 'Se il modello viene rimproverato, il bambino lo imita molto meno: rinforzo e punizione funzionano anche solo osservati (vicari).' },
    { k: 'Incentivo', note: 'Poi lo sperimentatore offre un premio a chi rifà i gesti: quasi tutti ci riescono, anche chi aveva visto il modello punito. Avevano imparato comunque.' }
  ]
  // altezze qualitative delle barre (Bandura, 1965)
  const bars = [[0.75, 0.72, 0.3], [0.92, 0.9, 0.88]]
  return <Stages mode={mode} phases={phases} h={190} ms={2800} label="Esperimento della bambola Bobo"
    caption="Barre qualitative (Bandura, 1965): quanto i bambini imitano da soli, secondo ciò che è successo al modello."
    draw={(i) => {
      const inc = i === 4
      const sel = i >= 1 && i <= 3 ? i - 1 : -1
      return <g>
        {i <= 3
          ? <g><Person x={30} y={88} s={0.72} />
            <Lbl x={30} y={140} s={10.5} it>osserva</Lbl>
            <Person x={96} y={78} s={0.9} />
            <path d="M112 92 L132 80" stroke={K.ink} stroke-width="2.4" stroke-linecap="round" /><rect x={128} y={74} width={12} height={8} rx="2" fill={K.ink} transform="rotate(-30 134 78)" />
            <BoboDoll x={146} y={98} tilt={i === 0 ? 14 : 8} />
            <path d="M136 74 l6 -6 M144 72 l2 -8 M150 76 l7 -4" stroke={K.R} stroke-width="1.4" />
            <Lbl x={96} y={140} s={10.5} it>modello</Lbl>
            {i === 1 && <g class="k-fade-in"><rect x={66} y={16} width={64} height={22} rx="3" fill={K.paper} stroke={K.plus} stroke-width="1.5" /><Lbl x={98} y={31} c={K.plus} s={11.5} b>+ premio</Lbl></g>}
            {i === 3 && <g class="k-fade-in"><rect x={62} y={16} width={72} height={22} rx="3" fill={K.paper} stroke={K.minus} stroke-width="1.5" /><Lbl x={98} y={31} c={K.minus} s={11.5} b>rimprovero</Lbl></g>}
            {i === 2 && <Lbl x={98} y={31} c={K.muted} s={11.5} it>nessuna conseguenza</Lbl>}
          </g>
          : <g class="k-fade-in"><Person x={74} y={88} s={0.75} />
            <path d="M88 100 L106 90" stroke={K.ink} stroke-width="2.2" stroke-linecap="round" />
            <BoboDoll x={122} y={98} tilt={12} />
            <Bubble x={18} y={16} w={140} tx={70} ty={56} text="un premio se lo rifai" c={K.plus} s={11} />
            <Lbl x={80} y={150} s={10.5} it>da solo, con incentivo</Lbl></g>}
        {/* barre */}
        <path d="M184 30 V160 H330" fill="none" stroke={K.ink} stroke-width="1.2" />
        <Lbl x={188} y={24} a="start" s={10.5}>{inc ? 'riproduce i gesti' : 'imita da solo'}</Lbl>
        {['premiato', 'nessuna', 'punito'].map((l, j) => {
          const hh = bars[inc ? 1 : 0][j] * 120; const x = 196 + j * 46
          const col = j === 0 ? K.plus : j === 2 ? K.minus : K.muted
          const on = inc || sel === j
          return <g key={l}>
            <rect x={x} y={160 - hh} width={32} height={hh} fill={col} opacity={on ? 0.85 : 0.25} class="k-ease" />
            <Lbl x={x + 16} y={174} s={10.5} c={on ? K.ink : K.muted}>{l}</Lbl>
          </g>
        })}
      </g>
    }} />
}

// ---------- Psicologia cognitiva: modello a tre memorie ----------
export function Cognitivismo ({ mode }) {
  const phases = [
    { k: 'Sensi', note: 'Gli stimoli entrano nella memoria sensoriale: tanti, ma durano pochissimo (per la vista, meno di un secondo).' },
    { k: 'Attenzione', note: 'Solo ciò a cui prestiamo attenzione passa nella memoria a breve termine. Il resto svanisce.' },
    { k: 'Ripetizione', note: 'La memoria a breve termine tiene pochi elementi per pochi secondi. Ripetendoli e collegandoli, una parte passa nella memoria a lungo termine.' },
    { k: 'Recupero', note: 'Quando ci serve, un ricordo viene recuperato dalla memoria a lungo termine e riportato in quella a breve termine per usarlo.' }
  ]
  const dots = [[24, 78], [40, 96], [58, 74], [76, 100], [32, 114], [66, 116], [50, 88], [84, 82]]
  return <Stages mode={mode} phases={phases} h={190} label="Modello a tre memorie di Atkinson e Shiffrin"
    caption="Modello di Atkinson e Shiffrin (1968), semplificato. I pallini sono informazioni."
    draw={(i) => <g>
      <Box x={8} y={40} w={92} h={90} c={K.S} />
      <Box x={122} y={40} w={92} h={90} c={K.priv} />
      <Box x={236} y={40} w={92} h={90} c={K.priv} fill={K.fill} />
      <Lbl x={54} y={58} c={K.S} s={11.5} b>sensoriale</Lbl>
      <Lbl x={168} y={58} c={K.priv} s={11.5} b>breve termine</Lbl>
      <Lbl x={282} y={58} c={K.priv} s={11.5} b>lungo termine</Lbl>
      <Lbl x={54} y={162} s={10.5} it>molte cose · &lt; 1 s</Lbl>
      <Lbl x={168} y={162} s={10.5} it>pochi elementi · secondi</Lbl>
      <Lbl x={282} y={162} s={10.5} it>enorme · anni</Lbl>
      {dots.map(([x, y], j) => {
        const att = j === 2 || j === 5   // i due elementi a cui si presta attenzione
        return <circle key={j} cx={x} cy={y} r="5" fill={K.S} opacity={i === 0 ? 1 : att ? 0 : 0.15} class="k-ease" />
      })}
      {i === 1 && <Lbl x={54} y={178} s={10.5} c={K.muted} it>il resto svanisce</Lbl>}
      {i >= 1 && <g class="k-fade-in">
        <Arrow x1={100} y1={85} x2={120} y2={85} c={K.priv} anim />
        <Lbl x={110} y={146} s={10.5} c={K.priv}>attenzione</Lbl>
        <circle cx={150} cy={86} r="5" fill={K.priv} /><circle cx={166} cy={100} r="5" fill={K.priv} />
      </g>}
      {i >= 2 && <g class="k-fade-in">
        <ArrowQ x1={184} y1={40} cx={196} cy={2} x2={204} y2={40} c={K.priv} anim />
        <Lbl x={212} y={18} a="start" s={10.5} c={K.priv}>ripetizione</Lbl>
        <Arrow x1={214} y1={78} x2={234} y2={78} c={K.priv} anim />
        <circle cx={266} cy={80} r="5" fill={K.priv} />
        {[[290, 74], [306, 96], [262, 110], [296, 114], [314, 76]].map(([x, y], j) => <circle key={j} cx={x} cy={y} r="4" fill={K.priv} opacity=".35" />)}
      </g>}
      {i === 3 && <g class="k-fade-in">
        <Arrow x1={234} y1={110} x2={216} y2={110} c={K.R} anim w={2} />
        <Lbl x={226} y={146} s={10.5} c={K.R}>recupero</Lbl>
        <circle cx={184} cy={114} r="5" fill={K.R} />
      </g>}
    </g>} />
}

// ---------- Clicker: il tempo conta ----------
export function Clicker ({ mode }) {
  const phases = [
    { k: 'Carica', note: 'Si «carica» il clicker: clic e subito il bocconcino, molte volte. Il suono diventa un segnale di premio (condizionamento classico).' },
    { k: 'Con clic', note: 'Il cane si siede: clic nello stesso istante. Il premio arriva dopo, ma il clic ha già detto «proprio questo»: si rinforza il sedersi.' },
    { k: 'Senza clic', note: 'Senza clic il premio arriva dopo qualche secondo, quando il cane si è già rialzato: rischi di premiare l\'ultima cosa che ha fatto.' }
  ]
  const X = (t) => 92 + t * 76    // secondi → x
  return <Stages mode={mode} phases={phases} h={176} label="Linea del tempo dell'addestramento con il clicker"
    caption="Linea del tempo di pochi secondi: comportamento del cane, clic e premio."
    draw={(i) => {
      const lanes = [['cane', 52, K.R], ['clic', 92, K.S], ['premio', 132, K.plus]]
      return <g>
        {lanes.map(([l, y, c]) => <g key={l}><Lbl x={10} y={y + 4} a="start" c={c} s={12} b>{l}</Lbl><path d={`M${X(0)} ${y} H${X(3.1)}`} stroke={K.line} stroke-width="1.2" /></g>)}
        <path d={`M${X(0)} 158 H${X(3.1)}`} stroke={K.ink} stroke-width="1.2" />
        {[0, 1, 2, 3].map(t => <g key={t}><path d={`M${X(t)} 155 V161`} stroke={K.ink} /><Lbl x={X(t)} y={173} s={10}>{t} s</Lbl></g>)}
        {i === 0 && [0.2, 1.2, 2.2].map(t => <g key={t} class="k-fade-in">
          <circle cx={X(t)} cy={92} r="6" fill={K.S} /><circle cx={X(t + 0.4)} cy={132} r="6" fill={K.plus} />
          <Arrow x1={X(t) + 4} y1={98} x2={X(t + 0.4) - 3} y2={126} c={K.muted} w={1.2} head={5} />
        </g>)}
        {i === 0 && <Lbl x={X(1.6)} y={30} s={11} it>clic → cibo, clic → cibo…</Lbl>}
        {i >= 1 && <g class="k-fade-in">
          <rect x={X(0.9)} y={42} width={X(1.6) - X(0.9)} height={20} rx="3" fill={K.R} opacity=".18" stroke={K.R} />
          <Lbl x={(X(0.9) + X(1.6)) / 2} y={56} c={K.R} s={11}>si siede</Lbl>
          {i === 2 && <g><rect x={X(1.7)} y={42} width={X(3.1) - X(1.7)} height={20} rx="3" fill={K.muted} opacity=".15" stroke={K.muted} />
            <Lbl x={(X(1.7) + X(3.1)) / 2} y={56} c={K.ink2} s={11}>si rialza, annusa</Lbl></g>}
        </g>}
        {i === 1 && <g class="k-fade-in">
          <circle cx={X(1)} cy={92} r="7" fill={K.S} />
          <path d={`M${X(1)} 64 V84`} stroke={K.S} stroke-width="1.4" stroke-dasharray="3 3" />
          <Lbl x={X(1) + 12} y={86} a="start" c={K.S} s={10.5} it>stesso istante</Lbl>
          <circle cx={X(2.2)} cy={132} r="7" fill={K.plus} />
          <ArrowQ x1={X(1) + 6} y1={98} cx={X(1.7)} cy={130} x2={X(2.2) - 8} y2={132} c={K.muted} w={1.2} head={5} />
          <Lbl x={X(2.2) + 12} y={136} a="start" c={K.plus} s={10.5} it>arriva dopo</Lbl>
        </g>}
        {i === 2 && <g class="k-fade-in">
          <circle cx={X(2.6)} cy={132} r="7" fill={K.plus} />
          <Arrow x1={X(2.6)} y1={124} x2={X(2.4)} y2={66} c={K.minus} w={1.6} />
          <Lbl x={X(2.6) - 10} y={100} a="end" c={K.minus} s={10.5} it>premia questo</Lbl>
          <Lbl x={X(1)} y={96} c={K.muted} s={10.5} it>nessun clic</Lbl>
        </g>}
      </g>
    }} />
}

// ---------- Apprendimento per rinforzo e RLHF ----------
export function RlRlhf ({ mode }) {
  const phases = [
    { k: 'Il ciclo', note: 'Apprendimento per rinforzo: l\'agente sceglie un\'azione, l\'ambiente cambia e restituisce una ricompensa. Le azioni che portano più ricompensa diventano più probabili.' },
    { k: '2 risposte', note: 'RLHF, passo 1: il modello linguistico scrive due risposte diverse alla stessa domanda.' },
    { k: 'Preferenza', note: 'Passo 2: una persona legge e indica quale preferisce. Non scrive la risposta giusta: sceglie solo tra le due.' },
    { k: 'Ricompensa', note: 'Passo 3: da migliaia di scelte si allena un modello di ricompensa, che impara a dare da solo un voto alle risposte.' },
    { k: 'Aggiorna', note: 'Passo 4: il modello linguistico viene aggiornato per produrre più spesso risposte con voto alto. È la legge dell\'effetto, tradotta in numeri.' }
  ]
  return <Stages mode={mode} phases={phases} h={180} ms={2800} label="Apprendimento per rinforzo e RLHF"
    caption="Schema semplificato. La «ricompensa» è un numero usato per aggiornare il modello: nessuno prova piacere."
    draw={(i) => i === 0
      ? <g class="k-fade-in">
        <Box x={30} y={66} w={96} h={50} c={K.R} label="agente" sub="sceglie" />
        <Box x={210} y={66} w={96} h={50} c={K.S} label="ambiente" sub="reagisce" />
        <ArrowQ x1={80} y1={64} cx={168} cy={0} x2={256} y2={64} c={K.R} anim />
        <Lbl x={168} y={26} c={K.R} s={11.5} b>azione</Lbl>
        <ArrowQ x1={256} y1={118} cx={168} cy={176} x2={80} y2={118} c={K.S} anim />
        <Lbl x={168} y={140} c={K.S} s={11.5}>nuovo stato</Lbl>
        <Lbl x={168} y={160} c={K.plus} s={12} b>+ ricompensa</Lbl>
      </g>
      : <g>
        <Box x={6} y={64} w={84} h={50} c={K.R} label="modello" sub={i === 4 ? 'aggiornato' : 'linguistico'} />
        <Arrow x1={90} y1={80} x2={116} y2={56} c={K.R} w={1.4} />
        <Arrow x1={90} y1={98} x2={116} y2={120} c={K.R} w={1.4} />
        <Box x={118} y={34} w={84} h={40} c={i >= 2 ? K.plus : K.ink} label="risposta A" sub={i >= 3 ? 'voto 0,8' : null} s={11.5} />
        <Box x={118} y={104} w={84} h={40} c={K.ink} label="risposta B" sub={i >= 3 ? 'voto 0,2' : null} s={11.5} />
        {i === 2 && <g class="k-fade-in"><Person x={276} y={70} s={0.8} flip />
          <Arrow x1={250} y1={66} x2={206} y2={56} c={K.plus} w={2} anim />
          <Lbl x={232} y={46} c={K.plus} s={12} b>meglio A</Lbl>
          <Lbl x={276} y={128} s={10.5} it>persona</Lbl></g>}
        {i >= 3 && <g class="k-fade-in">
          <Box x={236} y={68} w={94} h={44} c={K.plus} label="modello di" sub="ricompensa" s={11.5} />
          <Arrow x1={204} y1={54} x2={234} y2={78} c={K.muted} w={1.2} />
          <Arrow x1={204} y1={124} x2={234} y2={102} c={K.muted} w={1.2} />
        </g>}
        {i === 4 && <g class="k-fade-in">
          <ArrowQ x1={282} y1={114} cx={190} cy={196} x2={48} y2={116} c={K.plus} anim w={2} />
          <Lbl x={240} y={172} c={K.plus} s={11} it>più risposte come A</Lbl>
        </g>}
      </g>} />
}
