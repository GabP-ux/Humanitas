// Schemi dell'ondata 4: origini, cervello, percezione, memoria, intelligenza, sviluppo sociale,
// emozioni, psicologia culturale, parentela, genere, sacro, magia.
import { K, Lbl, Arrow, ArrowQ, Box, Bubble, Person, Stages } from './kit'

const Fig1 = ({ x, y, c = K.ink, fill = K.fill, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op} class="k-ease">
    <circle cx="0" cy="-14" r="5" fill={fill} stroke={c} stroke-width="1.3" />
    <path d="M-7 8 C-7 -4 -4 -7 0 -7 C4 -7 7 -4 7 8 Z" fill={fill} stroke={c} stroke-width="1.3" />
  </g>
)
const Bar = ({ x, base, h, w = 34, c, val, label, op = 1 }) => (
  <g opacity={op} class="k-ease">
    <rect x={x} y={base - h} width={w} height={h} fill={c} opacity=".8" />
    <Lbl x={x + w / 2} y={base - h - 5} s={10.5} b c={K.ink}>{val}</Lbl>
    {label && <Lbl x={x + w / 2} y={base + 14} s={10}>{label}</Lbl>}
  </g>
)

// ---------- Evoluzione umana ----------
export function EvoluzioneUmana ({ mode }) {
  const phases = [
    { k: 'Bipedi', note: 'Tra 7 e 4 milioni di anni fa compaiono ominidi che camminano su due piedi, come le australopitecine. Il cervello è ancora piccolo, circa 450 cm³.' },
    { k: 'Homo', note: 'Da circa 2,5 milioni di anni fa: strumenti di pietra e cervelli più grandi. Homo erectus (circa 900 cm³) è il primo a uscire dall\'Africa.' },
    { k: 'Sapiens', note: 'Circa 300 000 anni fa, in Africa, compare Homo sapiens, con un cervello di circa 1350 cm³.' },
    { k: 'Nel mondo', note: 'Tra 70 000 e 50 000 anni fa gruppi di sapiens escono dall\'Africa e arrivano in Asia, Australia, Europa e, più tardi, nelle Americhe. Incontrano i Neanderthal e se ne mescolano: chi ha antenati non africani ne porta circa l\'1–2% del DNA.' }
  ]
  const stops = [['7 Ma', 20], ['4', 70], ['2,5', 130], ['1,9', 160], ['0,3', 250], ['oggi', 316]]
  const brain = [[450, 'australopiteco'], [900, 'erectus'], [1350, 'sapiens']]
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="Le tappe dell'evoluzione umana"
    caption="Linea del tempo non in scala (milioni di anni fa). Volumi del cervello medi e approssimati."
    draw={(i) => i < 3
      ? <g>
        <path d="M14 160 H322" stroke={K.ink} stroke-width="1.4" />
        {stops.map(([l, x]) => <g key={l}><path d={`M${x} 156 V164`} stroke={K.ink} /><Lbl x={x} y={178} s={10}>{l}</Lbl></g>)}
        <rect x={[20, 130, 250][i]} y={150} width={[90, 110, 66][i]} height={8} fill={K.R} opacity=".6" class="k-ease" />
        {brain.map(([v, l], j) => <g key={l} opacity={j <= i ? 1 : 0.2} class="k-ease">
          <ellipse cx={70 + j * 100} cy={90} rx={14 + v / 40} ry={10 + v / 70} fill={K.fill} stroke={K.ink} stroke-width="1.4" />
          <Lbl x={70 + j * 100} y={94} s={11} b>{v}</Lbl>
          <Lbl x={70 + j * 100} y={134} s={10.5} it>{l}</Lbl>
        </g>)}
        <Lbl x={168} y={22} s={11} it>volume del cervello (cm³)</Lbl>
      </g>
      : <g class="k-fade-in">
        <path d="M120 70 C110 90 118 130 150 150 C176 160 190 120 196 96 C200 76 176 62 150 60 Z" fill={K.fill} stroke={K.ink} stroke-width="1.4" />
        <Lbl x={158} y={110} s={12} b>Africa</Lbl>
        <ArrowQ x1={160} y1={62} cx={150} cy={36} x2={132} y2={24} c={K.R} anim /><Lbl x={120} y={18} s={11} b>Europa</Lbl>
        <ArrowQ x1={190} y1={74} cx={210} cy={50} x2={236} y2={46} c={K.R} anim /><Lbl x={252} y={44} s={11} b>Asia</Lbl>
        <ArrowQ x1={262} y1={54} cx={286} cy={100} x2={280} y2={140} c={K.R} anim /><Lbl x={282} y={158} s={11} b>Australia</Lbl>
        <ArrowQ x1={272} y1={36} cx={296} cy={20} x2={300} y2={70} c={K.R} anim /><Lbl x={300} y={88} s={11} b>Americhe</Lbl>
        <Lbl x={300} y={102} s={9.5} it>più tardi</Lbl>
        <Lbl x={56} y={70} s={10.5} it c={K.priv}>incontri con</Lbl><Lbl x={56} y={84} s={10.5} it c={K.priv}>i Neanderthal</Lbl>
        <Lbl x={70} y={172} s={10} it>da 70–50 mila anni fa</Lbl>
      </g>} />
}

