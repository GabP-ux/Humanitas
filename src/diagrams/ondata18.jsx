// Schemi dell'ondata 18: filosofie antiche, medievali e dell'Asia.
import { K, Lbl, Arrow, ArrowQ, Box, Bubble, Stages } from './kit'

const Fig1 = ({ x, y, c = K.ink, fill = K.fill, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op} class="k-ease">
    <circle cx="0" cy="-14" r="5" fill={fill} stroke={c} stroke-width="1.3" />
    <path d="M-7 8 C-7 -4 -4 -7 0 -7 C4 -7 7 -4 7 8 Z" fill={fill} stroke={c} stroke-width="1.3" />
  </g>
)
const Head = ({ x, y, w, children }) => <g><Lbl x={x} y={y} s={12} b c={K.ink}>{w}</Lbl>{children}</g>

// key: presocratici -> Presocratici
export function Presocratici ({ mode }) {
  const phases = [
    { k: 'Talete', note: 'Talete di Mileto: il principio di tutto è l\'acqua, perché ogni vivente ha bisogno di umidità.' },
    { k: 'Eraclito', note: 'Eraclito: tutto scorre, i contrari si trasformano l\'uno nell\'altro sotto una ragione comune, il logos.' },
    { k: 'Parmenide', note: 'Parmenide: l\'essere è e non può nascere né finire. Il cambiamento che vediamo è un\'apparenza dei sensi.' },
    { k: 'Democrito', note: 'Democrito: tutto è fatto di atomi indivisibili che si muovono nel vuoto e si combinano in modi diversi.' }
  ]
  const sub = ['Mileto · l\'acqua', 'Efeso · tutto scorre', 'Elea · l\'essere è', 'Abdera · atomi e vuoto']
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="Le risposte dei primi filosofi"
    caption="Quattro risposte alla domanda: da quale principio nasce tutto?"
    draw={(i) => <g>
      <Lbl x={168} y={24} s={12} b c={K.ink}>{phases[i].k}</Lbl>
      <Lbl x={168} y={42} s={10.5} it>{sub[i]}</Lbl>
      {i === 0 && <g>{[[130, 90], [168, 80], [206, 92], [150, 124], [190, 126]].map(([x, y], j) =>
        <path key={j} d={`M${x} ${y - 14} C${x + 9} ${y} ${x + 9} ${y + 8} ${x} ${y + 8} C${x - 9} ${y + 8} ${x - 9} ${y} ${x} ${y - 14}Z`} fill={K.S} opacity=".55" stroke={K.S} class="k-pulse" style={{ animationDelay: j * 0.25 + 's' }} />)}
        <path d="M70 160 q24 -10 48 0 t48 0 t48 0 t48 0 t48 0" fill="none" stroke={K.S} stroke-width="1.6" /></g>}
      {i === 1 && <g>{[0, 1, 2].map(j => <path key={j} d={`M40 ${86 + j * 22} q37 -14 74 0 t74 0 t74 0 t74 0`} fill="none" stroke={j === 1 ? K.R : K.S} stroke-width="2" class="k-flow" />)}
        <Arrow x1={260} y1={160} x2={300} y2={160} c={K.ink} /><Lbl x={200} y={164} s={10}>il fiume scorre</Lbl></g>}
      {i === 2 && <g><circle cx={168} cy={108} r={44} fill={K.priv} opacity=".18" stroke={K.priv} stroke-width="2" />
        <Lbl x={168} y={112} s={12} b c={K.priv}>l'essere</Lbl>
        <Lbl x={60} y={112} s={10} c={K.muted} it>nulla nasce</Lbl><Lbl x={276} y={112} s={10} c={K.muted} it>nulla finisce</Lbl></g>}
      {i === 3 && <g><rect x={80} y={60} width={176} height={100} rx={6} fill="none" stroke={K.line} stroke-dasharray="3 4" />
        {[[100, 80, 0], [140, 140, 1], [190, 76, 2], [230, 130, 0], [160, 100, 1], [210, 104, 2], [120, 112, 0]].map(([x, y, f], j) =>
          f === 0 ? <circle key={j} cx={x} cy={y} r={6} fill={K.ink} /> : f === 1 ? <rect key={j} x={x - 5} y={y - 5} width={10} height={10} fill={K.minus} /> : <path key={j} d={`M${x} ${y - 7} l7 12 h-14 z`} fill={K.R} />)}
        <Lbl x={168} y={178} s={10} it>il vuoto tra gli atomi</Lbl></g>}
    </g>} />
}

