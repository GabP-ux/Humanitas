// Schemi dell'ondata 9. Ogni schema ha solo le fasi che servono a quel concetto.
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
    {val && <Lbl x={x + w / 2} y={base - h - 5} s={10.5} b c={K.ink}>{val}</Lbl>}
    {label && <Lbl x={x + w / 2} y={base + 14} s={10}>{label}</Lbl>}
  </g>
)
const Pill = ({ x, y, w, label, c, on = true, s = 10.5 }) => <g class="k-ease" opacity={on ? 1 : 0.3}>
  <rect x={x - w / 2} y={y - 13} width={w} height={26} rx={13} fill={K.paper} stroke={c} stroke-width="1.4" />
  <Lbl x={x} y={y + 4} s={s} c={K.ink}>{label}</Lbl>
</g>

// ---------- Origini del linguaggio (3 ipotesi/indizi) ----------
export function OrigineLinguaggio ({ mode }) {
  const phases = [
    { k: 'Gesti', note: 'Indicare e mimare per far capire qualcosa a un compagno, in un\'attività comune: forse la prima forma di comunicazione intenzionale, prima delle parole.' },
    { k: 'Pettegolezzo', note: 'Dunbar: spulciarsi cura una relazione alla volta; parlando si curano più relazioni insieme e si scambiano informazioni su chi è affidabile.' },
    { k: 'Nicaragua', note: 'Dagli anni \'80 bambini sordi riuniti in una scuola creano una nuova lingua dei segni: ogni nuova generazione di allievi la rende più regolare e ricca di grammatica.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="Le origini del linguaggio"
    caption="Ipotesi e indizi, non una storia certa: le parole non lasciano fossili."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Fig1 x={80} y={120} s={1.3} c={K.S} />
          <Arrow x1={94} y1={102} x2={200} y2={70} c={K.S} anim />
          <circle cx={214} cy={66} r={9} fill={K.minus} />
          <Fig1 x={260} y={120} s={1.3} />
          <ArrowQ x1={250} y1={92} cx={240} cy={74} x2={224} y2={70} c={K.muted} dash w={1.2} />
          <Lbl x={168} y={168} s={10.5} it>«guarda, prendiamolo insieme»</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <Fig1 x={60} y={110} s={1.1} /><Fig1 x={86} y={112} s={1.1} c={K.minus} />
          <path d="M70 92 q6 -6 12 0" stroke={K.minus} fill="none" />
          <Lbl x={73} y={146} s={10.5}>spulciare: 1 alla volta</Lbl>
          <path d="M168 30 V170" stroke={K.line} stroke-dasharray="3 4" />
          <Fig1 x={252} y={110} s={1.1} c={K.R} />
          {[[210, 76], [294, 76], [214, 140], [290, 140]].map(([x, y], j) => <g key={j}><Fig1 x={x} y={y + 8} s={0.8} />
            <path d={`M${252 + (x - 252) * 0.25} ${100 + (y - 100) * 0.25} L${252 + (x - 252) * 0.7} ${100 + (y - 100) * 0.7}`} stroke={K.R} stroke-dasharray="2 3" /></g>)}
          <Lbl x={252} y={172} s={10.5}>parlare: tanti insieme</Lbl>
        </g>
      }
      return <g>
        {[0, 1, 2].map(j => <g key={j}>
          <Fig1 x={56 + j * 112} y={110} s={1.1} c={[K.muted, K.S, K.R][j]} />
          <rect x={22 + j * 112} y={132} width={68} height={10} fill={[K.muted, K.S, K.R][j]} opacity=".25" />
          <rect x={22 + j * 112} y={132} width={[20, 44, 68][j]} height={10} fill={[K.muted, K.S, K.R][j]} opacity=".8" />
          {j < 2 && <Arrow x1={78 + j * 112} y1={100} x2={136 + j * 112} y2={100} anim />}
          <Lbl x={56 + j * 112} y={160} s={10}>{['gesti di casa', '1ª generazione', 'generazioni dopo'][j]}</Lbl>
        </g>)}
        <Lbl x={168} y={40} s={10.5} it>la grammatica cresce passando di bambino in bambino</Lbl>
        <Lbl x={168} y={182} s={9.5} it c={K.muted}>barre: quantità di grammatica, indicativa</Lbl>
      </g>
    }} />
}

// ---------- Coevoluzione gene-cultura (3) ----------
export function Coevoluzione ({ mode }) {
  const phases = [
    { k: 'La pratica', note: 'Da circa 10 000 anni alcuni gruppi allevano animali da latte: una scelta culturale che cambia la dieta.' },
    { k: 'La selezione', note: 'Dove si beve latte, chi mantiene attiva la lattasi da adulto è avvantaggiato: in molte generazioni quella variante diventa comune. I numeri del disegno sono solo un esempio.' },
    { k: 'Più volte', note: 'In Europa e in Africa orientale si sono diffuse varianti genetiche diverse con lo stesso effetto: la stessa pressione culturale, risposte genetiche indipendenti.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="Coevoluzione gene-cultura: il latte"
    caption="Schema semplificato della persistenza della lattasi."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <g transform="translate(70 100)"><ellipse cx="0" cy="0" rx="34" ry="18" fill={K.paper} stroke={K.ink} stroke-width="1.4" /><circle cx="36" cy="-12" r="10" fill={K.paper} stroke={K.ink} stroke-width="1.4" />
            <path d="M-24 18 v18 M24 18 v18 M-10 18 v18 M10 18 v18" stroke={K.ink} stroke-width="1.4" /><circle cx="-6" cy="-4" r="6" fill={K.ink} opacity=".7" /></g>
          <Arrow x1={130} y1={96} x2={190} y2={96} anim />
          <path d="M214 70 h28 l-4 60 h-20 z" fill={K.paper} stroke={K.ink} />
          <path d="M217 86 h22 l-3 44 h-16 z" fill="#FFFFFF" opacity=".9" />
          <Fig1 x={290} y={120} s={1.2} />
          <Lbl x={168} y={168} s={10.5} it>una pratica culturale cambia l'ambiente</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          {[0, 1, 2].map(g => <g key={g}>
            <Lbl x={60 + g * 110} y={30} s={10.5} b c={K.ink}>{['all\'inizio', 'secoli dopo', 'millenni dopo'][g]}</Lbl>
            {Array.from({ length: 12 }, (_, j) => <circle key={j} cx={30 + g * 110 + (j % 4) * 20} cy={56 + Math.floor(j / 4) * 24} r={7} fill={j < [1, 5, 10][g] ? K.plus : K.paper} stroke={K.ink} stroke-width=".8" class="k-ease" />)}
            {g < 2 && <Arrow x1={104 + g * 110} y1={80} x2={124 + g * 110} y2={80} />}
          </g>)}
          <circle cx={92} cy={152} r={7} fill={K.plus} stroke={K.ink} stroke-width=".8" /><Lbl x={106} y={156} s={10.5} a="start">digerisce il latte da adulto</Lbl>
        </g>
      }
      return <g>
        <path d="M110 30 C150 24 176 40 170 70 C190 96 186 150 160 170 C140 160 132 120 120 100 C100 96 96 60 110 30 Z" fill={K.fill} stroke={K.muted} />
        <path d="M120 18 C150 10 190 14 196 26 C176 34 140 34 120 28 Z" fill={K.fill} stroke={K.muted} />
        <circle cx={160} cy={22} r={7} fill={K.S} /><Lbl x={208} y={26} s={10.5} a="start" c={K.S}>variante europea</Lbl>
        <circle cx={172} cy={98} r={7} fill={K.R} /><Lbl x={190} y={102} s={10.5} a="start" c={K.R}>varianti dell'Africa orientale</Lbl>
        <Lbl x={248} y={150} s={10.5} it>stesso effetto, origine indipendente</Lbl>
      </g>
    }} />
}