// ---------- Cervello sociale ----------
export function CervelloSociale ({ mode }) {
  const phases = [
    { k: 'Primati', note: 'Ogni punto è una specie di primate: più la neocorteccia è grande rispetto al resto del cervello, più grande è il gruppo in cui vive.' },
    { k: 'I cerchi', note: 'Proiettando la retta sulla neocorteccia umana si ottiene circa 150. Le relazioni sarebbero a cerchi: circa 5 intimi, 15 amici stretti, 50 amici, 150 legami stabili.' },
    { k: 'Parlare', note: 'Spulciarsi mantiene un legame alla volta. Parlando, e spettegolando, si curano più relazioni insieme: per Dunbar una delle spinte verso il linguaggio.' }
  ]
  const pts = [[60, 140], [78, 132], [92, 128], [104, 116], [118, 112], [130, 100], [146, 94], [160, 84]]
  return <Stages mode={mode} phases={phases} h={180} ms={3000} label="L'ipotesi del cervello sociale di Dunbar"
    caption="Grafico qualitativo. Il numero 150 è una stima molto discussa, non una legge precisa."
    draw={(i) => <g key={i} class="k-fade-in">
      {i === 0 && <g>
        <path d="M40 30 V160 H320" fill="none" stroke={K.ink} stroke-width="1.2" />
        <Lbl x={44} y={26} a="start" s={10.5}>grandezza del gruppo</Lbl><Lbl x={320} y={176} a="end" s={10.5}>neocorteccia rispetto al cervello →</Lbl>
        {pts.map(([x, y], j) => <circle key={j} cx={x} cy={y} r="4" fill={K.S} />)}
        <path d="M50 146 L170 78" stroke={K.S} stroke-width="1.4" />
        <path d="M170 78 L290 12" stroke={K.R} stroke-width="1.4" stroke-dasharray="4 4" />
        <circle cx={280} cy={18} r="6" fill={K.R} /><Lbl x={322} y={72} a="end" s={11} c={K.R} b>esseri umani ≈ 150</Lbl>
      </g>}
      {i === 1 && <g>
        {[[150, 80], [50, 58], [15, 38], [5, 20]].map(([n, r]) => <g key={n}><circle cx={110} cy={92} r={r} fill={K.plus} opacity={0.08 + (n < 20 ? 0.12 : 0)} stroke={K.plus} stroke-width="1.4" />
          <Lbl x={110} y={92 - r + 14} s={11} b c={K.plus}>{n}</Lbl></g>)}
        <Fig1 x={110} y={100} s={0.6} c={K.R} fill={K.R} />
        {[['5 · intimi', 40], ['15 · amici stretti', 70], ['50 · amici', 100], ['150 · legami stabili', 130]].map(([t, y]) => <Lbl key={t} x={210} y={y} a="start" s={11}>{t}</Lbl>)}
      </g>}
      {i === 2 && <g>
        <Fig1 x={50} y={100} s={1} /><Fig1 x={78} y={100} s={1} />
        <path d="M58 92 q6 -6 12 0" stroke={K.R} fill="none" stroke-width="1.4" />
        <Lbl x={64} y={140} s={11} it>spulciarsi: uno alla volta</Lbl>
        <Person x={210} y={88} s={0.8} mouth />
        {[[262, 70], [290, 100], [262, 130]].map(([x, y], j) => <g key={j}><Fig1 x={x} y={y} s={0.8} /><Arrow x1={232} y1={86} x2={x - 10} y2={y - 8} c={K.R} w={1.2} head={5} anim /></g>)}
        <Lbl x={250} y={168} s={11} it>parlare: molti insieme</Lbl>
      </g>}
    </g>} />
}

// ---------- Parentela ----------
const M = ({ x, y, c = K.ink, f = K.paper }) => <path d={`M${x} ${y - 9} L${x + 9} ${y + 7} L${x - 9} ${y + 7} Z`} fill={f} stroke={c} stroke-width="1.5" />
const F = ({ x, y, c = K.ink, f = K.paper }) => <circle cx={x} cy={y} r="8.5" fill={f} stroke={c} stroke-width="1.5" />
export function Parentela ({ mode }) {
  const phases = [
    { k: 'I simboli', note: 'Nei diagrammi di parentela il triangolo è un uomo, il cerchio una donna, il segno «=» il matrimonio, la linea verticale porta ai figli.' },
    { k: 'Patrilineare', note: 'Discendenza patrilineare: appartengono al gruppo (in colore) i figli e le figlie di un uomo, ma solo i figli dei figli maschi.' },
    { k: 'Matrilineare', note: 'Discendenza matrilineare: il gruppo passa per le donne. I figli di una figlia appartengono al gruppo, quelli di un figlio no.' },
    { k: 'Scambio', note: 'Il tabù dell\'incesto obbliga a sposarsi fuori dal proprio gruppo: i gruppi si scambiano coniugi e diventano alleati (Lévi-Strauss).' }
  ]
  const draw = (i) => {
    const pat = i === 1, mat = i === 2
    const on = (who) => (pat && ['nonno', 'figlio', 'figlia', 'nipF'].includes(who)) || (mat && ['nonna', 'figlio', 'figlia', 'nipM'].includes(who))
    const fill = (w) => on(w) ? (pat ? K.S : K.R) : K.paper
    return <g>
      <M x={130} y={34} f={fill('nonno')} /><Lbl x={168} y={38} s={14}>=</Lbl><F x={206} y={34} f={fill('nonna')} />
      <path d="M168 44 V60 H100 V74 M168 60 H236 V74" fill="none" stroke={K.ink} stroke-width="1.3" />
      <M x={100} y={84} f={fill('figlio')} /><F x={236} y={84} f={fill('figlia')} />
      <F x={60} y={84} /><Lbl x={80} y={88} s={13}>=</Lbl>
      <M x={276} y={84} /><Lbl x={256} y={88} s={13}>=</Lbl>
      <path d="M80 96 V120" stroke={K.ink} stroke-width="1.3" /><path d="M256 96 V120" stroke={K.ink} stroke-width="1.3" />
      <M x={80} y={130} f={fill('nipF')} /><M x={256} y={130} f={fill('nipM')} />
      <Lbl x={80} y={158} s={10} it>figlio del figlio</Lbl><Lbl x={256} y={158} s={10} it>figlio della figlia</Lbl>
      {i === 0 && <g class="k-fade-in"><Lbl x={114} y={38} a="end" s={10.5} c={K.S}>uomo</Lbl><Lbl x={222} y={38} a="start" s={10.5} c={K.R}>donna</Lbl><Lbl x={168} y={18} s={10.5}>matrimonio</Lbl></g>}
    </g>
  }
  return <Stages mode={mode} phases={phases} h={176} ms={3000} label="Diagramma di parentela e regole di discendenza"
    caption="Schema semplificato di tre generazioni. In colore chi appartiene al gruppo di discendenza."
    draw={(i) => i < 3 ? draw(i)
      : <g class="k-fade-in">
        <rect x={10} y={30} width={120} height={110} rx="8" fill={K.S} opacity=".1" stroke={K.S} />
        <rect x={206} y={30} width={120} height={110} rx="8" fill={K.R} opacity=".1" stroke={K.R} />
        <Lbl x={70} y={24} s={12} b c={K.S}>gruppo A</Lbl><Lbl x={266} y={24} s={12} b c={K.R}>gruppo B</Lbl>
        <M x={50} y={70} /><F x={90} y={110} /><M x={246} y={110} /><F x={286} y={70} />
        <ArrowQ x1={100} y1={110} cx={168} cy={150} x2={236} y2={110} c={K.plus} anim />
        <ArrowQ x1={276} y1={70} cx={168} cy={30} x2={60} y2={70} c={K.plus} anim />
        <Lbl x={168} y={84} s={11} b c={K.plus}>alleanza</Lbl>
        <Lbl x={168} y={166} s={10.5} it>esogamia: ci si sposa fuori dal gruppo</Lbl>
      </g>} />
}

