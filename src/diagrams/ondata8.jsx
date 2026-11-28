// Schemi dell'ondata 8: tre forme di scambio (Polanyi), terapia cognitivo-comportamentale, Big Five,
// libero arbitrio, falsificabilità (Popper), rivoluzioni scientifiche (Kuhn).
// Ogni schema ha solo le fasi che servono a spiegare il concetto.
import { K, Lbl, Arrow, ArrowQ, Box, Bubble, Person, Stages } from './kit'

const Fig1 = ({ x, y, c = K.ink, fill = K.fill, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op} class="k-ease">
    <circle cx="0" cy="-14" r="5" fill={fill} stroke={c} stroke-width="1.3" />
    <path d="M-7 8 C-7 -4 -4 -7 0 -7 C4 -7 7 -4 7 8 Z" fill={fill} stroke={c} stroke-width="1.3" />
  </g>
)
const Coin = ({ x, y }) => <g><circle cx={x} cy={y} r={7} fill={K.gold} stroke={K.ink} stroke-width=".8" /><Lbl x={x} y={y + 3.5} s={8.5} b c={K.ink}>€</Lbl></g>
const Gift = ({ x, y, c = K.R }) => <g><rect x={x - 7} y={y - 7} width={14} height={14} fill={c} opacity=".85" /><path d={`M${x} ${y - 7} V${y + 7} M${x - 7} ${y} H${x + 7}`} stroke={K.paper} stroke-width="1.4" /></g>

// ---------- Reciprocità, redistribuzione, mercato ----------
export function Economie ({ mode }) {
  const phases = [
    { k: 'Reciprocità', note: 'Doni e controdoni tra persone o gruppi legati da rapporti stabili: si dà, si riceve, si ricambia, spesso dopo un po\' di tempo.' },
    { k: 'Redistribuzione', note: 'I beni affluiscono verso un centro (un capo, un tempio, lo Stato con le tasse) che poi li ridistribuisce.' },
    { k: 'Mercato', note: 'Si compra e si vende a un prezzo che nasce dall\'incontro tra domanda e offerta, anche tra sconosciuti. Polanyi: nelle società reali le tre forme convivono.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3200} label="Tre modi di far circolare i beni secondo Polanyi"
    caption="Schema semplificato delle tre «forme di integrazione» di Karl Polanyi."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Fig1 x={90} y={110} s={1.3} c={K.S} /><Fig1 x={246} y={110} s={1.3} c={K.plus} />
          <ArrowQ x1={110} y1={80} cx={168} cy={40} x2={226} y2={80} c={K.R} anim />
          <Gift x={168} y={52} />
          <ArrowQ x1={226} y1={124} cx={168} cy={164} x2={110} y2={124} c={K.R} anim />
          <Gift x={168} y={152} c={K.minus} />
          <Lbl x={168} y={100} s={10.5} it>legame che dura</Lbl>
        </g>
      }
      if (i === 1) {
        const ring = Array.from({ length: 6 }, (_, j) => j * Math.PI / 3 + Math.PI / 6)
        return <g>
          <Box x={106} y={78} w={124} h={34} label="centro" sub="capo, tempio, Stato" c={K.priv} s={10.5} />
          {ring.map((a, j) => {
            const x = 168 + 128 * Math.cos(a), y = 95 + 64 * Math.sin(a)
            return <g key={j}><Fig1 x={x} y={y + 8} s={0.85} />
              <path d={`M${x - (x - 168) * 0.2} ${y - (y - 95) * 0.2} L${168 + (x - 168) * 0.42} ${95 + (y - 95) * 0.42}`} stroke={K.S} stroke-width="1.3" class="k-flow" />
            </g>
          })}
          <Lbl x={168} y={182} s={10} it>si raccoglie al centro, poi si ridistribuisce</Lbl>
        </g>
      }
      return <g>
        <Fig1 x={70} y={120} s={1.3} c={K.S} /><Fig1 x={266} y={120} s={1.3} c={K.minus} />
        <Arrow x1={96} y1={92} x2={240} y2={92} c={K.R} anim /><Gift x={168} y={80} />
        <Arrow x1={240} y1={128} x2={96} y2={128} c={K.gold} anim /><Coin x={168} y={140} />
        <Lbl x={168} y={46} s={11} b c={K.ink}>prezzo: domanda e offerta</Lbl>
        <Lbl x={168} y={176} s={10.5} it>anche tra sconosciuti</Lbl>
      </g>
    }} />
}