// ---------- Oralità e scrittura (3) ----------
export function OralitaScrittura ({ mode }) {
  const phases = [
    { k: 'A voce', note: 'Il cantore compone mentre canta, con formule e ritmi che ritornano: la memoria vive nella performance e cambia un po\' a ogni esecuzione (Parry e Lord).' },
    { k: 'Per iscritto', note: 'Un testo scritto resta uguale: si può rileggere, confrontare, correggere, ordinare in liste e tabelle (Goody).' },
    { k: 'Il dubbio', note: 'Nel «Fedro» di Platone, Socrate teme che la scrittura indebolisca la memoria e dia solo l\'apparenza del sapere.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="Oralità e scrittura"
    caption="Schema semplificato: oralità e scrittura di solito convivono."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Person x={70} y={150} s={1.1} />
          <rect x={46} y={150} width={50} height={6} fill={K.minus} />
          {['«Achille piè veloce»', '«l\'aurora dalle dita rosate»', '«Achille piè veloce»'].map((t, j) => <Bubble key={j} x={130} y={26 + j * 42} w={190} h={26} tx={108} ty={110} text={t} c={j === 2 ? K.R : K.priv} s={10.5} />)}
          <Lbl x={225} y={176} s={10} it>formule che ritornano aiutano a ricordare</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <rect x={40} y={30} width={110} height={130} fill={K.paper} stroke={K.ink} />
          {Array.from({ length: 8 }, (_, j) => <path key={j} d={`M52 ${50 + j * 13} h${70 + (j % 3) * 8}`} stroke={K.muted} />)}
          <Lbl x={95} y={176} s={10.5}>testo fisso</Lbl>
          <rect x={196} y={30} width={110} height={130} fill={K.paper} stroke={K.ink} />
          {['orzo', 'pecore', 'olio', 'vino'].map((l, j) => <g key={l}><Lbl x={210} y={58 + j * 24} s={10.5} a="start">{l}</Lbl><Lbl x={292} y={58 + j * 24} s={10.5} a="end" c={K.S}>{[12, 30, 4, 9][j]}</Lbl></g>)}
          <Lbl x={251} y={176} s={10.5}>liste e conti</Lbl>
        </g>
      }
      return <g>
        <Fig1 x={70} y={120} s={1.4} />
        <Bubble x={110} y={40} w={210} h={44} tx={86} ty={96} text="«darà l'apparenza del sapere»" c={K.R} s={11} />
        <Lbl x={70} y={162} s={10.5}>Socrate, nel Fedro</Lbl>
        <Lbl x={230} y={130} s={10.5} it>un timore che torna</Lbl>
        <Lbl x={230} y={146} s={10.5} it>con ogni nuova tecnologia</Lbl>
      </g>
    }} />
}

// ---------- Strutturalismo (2) ----------
export function Strutturalismo ({ mode }) {
  const phases = [
    { k: 'Opposizioni', note: 'Un elemento significa per opposizione a un altro: crudo e cotto, natura e cultura. Il fuoco della cucina è il passaggio dall\'una all\'altra.' },
    { k: 'Il mito media', note: 'I miti mettono in scena opposti che non si conciliano, come vita e morte, e propongono figure di passaggio tra i due poli.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Lo strutturalismo di Lévi-Strauss"
    caption="Schema semplificato del metodo di Lévi-Strauss."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Box x={20} y={40} w={100} h={40} label="crudo" c={K.plus} s={12} />
          <Box x={216} y={40} w={100} h={40} label="cotto" c={K.R} s={12} />
          <Lbl x={70} y={104} s={10.5} it c={K.plus}>natura</Lbl><Lbl x={266} y={104} s={10.5} it c={K.R}>cultura</Lbl>
          <Arrow x1={124} y1={60} x2={212} y2={60} anim />
          <path d="M160 92 q8 -14 0 -26 q14 10 8 26 q12 -8 6 -20 q12 14 2 22 z" fill={K.gold} class="k-flicker" />
          <Lbl x={168} y={120} s={10.5}>il fuoco</Lbl>
          <Lbl x={168} y={160} s={10.5} it>il significato sta nel rapporto tra i due</Lbl>
        </g>
      }
      return <g>
        <Box x={8} y={70} w={80} h={40} label="vita" c={K.plus} s={12} />
        <Box x={248} y={70} w={80} h={40} label="morte" c={K.ink} s={12} />
        <Box x={100} y={70} w={136} h={40} label="mediatore" sub="es. chi muore e rinasce" c={K.priv} s={10.5} />
        <path d="M90 90 H98 M238 90 H246" stroke={K.priv} stroke-width="1.6" class="k-flow" />
        <Lbl x={168} y={150} s={10.5} it>il mito costruisce un ponte tra opposti</Lbl>
      </g>
    }} />
}