// key: sofisti -> Sofisti
export function Sofisti ({ mode }) {
  const phases = [
    { k: 'La misura', note: 'Lo stesso vento è freddo per chi ha freddo e tiepido per chi non ce l\'ha: ognuno è misura di come le cose gli appaiono.' },
    { k: 'La retorica', note: 'In assemblea e in tribunale vince chi sa parlare: i sofisti insegnavano, a pagamento, come rendere convincente una tesi.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="I sofisti"
    caption="L'esempio del vento è nel «Teeteto» di Platone."
    draw={(i) => {
      if (i === 0) {
        return <g>
          {[70, 100, 130].map(y => <Arrow key={y} x1={20} y1={y} x2={120} y2={y} c={K.S} anim />)}
          <Lbl x={70} y={56} s={10.5} c={K.S}>lo stesso vento</Lbl>
          <Fig1 x={190} y={130} s={1.4} c={K.S} /><Bubble x={150} y={60} w={80} h={24} tx={190} ty={96} text="freddo!" c={K.S} s={11} />
          <Fig1 x={286} y={130} s={1.4} c={K.R} /><Bubble x={246} y={60} w={80} h={24} tx={286} ty={96} text="tiepido" c={K.R} s={11} />
          <Lbl x={238} y={174} s={10.5} it>entrambi dicono il vero, per sé</Lbl>
        </g>
      }
      return <g>
        <rect x={30} y={120} width={50} height={40} fill={K.fill} stroke={K.ink} />
        <Fig1 x={55} y={104} s={1.5} c={K.R} />
        <Bubble x={14} y={30} w={140} h={26} tx={60} ty={78} text="la mia tesi è…" c={K.R} s={11} />
        {[0, 1, 2, 3].map(j => <g key={j}><Fig1 x={200 + j * 32} y={140} s={1.1} c={j < 3 ? K.plus : K.ink} /></g>)}
        <Arrow x1={96} y1={110} x2={182} y2={130} c={K.R} anim />
        <Lbl x={248} y={176} s={10.5} c={K.plus}>convinti</Lbl>
      </g>
    }} />
}

// key: platone-anima -> PlatoneAnima
export function PlatoneAnima ({ mode }) {
  const phases = [
    { k: 'Tre parti', note: 'La ragione calcola e giudica; la parte animosa si accende di orgoglio e indignazione; la parte desiderante vuole piaceri immediati.' },
    { k: 'Il carro', note: 'Nel «Fedro» la ragione è un auriga che guida un cavallo docile (l\'animo) e uno ribelle (il desiderio).' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Le tre parti dell'anima secondo Platone"
    caption="Schema semplificato della «Repubblica» e del «Fedro»."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <circle cx={110} cy={42} r={22} fill={K.priv} opacity=".2" stroke={K.priv} stroke-width="1.6" />
          <path d="M70 70 Q110 60 150 70 L156 116 Q110 124 64 116 Z" fill={K.R} opacity=".18" stroke={K.R} stroke-width="1.6" />
          <path d="M64 120 Q110 128 156 120 L150 172 H70 Z" fill={K.minus} opacity=".2" stroke={K.minus} stroke-width="1.6" />
          <Lbl x={200} y={46} s={11} a="start" b c={K.priv}>ragione</Lbl><Lbl x={200} y={60} s={10} a="start" it>giudica, calcola</Lbl>
          <Lbl x={200} y={96} s={11} a="start" b c={K.R}>animo</Lbl><Lbl x={200} y={110} s={10} a="start" it>orgoglio, coraggio</Lbl>
          <Lbl x={200} y={146} s={11} a="start" b c={K.minus}>desiderio</Lbl><Lbl x={200} y={160} s={10} a="start" it>fame, sete, piaceri</Lbl>
          {[46, 96, 146].map(y => <path key={y} d={`M${y === 46 ? 136 : 160} ${y - 4} H192`} stroke={K.line} />)}
        </g>
      }
      const Horse = ({ x, y, c }) => <g transform={`translate(${x} ${y})`}>
        <ellipse cx="0" cy="0" rx="24" ry="11" fill={K.fill} stroke={c} stroke-width="1.6" />
        <path d="M18 -6 L32 -22 L38 -18 L26 -2" fill={K.fill} stroke={c} stroke-width="1.6" />
        {[-14, -6, 8, 16].map(l => <path key={l} d={`M${l} 9 v16`} stroke={c} stroke-width="1.6" />)}
      </g>
      return <g>
        <Horse x={210} y={70} c={K.plus} /><Horse x={210} y={130} c={K.R} />
        <path d="M60 100 h40 l10 30 h-50 z" fill={K.fill} stroke={K.ink} /><circle cx={80} cy={138} r={10} fill="none" stroke={K.ink} />
        <Fig1 x={88} y={88} s={1.3} c={K.priv} />
        <path d="M98 80 L196 66 M98 82 L196 128" stroke={K.priv} stroke-width="1.2" />
        <Arrow x1={250} y1={56} x2={300} y2={36} c={K.plus} />
        <Arrow x1={250} y1={146} x2={300} y2={170} c={K.R} />
        <Lbl x={86} y={170} s={10.5} c={K.priv}>auriga: ragione</Lbl>
        <Lbl x={226} y={26} s={10} c={K.plus}>docile: animo</Lbl>
        <Lbl x={226} y={182} s={10} c={K.R}>ribelle: desiderio</Lbl>
      </g>
    }} />
}

// key: aristotele-anima -> AristoteleAnima
export function AristoteleAnima ({ mode }) {
  const phases = [
    { k: 'Forma e materia', note: 'Come la forma del sigillo non esiste separata dalla cera, l\'anima non esiste separata dal corpo: è il suo modo di funzionare.' },
    { k: 'Tre livelli', note: 'Anima vegetativa (nutrirsi, crescere) in tutti i viventi; sensitiva (percepire, muoversi) negli animali; razionale negli esseri umani. Ogni livello contiene i precedenti.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="L'anima secondo Aristotele"
    caption="Schema semplificato del trattato «Dell'anima»."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <path d="M70 30 h40 v34 h12 v20 h-64 v-20 h12 z" fill={K.fill} stroke={K.ink} stroke-width="1.4" />
          <Arrow x1={90} y1={90} x2={90} y2={118} c={K.ink} anim />
          <rect x={44} y={124} width={92} height={30} rx={8} fill={K.minus} opacity=".35" stroke={K.minus} />
          <path d="M78 130 l12 18 l12 -18 z" fill="none" stroke={K.priv} stroke-width="2" />
          <Lbl x={90} y={172} s={10.5} c={K.minus}>la cera: materia</Lbl>
          <Lbl x={160} y={142} s={10.5} a="start" c={K.priv}>l'impronta: forma</Lbl>
          <Box x={196} y={44} w={126} h={54} label="anima : corpo" sub="= forma : cera" c={K.priv} s={11.5} />
        </g>
      }
      const L = [['vegetativa', 'piante: nutrirsi, crescere', K.plus], ['sensitiva', 'animali: percepire, muoversi', K.minus], ['razionale', 'esseri umani: pensare', K.priv]]
      return <g>{L.map(([n, d, c], j) => <g key={n}>
        <rect x={16 + j * 34} y={20 + j * 46} width={304 - j * 68} height={160 - j * 46} rx={8} fill={c} opacity=".1" stroke={c} stroke-width="1.6" />
        <Lbl x={28 + j * 34} y={38 + j * 46} s={11} a="start" b c={c}>{n}</Lbl>
        <Lbl x={28 + j * 34} y={52 + j * 46} s={10} a="start" it>{d}</Lbl>
      </g>)}</g>
    }} />
}