// ---------- Genere e cultura ----------
export function GenereCultura ({ mode }) {
  const soc = [
    ['Arapesh', 'entrambi miti e cooperativi', [0.2, 0.2]],
    ['Mundugumor', 'entrambi aggressivi', [0.85, 0.85]],
    ['Tchambuli', 'donne più dominanti, uomini più dipendenti', [0.3, 0.75]]
  ]
  const phases = [...soc.map(([n, d]) => ({ k: n, note: n + ', secondo Mead: ' + d + '. Descrizioni poi criticate come troppo nette.' })),
    { k: 'Sesso e genere', note: 'Da studi come questo nasce la distinzione: il sesso riguarda la biologia, il genere i ruoli, le aspettative e i comportamenti che una società associa a uomini e donne.' }]
  return <Stages mode={mode} phases={phases} h={170} ms={3000} label="Le tre società studiate da Margaret Mead"
    caption="Posizioni qualitative, come descritte da Mead (1935). La scala per i Tchambuli indica chi domina, non l'aggressività."
    draw={(i) => i < 3
      ? <g key={i} class="k-fade-in">
        <Lbl x={168} y={22} s={14} d>{soc[i][0]}</Lbl>
        <path d="M70 90 H266" stroke={K.ink} stroke-width="1.6" />
        <Lbl x={64} y={94} a="end" s={10.5} it>{i === 2 ? 'dipendente' : 'mite'}</Lbl><Lbl x={272} y={94} a="start" s={10.5} it>{i === 2 ? 'dominante' : 'aggressivo'}</Lbl>
        <g transform={`translate(${70 + soc[i][2][0] * 196} 72)`} class="k-ease"><path d="M0 -10 L9 6 L-9 6 Z" fill={K.S} stroke={K.ink} /><Lbl x={0} y={-16} s={10} c={K.S}>uomini</Lbl></g>
        <g transform={`translate(${70 + soc[i][2][1] * 196} 112)`} class="k-ease"><circle r="8" fill={K.R} stroke={K.ink} /><Lbl x={0} y={24} s={10} c={K.R}>donne</Lbl></g>
        <Lbl x={168} y={160} s={11} it>{soc[i][1]}</Lbl>
      </g>
      : <g class="k-fade-in">
        <Box x={16} y={40} w={140} h={70} c={K.S} label="sesso" sub="caratteri biologici" s={14} />
        <Box x={180} y={40} w={140} h={70} c={K.R} label="genere" sub="ruoli e aspettative sociali" s={14} />
        <Lbl x={168} y={140} s={11} it>il secondo cambia molto tra culture ed epoche</Lbl>
      </g>} />
}

// ---------- Sacro e profano ----------
export function SacroProfano ({ mode }) {
  const phases = [
    { k: 'Separazione', note: 'Il sacro è separato dal profano e protetto da divieti: non si tocca, non si mangia, ci si avvicina solo in certi modi e in certi momenti.' },
    { k: 'Effervescenza', note: 'Nelle grandi cerimonie il clan si riunisce intorno al totem: canti e danze producono un\'emozione collettiva intensa, che sembra venire da una forza esterna.' },
    { k: 'Il gruppo', note: 'Per Durkheim quella forza è la società stessa. Il totem è l\'emblema del clan: venerandolo, il gruppo celebra e rafforza la propria unità.' }
  ]
  return <Stages mode={mode} phases={phases} h={180} ms={3000} label="Sacro e profano secondo Durkheim"
    caption="Il totem è l'emblema di un clan australiano (un animale o una pianta). Schema semplificato."
    draw={(i) => <g>
      <circle cx={168} cy={92} r="54" fill={K.gold} opacity=".14" stroke={K.gold} stroke-width="1.8" stroke-dasharray={i === 0 ? '5 4' : 'none'} />
      <rect x={160} y={52} width={16} height={80} fill={K.fill} stroke={K.ink} stroke-width="1.4" />
      <path d="M152 64 l16 -14 l16 14 z" fill={K.R} stroke={K.ink} />
      <circle cx={168} cy={82} r="5" fill={K.ink} /><circle cx={168} cy={104} r="5" fill={K.ink} />
      <Lbl x={196} y={70} a="start" s={11} c={K.gold} b>sacro</Lbl>
      {i === 0 && <g class="k-fade-in">
        {[[40, 50], [60, 140], [290, 60], [296, 140]].map(([x, y], j) => <Fig1 key={j} x={x} y={y} s={0.8} />)}
        <Lbl x={40} y={24} s={11} c={K.muted} b>profano</Lbl>
        {[[100, 80], [236, 80], [168, 30]].map(([x, y], j) => <Lbl key={j} x={x} y={y} s={14} c={K.R} b>✕</Lbl>)}
        <Lbl x={290} y={24} s={10.5} it c={K.R}>divieti</Lbl>
      </g>}
      {i >= 1 && <g class="k-fade-in">
        {Array.from({ length: 9 }, (_, j) => { const a = j / 9 * Math.PI * 2; return <Fig1 key={j} x={168 + 78 * Math.cos(a)} y={98 + 66 * Math.sin(a)} s={0.7} c={i === 2 ? K.R : K.ink} fill={i === 2 ? K.R : K.fill} /> })}
        {i === 1 && <g fill="none" stroke={K.gold} stroke-width="1.4" class="k-pulse"><circle cx={168} cy={92} r="62" /><circle cx={168} cy={92} r="70" /></g>}
      </g>}
      {i === 2 && <g class="k-fade-in"><ArrowQ x1={250} y1={150} cx={300} cy={100} x2={188} y2={60} c={K.R} anim /><Lbl x={306} y={164} s={11} c={K.R} b>il gruppo</Lbl><Lbl x={306} y={178} s={11} c={K.R} b>si celebra</Lbl><Lbl x={300} y={20} s={11} c={K.R} b>totem = clan</Lbl></g>}
    </g>} />
}