// ---------- Forme politiche (4 tipi) ----------
export function FormePolitiche ({ mode }) {
  const phases = [
    { k: 'Banda', note: 'Decine di persone, spesso cacciatori-raccoglitori. Nessun capo stabile: si decide discutendo.' },
    { k: 'Tribù', note: 'Villaggi legati da parentela, centinaia o migliaia di persone. Il «grande uomo» ha prestigio perché dona, ma non può comandare.' },
    { k: 'Chefferia', note: 'Un capo ereditario e ranghi diversi; i beni vanno al capo, che li ridistribuisce.' },
    { k: 'Stato', note: 'Governo centrale, funzionari, tasse, leggi scritte e monopolio della forza legittima. Le quattro forme non sono una scala obbligata.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="Bande, tribù, chefferie e stati"
    caption="Classificazione di Elman Service (1962): utile, ma non una sequenza obbligata."
    draw={(i) => {
      if (i === 0) {
        return <g>{Array.from({ length: 7 }, (_, j) => { const a = j * 2 * Math.PI / 7; return <Fig1 key={j} x={168 + 70 * Math.cos(a)} y={100 + 44 * Math.sin(a)} s={0.9} /> })}
          <Lbl x={168} y={104} s={10} it>tutti alla pari</Lbl><Lbl x={168} y={178} s={10.5}>decine di persone</Lbl></g>
      }
      if (i === 1) {
        return <g>
          {[60, 168, 276].map(x => <g key={x}><rect x={x - 30} y={110} width={60} height={30} fill={K.fill} stroke={K.ink} /><path d={`M${x - 34} 110 L${x} 92 L${x + 34} 110 Z`} fill={K.minus} opacity=".6" /></g>)}
          <Fig1 x={168} y={70} s={1.2} c={K.gold} />
          {[[100, 66], [236, 66]].map(([x, y]) => <Arrow key={x} x1={168 + (x < 168 ? -16 : 16)} y1={y} x2={x} y2={y + 30} c={K.gold} anim w={1.3} />)}
          <Lbl x={168} y={36} s={10.5} c={K.gold} b>«grande uomo»: dona, non comanda</Lbl>
          <Lbl x={168} y={170} s={10.5}>villaggi legati da parentela</Lbl>
        </g>
      }
      if (i === 2) {
        return <g>
          <Fig1 x={168} y={52} s={1.3} c={K.R} /><path d="M160 30 l3 -7 l5 5 l5 -5 l3 7 z" fill={K.gold} />
          {[120, 216].map(x => <Fig1 key={x} x={x} y={100} s={1} c={K.minus} />)}
          {[80, 130, 180, 230, 260].map(x => <Fig1 key={x} x={x} y={150} s={0.8} />)}
          <path d="M150 70 L126 86 M186 70 L210 86 M120 116 L90 136 M120 116 L134 136 M216 116 L186 136 M216 116 L240 136" stroke={K.muted} />
          <Lbl x={300} y={56} s={10} a="end" c={K.R}>capo ereditario</Lbl>
          <Lbl x={300} y={176} s={10} a="end">ranghi diversi</Lbl>
        </g>
      }
      return <g>
        <path d="M118 74 L168 44 L218 74 Z" fill={K.S} opacity=".3" stroke={K.S} />
        <rect x={124} y={74} width={88} height={40} fill={K.paper} stroke={K.S} />
        {[136, 156, 176, 196].map(x => <path key={x} d={`M${x} 78 V110`} stroke={K.S} />)}
        {['tasse', 'leggi scritte', 'funzionari', 'forza legittima'].map((l, j) => <Lbl key={l} x={j < 2 ? 70 : 266} y={70 + (j % 2) * 40} s={10.5} c={K.S}>{l}</Lbl>)}
        <Lbl x={168} y={150} s={10.5}>decine di migliaia di persone o più</Lbl>
      </g>
    }} />
}

// ---------- Sciamanesimo (3) ----------
export function Sciamanesimo ({ mode }) {
  const phases = [
    { k: 'Trance', note: 'Tamburi, canti, danza, a volte digiuno o sostanze: lo sciamano entra in uno stato di coscienza diverso da quello ordinario.' },
    { k: 'Viaggio', note: 'Nella trance si racconta un viaggio dell\'anima verso mondi superiori o inferiori, per incontrare gli spiriti e trattare con loro.' },
    { k: 'Cura', note: 'Davanti al malato e alla comunità, lo sciamano riporta l\'anima perduta o estrae ciò che fa male. Lévi-Strauss: il rito dà un ordine all\'esperienza del dolore.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="Lo sciamanesimo"
    caption="Schema generale: le pratiche variano molto tra culture."
    draw={(i) => {
      const levels = <g><path d="M10 40 H326" stroke={K.priv} stroke-dasharray="4 4" /><path d="M10 150 H326" stroke={K.minus} stroke-dasharray="4 4" />
        <Lbl x={320} y={34} s={10} a="end" c={K.priv}>mondo superiore</Lbl><Lbl x={320} y={166} s={10} a="end" c={K.minus}>mondo inferiore</Lbl></g>
      if (i === 0) {
        return <g>
          <Fig1 x={120} y={110} s={1.4} c={K.R} />
          <ellipse cx={170} cy={110} rx={18} ry={22} fill={K.minus} opacity=".7" stroke={K.ink} />
          {[0, 1, 2].map(k => <path key={k} d={`M${196 + k * 16} 92 q10 18 0 36`} fill="none" stroke={K.R} class="k-pulse" style={{ animationDelay: k * 0.2 + 's' }} />)}
          <Lbl x={168} y={168} s={10.5} it>tamburo, canto, danza</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>{levels}
          <Fig1 x={70} y={104} s={1.1} c={K.R} />
          <path d="M84 84 C140 40 200 30 250 46" fill="none" stroke={K.priv} stroke-width="1.6" class="k-flow" />
          <path d="M84 110 C140 150 200 160 250 146" fill="none" stroke={K.minus} stroke-width="1.6" class="k-flow" />
          <circle cx={256} cy={46} r={6} fill={K.priv} opacity=".6" /><circle cx={256} cy={146} r={6} fill={K.minus} opacity=".6" />
          <Lbl x={168} y={100} s={10.5} it>il viaggio dell'anima</Lbl>
        </g>
      }
      return <g>
        <Fig1 x={110} y={110} s={1.2} c={K.R} />
        <rect x={150} y={112} width={70} height={10} fill={K.fill} stroke={K.ink} /><Fig1 x={186} y={110} s={0.9} />
        {[60, 250, 290, 40].map((x, j) => <Fig1 key={x} x={x} y={150} s={0.8} c={K.muted} />)}
        <ArrowQ x1={240} y1={40} cx={210} cy={60} x2={192} y2={90} c={K.plus} anim />
        <circle cx={246} cy={36} r={6} fill={K.plus} opacity=".7" />
        <Lbl x={286} y={30} s={10} c={K.plus}>anima ritrovata</Lbl>
        <Lbl x={168} y={178} s={10.5} it>davanti alla comunità</Lbl>
      </g>
    }} />
}

// ---------- Morte e lutto (3) ----------
export function MorteLutto ({ mode }) {
  const phases = [
    { k: 'Due esequie', note: 'Hertz, Borneo: una prima sistemazione del corpo, poi, dopo mesi o anni, una seconda cerimonia che chiude il passaggio del defunto e dei vivi.' },
    { k: 'Un passaggio', note: 'Come ogni rito di passaggio: separazione dai vivi, un periodo di margine, e infine l\'ingresso tra gli antenati. I parenti attraversano le stesse fasi.' },
    { k: 'Legami', note: 'Le «cinque fasi» del lutto non sono tappe fisse. Molte persone e molte culture mantengono un legame con chi è morto: ricordarlo, parlargli, celebrarlo.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="Morte e lutto"
    caption="Schema semplificato: i riti funebri sono diversissimi tra culture."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <path d="M20 140 H316" stroke={K.ink} />
          <Box x={30} y={70} w={100} h={40} label="1ª cerimonia" sub="provvisoria" c={K.muted} s={10.5} />
          <Arrow x1={134} y1={90} x2={200} y2={90} anim />
          <Lbl x={167} y={80} s={10} it>mesi o anni</Lbl>
          <Box x={206} y={70} w={110} h={40} label="2ª cerimonia" sub="il passaggio si chiude" c={K.priv} s={10.5} />
          <Lbl x={168} y={170} s={10.5} it>la morte come processo, non come istante</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          {[['separazione', K.S], ['margine', K.muted], ['tra gli antenati', K.priv]].map(([l, c], j) => <g key={l}>
            <Box x={8 + j * 112} y={60} w={98} h={36} label={l} c={c} s={10.5} />
            {j < 2 && <Arrow x1={108 + j * 112} y1={78} x2={118 + j * 112} y2={78} />}
          </g>)}
          <Lbl x={168} y={130} s={10.5}>il defunto · e anche chi resta</Lbl>
          <Lbl x={168} y={150} s={10} it>(abiti, divieti, tempi del lutto)</Lbl>
        </g>
      }
      return <g>
        <Fig1 x={110} y={130} s={1.3} />
        <Fig1 x={226} y={130} s={1.3} c={K.priv} fill={K.paper} op={0.45} />
        <path d="M128 110 C150 90 190 90 210 110" fill="none" stroke={K.gold} stroke-width="1.6" stroke-dasharray="3 4" class="k-flow" />
        <Lbl x={168} y={70} s={10.5} it c={K.gold}>un legame che continua</Lbl>
        <Lbl x={110} y={168} s={10.5}>chi resta</Lbl><Lbl x={226} y={168} s={10.5}>chi è morto</Lbl>
      </g>
    }} />
}

// ---------- Globalizzazione (2) ----------
export function Globalizzazione ({ mode }) {
  const F = [['persone', K.S], ['media', K.R], ['tecnologie', K.minus], ['denaro', K.gold], ['idee', K.priv]]
  const phases = [
    { k: 'Flussi', note: 'Appadurai: cinque flussi (persone, media, tecnologie, denaro, idee) attraversano il mondo a velocità e in direzioni diverse.' },
    { k: 'Si adatta', note: 'Arrivati in un luogo, vengono reinterpretati: i McDonald\'s in Asia orientale usati per passare ore con gli amici, fare i compiti, festeggiare compleanni.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Globalizzazione e culture"
    caption="Schema semplificato delle idee di Arjun Appadurai (1996)."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <circle cx={168} cy={96} r={56} fill={K.fill} stroke={K.muted} />
          {F.map(([l, c], j) => <g key={l}>
            <path d={`M10 ${34 + j * 28} C110 ${10 + j * 34} 226 ${170 - j * 30} 326 ${50 + j * 24}`} fill="none" stroke={c} stroke-width="1.8" class="k-flow" style={{ animationDuration: (0.8 + j * 0.3) + 's' }} />
            <Lbl x={12} y={28 + j * 28} s={10} a="start" c={c} b>{l}</Lbl>
          </g>)}
        </g>
      }
      return <g>
        <Box x={20} y={30} w={130} h={36} label="prodotto globale" c={K.R} s={11} />
        <Arrow x1={86} y1={68} x2={140} y2={100} anim />
        <rect x={140} y={96} width={150} height={60} rx={6} fill={K.paper} stroke={K.ink} />
        {[0, 1, 2].map(k => <Fig1 key={k} x={170 + k * 22} y={138} s={0.7} c={K.S} />)}
        <Lbl x={262} y={128} s={10} it>compiti</Lbl><Lbl x={262} y={144} s={10} it>e feste</Lbl>
        <Lbl x={168} y={182} s={10.5} it>significati locali</Lbl>
      </g>
    }} />
}

// ---------- Antropologia del digitale (2) ----------
export function AntropologiaDigitale ({ mode }) {
  const phases = [
    { k: 'Campo online', note: 'Boellstorff vive per oltre due anni in Second Life con un proprio avatar: osservazione partecipante dentro un mondo virtuale.' },
    { k: 'Usi diversi', note: '«Why We Post» (2016): la stessa piattaforma in nove luoghi del mondo assume significati e regole diverse.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Antropologia del digitale"
    caption="Schema semplificato di due ricerche di antropologia digitale."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Person x={70} y={160} s={1} />
          <rect x={120} y={36} width={190} height={110} rx={6} fill={K.ink} opacity=".85" />
          <path d="M130 130 H300" stroke={K.plus} />
          {[160, 200, 250].map((x, j) => <Fig1 key={x} x={x} y={122} s={1} c={K.gold} fill={K.paper} />)}
          <Lbl x={215} y={60} s={10.5} c={K.paper}>Second Life</Lbl>
          <Arrow x1={96} y1={120} x2={150} y2={110} c={K.S} dash />
          <Lbl x={215} y={168} s={10.5} it>il campo è un mondo virtuale</Lbl>
        </g>
      }
      return <g>
        <rect x={146} y={60} width={44} height={70} rx={6} fill={K.paper} stroke={K.ink} stroke-width="1.4" />
        <Lbl x={168} y={100} s={10} b>app</Lbl>
        {[['Brasile', 40, 40], ['Cina rurale', 296, 40], ['Inghilterra', 40, 150], ['Turchia', 296, 150]].map(([l, x, y]) => <g key={l}>
          <Arrow x1={x < 168 ? 144 : 192} y1={y < 100 ? 76 : 116} x2={x < 168 ? x + 40 : x - 40} y2={y} c={K.muted} w={1.2} />
          <Lbl x={x} y={y + 4} s={10.5} c={K.ink}>{l}</Lbl>
        </g>)}
        <Lbl x={168} y={182} s={10.5} it>stessa tecnologia, significati diversi</Lbl>
      </g>
    }} />
}

// ---------- Sonno e sogni (3) ----------
export function SonnoSogni ({ mode }) {
  const phases = [
    { k: 'I cicli', note: 'Cicli di circa 90 minuti: si scende nel sonno non-REM, sempre più profondo, poi si risale al REM. In una notte 4–6 cicli.' },
    { k: 'La notte', note: 'Il sonno profondo prevale nelle prime ore, il REM nelle ultime: per questo al mattino si ricordano più sogni.' },
    { k: 'A che serve', note: 'Consolidare i ricordi, regolare le emozioni e, secondo studi sugli animali, ripulire il cervello da sostanze di scarto.' }
  ]
  // ipnogramma schematico: livelli 0 veglia, 1 REM, 2 N1, 3 N2, 4 N3
  const lv = [0, 2, 3, 4, 4, 3, 1, 2, 3, 4, 3, 1, 1, 2, 3, 3, 1, 1, 2, 3, 1, 1, 1, 0]
  const X = (j) => 40 + j * 12, Y = (l) => 30 + l * 26
  const d = lv.map((l, j) => `${j ? 'H' + X(j) + ' V' : 'M' + X(j) + ' '}${Y(l)}`).join(' ') + ` H${X(lv.length)}`
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="Sonno e sogni"
    caption="Ipnogramma schematico di una notte (circa 8 ore): andamento tipico, non una registrazione."
    draw={(i) => {
      if (i < 2) {
        return <g>
          {['veglia', 'REM', 'N1', 'N2', 'N3'].map((l, k) => <Lbl key={l} x={34} y={Y(k) + 4} s={9.5} a="end" c={k === 1 ? K.R : K.ink2}>{l}</Lbl>)}
          <path d={d} fill="none" stroke={K.S} stroke-width="1.8" class="k-draw" style={{ '--len': 2400 }} />
          {lv.map((l, j) => l === 1 ? <rect key={j} x={X(j)} y={Y(1) - 4} width={12} height={8} fill={K.R} opacity=".8" /> : null)}
          {i === 0 && <g><path d={`M${X(0)} 162 H${X(7.5)}`} stroke={K.ink} /><path d={`M${X(0)} 158 v8 M${X(7.5)} 158 v8`} stroke={K.ink} /><Lbl x={X(3.75)} y={178} s={10}>un ciclo ≈ 90 min</Lbl></g>}
          {i === 1 && <g><rect x={X(2)} y={Y(4) - 8} width={X(5) - X(2)} height={16} fill={K.S} opacity=".15" /><Lbl x={X(3.5)} y={162} s={10} c={K.S}>profondo all'inizio</Lbl>
            <rect x={X(19)} y={Y(1) - 8} width={X(23) - X(19)} height={16} fill={K.R} opacity=".15" /><Lbl x={X(21)} y={162} s={10} c={K.R}>REM alla fine</Lbl></g>}
        </g>
      }
      return <g>
        {[['memoria', 'i ricordi si fissano', K.S], ['emozioni', 'si regolano', K.R], ['pulizia', 'scorie rimosse', K.plus]].map(([l, sub, c], j) => <Box key={l} x={8 + j * 110} y={60} w={100} h={50} label={l} sub={sub} c={c} s={11} />)}
        <Lbl x={168} y={150} s={10.5} it>il sonno è un lavoro attivo del cervello</Lbl>
      </g>
    }} />
}

// ---------- Erikson (4 periodi, 8 crisi) ----------
export function Erikson ({ mode }) {
  const crisi = [['fiducia', 'sfiducia'], ['autonomia', 'vergogna'], ['iniziativa', 'colpa'], ['industriosità', 'inferiorità'], ['identità', 'confusione'], ['intimità', 'isolamento'], ['generatività', 'stagnazione'], ['integrità', 'disperazione']]
  const groups = [[0, 1, 2], [3], [4], [5, 6, 7]]
  const phases = [
    { k: 'Infanzia', note: 'Fiducia contro sfiducia (primo anno), autonomia contro vergogna (1–3 anni), iniziativa contro colpa (3–6 anni).' },
    { k: 'Scuola', note: 'Industriosità contro inferiorità: imparare a fare le cose bene, confrontandosi con gli altri.' },
    { k: 'Adolescenza', note: 'Identità contro confusione dei ruoli: chi sono, che cosa voglio, a quali gruppi appartengo.' },
    { k: 'Età adulta', note: 'Intimità contro isolamento, generatività contro stagnazione e, nella vecchiaia, integrità contro disperazione.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3200} label="Le otto fasi di Erikson"
    caption="Le otto crisi psicosociali di Erikson; le età sono indicative."
    draw={(i) => <g>
      <path d="M20 150 H316" stroke={K.ink} />
      {crisi.map(([a, b], j) => {
        const on = groups[i].includes(j), x = 34 + j * 38
        return <g key={a} opacity={on ? 1 : 0.25} class="k-ease">
          <rect x={x - 15} y={150 - (j + 1) * 14} width={30} height={(j + 1) * 14} fill={on ? K.plus : K.muted} opacity=".35" />
          <Lbl x={x} y={166} s={10} b={on}>{j + 1}</Lbl>
        </g>
      })}
      {groups[i].map((j, k) => <g key={j}>
        <Lbl x={168} y={28 + k * 18} s={11} c={K.ink}><tspan font-weight="600" fill="var(--d-plus)">{crisi[j][0]}</tspan> contro <tspan fill="var(--d-resp)">{crisi[j][1]}</tspan></Lbl>
      </g>)}
      <Lbl x={168} y={182} s={9.5} it c={K.muted}>dalla nascita alla vecchiaia →</Lbl>
    </g>} />
}

// ---------- Prigione di Stanford (3) ----------
export function PrigioneStanford ({ mode }) {
  const phases = [
    { k: 'Il disegno', note: '24 studenti, ruoli di guardia o detenuto assegnati a caso. Durata prevista: due settimane.' },
    { k: 'Il racconto', note: 'Secondo il racconto classico le guardie diventano crudeli e l\'esperimento viene interrotto dopo sei giorni.' },
    { k: 'Le critiche', note: 'Le registrazioni mostrano guardie incoraggiate dallo staff, nessun gruppo di controllo, Zimbardo insieme ricercatore e direttore. Lo studio BBC del 2002 non ritrova la tirannia spontanea.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="L'esperimento della prigione di Stanford"
    caption="Schema dell'esperimento del 1971 e delle critiche successive."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <circle cx={168} cy={50} r={16} fill={K.gold} stroke={K.ink} /><Lbl x={168} y={54} s={10} b>?</Lbl>
          <Arrow x1={150} y1={62} x2={90} y2={96} /><Arrow x1={186} y1={62} x2={246} y2={96} />
          {[60, 84, 108].map(x => <Fig1 key={x} x={x} y={130} s={1} c={K.S} />)}
          {[228, 252, 276].map(x => <Fig1 key={x} x={x} y={130} s={1} c={K.minus} />)}
          <Lbl x={84} y={164} s={10.5}>guardie</Lbl><Lbl x={252} y={164} s={10.5}>detenuti</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          {Array.from({ length: 14 }, (_, j) => <rect key={j} x={24 + j * 21} y={70} width={18} height={26} fill={j < 6 ? K.R : K.fill} opacity={j < 6 ? 0.75 : 1} stroke={K.ink} stroke-width=".6" />)}
          <Lbl x={24 + 3 * 21} y={60} s={10.5} c={K.R} b>6 giorni</Lbl>
          <Lbl x={24 + 10 * 21} y={60} s={10.5} c={K.muted}>previsti 14</Lbl>
          <Lbl x={168} y={130} s={11} it>«la situazione rende crudeli»?</Lbl>
        </g>
      }
      return <g>
        {[['staff che incoraggia', K.R], ['nessun gruppo di controllo', K.R], ['ricercatore = direttore', K.R], ['BBC 2002: risultati diversi', K.S]].map(([l, c], j) => <g key={l}>
          <Lbl x={30} y={46 + j * 30} s={13} c={c}>{j < 3 ? '✗' : '↻'}</Lbl>
          <Lbl x={48} y={46 + j * 30} s={11} a="start" c={K.ink}>{l}</Lbl>
        </g>)}
        <Lbl x={168} y={176} s={10.5} it>una storia famosa, una prova debole</Lbl>
      </g>
    }} />
}

// ---------- Rogers (3 condizioni) ----------
export function Rogers ({ mode }) {
  const phases = [
    { k: 'Empatia', note: 'Capire il mondo dell\'altro dal suo punto di vista e restituirglielo: «mi sembra che ti sia sentito escluso».' },
    { k: 'Accettazione', note: 'Rispetto incondizionato per la persona, anche quando non si approvano le sue scelte.' },
    { k: 'Autenticità', note: 'Il terapeuta è genuino, non recita un ruolo. Con queste tre condizioni, per Rogers, la persona trova da sé la direzione.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3200} label="Le tre condizioni di Carl Rogers"
    caption="Le condizioni della terapia centrata sul cliente."
    draw={(i) => <g>
      <Person x={84} y={160} s={1.1} />
      <Person x={252} y={160} s={1.1} flip />
      <Lbl x={40} y={74} s={10.5} a="start">cliente</Lbl><Lbl x={296} y={74} s={10.5} a="end">terapeuta</Lbl>
      {i === 0 && <Bubble x={96} y={10} w={180} h={30} tx={236} ty={96} text="«ti sei sentito escluso»" c={K.S} s={11} />}
      {i === 1 && <path d="M136 96 C150 70 186 70 200 96" fill="none" stroke={K.plus} stroke-width="2.4" class="k-flow" />}
      {i === 1 && <Lbl x={168} y={64} s={10.5} c={K.plus} b>rispetto senza condizioni</Lbl>}
      {i === 2 && <g><rect x={228} y={64} width={48} height={20} rx={3} fill="none" stroke={K.muted} stroke-dasharray="3 3" /><path d="M226 62 l52 24" stroke={K.R} stroke-width="1.6" /><Lbl x={252} y={44} s={10} c={K.R}>niente maschera</Lbl></g>}
      <Lbl x={168} y={182} s={10.5} it c={[K.S, K.plus, K.R][i]}>{['empatia', 'accettazione incondizionata', 'autenticità'][i]}</Lbl>
    </g>} />
}

// ---------- Reti neurali (3) ----------
export function RetiNeurali ({ mode }) {
  const phases = [
    { k: 'Un neurone', note: 'Ogni ingresso è moltiplicato per un peso; si somma tutto e, se si supera una soglia, il neurone artificiale si attiva (McCulloch e Pitts, 1943).' },
    { k: 'Il limite', note: 'Il percettrone (1958) impara correggendo i pesi, ma con un solo strato non sa risolvere lo XOR: «sì se uno solo dei due è vero».' },
    { k: 'Più strati', note: 'Con strati nascosti e la retropropagazione (1986) l\'errore all\'uscita torna indietro e corregge tutti i pesi, strato per strato.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="Le reti neurali artificiali"
    caption="Schema semplificato; le reti reali hanno milioni o miliardi di pesi."
    draw={(i) => {
      if (i === 0) {
        return <g>
          {[[40, 'x₁', '0,8'], [96, 'x₂', '−0,3'], [152, 'x₃', '0,5']].map(([y, l, w]) => <g key={l}>
            <circle cx={40} cy={y} r={14} fill={K.paper} stroke={K.S} /><Lbl x={40} y={y + 4} s={10.5}>{l}</Lbl>
            <path d={`M54 ${y} L176 96`} stroke={K.S} stroke-width="1.4" />
            <Lbl x={110} y={(y + 96) / 2 - 4} s={10} c={K.S}>{w}</Lbl>
          </g>)}
          <circle cx={196} cy={96} r={22} fill={K.paper} stroke={K.ink} stroke-width="1.6" /><Lbl x={196} y={101} s={14}>Σ</Lbl>
          <Arrow x1={220} y1={96} x2={262} y2={96} anim />
          <Box x={264} y={78} w={66} h={36} label="soglia?" sub="sì → 1" c={K.R} s={10.5} />
          <Lbl x={110} y={178} s={10} it c={K.S}>pesi</Lbl>
        </g>
      }
      if (i === 1) {
        const pts = [[0, 0, 0], [1, 0, 1], [0, 1, 1], [1, 1, 0]]
        return <g>
          <path d="M70 160 H200 M70 160 V40" stroke={K.ink} />
          {pts.map(([a, b, o]) => <circle key={a + '' + b} cx={90 + a * 90} cy={140 - b * 90} r={10} fill={o ? K.plus : K.paper} stroke={o ? K.plus : K.ink} stroke-width="1.6" />)}
          <path d="M60 110 L220 60" stroke={K.R} stroke-width="1.6" stroke-dasharray="5 4" />
          <Lbl x={236} y={58} s={10.5} a="start" c={K.R}>nessuna retta</Lbl>
          <Lbl x={236} y={74} s={10.5} a="start" c={K.R}>separa ● da ○</Lbl>
          <Lbl x={135} y={180} s={10} it>XOR</Lbl>
        </g>
      }
      const L = [[40, [50, 96, 142]], [150, [40, 80, 112, 152]], [260, [96]]]
      return <g>
        {L.slice(0, 2).map(([x, ys], l) => ys.map(y => L[l + 1][1].map(y2 => <path key={x + '-' + y + '-' + y2} d={`M${x} ${y} L${L[l + 1][0]} ${y2}`} stroke={K.muted} stroke-width=".8" />)))}
        {L.map(([x, ys], l) => ys.map(y => <circle key={x + '/' + y} cx={x} cy={y} r={11} fill={K.paper} stroke={[K.S, K.priv, K.ink][l]} stroke-width="1.6" />))}
        <ArrowQ x1={250} y1={124} cx={200} cy={176} x2={70} y2={168} c={K.R} anim />
        <Lbl x={290} y={100} s={10} a="start" c={K.R}>errore</Lbl>
        <Lbl x={160} y={182} s={10} c={K.R} it>l'errore torna indietro e corregge i pesi</Lbl>
        <Lbl x={150} y={20} s={10}>strato nascosto</Lbl>
      </g>
    }} />
}

// ---------- Velo d'ignoranza (3) ----------
export function VeloIgnoranza ({ mode }) {
  const phases = [
    { k: 'Il velo', note: 'Scegli le regole senza sapere se sarai ricco o povero, sano o malato, di quale sesso, origine o religione.' },
    { k: 'La scelta', note: 'Potresti essere chiunque: conviene la società in cui anche chi sta peggio sta il meglio possibile. Le barre sono un esempio.' },
    { k: 'I principi', note: 'Libertà fondamentali uguali per tutti; disuguaglianze solo con pari opportunità e solo se avvantaggiano i più svantaggiati.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="Il velo d'ignoranza di Rawls"
    caption="Esperimento mentale di John Rawls (1971)."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Fig1 x={168} y={130} s={1.6} />
          <path d="M120 60 Q168 30 216 60 L230 160 Q168 176 106 160 Z" fill={K.muted} opacity=".35" />
          {['ricco?', 'povero?', 'sano?', 'malato?'].map((l, j) => <Lbl key={l} x={j % 2 ? 290 : 46} y={60 + Math.floor(j / 2) * 60} s={11} it c={K.priv}>{l}</Lbl>)}
        </g>
      }
      if (i === 1) {
        const A = [140, 90, 20], B = [100, 80, 60]
        return <g>
          <path d="M20 150 H316" stroke={K.ink} />
          <Lbl x={86} y={30} s={10.5} b c={K.ink}>società A</Lbl>
          {A.map((h, j) => <rect key={j} x={30 + j * 38} y={150 - h * 0.8} width={30} height={h * 0.8} fill={j === 2 ? K.R : K.S} opacity=".75" />)}
          <Lbl x={250} y={30} s={10.5} b c={K.ink}>società B</Lbl>
          {B.map((h, j) => <rect key={j} x={194 + j * 38} y={150 - h * 0.8} width={30} height={h * 0.8} fill={j === 2 ? K.plus : K.S} opacity=".75" />)}
          <Lbl x={106} y={166} s={10} c={K.R}>chi sta peggio</Lbl><Lbl x={270} y={166} s={10} c={K.plus}>chi sta peggio</Lbl>
          <Lbl x={250} y={182} s={10} it c={K.plus}>dietro il velo: B</Lbl>
        </g>
      }
      return <g>
        <Box x={14} y={40} w={150} h={70} label="1 · libertà" sub="uguali per tutti" c={K.S} s={11} />
        <Box x={174} y={40} w={150} h={70} label="2 · disuguaglianze" sub="solo se aiutano chi sta peggio" c={K.plus} s={10} />
        <Lbl x={249} y={130} s={10} it>e con pari opportunità</Lbl>
      </g>
    }} />
}

// ---------- Esistenzialismo (3) ----------
export function Esistenzialismo ({ mode }) {
  const phases = [
    { k: 'Esistere prima', note: 'Il tagliacarte è progettato per uno scopo prima di esistere. L\'essere umano, per Sartre, prima esiste e poi si definisce con le sue scelte.' },
    { k: 'Liberi', note: '«Condannati a essere liberi»: anche non scegliere è una scelta. Da qui l\'angoscia, ma anche la responsabilità.' },
    { k: 'Malafede', note: 'Fingere di non essere liberi: il cameriere che recita esageratamente il suo ruolo, come se fosse solo quello.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="L'esistenzialismo di Sartre"
    caption="Schema semplificato di alcune idee di Jean-Paul Sartre."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Lbl x={84} y={30} s={10.5} b c={K.ink}>tagliacarte</Lbl>
          <Box x={30} y={44} w={108} h={30} label="progetto" c={K.S} s={10.5} />
          <Arrow x1={84} y1={76} x2={84} y2={100} />
          <path d="M50 120 L118 110 L120 116 L52 128 Z" fill={K.muted} stroke={K.ink} />
          <Lbl x={84} y={150} s={10} it>essenza → esistenza</Lbl>
          <path d="M168 24 V170" stroke={K.line} stroke-dasharray="3 4" />
          <Lbl x={252} y={30} s={10.5} b c={K.ink}>essere umano</Lbl>
          <Fig1 x={252} y={70} s={1.1} />
          <Arrow x1={252} y1={86} x2={252} y2={104} />
          <Box x={198} y={106} w={108} h={30} label="scelte" c={K.R} s={10.5} />
          <Lbl x={252} y={150} s={10} it>esistenza → essenza</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <Fig1 x={168} y={110} s={1.4} />
          {[[-1, 'A'], [0, 'B'], [1, 'non scelgo']].map(([k, l]) => <g key={l}>
            <Arrow x1={168 + k * 14} y1={86} x2={168 + k * 110} y2={44} c={k === 1 ? K.R : K.S} w={1.4} />
            <Lbl x={168 + k * 110} y={34} s={10.5} c={k === 1 ? K.R : K.S}>{l}</Lbl>
          </g>)}
          <Lbl x={168} y={160} s={10.5} it>anche non scegliere è una scelta</Lbl>
        </g>
      }
      return <g>
        <Fig1 x={120} y={120} s={1.4} />
        <path d="M128 96 h30 v4 h-30 z" fill={K.minus} /><circle cx={150} cy={92} r={4} fill={K.paper} stroke={K.ink} />
        <Bubble x={168} y={40} w={150} h={30} tx={140} ty={90} text="«sono solo un cameriere»" c={K.R} s={11} />
        <Lbl x={168} y={168} s={10.5} it>recitare un ruolo per non sentirsi liberi</Lbl>
      </g>
    }} />
}

// ---------- Logica di Aristotele (3) ----------
export function LogicaAristotele ({ mode }) {
  const phases = [
    { k: 'Il sillogismo', note: 'Tutti gli uomini sono mortali; Socrate è un uomo; quindi Socrate è mortale. Se le premesse sono vere, la conclusione non può essere falsa.' },
    { k: 'Valido ≠ vero', note: 'Tutti i gatti volano; Fufi è un gatto; quindi Fufi vola. La forma è valida, ma una premessa è falsa: la conclusione non è garantita.' },
    { k: 'Wason', note: 'Regola: «se una carta ha una vocale, dall\'altro lato c\'è un numero pari». Quali carte giri per controllarla? Risposta: E e 7. Meno del 10% risponde giusto.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3800} label="La logica di Aristotele"
    caption="Il sillogismo e un esperimento sul ragionamento (Wason, 1966)."
    draw={(i) => {
      if (i < 2) {
        const g = i === 1
        return <g>
          <ellipse cx={120} cy={96} rx={100} ry={66} fill={g ? K.R : K.S} opacity=".1" stroke={g ? K.R : K.S} />
          <Lbl x={120} y={46} s={10.5} c={g ? K.R : K.S}>{g ? 'esseri che volano' : 'mortali'}</Lbl>
          <ellipse cx={120} cy={110} rx={56} ry={36} fill={K.plus} opacity=".12" stroke={K.plus} />
          <Lbl x={120} y={92} s={10.5} c={K.plus}>{g ? 'gatti' : 'uomini'}</Lbl>
          <circle cx={120} cy={118} r={5} fill={K.ink} /><Lbl x={120} y={136} s={10} b>{g ? 'Fufi' : 'Socrate'}</Lbl>
          <Lbl x={236} y={70} s={10.5} a="start" c={K.ink}>forma valida</Lbl>
          <Lbl x={236} y={90} s={13} a="start" c={K.plus}>✓</Lbl>
          {g && <><Lbl x={236} y={120} s={10.5} a="start" c={K.R}>premessa falsa</Lbl><Lbl x={236} y={138} s={10.5} a="start" c={K.R}>«i gatti volano»</Lbl></>}
          {!g && <><Lbl x={236} y={120} s={10.5} a="start" c={K.plus}>premesse vere</Lbl><Lbl x={236} y={138} s={10.5} a="start" c={K.plus}>→ conclusione vera</Lbl></>}
        </g>
      }
      return <g>
        {['E', 'K', '4', '7'].map((l, j) => <g key={l}>
          <rect x={30 + j * 74} y={46} width={54} height={74} rx={6} fill={K.paper} stroke={j === 0 || j === 3 ? K.plus : K.ink} stroke-width={j === 0 || j === 3 ? 2.4 : 1.2} />
          <Lbl x={57 + j * 74} y={92} s={22} b c={K.ink}>{l}</Lbl>
        </g>)}
        <Lbl x={168} y={28} s={10.5} it>«vocale da un lato → pari dall'altro»</Lbl>
        <Lbl x={168} y={146} s={10.5} c={K.plus}>da girare: E e 7</Lbl>
        <Lbl x={168} y={166} s={10} it>molti girano il 4, che non può smentire la regola</Lbl>
      </g>
    }} />
}

// ---------- Kant (3) ----------
export function KantConoscenza ({ mode }) {
  const phases = [
    { k: 'Capovolgere', note: 'Prima: la mente si adatta agli oggetti. Kant: gli oggetti, per essere conosciuti, si adattano alle forme della mente.' },
    { k: 'Le forme', note: 'Spazio e tempo sono il modo in cui percepiamo ogni cosa; categorie come causa ed effetto ordinano le sensazioni in esperienza.' },
    { k: 'Fenomeno', note: 'Conosciamo le cose come ci appaiono (fenomeni), non come sono in sé, indipendentemente da noi.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="La rivoluzione copernicana di Kant"
    caption="Schema semplificato della «Critica della ragion pura» (1781)."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Lbl x={84} y={30} s={10.5} b c={K.muted}>prima</Lbl>
          <circle cx={40} cy={96} r={16} fill={K.minus} opacity=".7" /><Lbl x={40} y={130} s={10}>oggetto</Lbl>
          <Arrow x1={60} y1={96} x2={108} y2={96} c={K.muted} />
          <circle cx={128} cy={96} r={16} fill={K.paper} stroke={K.priv} /><Lbl x={128} y={130} s={10}>mente</Lbl>
          <path d="M168 24 V170" stroke={K.line} stroke-dasharray="3 4" />
          <Lbl x={252} y={30} s={10.5} b c={K.priv}>Kant</Lbl>
          <circle cx={208} cy={96} r={16} fill={K.minus} opacity=".7" /><Lbl x={208} y={130} s={10}>oggetto</Lbl>
          <Arrow x1={276} y1={96} x2={228} y2={96} c={K.priv} anim />
          <circle cx={296} cy={96} r={16} fill={K.paper} stroke={K.priv} /><Lbl x={296} y={130} s={10}>mente</Lbl>
          <Lbl x={252} y={160} s={10} it c={K.priv}>la mente dà forma</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          {[0, 1, 2, 3, 4].map(k => <circle key={k} cx={30 + (k * 37) % 70} cy={50 + k * 22} r={4} fill={K.minus} opacity=".8" />)}
          <Lbl x={50} y={176} s={10}>sensazioni</Lbl>
          <Arrow x1={96} y1={96} x2={126} y2={96} anim />
          <rect x={128} y={40} width={80} height={112} rx={6} fill={K.priv} opacity=".15" stroke={K.priv} />
          {['spazio', 'tempo', 'causa'].map((l, j) => <Lbl key={l} x={168} y={72 + j * 30} s={11} b c={K.priv}>{l}</Lbl>)}
          <Arrow x1={210} y1={96} x2={240} y2={96} anim />
          <rect x={246} y={70} width={70} height={52} rx={4} fill={K.paper} stroke={K.ink} />
          <path d="M256 110 l14 -22 l12 14 l10 -8 l14 16 z" fill={K.plus} opacity=".6" />
          <Lbl x={281} y={140} s={10}>esperienza</Lbl>
        </g>
      }
      return <g>
        <rect x={20} y={50} width={130} height={90} rx={6} fill={K.paper} stroke={K.ink} />
        <path d="M40 120 l30 -44 l24 30 l18 -14 l26 28 z" fill={K.plus} opacity=".6" />
        <Lbl x={85} y={160} s={10.5}>fenomeno: come appare</Lbl>
        <rect x={186} y={50} width={130} height={90} rx={6} fill={K.ink} opacity=".85" />
        <Lbl x={251} y={100} s={24} c={K.paper}>?</Lbl>
        <Lbl x={251} y={160} s={10.5}>cosa in sé: inconoscibile</Lbl>
      </g>
    }} />
}