// key: epicuro -> Epicuro
export function Epicuro ({ mode }) {
  const phases = [
    { k: 'I desideri', note: 'Naturali e necessari (mangiare, bere, ripararsi): soddisfarli sempre. Naturali ma non necessari (cibi raffinati): con misura. Vani (ricchezza, fama): lasciarli.' },
    { k: 'La morte', note: 'Siamo fatti di atomi: con la morte cessa ogni sensazione. Quando ci siamo noi la morte non c\'è, quando c\'è la morte non ci siamo noi.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Epicuro: desideri e morte"
    caption="Schema semplificato della «Lettera a Meneceo»."
    draw={(i) => {
      if (i === 0) {
        const D = [['naturali e', 'necessari', 'pane, acqua, riparo', K.plus, 'sì'], ['naturali, non', 'necessari', 'cibi raffinati', K.minus, 'con misura'], ['né naturali né', 'necessari', 'ricchezza, fama', K.R, 'lasciarli']]
        return <g>{D.map(([a, b, e, c, v], j) => <g key={j}>
          <rect x={10 + j * 110} y={30} width={98} height={90} rx={6} fill={c} opacity=".12" stroke={c} stroke-width="1.5" />
          <Lbl x={59 + j * 110} y={54} s={10.5} b c={c}>{a}</Lbl><Lbl x={59 + j * 110} y={68} s={10.5} b c={c}>{b}</Lbl>
          <Lbl x={59 + j * 110} y={96} s={10} it>{e}</Lbl>
          <Lbl x={59 + j * 110} y={148} s={11.5} b c={c}>{v}</Lbl>
        </g>)}</g>
      }
      return <g>
        <path d="M20 120 H316" stroke={K.ink} /><path d="M168 60 V150" stroke={K.line} stroke-dasharray="4 4" />
        <rect x={30} y={104} width={130} height={14} fill={K.plus} opacity=".4" /><Fig1 x={96} y={90} s={1.4} c={K.plus} />
        <Lbl x={96} y={140} s={10.5} c={K.plus}>ci sono io: sento</Lbl>
        <rect x={176} y={104} width={130} height={14} fill={K.muted} opacity=".3" />
        <Lbl x={240} y={92} s={11} it c={K.muted}>nessuna sensazione</Lbl>
        <Lbl x={240} y={140} s={10.5} c={K.muted}>c'è la morte: non ci sono io</Lbl>
        <Lbl x={168} y={36} s={10.5} it>non si incontrano mai</Lbl>
      </g>
    }} />
}

// key: scetticismo -> Scetticismo
export function Scetticismo ({ mode }) {
  const phases = [
    { k: 'Apparenze', note: 'Una torre sembra rotonda da lontano e quadrata da vicino: le apparenze discordano, e non sappiamo quale corrisponda alla cosa in sé.' },
    { k: 'Sospendere', note: 'A ogni argomento se ne oppone uno di uguale forza: lo scettico sospende il giudizio (epoché) e trova la quiete (atarassia).' }
  ]
  const Eye = ({ x, y }) => <g><path d={`M${x - 12} ${y} Q${x} ${y - 10} ${x + 12} ${y} Q${x} ${y + 10} ${x - 12} ${y}`} fill={K.paper} stroke={K.ink} /><circle cx={x} cy={y} r={3.5} fill={K.ink} /></g>
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Lo scetticismo antico"
    caption="Gli esempi della torre e della bilancia sono in Sesto Empirico."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Eye x={30} y={70} /><path d="M44 70 H230" stroke={K.line} stroke-dasharray="3 4" /><circle cx={244} cy={70} r={9} fill={K.S} opacity=".5" stroke={K.S} />
          <Lbl x={140} y={58} s={10} it>da lontano: rotonda</Lbl>
          <Eye x={30} y={138} /><path d="M44 138 H120" stroke={K.line} stroke-dasharray="3 4" /><rect x={130} y={112} width={52} height={52} fill={K.R} opacity=".3" stroke={K.R} />
          <Lbl x={240} y={142} s={10} it>da vicino: quadrata</Lbl>
        </g>
      }
      return <g>
        <path d="M84 40 V140 M44 150 h80" stroke={K.ink} stroke-width="2" />
        <path d="M30 52 H138" stroke={K.ink} stroke-width="2" />
        <path d="M30 52 l-14 34 h28 z M138 52 l-14 34 h28 z" fill="none" stroke={K.ink} />
        <Lbl x={30} y={102} s={10.5} c={K.S}>pro</Lbl><Lbl x={138} y={102} s={10.5} c={K.R}>contro</Lbl>
        <Arrow x1={160} y1={90} x2={196} y2={90} anim />
        <Box x={200} y={48} w={124} h={36} label="epoché" sub="" c={K.priv} s={12} />
        <Lbl x={262} y={98} s={10} it>non dico né sì né no</Lbl>
        <path d="M206 140 q14 -6 28 0 t28 0 t28 0 t28 0" fill="none" stroke={K.plus} stroke-width="1.8" />
        <Lbl x={262} y={168} s={10.5} c={K.plus}>quiete</Lbl>
      </g>
    }} />
}