// ---------- Magia ----------
export function Magia ({ mode }) {
  const phases = [
    { k: 'Frazer', note: 'Per Frazer la magia segue due principi: il simile agisce sul simile (la bambola che rappresenta una persona) e ciò che è stato a contatto resta collegato (un capello, un\'unghia).' },
    { k: 'Malinowski', note: 'Nella laguna la pesca è sicura e basta l\'abilità. In alto mare è pericolosa e incerta: lì i pescatori delle Trobriand aggiungono la magia.' },
    { k: 'Azande', note: 'Il granaio crolla perché le termiti hanno rosicchiato i pali: lo sanno tutti. La stregoneria spiega perché è crollato proprio mentre sotto c\'erano quelle persone (Evans-Pritchard, 1937).' }
  ]
  return <Stages mode={mode} phases={phases} h={180} ms={3200} label="Tre teorie antropologiche della magia"
    caption="Frazer (1890), Malinowski (1925), Evans-Pritchard (1937). Schemi semplificati."
    draw={(i) => <g key={i} class="k-fade-in">
      {i === 0 && <g>
        <Person x={60} y={86} s={0.9} />
        <g transform="translate(150 96)"><circle cx="0" cy="-16" r="7" fill={K.paper} stroke={K.minus} stroke-width="1.4" /><path d="M-9 14 L-6 -8 H6 L9 14 M-12 0 H12" fill="none" stroke={K.minus} stroke-width="1.6" /></g>
        <ArrowQ x1={88} y1={70} cx={120} cy={46} x2={140} y2={70} c={K.minus} dash="3 3" />
        <Lbl x={120} y={36} s={11} b c={K.minus}>somiglianza</Lbl>
        <path d="M240 80 q10 -20 22 0 q10 20 22 0" fill="none" stroke={K.R} stroke-width="1.6" />
        <ArrowQ x1={88} y1={64} cx={180} cy={10} x2={240} y2={74} c={K.R} dash="3 3" />
        <Lbl x={262} y={110} s={11} b c={K.R}>contatto</Lbl><Lbl x={262} y={124} s={10} it>un capello</Lbl>
      </g>}
      {i === 1 && <g>
        <path d="M10 120 Q80 110 150 120" fill="none" stroke={K.S} stroke-width="1.4" />
        <path d="M180 120 q20 -14 40 0 q20 14 40 0 q20 -14 40 0" fill="none" stroke={K.S} stroke-width="2" />
        <path d="M60 112 h40 l-6 10 h-28 z" fill={K.fill} stroke={K.ink} />
        <path d="M230 106 h40 l-6 10 h-28 z" fill={K.fill} stroke={K.ink} />
        <Lbl x={80} y={150} s={12} b>laguna</Lbl><Lbl x={80} y={166} s={10.5} it>sicura · solo abilità</Lbl>
        <Lbl x={250} y={150} s={12} b>alto mare</Lbl><Lbl x={250} y={166} s={10.5} it c={K.priv}>incerto · + magia</Lbl>
        <g class="k-pulse"><Lbl x={250} y={80} s={18} c={K.priv}>✦</Lbl><Lbl x={228} y={70} s={12} c={K.priv}>✦</Lbl><Lbl x={272} y={70} s={12} c={K.priv}>✦</Lbl></g>
      </g>}
      {i === 2 && <g>
        <path d="M110 60 h70 l-35 -26 z" fill={K.fill} stroke={K.ink} stroke-width="1.4" />
        <rect x={114} y={60} width={62} height={20} fill={K.paper} stroke={K.ink} />
        <path d="M120 80 L116 126 M170 80 L178 126" stroke={K.ink} stroke-width="3" />
        {[[118, 106], [175, 112], [120, 118]].map(([x, y], j) => <circle key={j} cx={x} cy={y} r="2.5" fill={K.minus} />)}
        <Fig1 x={146} y={124} s={0.8} c={K.R} fill={K.R} />
        <Box x={8} y={130} w={96} h={38} c={K.minus} label="come?" sub="le termiti" s={12} />
        <Box x={228} y={130} w={100} h={38} c={K.priv} label="perché a loro?" sub="la stregoneria" s={11.5} />
        <Arrow x1={104} y1={140} x2={118} y2={116} c={K.minus} w={1.2} head={5} /><Arrow x1={228} y1={140} x2={160} y2={120} c={K.priv} w={1.2} head={5} />
      </g>}
    </g>} />
}

