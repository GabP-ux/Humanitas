// Schemi dell'ondata 14: disagio psichico e cura. Schemi descrittivi, non diagnostici.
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
const Cycle = ({ items, colors }) => {
  const P = [[168, 34], [270, 140], [66, 140]]
  return <g>
    {items.map((l, j) => <Box key={l} x={P[j][0] - 58} y={P[j][1] - 18} w={116} h={36} label={l} c={colors[j]} s={10.5} />)}
    <ArrowQ x1={226} y1={40} cx={280} cy={60} x2={276} y2={120} anim />
    <ArrowQ x1={210} y1={152} cx={168} cy={176} x2={126} y2={152} anim />
    <ArrowQ x1={60} y1={120} cx={56} cy={60} x2={108} y2={40} anim />
  </g>
}

// ---------- Ansia (2) ----------
export function Ansia ({ mode }) {
  const phases = [
    { k: 'Il circolo', note: 'Evitare ciò che spaventa dà sollievo subito, ma il sollievo rinforza l\'evitamento e la paura resta, o cresce.' },
    { k: 'L\'esposizione', note: 'Restando nella situazione temuta, con gradualità e aiuto, l\'ansia sale e poi cala da sola; ripetendo, cala sempre prima. Curve indicative.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="L'ansia e l'evitamento"
    caption="Schema descrittivo: non serve a fare diagnosi."
    draw={(i) => {
      if (i === 0) return <Cycle items={['paura', 'evito', 'sollievo']} colors={[K.R, K.minus, K.S]} />
      return <g>
        <path d="M30 20 V150 H316" stroke={K.ink} fill="none" />
        <Lbl x={36} y={16} s={9.5} a="start">ansia</Lbl>
        {[[0, 40], [1, 70], [2, 100]].map(([k, top]) => <path key={k} d={`M${40 + k * 90} 140 C${55 + k * 90} ${top} ${70 + k * 90} ${top} ${110 + k * 90} 140`} fill="none" stroke={[K.R, K.minus, K.plus][k]} stroke-width="2" />)}
        {['1ª volta', '2ª', '3ª'].map((l, k) => <Lbl key={l} x={70 + k * 90} y={168} s={10}>{l}</Lbl>)}
        <Lbl x={240} y={40} s={10.5} it c={K.plus}>sale, poi cala</Lbl>
      </g>
    }} />
}

// ---------- Depressione (2) ----------
export function Depressione ({ mode }) {
  const phases = [
    { k: 'I segni', note: 'Al centro: umore basso e perdita di interesse o piacere, per almeno due settimane. Spesso anche sonno, appetito, energia, concentrazione e autostima alterati.' },
    { k: 'Cause e cure', note: 'Cause che si intrecciano (geni, eventi, stress, isolamento); cure che si possono combinare (psicoterapia, farmaci, attività).' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="La depressione"
    caption="Schema descrittivo: non serve a fare diagnosi."
    draw={(i) => {
      if (i === 0) {
        const O = ['sonno', 'appetito', 'energia', 'concentrazione', 'autostima']
        return <g>
          <ellipse cx={168} cy={92} rx={74} ry={34} fill={K.S} opacity=".15" stroke={K.S} />
          <Lbl x={168} y={86} s={11} b c={K.S}>umore basso</Lbl><Lbl x={168} y={104} s={11} b c={K.S}>niente piacere</Lbl>
          {O.map((l, j) => { const a = j / O.length * 2 * Math.PI - Math.PI / 2; return <Lbl key={l} x={168 + 136 * Math.cos(a)} y={96 + 76 * Math.sin(a)} s={10} c={K.ink2}>{l}</Lbl> })}
        </g>
      }
      return <g>
        {['geni', 'eventi', 'stress', 'isolamento'].map((l, j) => <g key={l}><Box x={6} y={18 + j * 40} w={88} h={28} label={l} c={K.muted} s={10} /><Arrow x1={96} y1={32 + j * 40} x2={128} y2={92} c={K.muted} w={1} /></g>)}
        <Box x={130} y={74} w={76} h={36} label="depressione" c={K.S} s={10.5} />
        {['psicoterapia', 'farmaci', 'attività'].map((l, j) => <g key={l}><Arrow x1={236} y1={38 + j * 52} x2={208} y2={92} c={K.plus} w={1} /><Box x={238} y={24 + j * 52} w={92} h={28} label={l} c={K.plus} s={10} /></g>)}
      </g>
    }} />
}

// ---------- Trauma (2) ----------
export function Trauma ({ mode }) {
  const phases = [
    { k: 'I sintomi', note: 'Rivivere l\'evento, evitare ciò che lo ricorda, sentirsi sempre in allerta. Se durano oltre un mese e limitano la vita si parla di PTSD.' },
    { k: 'Le traiettorie', note: 'Bonanno: dopo eventi molto gravi la traiettoria più comune è la resilienza; altri si riprendono più lentamente; una minoranza ha sintomi duraturi. Curve indicative.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Trauma e resilienza"
    caption="Schema descrittivo: non serve a fare diagnosi."
    draw={(i) => {
      if (i === 0) {
        return <g>
          {[['rivivere', 'ricordi, incubi', K.R], ['evitare', 'luoghi, pensieri', K.minus], ['allerta', 'sobbalzi, insonnia', K.priv]].map(([l, sub, c], j) => <Box key={l} x={8 + j * 110} y={60} w={100} h={50} label={l} sub={sub} c={c} s={11} />)}
          <Lbl x={168} y={140} s={10.5} it>dopo un evento che ha messo in pericolo la vita</Lbl>
        </g>
      }
      return <g>
        <path d="M30 20 V150 H316" stroke={K.ink} fill="none" />
        <Lbl x={36} y={16} s={9.5} a="start">difficoltà</Lbl>
        <path d="M60 40 L60 120" stroke={K.R} stroke-dasharray="3 3" />
        <Lbl x={60} y={166} s={9.5} c={K.R}>evento</Lbl>
        <path d="M60 110 C90 100 120 128 310 130" fill="none" stroke={K.plus} stroke-width="3" />
        <path d="M60 80 C120 70 180 110 310 122" fill="none" stroke={K.S} stroke-width="2" />
        <path d="M60 56 C120 50 200 52 310 56" fill="none" stroke={K.R} stroke-width="2" />
        <Lbl x={310} y={146} s={10} a="end" c={K.plus} b>resilienza (i più)</Lbl>
        <Lbl x={240} y={96} s={10} a="end" c={K.S}>ripresa lenta</Lbl>
        <Lbl x={310} y={48} s={10} a="end" c={K.R}>sintomi duraturi (minoranza)</Lbl>
      </g>
    }} />
}

// ---------- Psicosi (2) ----------
export function Psicosi ({ mode }) {
  const phases = [
    { k: 'I sintomi', note: 'Positivi: allucinazioni, deliri, pensiero disorganizzato. Negativi: meno motivazione, emozioni appiattite, ritiro sociale.' },
    { k: 'Le voci', note: 'Luhrmann (2015): in California le voci erano più spesso ostili e violente; in Ghana e India più spesso familiari, a volte spirituali o giocose. Schema qualitativo.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Psicosi e voci"
    caption="Schema descrittivo: non serve a fare diagnosi."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Box x={14} y={30} w={146} h={40} label="sintomi «positivi»" sub="qualcosa si aggiunge" c={K.R} s={10.5} />
          {['allucinazioni', 'deliri', 'pensiero confuso'].map((l, j) => <Lbl key={l} x={87} y={96 + j * 22} s={10.5}>{l}</Lbl>)}
          <Box x={176} y={30} w={146} h={40} label="sintomi «negativi»" sub="qualcosa si toglie" c={K.S} s={10.5} />
          {['meno motivazione', 'emozioni piatte', 'ritiro'].map((l, j) => <Lbl key={l} x={249} y={96 + j * 22} s={10.5}>{l}</Lbl>)}
        </g>
      }
      return <g>
        {[['California', 'ostili', K.R], ['Ghana', 'spesso spirituali', K.plus], ['India', 'spesso familiari', K.plus]].map(([l, v, c], j) => <g key={l}>
          <Fig1 x={56 + j * 112} y={120} s={1.3} />
          <Bubble x={8 + j * 112} y={24} w={96} h={40} tx={64 + j * 112} ty={92} text={v} c={c} s={10.5} />
          <Lbl x={56 + j * 112} y={158} s={10.5} b c={K.ink}>{l}</Lbl>
        </g>)}
      </g>
    }} />
}

// ---------- Neurodiversità (2) ----------
export function Neurodiversita ({ mode }) {
  const phases = [
    { k: 'Uno spettro', note: 'Nell\'autismo ogni persona ha un profilo diverso: comunicazione, relazioni, interessi, sensibilità sensoriale possono variare in modo indipendente. Profili d\'esempio.' },
    { k: 'L\'ambiente', note: 'La stessa persona in un ambiente rumoroso e pieno di regole implicite, o in uno con meno stimoli e indicazioni chiare: le difficoltà cambiano molto.' }
  ]
  const T = ['comunicazione', 'relazioni', 'interessi', 'sensi', 'routine']
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Neurodiversità"
    caption="Schema descrittivo: non serve a fare diagnosi."
    draw={(i) => {
      if (i === 0) {
        const prof = (v, c) => T.map((_, j) => { const a = j / 5 * 2 * Math.PI - Math.PI / 2; return `${168 + 66 * v[j] * Math.cos(a)},${96 + 66 * v[j] * Math.sin(a)}` }).join(' ')
        return <g>
          {T.map((l, j) => { const a = j / 5 * 2 * Math.PI - Math.PI / 2; return <g key={l}><path d={`M168 96 L${168 + 66 * Math.cos(a)} ${96 + 66 * Math.sin(a)}`} stroke={K.line} /><Lbl x={168 + 88 * Math.cos(a)} y={100 + 80 * Math.sin(a)} s={9.5}>{l}</Lbl></g> })}
          <polygon points={prof([0.9, 0.4, 0.8, 0.3, 0.6])} fill={K.S} opacity=".25" stroke={K.S} />
          <polygon points={prof([0.3, 0.8, 0.5, 0.9, 0.4])} fill={K.R} opacity=".2" stroke={K.R} />
        </g>
      }
      return <g>
        <rect x={14} y={30} width={146} height={110} fill={K.R} opacity=".08" stroke={K.R} />
        {[0, 1, 2].map(k => <path key={k} d={`M${30 + k * 30} 50 q8 8 0 16`} stroke={K.R} fill="none" class="k-pulse" />)}
        <Fig1 x={110} y={120} s={1.2} c={K.R} />
        <Lbl x={87} y={160} s={10.5} c={K.R}>rumore, regole implicite</Lbl>
        <rect x={176} y={30} width={146} height={110} fill={K.plus} opacity=".08" stroke={K.plus} />
        <Fig1 x={250} y={120} s={1.2} c={K.plus} />
        <Lbl x={249} y={70} s={10} c={K.plus}>indicazioni chiare</Lbl>
        <Lbl x={249} y={160} s={10.5} c={K.plus}>ambiente adattato</Lbl>
      </g>
    }} />
}

// ---------- Stigma (2) ----------
export function Stigma ({ mode }) {
  const phases = [
    { k: 'L\'etichetta', note: 'Una caratteristica diventa ciò che definisce la persona agli occhi degli altri, e a volte ai suoi stessi occhi.' },
    { k: 'Che cosa aiuta', note: 'Il contatto con chi racconta la propria esperienza, un linguaggio che mette prima la persona, servizi accessibili.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Lo stigma"
    caption="Schema semplificato delle idee di Erving Goffman."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Fig1 x={168} y={120} s={2} op={0.4} />
          <rect x={110} y={80} width={116} height={30} rx={3} fill={K.paper} stroke={K.R} stroke-width="2" transform="rotate(-6 168 95)" />
          <Lbl x={168} y={100} s={12} b c={K.R}>«quello malato»</Lbl>
          {[[50, 60], [286, 60], [60, 150], [276, 150]].map(([x, y], j) => <g key={j}><Fig1 x={x} y={y} s={0.9} /><Arrow x1={x + (x < 168 ? 14 : -14)} y1={y - 8} x2={x < 168 ? 108 : 228} y2={92} c={K.muted} w={1} /></g>)}
        </g>
      }
      return <g>
        <Fig1 x={168} y={120} s={2} c={K.plus} />
        <Lbl x={168} y={40} s={11} b c={K.plus}>una persona, con una storia</Lbl>
        {['contatto', 'parole rispettose', 'servizi accessibili'].map((l, j) => <Lbl key={l} x={[60, 168, 276][j]} y={170} s={10.5} c={K.S}>{l}</Lbl>)}
      </g>
    }} />
}

// ---------- Efficacia delle terapie (2) ----------
export function EfficaciaTerapie ({ mode }) {
  const phases = [
    { k: 'In media', note: 'Confrontando chi fa terapia con chi resta in lista d\'attesa, chi fa terapia sta meglio nella grande maggioranza degli studi. Barre indicative.' },
    { k: 'Che cosa conta', note: 'Fattori comuni a tutte le terapie (relazione, empatia, speranza, spiegazione condivisa) e tecniche specifiche, decisive per alcuni disturbi.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Le psicoterapie funzionano?"
    caption="Schema semplificato dei risultati delle sintesi di studi."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <path d="M40 140 H296" stroke={K.ink} />
          <Lbl x={168} y={24} s={10.5} b c={K.ink}>miglioramento</Lbl>
          <Bar x={70} base={140} h={34} w={70} c={K.muted} label="lista d'attesa" />
          <Bar x={196} base={140} h={92} w={70} c={K.plus} label="psicoterapia" />
        </g>
      }
      return <g>
        <Box x={14} y={40} w={150} h={90} label="" c={K.S} />
        <Lbl x={89} y={62} s={11} b c={K.S}>fattori comuni</Lbl>
        {['relazione', 'empatia', 'speranza'].map((l, j) => <Lbl key={l} x={89} y={86 + j * 16} s={10}>{l}</Lbl>)}
        <Lbl x={168} y={90} s={16} b>+</Lbl>
        <Box x={176} y={40} w={150} h={90} label="" c={K.plus} />
        <Lbl x={251} y={62} s={11} b c={K.plus}>tecniche specifiche</Lbl>
        {['esposizione', 'per fobie, DOC,', 'PTSD'].map((l, j) => <Lbl key={l} x={251} y={86 + j * 16} s={10}>{l}</Lbl>)}
      </g>
    }} />
}

// ---------- Psicofarmaci (2) ----------
export function Psicofarmaci ({ mode }) {
  const phases = [
    { k: 'Le classi', note: 'Antidepressivi, ansiolitici, antipsicotici, stabilizzatori dell\'umore: agiscono su neurotrasmettitori diversi. Sempre prescritti e seguiti da un medico.' },
    { k: 'I tempi', note: 'Gli antidepressivi agiscono sull\'umore dopo alcune settimane; gli ansiolitici calmano in poco tempo, ma con l\'uso prolungato possono dare dipendenza. Curve indicative.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Gli psicofarmaci"
    caption="Schema descrittivo: le decisioni sui farmaci si prendono con un medico."
    draw={(i) => {
      if (i === 0) {
        return <g>
          {[['antidepressivi', 'serotonina e altri', K.S], ['ansiolitici', 'GABA', K.plus], ['antipsicotici', 'dopamina', K.R], ['stabilizzatori', 'es. litio', K.priv]].map(([l, sub, c], j) => <Box key={l} x={8 + (j % 2) * 166} y={30 + Math.floor(j / 2) * 64} w={156} h={50} label={l} sub={sub} c={c} s={11} />)}
        </g>
      }
      return <g>
        <path d="M30 20 V150 H316" stroke={K.ink} fill="none" />
        <Lbl x={36} y={16} s={9.5} a="start">effetto</Lbl>
        <path d="M30 148 C80 146 120 120 160 70 S240 50 310 48" fill="none" stroke={K.S} stroke-width="2.2" />
        <path d="M30 148 C40 60 60 50 80 60 S140 120 180 140" fill="none" stroke={K.plus} stroke-width="2.2" />
        <Lbl x={310} y={34} s={10} a="end" c={K.S}>antidepressivo: settimane</Lbl>
        <Lbl x={86} y={44} s={10} a="start" c={K.plus}>ansiolitico: ore</Lbl>
        <Lbl x={260} y={168} s={10}>tempo →</Lbl>
      </g>
    }} />
}

// ---------- Mindfulness (2) ----------
export function Mindfulness ({ mode }) {
  const phases = [
    { k: 'La pratica', note: 'Attenzione al respiro; la mente vaga; ci si accorge; si torna al respiro, senza giudicarsi. E di nuovo.' },
    { k: 'Le prove', note: 'Le prove più solide: in chi ha avuto più episodi di depressione, un programma basato sulla mindfulness riduce le ricadute in modo simile ai farmaci di mantenimento.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="La mindfulness"
    caption="Schema semplificato della pratica e dei risultati più solidi."
    draw={(i) => {
      if (i === 0) return <Cycle items={['respiro', 'la mente vaga', 'me ne accorgo']} colors={[K.plus, K.muted, K.priv]} />
      return <g>
        <path d="M40 140 H296" stroke={K.ink} />
        <Lbl x={168} y={24} s={10.5} b c={K.ink}>ricadute nella depressione ricorrente</Lbl>
        <Bar x={50} base={140} h={70} w={60} c={K.muted} label="cure abituali" />
        <Bar x={138} base={140} h={50} w={60} c={K.plus} label="mindfulness" />
        <Bar x={226} base={140} h={50} w={60} c={K.S} label="farmaci" />
        <Lbl x={168} y={176} s={9.5} it>barre indicative</Lbl>
      </g>
    }} />
}