// ---------- Terapia cognitivo-comportamentale ----------
export function Tcc ({ mode }) {
  const phases = [
    { k: 'A → B → C', note: 'Modello ABC di Ellis: l\'evento (A) passa attraverso un pensiero o una convinzione (B) e produce emozioni e comportamenti (C).' },
    { k: 'Il circolo', note: 'Pensieri, emozioni e comportamenti si alimentano a vicenda: pensare «ce l\'ha con me» porta tristezza, la tristezza porta a evitare, evitare conferma il pensiero.' },
    { k: 'Rivedere B', note: 'Con il terapeuta si cercano prove e alternative: «forse è solo occupato». Cambia il pensiero, cambiano emozione e azione.' },
    { k: 'A piccoli passi', note: 'Esposizione graduale: si affronta ciò che si teme partendo dal gradino più facile e si sale solo quando l\'ansia è calata.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3200} label="La terapia cognitivo-comportamentale"
    caption="Schema del metodo; non sostituisce il lavoro con un professionista."
    draw={(i) => {
      if (i === 0 || i === 2) {
        const alt = i === 2
        return <g>
          <Box x={6} y={64} w={96} h={52} label="A · evento" sub="nessuna risposta" c={K.S} s={10.5} />
          <Arrow x1={104} y1={90} x2={120} y2={90} anim />
          <Box x={122} y={64} w={100} h={52} label="B · pensiero" sub={alt ? '«sarà occupato»' : '«ce l\'ha con me»'} c={alt ? K.plus : K.priv} s={10.5} />
          <Arrow x1={224} y1={90} x2={240} y2={90} anim />
          <Box x={242} y={64} w={88} h={52} label="C · effetto" sub={alt ? 'calma, scrivo' : 'triste, evito'} c={alt ? K.plus : K.R} s={10.5} />
          {alt && <Lbl x={172} y={146} s={10.5} it c={K.plus}>cambia B → cambia C</Lbl>}
          {!alt && <Lbl x={168} y={146} s={10.5} it>non è solo l'evento: conta come lo leggiamo</Lbl>}
        </g>
      }
      if (i === 1) {
        return <g>
          <Box x={118} y={18} w={100} h={34} label="pensieri" c={K.priv} s={11} />
          <Box x={20} y={126} w={110} h={34} label="emozioni" c={K.R} s={11} />
          <Box x={206} y={126} w={120} h={34} label="comportamenti" c={K.S} s={11} />
          <ArrowQ x1={124} y1={46} cx={70} cy={70} x2={72} y2={122} anim />
          <ArrowQ x1={132} y1={144} cx={168} cy={174} x2={204} y2={144} anim />
          <ArrowQ x1={264} y1={122} cx={266} cy={70} x2={212} y2={46} anim />
        </g>
      }
      return <g>
        {[0, 1, 2, 3].map(j => <g key={j}>
          <rect x={30 + j * 70} y={150 - (j + 1) * 30} width={70} height={(j + 1) * 30} fill={K.S} opacity={0.15 + j * 0.15} stroke={K.ink} stroke-width=".8" />
          <Lbl x={65 + j * 70} y={170} s={9.5}>{['pensarci', 'foto', 'da lontano', 'da vicino'][j]}</Lbl>
        </g>)}
        <Fig1 x={65} y={112} s={0.9} c={K.plus} />
        <Lbl x={168} y={20} s={10.5} it>si sale quando l'ansia del gradino è calata</Lbl>
      </g>
    }} />
}

// ---------- Big Five ----------
export function BigFive ({ mode }) {
  const T = [['apertura', K.priv, 0.55], ['coscienziosità', K.S, 0.7], ['estroversione', K.R, 0.35], ['gradevolezza', K.plus, 0.6], ['nevroticismo', K.minus, 0.45]]
  const phases = [
    { k: 'Le parole', note: 'Ipotesi lessicale: le differenze importanti tra persone hanno parole per dirle. Allport e Odbert (1936) ne raccolsero circa 18 000.' },
    { k: 'Cinque gruppi', note: 'Con l\'analisi statistica gli aggettivi che vanno insieme formano cinque grandi fattori.' },
    { k: 'Un profilo', note: 'Ognuno ha un punteggio continuo su ogni dimensione, di solito nella zona centrale: non tipi, ma posizioni su cinque scale. Il profilo mostrato è un esempio.' }
  ]
  const words = [['curioso', 0], ['fantasioso', 0], ['ordinato', 1], ['puntuale', 1], ['socievole', 2], ['loquace', 2], ['gentile', 3], ['fiducioso', 3], ['ansioso', 4], ['lunatico', 4]]
  return <Stages mode={mode} phases={phases} h={186} ms={3200} label="Il modello dei cinque grandi tratti"
    caption="Schema semplificato; nell'ultima fase il profilo è inventato a scopo d'esempio."
    draw={(i) => {
      if (i < 2) {
        return <g>
          {words.map(([w, g], j) => {
            const x = i ? 196 + (j % 2) * 78 : 40 + (j * 67) % 270, y = i ? 38 + g * 28 : 40 + Math.floor(j / 4) * 46 + (j % 2) * 10
            return <g key={w} style={{ transform: `translate(${x}px, ${y}px)` }} class="k-ease">
              <Lbl x={0} y={0} s={10.5} c={i ? T[g][1] : K.ink}>{w}</Lbl>
            </g>
          })}
          {i === 1 && T.map(([l, c], g) => <g key={l}><rect x={20} y={24 + g * 28} width={124} height={20} rx={4} fill={c} opacity=".85" /><Lbl x={82} y={38 + g * 28} s={10} b c={K.paper}>{l}</Lbl>
            <path d={`M146 ${34 + g * 28} H158`} stroke={c} /></g>)}
          {i === 0 && <Lbl x={168} y={176} s={10.5} it>migliaia di aggettivi</Lbl>}
          {i === 1 && <Lbl x={168} y={182} s={10} it>gli aggettivi che vanno insieme formano cinque fattori</Lbl>}
        </g>
      }
      return <g>
        {T.map(([l, c, v], j) => <g key={l}>
          <Lbl x={110} y={40 + j * 28} s={10.5} a="end">{l}</Lbl>
          <path d={`M120 ${36 + j * 28} H310`} stroke={K.line} stroke-width="6" stroke-linecap="round" />
          <circle cx={120 + v * 190} cy={36 + j * 28} r={7} fill={c} class="k-ease" />
        </g>)}
        <Lbl x={124} y={182} s={9.5} a="start">basso</Lbl><Lbl x={310} y={182} s={9.5} a="end">alto</Lbl>
      </g>
    }} />
}

// ---------- Libero arbitrio ----------
export function LiberoArbitrio ({ mode }) {
  const phases = [
    { k: 'Le cause', note: 'Geni, educazione, ambiente, stato del cervello: se ogni scelta è l\'effetto di cause precedenti, potevamo davvero fare diversamente?' },
    { k: 'Tre risposte', note: 'Determinismo duro: la libertà è un\'illusione. Libertarismo: alcune scelte sfuggono alle cause. Compatibilismo: si è liberi quando si agisce per le proprie ragioni, senza costrizioni, anche se tutto ha una causa.' },
    { k: 'Libet', note: 'Libet (1983): l\'attività cerebrale che prepara il movimento parte circa mezzo secondo prima del gesto, e prima che la persona dica di aver deciso. Oggi l\'interpretazione è molto discussa.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Libero arbitrio e determinismo"
    caption="Nell'ultima fase i tempi sono medie approssimate dell'esperimento di Libet."
    draw={(i) => {
      if (i === 0) {
        return <g>
          {['geni', 'educazione', 'ambiente', 'cervello'].map((l, j) => <g key={l}>
            <Box x={8} y={18 + j * 40} w={92} h={30} label={l} c={K.muted} s={10.5} />
            <Arrow x1={102} y1={33 + j * 40} x2={176} y2={94} c={K.muted} w={1.2} anim />
          </g>)}
          <Box x={180} y={74} w={70} h={40} label="scelta" c={K.ink} s={11} />
          <Arrow x1={252} y1={94} x2={276} y2={94} />
          <Lbl x={306} y={98} s={22} b c={K.R}>?</Lbl>
          <Lbl x={240} y={150} s={10.5} it>potevo fare diversamente?</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <Box x={6} y={56} w={100} h={64} label="determinismo" sub="libertà illusoria" c={K.R} s={10.5} />
          <Box x={118} y={56} w={100} h={64} label="libertarismo" sub="alcune scelte libere" c={K.S} s={10.5} />
          <Box x={230} y={56} w={100} h={64} label="compatibilismo" sub="senza costrizioni" c={K.plus} s={10} />
          <Lbl x={56} y={140} s={10} it>Skinner</Lbl>
          <Lbl x={280} y={140} s={10} it>Hume</Lbl>
        </g>
      }
      const X = (ms) => 290 + ms * 0.42
      return <g>
        <path d={`M${X(-650)} 120 H${X(80)}`} stroke={K.ink} />
        {[[-550, 'attività cerebrale', K.priv], [-200, '«ho deciso»', K.S], [0, 'movimento', K.R]].map(([t, l, c], j) => <g key={l}>
          <path d={`M${X(t)} 112 V128`} stroke={c} stroke-width="2.4" />
          <Lbl x={X(t)} y={76} s={10.5} b c={c}>{l}</Lbl>
          <Lbl x={X(t)} y={146} s={10}>{t === 0 ? '0' : t + ' ms'}</Lbl>
        </g>)}
        <path d={`M${X(-550)} 120 C${X(-350)} 118 ${X(-120)} 108 ${X(0)} 96`} fill="none" stroke={K.priv} stroke-width="1.6" stroke-dasharray="3 3" />
        <Lbl x={168} y={176} s={10} it>il cervello «parte» prima della decisione riferita</Lbl>
      </g>
    }} />
}

// ---------- Popper ----------
export function Popper ({ mode }) {
  const phases = [
    { k: 'I cigni', note: 'Mille cigni bianchi non dimostrano che tutti i cigni sono bianchi; un solo cigno nero, ben osservato, basta a smentirlo.' },
    { k: 'L\'eclisse', note: 'Einstein prevedeva che il Sole deviasse la luce delle stelle di una quantità precisa. L\'eclisse del 1919 poteva smentirlo: la teoria superò la prova.' },
    { k: 'Spiega tutto', note: 'Una teoria che sa spiegare qualunque risultato, anche opposto, non rischia mai nulla: per Popper non è controllabile, quindi non è scientifica.' }
  ]
  const Swan = ({ x, y, c }) => <g><ellipse cx={x} cy={y} rx={14} ry={8} fill={c} stroke={K.ink} stroke-width=".8" /><path d={`M${x + 10} ${y - 4} q6 -16 0 -18 q-3 0 -2 4`} fill="none" stroke={c === K.paper ? K.ink : c} stroke-width="2.4" /></g>
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="La falsificabilità secondo Popper"
    caption="Schema semplificato; la deviazione della luce nell'eclisse è esagerata."
    draw={(i) => {
      if (i === 0) {
        return <g>
          {Array.from({ length: 10 }, (_, j) => <Swan key={j} x={30 + (j % 5) * 44} y={60 + Math.floor(j / 5) * 40} c={K.paper} />)}
          <Lbl x={118} y={150} s={10.5}>tante conferme: non bastano</Lbl>
          <Swan x={290} y={80} c={K.ink} />
          <Lbl x={290} y={150} s={10.5} b c={K.R}>una smentita</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <circle cx={168} cy={96} r={26} fill={K.ink} /><circle cx={168} cy={96} r={30} fill="none" stroke={K.gold} stroke-dasharray="2 3" />
          <circle cx={300} cy={40} r={4} fill={K.gold} />
          <path d="M300 40 Q196 66 30 70" fill="none" stroke={K.gold} stroke-width="1.6" />
          <path d="M300 40 L30 30" stroke={K.muted} stroke-dasharray="3 4" />
          <Person x={30} y={150} s={0.8} />
          <Lbl x={92} y={22} s={9.5} it c={K.muted}>senza deviazione</Lbl>
          <Lbl x={110} y={96} s={9.5} it c={K.gold}>previsione di Einstein</Lbl>
          <Lbl x={240} y={150} s={10.5}>eclisse del 1919</Lbl>
          <Lbl x={240} y={166} s={10.5} it>poteva sbagliare: non sbagliò</Lbl>
        </g>
      }
      return <g>
        <Box x={110} y={24} w={116} h={38} label="teoria X" sub="spiega tutto" c={K.priv} s={11} />
        {[['fa A', 60], ['fa il contrario', 168], ['non fa nulla', 276]].map(([l, x]) => <g key={l}>
          <Arrow x1={168} y1={64} x2={x} y2={104} c={K.priv} w={1.2} />
          <rect x={x - 46} y={108} width={92} height={28} rx={4} fill={K.paper} stroke={K.ink} />
          <Lbl x={x} y={126} s={10}>{l}</Lbl>
          <Lbl x={x} y={156} s={14} c={K.plus}>✓</Lbl>
        </g>)}
        <Lbl x={168} y={180} s={10} it c={K.R}>sempre confermata = mai messa alla prova</Lbl>
      </g>
    }} />
}

// ---------- Kuhn ----------
export function Kuhn ({ mode }) {
  const phases = [
    { k: 'Scienza normale', note: 'Dentro un paradigma condiviso gli scienziati risolvono «rompicapo» senza mettere in discussione le basi.' },
    { k: 'Anomalie', note: 'Compaiono risultati che non tornano. All\'inizio si mettono da parte o si aggiusta la teoria.' },
    { k: 'Crisi', note: 'Quando le anomalie sono troppe, il paradigma entra in crisi e se ne propone uno nuovo. Il passaggio richiede anche persuasione e spesso un cambio di generazione.' },
    { k: 'Nuovo sguardo', note: 'Dopo la rivoluzione gli stessi fatti si vedono in un altro modo, come nell\'immagine anatra-coniglio. Esempio classico: da Tolomeo a Copernico.' }
  ]
  const steps = ['scienza normale', 'anomalie', 'crisi', 'nuovo paradigma']
  return <Stages mode={mode} phases={phases} h={186} ms={3200} label="Le rivoluzioni scientifiche secondo Kuhn"
    caption="Il ciclo descritto da Thomas Kuhn (1962)."
    draw={(i) => {
      const P = [[168, 30], [272, 92], [168, 154], [64, 92]]
      return <g>
        {steps.map((l, j) => {
          const [x, y] = P[j], on = j === i
          return <g key={l}>
            <rect x={x - 54} y={y - 15} width={108} height={30} rx={15} fill={on ? K.R : K.paper} opacity={on ? 0.9 : 1} stroke={on ? K.R : K.ink} class="k-ease" />
            <Lbl x={x} y={y + 4} s={10.5} b={on} c={on ? K.paper : K.ink}>{l}</Lbl>
          </g>
        })}
        <ArrowQ x1={222} y1={36} cx={266} cy={44} x2={272} y2={74} />
        <ArrowQ x1={272} y1={110} cx={266} cy={146} x2={224} y2={152} />
        <ArrowQ x1={112} y1={152} cx={70} cy={146} x2={64} y2={110} />
        <ArrowQ x1={64} y1={74} cx={70} cy={40} x2={112} y2={34} />
        {i === 0 && [0, 1, 2].map(k => <rect key={k} x={146 + k * 16} y={80} width={12} height={12} fill={K.plus} opacity=".7" />)}
        {i === 1 && <g>{[0, 1].map(k => <rect key={k} x={152 + k * 16} y={80} width={12} height={12} fill={K.plus} opacity=".7" />)}<circle cx={196} cy={86} r={7} fill={K.R} class="k-pulse" /></g>}
        {i === 2 && <g>{[0, 1, 2, 3].map(k => <circle key={k} cx={144 + k * 16} cy={86} r={6} fill={K.R} opacity=".8" />)}</g>}
        {i === 3 && <g transform="translate(168 88)">
          <ellipse cx="0" cy="0" rx="18" ry="12" fill={K.paper} stroke={K.ink} stroke-width="1.3" />
          <path d="M-14 -6 L-34 -10 L-16 2" fill={K.paper} stroke={K.ink} stroke-width="1.3" />
          <circle cx="6" cy="-3" r="1.8" fill={K.ink} />
          <Lbl x={0} y={30} s={9.5} it>anatra o coniglio?</Lbl>
        </g>}
      </g>
    }} />
}