// ---------- Neuroni e cervello ----------
export function NeuroniCervello ({ mode }) {
  const phases = [
    { k: 'Il neurone', note: 'I dendriti ricevono i segnali, il corpo cellulare li somma, l\'assone porta l\'impulso lontano, fino ai terminali.' },
    { k: 'L\'impulso', note: 'Se la somma dei segnali supera una soglia, parte un impulso elettrico che corre lungo l\'assone, sempre nello stesso verso.' },
    { k: 'La sinapsi', note: 'Al terminale l\'impulso fa liberare neurotrasmettitori, che attraversano un piccolissimo spazio e raggiungono il neurone successivo.' },
    { k: 'I lobi', note: 'Le aree della corteccia hanno compiti prevalenti: frontale (pianificare, controllarsi, muoversi), parietale (tatto, spazio), temporale (udito, memoria, linguaggio), occipitale (vista).' }
  ]
  const neuron = <g>
    {[[-30, -26], [-36, 0], [-30, 24], [-14, -34], [-12, 32]].map(([x, y], j) => <path key={j} d={`M60 90 L${60 + x} ${90 + y}`} stroke={K.ink} stroke-width="1.6" />)}
    <circle cx={60} cy={90} r="16" fill={K.fill} stroke={K.ink} stroke-width="1.6" />
    <path d="M76 90 H250" stroke={K.ink} stroke-width="3" />
    {[-14, 0, 14].map(d => <path key={d} d={`M250 90 L270 ${90 + d}`} stroke={K.ink} stroke-width="1.6" />)}
    {[-14, 0, 14].map(d => <circle key={d} cx={272} cy={90 + d} r="4" fill={K.fill} stroke={K.ink} />)}
  </g>
  return <Stages mode={mode} phases={phases} h={180} ms={2800} label="Il neurone, la sinapsi e i lobi del cervello"
    caption="Schemi semplificati. L'impulso è disegnato rallentato: in realtà viaggia da 1 a oltre 100 metri al secondo."
    draw={(i) => i < 2
      ? <g>{neuron}
        <Lbl x={30} y={50} s={10.5}>dendriti</Lbl><Lbl x={60} y={128} s={10.5}>corpo</Lbl><Lbl x={160} y={78} s={10.5}>assone</Lbl><Lbl x={282} y={126} s={10.5}>terminali</Lbl>
        {i === 1 && <path class="k-flow" d="M76 90 H250" stroke={K.R} stroke-width="4" fill="none" />}
        {i === 1 && <Lbl x={160} y={116} s={11} c={K.R} b>impulso elettrico →</Lbl>}
      </g>
      : i === 2
        ? <g class="k-fade-in">
          <path d="M20 60 H150 Q170 60 170 90 Q170 120 150 120 H20" fill={K.fill} stroke={K.ink} stroke-width="1.6" />
          <path d="M220 40 Q196 40 196 90 Q196 140 220 140 H320" fill={K.paper} stroke={K.ink} stroke-width="1.6" />
          {[[160, 76], [162, 92], [158, 106]].map(([x, y], j) => <circle key={j} cx={x} cy={y} r="4" fill={K.priv} />)}
          <g class="k-slide" style={{ '--dx': '24px' }}>{[[172, 82], [174, 98]].map(([x, y], j) => <circle key={j} cx={x} cy={y} r="3.5" fill={K.priv} />)}</g>
          <Lbl x={90} y={146} s={11}>terminale</Lbl><Lbl x={262} y={160} s={11}>neurone successivo</Lbl>
          <Lbl x={184} y={30} s={10.5} c={K.priv} b>neurotrasmettitori</Lbl>
        </g>
        : <g class="k-fade-in">
          <path d="M50 110 C40 60 90 24 160 24 C230 24 290 50 294 98 C298 130 270 150 230 150 C200 150 190 142 160 146 C120 150 60 150 50 110 Z" fill={K.paper} stroke={K.ink} stroke-width="1.6" />
          <path d="M150 26 C146 60 150 90 140 118 M140 118 C190 108 240 112 282 120 M210 30 C220 70 236 100 250 116" fill="none" stroke={K.ink} stroke-width="1.2" />
          <Lbl x={96} y={80} s={11} b c={K.R}>frontale</Lbl><Lbl x={196} y={70} s={11} b c={K.S}>parietale</Lbl>
          <Lbl x={190} y={136} s={11} b c={K.plus}>temporale</Lbl><Lbl x={268} y={100} s={11} b c={K.priv}>occipitale</Lbl>
          <Lbl x={40} y={170} a="start" s={10} it>fronte a sinistra · nuca a destra</Lbl>
        </g>} />
}

// ---------- Sensazione e percezione ----------
const MullerLyer = ({ y, out, x1 = 100, x2 = 236 }) => <g>
  <path d={`M${x1} ${y} H${x2}`} stroke={K.ink} stroke-width="2" />
  {out ? <path d={`M${x1 + 14} ${y - 12} L${x1} ${y} L${x1 + 14} ${y + 12} M${x2 - 14} ${y - 12} L${x2} ${y} L${x2 - 14} ${y + 12}`} fill="none" stroke={K.ink} stroke-width="2" />
    : <path d={`M${x1 - 14} ${y - 12} L${x1} ${y} L${x1 - 14} ${y + 12} M${x2 + 14} ${y - 12} L${x2} ${y} L${x2 + 14} ${y + 12}`} fill="none" stroke={K.ink} stroke-width="2" />}