// key: agostino-tempo -> AgostinoTempo
export function AgostinoTempo ({ mode }) {
  const phases = [
    { k: 'Memoria', note: 'Il passato non esiste più: esiste ora come memoria. È il presente del passato.' },
    { k: 'Attenzione', note: 'Il presente non ha estensione: esiste come attenzione a ciò che passa. È il presente del presente.' },
    { k: 'Attesa', note: 'Il futuro non esiste ancora: esiste ora come attesa. Mentre si recita un canto, l\'attesa si accorcia e la memoria si allunga.' }
  ]
  const P = [['memoria', 'passato', K.S], ['attenzione', 'presente', K.R], ['attesa', 'futuro', K.priv]]
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="Il tempo secondo Agostino"
    caption="Tre presenti nell'animo; la barra mostra il canto recitato, fase per fase."
    draw={(i) => <g>
      <ellipse cx={168} cy={84} rx={156} ry={60} fill={K.fill} opacity=".5" stroke={K.ink} stroke-dasharray="4 4" />
      <Lbl x={168} y={20} s={10.5} it>nell'animo</Lbl>
      {P.map(([n, t, c], j) => <g key={n} class="k-ease" opacity={j === i ? 1 : 0.35}>
        <circle cx={70 + j * 98} cy={80} r={30} fill={c} opacity=".18" stroke={c} stroke-width={j === i ? 2.2 : 1} />
        <Lbl x={70 + j * 98} y={78} s={11} b c={c}>{n}</Lbl><Lbl x={70 + j * 98} y={92} s={9.5} it>{t}</Lbl>
      </g>)}
      <rect x={40} y={162} width={256} height={10} rx={3} fill="none" stroke={K.ink} />
      <rect x={40} y={162} width={[40, 128, 220][i]} height={10} rx={3} fill={K.S} opacity=".5" class="k-ease" />
      <path d={`M${40 + [40, 128, 220][i]} 156 v22`} stroke={K.R} stroke-width="2" class="k-ease" />
      <Lbl x={40} y={154} s={9.5} a="start" c={K.S}>già cantato</Lbl><Lbl x={296} y={154} s={9.5} a="end" c={K.priv}>ancora da cantare</Lbl>
    </g>} />
}