</g>
export function SensazionePercezione ({ mode }) {
  const phases = [
    { k: 'Due tappe', note: 'Sensazione: l\'occhio trasforma la luce in segnali nervosi. Percezione: il cervello li organizza e li interpreta, aiutandosi con aspettative ed esperienza.' },
    { k: 'L\'illusione', note: 'Quale linea orizzontale è più lunga? Sembra quella in basso, ma sono uguali: lo mostrano le guide tratteggiate.' },
    { k: 'L\'ambiente', note: 'Chi cresce tra edifici e stanze squadrate subisce di più l\'illusione di chi vive in ambienti con poche linee rette (Segall e colleghi, 1966).' }
  ]
  return <Stages mode={mode} phases={phases} h={176} ms={3000} label="Sensazione, percezione e l'illusione di Müller-Lyer"
    caption="Le due linee dell'illusione sono lunghe esattamente uguali. Barre della terza fase qualitative."
    draw={(i) => <g key={i} class="k-fade-in">
      {i === 0 && <g>
        <path d="M16 90 L60 90" stroke={K.gold} stroke-width="2" class="k-flow" /><Lbl x={36} y={78} s={10.5} c={K.gold}>luce</Lbl>
        <ellipse cx={76} cy={90} rx="16" ry="12" fill={K.paper} stroke={K.ink} /><circle cx={80} cy={90} r="5" fill={K.S} />
        <Arrow x1={94} y1={90} x2={150} y2={90} c={K.S} anim /><Lbl x={122} y={78} s={10.5} c={K.S}>segnali</Lbl>
        <Box x={152} y={64} w={80} h={52} c={K.S} label="sensazione" sub="registrare" s={11.5} />
        <Arrow x1={234} y1={90} x2={250} y2={90} c={K.priv} anim />
        <Box x={252} y={64} w={80} h={52} c={K.priv} label="percezione" sub="interpretare" s={11.5} />
        <Lbl x={292} y={140} s={10.5} it c={K.priv}>+ aspettative</Lbl><Lbl x={292} y={154} s={10.5} it c={K.priv}>+ esperienza</Lbl>
      </g>}
      {i === 1 && <g>
        <MullerLyer y={56} out /><MullerLyer y={128} />
        <path d="M100 30 V150 M236 30 V150" stroke={K.R} stroke-width="1.2" stroke-dasharray="4 4" />
        <Lbl x={168} y={168} s={11} c={K.R} b>uguali</Lbl>
      </g>}
      {i === 2 && <g>
        <path d="M30 150 H306" stroke={K.ink} />
        <Bar x={70} base={150} h={96} w={60} c={K.R} val="forte" label="città, stanze squadrate" />
        <Bar x={206} base={150} h={34} w={60} c={K.plus} val="debole" label="poche linee rette" />
        <Lbl x={168} y={22} s={11} it>quanto si subisce l'illusione</Lbl>
      </g>}
    </g>} />
}

// ---------- Falsi ricordi ----------
export function FalsiRicordi ({ mode }) {
  const phases = [
    { k: 'La domanda', note: 'Tutti vedono lo stesso filmato di un incidente. Poi cambia una sola parola nella domanda: le auto si sono «urtate» o «schiantate»?' },
    { k: 'La velocità', note: 'Stima media della velocità: circa 34 miglia orarie con «urtate», circa 41 con «schiantate».' },
    { k: 'I vetri', note: 'Una settimana dopo: hai visto vetri rotti? Non ce n\'erano. Dice di sì il 32% del gruppo «schiantate», il 14% del gruppo «urtate» e il 12% di chi non aveva ricevuto la domanda.' }
  ]
  return <Stages mode={mode} phases={phases} h={176} ms={3000} label="L'esperimento di Loftus e Palmer sui falsi ricordi"
    caption="Dati di Loftus e Palmer (1974): velocità in miglia orarie e percentuali di chi «ricorda» vetri rotti."
    draw={(i) => <g key={i} class="k-fade-in">
      {i === 0 && <g>
        {[[70, 0], [220, 1]].map(([x, j]) => <g key={j}><rect x={x} y={70} width={56} height={24} rx="6" fill={j ? K.S : K.R} opacity=".7" /><circle cx={x + 12} cy={96} r="6" fill={K.ink} /><circle cx={x + 44} cy={96} r="6" fill={K.ink} /></g>)}
        <Arrow x1={130} y1={82} x2={160} y2={82} c={K.ink} /><Arrow x1={216} y1={82} x2={186} y2={82} c={K.ink} />
        <Lbl x={174} y={60} s={16} c={K.minus} b>✷</Lbl>
        <Bubble x={20} y={120} w={140} h={26} tx={60} ty={110} text="«si sono urtate?»" c={K.S} s={11} />
        <Bubble x={176} y={120} w={150} h={26} tx={280} ty={110} text="«si sono schiantate?»" c={K.R} s={11} />
      </g>}
      {i === 1 && <g>
        <path d="M60 150 H280" stroke={K.ink} />
        <Bar x={90} base={150} h={34 * 2.4} w={56} c={K.S} val="34" label="«urtate»" />
        <Bar x={196} base={150} h={41 * 2.4} w={56} c={K.R} val="41" label="«schiantate»" />
        <Lbl x={168} y={22} s={11} it>velocità stimata (mph)</Lbl>
      </g>}
      {i === 2 && <g>
        <path d="M40 150 H300" stroke={K.ink} />
        <Bar x={60} base={150} h={12 * 3.4} w={50} c={K.muted} val="12%" label="nessuna domanda" />
        <Bar x={146} base={150} h={14 * 3.4} w={50} c={K.S} val="14%" label="«urtate»" />
        <Bar x={232} base={150} h={32 * 3.4} w={50} c={K.R} val="32%" label="«schiantate»" />
        <Lbl x={168} y={22} s={11} it>«ho visto vetri rotti» (non c'erano)</Lbl>
      </g>}
    </g>} />
}

// ---------- Intelligenza ----------
export function Intelligenza ({ mode }) {
  const phases = [
    { k: 'La curva', note: 'I punteggi del QI si distribuiscono a campana: la media è 100 e circa due persone su tre stanno tra 85 e 115.' },
    { k: 'Il fattore g', note: 'Chi va bene in un tipo di prova tende ad andare bene anche nelle altre: Spearman chiamò «g» questo fattore comune.' },
    { k: 'Effetto Flynn', note: 'Nel Novecento i punteggi medi, misurati con le stesse prove, sono saliti di circa 3 punti ogni dieci anni in molti paesi: un segno del peso dell\'ambiente.' }
  ]
  const bell = (x) => 150 - 110 * Math.exp(-((x - 168) ** 2) / (2 * 42 ** 2))
  const pts = Array.from({ length: 61 }, (_, k) => { const x = 28 + k * 4.67; return [x, bell(x)] })
  const path = 'M' + pts.map(([x, y]) => x.toFixed(1) + ' ' + y.toFixed(1)).join(' L')
  const area = 'M126 150 ' + pts.filter(([x]) => x >= 126 && x <= 210).map(([x, y]) => 'L' + x.toFixed(1) + ' ' + y.toFixed(1)).join(' ') + ' L210 150 Z'
  return <Stages mode={mode} phases={phases} h={176} ms={3000} label="La distribuzione del QI, il fattore g e l'effetto Flynn"
    caption="Curva teorica (media 100, deviazione 15). L'aumento dell'effetto Flynn è indicativo e varia tra paesi."
    draw={(i) => <g key={i} class="k-fade-in">
      {i === 0 && <g>
        <path d={area} fill={K.plus} opacity=".25" />
        <path d={path} fill="none" stroke={K.ink} stroke-width="1.8" />
        <path d="M20 150 H316" stroke={K.ink} />
        {[[70, 84], [85, 126], [100, 168], [115, 210], [130, 252]].map(([v, x]) => <g key={v}><path d={`M${x} 150 v4`} stroke={K.ink} /><Lbl x={x} y={166} s={10}>{v}</Lbl></g>)}
        <Lbl x={168} y={120} s={11} b c={K.plus}>≈ 68%</Lbl>
      </g>}
      {i === 1 && <g>
        <circle cx={168} cy={92} r="24" fill={K.priv} opacity=".2" stroke={K.priv} stroke-width="1.6" /><Lbl x={168} y={98} s={18} d c={K.priv}>g</Lbl>
        {[['ragionamento', 60, 40], ['vocabolario', 276, 40], ['memoria', 60, 146], ['velocità', 276, 146]].map(([t, x, y]) => <g key={t}><Box x={x - 52} y={y - 16} w={104} h={32} c={K.S} label={t} s={11} /><path d={`M${x} ${y} L168 92`} stroke={K.priv} stroke-dasharray="3 3" /></g>)}
      </g>}
      {i === 2 && <g>
        <path d="M40 30 V150 H310" fill="none" stroke={K.ink} />
        <path d="M50 140 L300 50" stroke={K.R} stroke-width="2" class="k-draw" style={{ '--len': 1400 }} />
        {['1920', '1960', '2000'].map((t, j) => <Lbl key={t} x={50 + j * 125} y={166} s={10}>{t}</Lbl>)}
        <Lbl x={44} y={26} a="start" s={10.5}>QI medio (con le stesse prove)</Lbl>
        <Lbl x={220} y={110} s={11} c={K.R} b>≈ +3 ogni 10 anni</Lbl>
      </g>}
    </g>} />
}

// ---------- Teoria della mente ----------
export function TeoriaMente ({ mode }) {
  const phases = [
    { k: '1', note: 'Sally mette la biglia nel suo cestino.' },
    { k: '2', note: 'Sally esce. Anne sposta la biglia nella sua scatola.' },
    { k: '3', note: 'Sally rientra. Dove cercherà la biglia?' },
    { k: 'Risposte', note: 'Verso i 4 anni quasi tutti rispondono «nel cestino»: Sally ha una convinzione falsa. Più piccoli, molti indicano la scatola, dove la biglia è davvero.' }
  ]
  return <Stages mode={mode} phases={phases} h={176} ms={2600} label="Il test della falsa credenza di Sally e Anne"
    caption="Il test di Sally e Anne (Baron-Cohen, Leslie e Frith, 1985). Viola tratteggiato = ciò che Sally crede."
    draw={(i) => {
      const inBox = i >= 1
      return <g>
        <path d="M120 140 h40 l-6 -26 h-28 z" fill={K.fill} stroke={K.R} stroke-width="1.5" /><Lbl x={140} y={158} s={10.5} c={K.R}>cestino</Lbl>
        <rect x={200} y={114} width={42} height={26} fill={K.fill} stroke={K.S} stroke-width="1.5" /><Lbl x={221} y={158} s={10.5} c={K.S}>scatola</Lbl>
        <circle cx={inBox ? 221 : 140} cy={inBox ? 110 : 110} r="6" fill={K.gold} stroke={K.ink} class="k-ease" />
        <g opacity={i === 1 ? 0.2 : 1} class="k-ease"><Person x={60} y={80} s={0.85} /><Lbl x={60} y={140} s={11} b c={K.R}>Sally</Lbl></g>
        <g opacity={i === 1 ? 1 : 0.35} class="k-ease"><Person x={300} y={80} s={0.85} flip /><Lbl x={300} y={140} s={11} b c={K.S}>Anne</Lbl></g>
        {i === 1 && <ArrowQ x1={146} y1={102} cx={180} cy={70} x2={216} y2={100} c={K.S} anim />}
        {i >= 2 && <g class="k-fade-in"><Bubble x={14} y={10} w={110} h={26} tx={58} ty={46} text="«è nel cestino»" c={K.priv} dash="4 3" s={11} />
          <path d="M80 62 Q110 70 132 104" fill="none" stroke={K.priv} stroke-dasharray="3 3" /></g>}
        {i === 3 && <g class="k-fade-in"><Lbl x={240} y={30} s={11} b c={K.plus}>4 anni: «nel cestino» ✓</Lbl><Lbl x={240} y={48} s={11} c={K.minus}>3 anni: «nella scatola»</Lbl></g>}
      </g>
    }} />
}

// ---------- Teorie delle emozioni ----------
export function TeorieEmozioni ({ mode }) {
  const phases = [
    { k: 'James-Lange', note: 'Vedi l\'orso → il corpo reagisce (cuore, tremore) → percepire questa reazione è la paura.' },
    { k: 'Cannon-Bard', note: 'Vedi l\'orso → il cervello attiva insieme, in parallelo, la reazione del corpo e l\'esperienza della paura.' },
    { k: 'Due fattori', note: 'Schachter e Singer: il corpo si attiva → la mente guarda la situazione e dà un nome all\'attivazione → emozione.' },
    { k: 'Il ponte', note: 'Su un ponte sospeso il cuore batte per la paura; chi viene fermato lì da un\'intervistatrice la richiama più spesso: parte del batticuore viene letta come attrazione.' }
  ]
  const S = <Box x={6} y={66} w={70} h={40} c={K.S} label="stimolo" sub="un orso" s={11.5} />
  return <Stages mode={mode} phases={phases} h={176} ms={3000} label="Teorie delle emozioni a confronto"
    caption="Tre teorie classiche e l'esperimento di Dutton e Aron (1974). Schemi semplificati."
    draw={(i) => <g key={i} class="k-fade-in">
      {i < 3 && S}
      {i === 0 && <g><Arrow x1={78} y1={86} x2={108} y2={86} c={K.ink} anim /><Box x={110} y={66} w={96} h={40} c={K.R} label="corpo" sub="cuore, tremore" s={11.5} />
        <Arrow x1={208} y1={86} x2={236} y2={86} c={K.ink} anim /><Box x={238} y={66} w={92} h={40} c={K.priv} label="paura" sub="la sento" s={11.5} /></g>}
      {i === 1 && <g><Arrow x1={78} y1={86} x2={110} y2={86} c={K.ink} anim /><Box x={112} y={66} w={70} h={40} c={K.ink} label="cervello" s={11.5} />
        <Arrow x1={184} y1={78} x2={236} y2={48} c={K.ink} anim /><Arrow x1={184} y1={94} x2={236} y2={124} c={K.ink} anim />
        <Box x={238} y={26} w={92} h={40} c={K.R} label="corpo" s={11.5} /><Box x={238} y={106} w={92} h={40} c={K.priv} label="paura" s={11.5} />
        <Lbl x={210} y={92} s={10} it>insieme</Lbl></g>}
      {i === 2 && <g><Arrow x1={78} y1={86} x2={100} y2={86} c={K.ink} anim /><Box x={102} y={30} w={84} h={40} c={K.R} label="attivazione" s={11} />
        <Box x={102} y={104} w={84} h={40} c={K.S} label="situazione" sub="che cosa succede?" s={11} />
        <Arrow x1={188} y1={50} x2={226} y2={78} c={K.ink} anim /><Arrow x1={188} y1={124} x2={226} y2={96} c={K.ink} anim />
        <Box x={228} y={66} w={102} h={40} c={K.priv} label="nome" sub="«è paura»" s={11.5} /></g>}
      {i === 3 && <g>
        <path d="M20 70 Q168 120 316 70" fill="none" stroke={K.ink} stroke-width="2" />
        {[60, 110, 160, 210, 260].map(x => <path key={x} d={`M${x} ${70 + (x - 20) * 0.2} V40`} stroke={K.ink} stroke-width=".8" opacity=".5" />)}
        <Fig1 x={150} y={88} s={0.8} c={K.S} fill={K.S} /><Fig1 x={186} y={88} s={0.8} c={K.R} fill={K.R} />
        <Lbl x={140} y={140} s={11} c={K.R} b>batticuore: paura o attrazione?</Lbl>
        <Lbl x={168} y={164} s={10.5} it>più richiami dal ponte traballante che da quello solido</Lbl>
      </g>}
    </g>} />
}

// ---------- Psicologia culturale (WEIRD) ----------
export function PsicologiaCulturale ({ mode }) {
  const phases = [
    { k: 'Il campione', note: 'Circa il 96% dei partecipanti negli studi analizzati veniva da paesi occidentali industrializzati, dove vive circa il 12% della popolazione mondiale.' },
    { k: 'L\'acquario', note: 'Davanti allo stesso acquario animato, i partecipanti americani parlavano soprattutto del pesce più grande, quelli giapponesi descrivevano molto di più lo sfondo e le relazioni tra gli elementi.' },
    { k: 'Le illusioni', note: 'L\'illusione di Müller-Lyer è molto forte negli studenti americani e molto debole in alcuni gruppi di cacciatori-raccoglitori: anche la percezione varia.' }
  ]
  return <Stages mode={mode} phases={phases} h={176} ms={3200} label="Il problema WEIRD nella ricerca psicologica"
    caption="Dati da Arnett (2008), Masuda e Nisbett (2001), Segall e colleghi (1966), citati da Henrich, Heine e Norenzayan (2010)."
    draw={(i) => <g key={i} class="k-fade-in">
      {i === 0 && <g>
        <path d="M40 150 H300" stroke={K.ink} />
        <Bar x={80} base={150} h={12 * 1.1} w={64} c={K.S} val="12%" label="popolazione mondiale" />
        <Bar x={200} base={150} h={96 * 1.1} w={64} c={K.R} val="96%" label="partecipanti agli studi" />
        <Lbl x={168} y={22} s={11} it>quota di occidentali industrializzati</Lbl>
      </g>}
      {i === 1 && <g>
        <rect x={100} y={20} width={136} height={84} rx="4" fill={K.S} opacity=".12" stroke={K.S} />
        <path d="M150 62 q20 -16 40 0 q-20 16 -40 0 z M190 62 l12 -8 v16 z" fill={K.minus} stroke={K.ink} />
        {[[118, 40], [124, 84], [214, 88], [222, 34]].map(([x, y], j) => <path key={j} d={`M${x} ${y} q4 -4 8 0 q-4 4 -8 0 z`} fill={K.plus} />)}
        <path d="M110 104 q6 -20 0 -34 M226 104 q-6 -16 2 -30" stroke={K.plus} fill="none" stroke-width="1.6" />
        <Bubble x={6} y={118} w={150} h={28} tx={150} ty={70} text="«un grosso pesce…»" c={K.R} s={11} />
        <Bubble x={180} y={118} w={150} h={28} tx={200} ty={100} text="«c'era uno stagno…»" c={K.S} s={11} />
        <Lbl x={81} y={164} s={10} it>americani</Lbl><Lbl x={255} y={164} s={10} it>giapponesi</Lbl>
      </g>}
      {i === 2 && <g>
        <path d="M30 150 H306" stroke={K.ink} />
        <Bar x={70} base={150} h={100} w={60} c={K.R} val="forte" label="studenti americani" />
        <Bar x={206} base={150} h={18} w={60} c={K.plus} val="debole" label="cacciatori-raccoglitori" />
        <Lbl x={168} y={22} s={11} it>forza dell'illusione di Müller-Lyer</Lbl>
      </g>}
    </g>} />
}