// key: avicenna-uomo-volante -> Avicenna
export function Avicenna ({ mode }) {
  const phases = [
    { k: 'Sospeso', note: 'Creato adulto, nell\'aria, con gli occhi coperti e le membra che non si toccano: nessuna sensazione, né del mondo né del corpo.' },
    { k: 'Eppure…', note: 'Non sa di avere mani o piedi, ma sa di esistere. Per Avicenna dunque il sé non coincide con il corpo. Un esperimento solo immaginato, molto discusso.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="L'uomo volante di Avicenna"
    caption="Esperimento mentale: nessuno lo ha mai fatto davvero."
    draw={(i) => <g>
      <g class="k-swing" style={{ transformOrigin: '120px 110px' }} opacity={i ? 0.45 : 1}>
        <circle cx={120} cy={70} r={12} fill={K.fill} stroke={K.ink} stroke-width="1.4" />
        <path d="M108 68 H132" stroke={K.ink} stroke-width="4" />
        <path d="M120 82 V130 M120 92 L84 80 M120 92 L156 80 M120 130 L100 160 M120 130 L140 160" stroke={K.ink} stroke-width="2" fill="none" />
      </g>
      {[[60, 120], [180, 124], [120, 176]].map(([x, y], j) => <path key={j} d={`M${x - 10} ${y} q5 -5 10 0 t10 0`} fill="none" stroke={K.S} opacity=".6" />)}
      {i === 0 && <g>
        {['vista', 'udito', 'tatto'].map((s, j) => <g key={s}><Lbl x={270} y={56 + j * 34} s={11} c={K.muted}>{s}</Lbl><path d={`M244 ${50 + j * 34} L296 ${54 + j * 34}`} stroke={K.R} stroke-width="1.6" /></g>)}
      </g>}
      {i === 1 && <g>
        <Bubble x={196} y={50} w={120} h={30} tx={140} ty={70} text="io esisto" c={K.priv} s={13} />
        <Lbl x={256} y={118} s={10.5} it c={K.muted}>il corpo: ignoto</Lbl>
        <Lbl x={256} y={136} s={10.5} it c={K.priv}>il sé: certo</Lbl>
      </g>}
    </g>} />
}

// key: rasoio-ockham -> Ockham
export function Ockham ({ mode }) {
  const phases = [
    { k: 'Il rasoio', note: 'Due spiegazioni rendono conto degli stessi fatti: si comincia da quella che richiede meno ipotesi. Non è una garanzia di verità.' },
    { k: 'Il cane', note: 'Canone di Morgan: il cane che apre il cancello ha ragionato, o ha imparato per prove ed errori? Prima si verifica la spiegazione più semplice.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Il rasoio di Ockham"
    caption="Una regola per scegliere da dove partire, non una prova."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Box x={236} y={70} w={88} h={40} label="i fatti" c={K.ink} s={12} />
          <Box x={14} y={22} w={86} h={30} label="ipotesi A" c={K.plus} s={11} />
          <Arrow x1={102} y1={38} x2={232} y2={80} c={K.plus} anim />
          {[0, 1, 2].map(j => <Box key={j} x={14 + j * 54 + (j ? 18 : 0)} y={130} w={46} h={28} label={'B' + (j + 1)} c={K.R} s={10.5} op={j ? 0.45 : 1} dash={j ? '3 3' : undefined} />)}
          <Arrow x1={62} y1={130} x2={232} y2={104} c={K.R} />
          <path d="M74 118 L66 172" stroke={K.ink} stroke-width="2.2" />
          <Lbl x={78} y={182} s={10} it a="start">il rasoio taglia</Lbl>
        </g>
      }
      return <g>
        {[200, 220, 240, 260, 280].map(x => <path key={x} d={`M${x} 70 V160`} stroke={K.ink} />)}<path d="M196 90 H284 M196 140 H284" stroke={K.ink} />
        <g transform="translate(120 140)"><ellipse cx="0" cy="0" rx="26" ry="12" fill={K.fill} stroke={K.ink} /><circle cx="28" cy="-12" r="10" fill={K.fill} stroke={K.ink} />{[-16, 16].map(l => <path key={l} d={`M${l} 10 v14`} stroke={K.ink} />)}</g>
        <Bubble x={14} y={30} w={130} h={26} tx={110} ty={110} text="ha ragionato?" c={K.muted} s={11} dash="3 3" />
        <Bubble x={150} y={20} w={170} h={26} tx={146} ty={118} text="prove ed errori?" c={K.plus} s={11} />
        <Lbl x={240} y={180} s={10} c={K.plus}>da verificare per prima</Lbl>
      </g>
    }} />
}

// key: confucio -> Confucio
export function Confucio ({ mode }) {
  const phases = [
    { k: 'Cerchi', note: 'Coltivare se stessi mette in ordine la famiglia; famiglie in ordine fanno una comunità e uno stato in armonia.' },
    { k: 'Riti e reciprocità', note: 'I riti danno forma ai sentimenti; l\'umanità (ren) si riassume nella regola: non fare agli altri ciò che non vorresti fosse fatto a te.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="L'etica di Confucio"
    caption="Schema semplificato; la sequenza dei cerchi è nel «Grande studio» confuciano."
    draw={(i) => {
      if (i === 0) {
        const C = [['stato', 84, K.S], ['comunità', 62, K.plus], ['famiglia', 40, K.minus], ['sé', 18, K.priv]]
        return <g>{C.map(([n, r, c]) => <g key={n}><circle cx={168} cy={96} r={r} fill={c} opacity=".1" stroke={c} stroke-width="1.6" /><Lbl x={168} y={96 - r + 15} s={10.5} b c={c}>{n}</Lbl></g>)}
          <Arrow x1={190} y1={100} x2={250} y2={100} c={K.ink} anim /></g>
      }
      return <g>
        <g transform="rotate(-14 110 130)"><Fig1 x={110} y={130} s={1.6} c={K.S} /></g>
        <g transform="rotate(14 226 130)"><Fig1 x={226} y={130} s={1.6} c={K.R} /></g>
        <ArrowQ x1={128} y1={96} cx={168} cy={70} x2={208} y2={96} c={K.gold} anim />
        <ArrowQ x1={208} y1={110} cx={168} cy={130} x2={128} y2={110} c={K.gold} anim />
        <Lbl x={168} y={30} s={10.5} it>non fare agli altri ciò che</Lbl>
        <Lbl x={168} y={46} s={10.5} it>non vorresti fosse fatto a te</Lbl>
        <Lbl x={168} y={176} s={10.5} c={K.gold}>il saluto rituale: rispetto reciproco</Lbl>
      </g>
    }} />
}

// key: buddhismo-se -> BuddhismoSe
export function BuddhismoSe ({ mode }) {
  const phases = [
    { k: 'Quattro verità', note: 'C\'è sofferenza; nasce dalla sete e dall\'attaccamento; può cessare; l\'ottuplice sentiero è la via per farla cessare.' },
    { k: 'Il carro', note: 'Come «carro» è il nome di ruote, asse e timone insieme, «io» è il nome di cinque aggregati che cambiano: corpo, sensazioni, percezioni, impulsi, coscienza.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Le quattro nobili verità e il non-sé"
    caption="Schema semplificato; le scuole buddhiste interpretano il non-sé in modi diversi."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Box x={14} y={30} w={130} h={38} label="sete, attaccamento" c={K.minus} s={10.5} />
          <Arrow x1={146} y1={49} x2={188} y2={49} c={K.minus} anim />
          <Box x={190} y={30} w={130} h={38} label="sofferenza" c={K.R} s={11} />
          <Box x={14} y={116} w={130} h={38} label="ottuplice sentiero" c={K.plus} s={10.5} />
          <Arrow x1={146} y1={135} x2={188} y2={135} c={K.plus} anim />
          <Box x={190} y={116} w={130} h={38} label="cessazione" c={K.plus} s={11} />
          <Lbl x={79} y={92} s={9.5} it>2ª verità</Lbl><Lbl x={255} y={92} s={9.5} it>1ª verità</Lbl>
          <Lbl x={79} y={174} s={9.5} it>4ª verità</Lbl><Lbl x={255} y={174} s={9.5} it>3ª verità</Lbl>
        </g>
      }
      const A = ['corpo', 'sensazioni', 'percezioni', 'impulsi', 'coscienza']
      return <g>
        <circle cx={60} cy={60} r={20} fill="none" stroke={K.ink} stroke-width="2" /><circle cx={60} cy={60} r={3} fill={K.ink} />
        <path d="M84 60 H150 M150 52 V68 M100 60 v-24 h40" stroke={K.ink} stroke-width="2" fill="none" />
        <Lbl x={100} y={100} s={10} it>ruote + asse + timone</Lbl><Lbl x={100} y={116} s={11} b c={K.ink}>= «carro»</Lbl>
        {A.map((a, j) => <g key={a}><circle cx={226} cy={30 + j * 28} r={5} fill={K.priv} class="k-pulse" style={{ animationDelay: j * 0.3 + 's' }} /><Lbl x={238} y={34 + j * 28} s={10.5} a="start" c={K.priv}>{a}</Lbl></g>)}
        <path d="M212 26 Q200 86 212 146" fill="none" stroke={K.priv} />
        <Lbl x={168} y={176} s={11} b c={K.priv}>= «io», un nome per un flusso</Lbl>
      </g>
    }} />
}

// key: taoismo -> Taoismo
export function Taoismo ({ mode }) {
  const phases = [
    { k: 'L\'acqua', note: 'L\'acqua non forza: aggira la roccia, scende verso il basso, e col tempo la scava. Così agisce il saggio (wu wei).' },
    { k: 'La farfalla', note: 'Zhuangzi sognò di essere una farfalla. Al risveglio non sapeva più se fosse un uomo che sognava una farfalla, o una farfalla che sognava un uomo.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Il taoismo"
    caption="Immagini dal «Daodejing» e dallo «Zhuangzi»."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <path d="M150 60 Q190 54 196 96 Q198 132 152 132 Q118 128 120 96 Q122 64 150 60 Z" fill={K.muted} opacity=".55" stroke={K.ink} />
          {[-1, 1].map(d => [0, 1].map(k => <path key={d + '' + k} d={`M10 ${96 + d * (18 + k * 14)} C80 ${96 + d * (18 + k * 14)} 110 ${96 + d * (50 + k * 14)} 160 ${96 + d * (50 + k * 14)} S250 ${96 + d * (18 + k * 14)} 326 ${96 + d * (18 + k * 14)}`} fill="none" stroke={K.S} stroke-width="1.8" class="k-flow" />))}
          <Lbl x={160} y={100} s={10.5} c={K.paper} b>roccia</Lbl>
          <Lbl x={168} y={178} s={10.5} it c={K.S}>il morbido vince il duro</Lbl>
        </g>
      }
      return <g>
        <path d="M30 150 h90" stroke={K.ink} /><g transform="rotate(-90 76 144)"><Fig1 x={76} y={144} s={1.3} /></g>
        <g transform="translate(250 70)"><g class="k-swing">
          <path d="M0 0 C-30 -30 -40 10 -6 6 C-36 30 -6 40 0 8 C6 40 36 30 6 6 C40 10 30 -30 0 0Z" fill={K.gold} opacity=".7" stroke={K.ink} />
        </g></g>
        <ArrowQ x1={100} y1={120} cx={150} cy={40} x2={212} y2={64} c={K.priv} dash="4 4" />
        <ArrowQ x1={238} y1={110} cx={200} cy={160} x2={126} y2={142} c={K.priv} dash="4 4" />
        <Lbl x={168} y={24} s={10.5} it c={K.priv}>chi sogna chi?</Lbl>
      </g>
    }} />
}
