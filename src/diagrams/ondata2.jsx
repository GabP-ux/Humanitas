// Schemi dell'ondata 2: metodo, impotenza appresa, Piaget, Vygotskij, Chomsky, etnografia,
// Socrate, Cartesio, test di Turing, linguaggio privato.
import { K, Lbl, Arrow, ArrowQ, Box, Bubble, Person, Dog, Stages } from './kit'

const Fig1 = ({ x, y, c = K.ink, fill = K.fill, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op} class="k-ease">
    <circle cx="0" cy="-14" r="5" fill={fill} stroke={c} stroke-width="1.3" />
    <path d="M-7 8 C-7 -4 -4 -7 0 -7 C4 -7 7 -4 7 8 Z" fill={fill} stroke={c} stroke-width="1.3" />
  </g>
)
const Strike = ({ x1, y1, x2, y2 }) => <path d={`M${x1} ${y1} L${x2} ${y2}`} stroke={K.R} stroke-width="2.2" stroke-linecap="round" />

// ---------- Il metodo sperimentale ----------
export function MetodoScientifico ({ mode }) {
  const phases = [
    { k: 'Ipotesi', note: 'Si parte da un\'ipotesi che si può smentire: «dormire dopo aver studiato aiuta a ricordare».' },
    { k: 'A caso', note: 'I partecipanti vengono divisi a caso in due gruppi. Le loro differenze (i due colori) finiscono distribuite in modo equo.' },
    { k: 'Intervento', note: 'Si cambia una cosa sola, la variabile indipendente: il gruppo sperimentale dorme, il gruppo di controllo resta sveglio. Tutto il resto è uguale.' },
    { k: 'Misura', note: 'Si misura la variabile dipendente: quante parole ricorda ciascuno il giorno dopo.' },
    { k: 'Confronto', note: 'La statistica dice se la differenza è più grande di quella dovuta al caso. Poi altri ricercatori ripetono lo studio: solo un risultato replicato è solido.' }
  ]
  const people = Array.from({ length: 12 }, (_, j) => ({ t: [0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0][j], g: [0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1][j] }))
  return <Stages mode={mode} phases={phases} h={186} ms={2600} label="Le fasi di un esperimento con gruppo di controllo"
    caption="Esperimento di esempio, con risultati illustrativi. I due colori dei partecipanti sono caratteristiche diverse (per esempio età)."
    draw={(i) => <g>
      <Lbl x={168} y={16} s={11.5} it>ipotesi: dormire aiuta a ricordare</Lbl>
      {i === 0
        ? people.map((p, j) => <Fig1 key={j} x={70 + j * 18} y={78} s={0.8} fill={p.t ? K.fill : K.paper} />)
        : <g>
          <rect x={10} y={26} width={150} height={88} rx="4" fill="none" stroke={K.R} stroke-width="1.4" />
          <rect x={176} y={26} width={150} height={88} rx="4" fill="none" stroke={K.S} stroke-width="1.4" />
          <Lbl x={85} y={40} c={K.R} s={11} b>gruppo sperimentale</Lbl>
          <Lbl x={251} y={40} c={K.S} s={11} b>gruppo di controllo</Lbl>
          {people.map((p, j) => {
            const k = people.slice(0, j).filter(q => q.g === p.g).length
            const x = (p.g ? 196 : 30) + k * 22
            return <Fig1 key={j} x={x} y={74} s={0.8} fill={p.t ? K.fill : K.paper} />
          })}
          {i >= 2 && <g class="k-fade-in">
            <path d="M138 92 a10 10 0 1 0 8 14 a8 8 0 1 1 -8 -14z" fill={K.priv} />
            <Lbl x={85} y={108} c={K.R} s={10.5} it>dormono</Lbl>
            <circle cx={308} cy={98} r="6" fill={K.gold} />
            <Lbl x={251} y={108} c={K.S} s={10.5} it>restano svegli</Lbl>
          </g>}
        </g>}
      {i >= 3 && <g class="k-fade-in">
        <path d="M60 172 H280" stroke={K.ink} stroke-width="1" />
        <rect x={64} y={172 - 44} width={42} height={44} fill={K.R} opacity=".75" />
        <rect x={230} y={172 - 30} width={42} height={30} fill={K.S} opacity=".75" />
        <Lbl x={168} y={150} s={10.5} it>parole ricordate</Lbl>
      </g>}
      {i === 4 && <g class="k-fade-in">
        <ArrowQ x1={110} y1={132} cx={168} cy={112} x2={226} y2={140} c={K.plus} />
        <Lbl x={168} y={182} c={K.plus} s={11} b>differenza oltre il caso? → si replica</Lbl>
      </g>}
    </g>} />
}

// ---------- Impotenza appresa ----------
const Bolt = ({ x, y }) => <path transform={`translate(${x} ${y})`} d="M2 -8 L-4 1 L0 1 L-2 8 L5 -2 L1 -2 L3 -8 Z" fill={K.minus} stroke={K.ink} stroke-width=".6" />
export function ImpotenzaAppresa ({ mode }) {
  const phases = [
    { k: 'Fase 1', note: 'Tre gruppi. A può fermare la scossa premendo un pannello. B riceve esattamente le stesse scosse di A, ma niente di ciò che fa serve. C non riceve scosse.' },
    { k: 'Fase 2', note: 'In una gabbia a due scomparti basta saltare la barriera per evitare la scossa. A e C imparano subito; circa due terzi dei cani B restano fermi.' },
    { k: 'Rilettura', note: 'Maier e Seligman (2016): la passività è la reazione di base a eventi negativi prolungati. Ciò che si impara, quando le azioni funzionano, è il controllo.' }
  ]
  const rows = [['A', 'può fermarla', 46], ['B', 'non può farci nulla', 98], ['C', 'nessuna scossa', 150]]
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="Esperimento sull'impotenza appresa"
    caption="Schema semplificato degli esperimenti di Seligman e Maier (1967). Fulmine = scossa."
    draw={(i) => i < 2
      ? <g>
        {rows.map(([g, l, y], j) => <g key={g}>
          <Lbl x={8} y={y + 4} a="start" s={14} d c={K.ink}>{g}</Lbl>
          {i === 0 ? <g>
            <Dog x={52} y={y - 4} s={0.42} />
            {j < 2 && <><Bolt x={100} y={y - 4} /><Bolt x={112} y={y + 2} /></>}
            {j === 0 && <g><rect x={130} y={y - 12} width={16} height={18} rx="2" fill={K.paper} stroke={K.plus} stroke-width="1.5" /><Arrow x1={122} y1={y + 12} x2={132} y2={y + 2} c={K.plus} w={1.4} head={5} /></g>}
            <Lbl x={160} y={y + 4} a="start" s={11.5} c={j === 0 ? K.plus : j === 1 ? K.minus : K.muted} b>{l}</Lbl>
            {j === 1 && <Lbl x={160} y={y + 18} a="start" s={10} it>stesse scosse di A</Lbl>}
          </g> : <g>
            <rect x={40} y={y - 20} width={200} height={34} rx="3" fill={K.paper} stroke={K.ink} stroke-width="1.2" />
            <path d={`M140 ${y + 14} V${y - 4}`} stroke={K.ink} stroke-width="3" />
            <Bolt x={70} y={y - 10} />
            <Dog x={j === 1 ? 68 : 172} y={y - 8} s={0.36} />
            {j !== 1 && <ArrowQ x1={100} y1={y - 12} cx={140} cy={y - 34} x2={170} y2={y - 14} c={K.plus} w={1.4} head={5} />}
            <Lbl x={250} y={y + 2} a="start" s={11} c={j === 1 ? K.minus : K.plus} b>{j === 1 ? 'resta fermo' : 'salta e fugge'}</Lbl>
          </g>}
        </g>)}
      </g>
      : <g class="k-fade-in">
        <Box x={8} y={30} w={110} h={44} c={K.minus} label="eventi negativi" sub="prolungati" s={11.5} />
        <Arrow x1={120} y1={52} x2={210} y2={52} c={K.ink} anim />
        <Box x={212} y={30} w={116} h={44} c={K.muted} label="passività" sub="reazione di base" s={11.5} />
        <Box x={8} y={112} w={110} h={44} c={K.plus} label="le azioni" sub="hanno effetto" s={11.5} />
        <Arrow x1={120} y1={134} x2={210} y2={134} c={K.plus} anim />
        <Box x={212} y={112} w={116} h={44} c={K.plus} label="si impara" sub="il controllo → si agisce" s={11.5} />
        <Lbl x={168} y={98} s={10.5} it>la rilettura del 2016</Lbl>
      </g>} />
}

// ---------- Piaget ----------
const Glass = ({ x, w, h, lvl, c = K.S }) => (
  <g>
    <rect x={x} y={150 - lvl} width={w} height={lvl} fill={c} opacity=".45" />
    <path d={`M${x} ${150 - h} V150 H${x + w} V${150 - h}`} fill="none" stroke={K.ink} stroke-width="1.6" />
  </g>
)
export function Piaget ({ mode }) {
  const st = [
    { k: 'Senso­motorio', name: 'sensomotorio', age: '0–2', note: 'Sensomotorio: si conosce il mondo agendo. Verso la fine compare la permanenza dell\'oggetto: il giocattolo coperto dalla coperta esiste ancora, e il bambino lo cerca.' },
    { k: 'Pre­operatorio', name: 'preoperatorio', age: '2–7', note: 'Preoperatorio: la stessa acqua versata in un bicchiere più alto e stretto «diventa di più». Il pensiero si ferma all\'aspetto più evidente, l\'altezza.' },
    { k: 'Operatorio concreto', name: 'op. concreto', age: '7–11', note: 'Operatorio concreto: il bambino capisce la conservazione. «È la stessa acqua: il bicchiere è più alto ma più stretto.»' },
    { k: 'Operatorio formale', name: 'op. formale', age: '11+', note: 'Operatorio formale: si ragiona su ipotesi astratte e si controllano le possibilità in modo sistematico: «se… allora…».' }
  ]
  return <Stages mode={mode} phases={st} h={190} ms={2800} label="I quattro stadi dello sviluppo secondo Piaget"
    caption="Età indicative: per Piaget conta l'ordine degli stadi. I due bicchieri contengono la stessa quantità d'acqua (larghezza × altezza uguale)."
    draw={(i) => <g>
      {i === 0 && <g class="k-fade-in">
        <path d="M120 150 Q130 104 168 102 Q206 104 216 150 Z" fill={K.fill} stroke={K.ink} stroke-width="1.5" />
        <rect x={156} y={128} width={24} height={20} rx="3" fill="none" stroke={K.R} stroke-width="1.4" stroke-dasharray="3 3" />
        <Lbl x={168} y={92} c={K.R} s={11.5} it>il giocattolo c'è ancora</Lbl>
        <Person x={60} y={110} s={0.7} />
      </g>}
      {(i === 1 || i === 2) && <g class="k-fade-in">
        <Glass x={70} w={50} h={44} lvl={28} />
        <Glass x={170} w={24} h={84} lvl={58} />
        <ArrowQ x1={104} y1={110} cx={140} cy={58} x2={174} y2={76} c={K.S} w={1.3} head={5} />
        <Person x={268} y={110} s={0.7} flip />
        <Bubble x={210} y={20} w={122} h={26} tx={262} ty={74} text={i === 1 ? '«Qui ce n\'è di più!»' : '«È la stessa acqua»'} c={i === 1 ? K.minus : K.plus} s={11} />
      </g>}
      {i === 3 && <g class="k-fade-in">
        <Person x={50} y={110} s={0.7} />
        <Box x={100} y={36} w={92} h={34} c={K.priv} label="ipotesi" s={12} />
        {[['se A…', 214, 26], ['se B…', 214, 62], ['se A e B…', 214, 98]].map(([t, x, y]) => <g key={t}>
          <Arrow x1={194} y1={53} x2={x} y2={y + 12} c={K.priv} w={1.2} head={5} />
          <Box x={x + 2} y={y} w={96} h={24} c={K.priv} label={t + ' allora…'} s={10.5} /></g>)}
        <Lbl x={160} y={150} s={11} it>controlla tutte le possibilità</Lbl>
      </g>}
      {/* linea del tempo */}
      {st.map((s, j) => {
        const x = 8 + j * 81
        return <g key={j}>
          <rect x={x} y={160} width={77} height={26} rx="3" fill={i === j ? K.R : K.paper} stroke={K.R} stroke-width="1.2" class="k-ease" />
          <Lbl x={x + 38.5} y={171} s={9.5} c={i === j ? K.paper : K.ink2} b={i === j}>{s.name}</Lbl>
          <Lbl x={x + 38.5} y={182} s={9.5} c={i === j ? K.paper : K.muted}>{s.age} anni</Lbl>
        </g>
      })}
    </g>} />
}

// ---------- Vygotskij ----------
export function Vygotskij ({ mode }) {
  const phases = [
    { k: 'Con gli altri', note: 'Linguaggio sociale: l\'adulto guida il bambino con le parole. Il controllo dell\'azione sta ancora fuori, nell\'altro.' },
    { k: 'Ad alta voce', note: 'Linguaggio privato (circa 3–7 anni): il bambino si dà da solo le istruzioni ad alta voce, con le parole che usava l\'adulto.' },
    { k: 'Interiore', note: 'Linguaggio interiore: la voce scompare e le parole si accorciano. Ora il bambino pianifica e si controlla «dentro». La funzione è stata interiorizzata.' }
  ]
  return <Stages mode={mode} phases={phases} h={180} ms={2700} label="Dal linguaggio sociale al linguaggio interiore secondo Vygotskij"
    caption="Ogni funzione appare due volte: prima tra le persone, poi dentro la persona. Rosso = parole dette, viola tratteggiato = interiore."
    draw={(i) => <g>
      <Person x={110} y={96} s={0.85} />
      <rect x={150} y={128} width={16} height={16} fill={K.paper} stroke={K.S} stroke-width="1.4" />
      <rect x={168} y={128} width={16} height={16} fill={K.paper} stroke={K.S} stroke-width="1.4" />
      <rect x={186} y={118} width={16} height={26} fill={K.paper} stroke={K.S} stroke-width="1.4" />
      <Lbl x={110} y={160} s={10.5} it>bambino</Lbl>
      <g opacity={i === 0 ? 1 : 0.2} class="k-ease"><Person x={276} y={86} s={1} flip mouth={i === 0} /><Lbl x={276} y={160} s={10.5} it>adulto</Lbl></g>
      {i === 0 && <g class="k-fade-in"><Bubble x={182} y={16} w={130} h={26} tx={252} ty={58} text="«Prima il pezzo blu»" c={K.R} s={11} />
        <Arrow x1={232} y1={84} x2={150} y2={84} c={K.R} anim /></g>}
      {i === 1 && <g class="k-fade-in"><Bubble x={14} y={20} w={136} h={26} tx={118} ty={66} text="«Prima il pezzo blu…»" c={K.R} s={11} />
        <ArrowQ x1={104} y1={48} cx={70} cy={60} x2={92} y2={74} c={K.R} w={1.3} head={5} /></g>}
      {i === 2 && <g class="k-fade-in"><circle cx={118} cy={56} r="3" fill="none" stroke={K.priv} stroke-dasharray="2 2" />
        <Bubble x={60} y={18} w={96} h={24} tx={116} ty={46} text="«blu… poi…»" c={K.priv} dash="4 3" s={11} /></g>}
      <path d="M20 174 H316" stroke={K.ink} stroke-width="1" />
      {['sociale', 'privato, ad alta voce', 'interiore'].map((t, j) => <Lbl key={t} x={60 + j * 108} y={171} s={10} c={i === j ? K.R : K.muted} b={i === j}>{t}</Lbl>)}
    </g>} />
}

// ---------- Chomsky ----------
export function Chomsky ({ mode }) {
  const phases = [
    { k: 'Povertà dello stimolo', note: 'Il bambino sente frasi poche, spezzate e piene di errori. Eppure in pochi anni sa costruire e capire frasi che non ha mai sentito: per Chomsky serve una predisposizione innata.' },
    { k: 'Struttura', note: 'Stesse parole, significati opposti: chi fa l\'azione e chi la subisce dipende dalla struttura della frase, non dalle singole parole.' },
    { k: 'Ricorsione', note: 'Una frase può contenerne un\'altra, che ne contiene un\'altra ancora. Con un numero finito di regole si ottengono infinite frasi.' }
  ]
  return <Stages mode={mode} phases={phases} h={176} ms={3000} label="Tre argomenti di Chomsky sul linguaggio"
    caption="Schema semplificato di argomenti molto discussi: altri studiosi spiegano gli stessi fatti con l'apprendimento dall'uso."
    draw={(i) => <g key={i} class="k-fade-in">
      {i === 0 && <g>
        {['«pappa!»', '«guarda, il…»', '«cane!»', '«no no»'].map((t, j) => <Lbl key={t} x={44} y={42 + j * 30} s={11} c={K.S} it>{t}</Lbl>)}
        <Lbl x={6} y={22} a="start" s={10.5} c={K.S} b>poche frasi, imperfette</Lbl>
        <Arrow x1={88} y1={86} x2={118} y2={86} c={K.S} anim />
        <Box x={120} y={52} w={96} h={68} c={K.priv} label="bambino" sub="+ predisposizione" s={12} />
        <Lbl x={168} y={136} s={10} c={K.priv} it>grammatica universale?</Lbl>
        <Arrow x1={218} y1={86} x2={244} y2={86} c={K.R} anim />
        {Array.from({ length: 14 }, (_, j) => <circle key={j} cx={252 + (j % 5) * 15} cy={50 + Math.floor(j / 5) * 22 + (j % 2) * 6} r="5" fill={K.R} opacity={0.4 + (j % 3) * 0.2} />)}
        <Lbl x={284} y={130} s={10.5} c={K.R} b>frasi nuove</Lbl><Lbl x={284} y={144} s={10.5} c={K.R} b>senza fine</Lbl>
      </g>}
      {i === 1 && <g>
        {[['il cane', 'morde', "l'uomo", 44], ["l'uomo", 'morde', 'il cane', 116]].map(([a, v, o, y], j) => <g key={j}>
          <Box x={18} y={y} w={90} h={30} c={K.R} label={a} s={12} /><Box x={124} y={y} w={84} h={30} c={K.ink} label={v} s={12} /><Box x={224} y={y} w={94} h={30} c={K.S} label={o} s={12} />
          <Lbl x={63} y={y - 6} s={10} c={K.R}>chi agisce</Lbl><Lbl x={271} y={y - 6} s={10} c={K.S}>chi subisce</Lbl>
        </g>)}
        <Lbl x={168} y={170} s={11} it>stesse parole, struttura diversa, significato opposto</Lbl>
      </g>}
      {i === 2 && <g>
        <rect x={10} y={30} width={316} height={120} rx="4" fill="none" stroke={K.R} stroke-width="1.6" />
        <rect x={30} y={60} width={276} height={66} rx="4" fill="none" stroke={K.S} stroke-width="1.6" />
        <rect x={50} y={84} width={236} height={30} rx="4" fill="none" stroke={K.priv} stroke-width="1.6" />
        <Lbl x={18} y={50} a="start" s={12} c={K.R}>il gatto</Lbl>
        <Lbl x={38} y={78} a="start" s={12} c={K.S}>che il cane</Lbl>
        <Lbl x={168} y={104} s={12} c={K.priv}>che il bimbo accarezza</Lbl>
        <Lbl x={298} y={122} a="end" s={12} c={K.S}>insegue</Lbl>
        <Lbl x={318} y={144} a="end" s={12} c={K.R}>dorme</Lbl>
        <Lbl x={168} y={168} s={11} it>una frase dentro l'altra: si potrebbe continuare all'infinito</Lbl>
      </g>}
    </g>} />
}

// ---------- Etnografia ----------
const Hut = ({ x, y }) => <g><path d={`M${x - 16} ${y} L${x} ${y - 18} L${x + 16} ${y} Z`} fill={K.fill} stroke={K.ink} stroke-width="1.3" /><rect x={x - 11} y={y} width={22} height={16} fill={K.paper} stroke={K.ink} stroke-width="1.3" /></g>
export function Etnografia ({ mode }) {
  const phases = [
    { k: 'Da tavolino', note: 'Prima di Malinowski molti studiosi lavoravano da lontano, sui resoconti di missionari e viaggiatori: usanze staccate dal loro contesto.' },
    { k: 'Sul campo', note: 'Malinowski si stabilisce nelle isole Trobriand per lunghi periodi (1915–1918) e impara la lingua.' },
    { k: 'Partecipare', note: 'Partecipa alla vita quotidiana, alle feste e agli scambi, e osserva. L\'obiettivo è capire il punto di vista di chi ci vive.' },
    { k: 'Scrivere', note: 'Dalle note di campo nasce l\'etnografia: una descrizione della cultura come insieme collegato («Argonauti del Pacifico occidentale», 1922).' }
  ]
  const pos = [[44, 120], [164, 128], [250, 122], [250, 122]]
  return <Stages mode={mode} phases={phases} h={180} ms={2700} label="Il metodo dell'osservazione partecipante"
    caption="L'antropologo è la figura rossa. Schema del metodo, non della geografia reale."
    draw={(i) => <g>
      {[[214, 96], [262, 88], [306, 100], [230, 150], [300, 152]].map(([x, y], j) => <Hut key={j} x={x} y={y} />)}
      {[[200, 126], [284, 124], [318, 132], [262, 150]].map(([x, y], j) => <Fig1 key={j} x={x} y={y} s={0.7} />)}
      <Lbl x={260} y={30} s={11.5} b>il villaggio</Lbl>
      {i === 0 && <g class="k-fade-in">
        <rect x={14} y={128} width={64} height={6} fill={K.ink} /><path d="M20 134 V160 M72 134 V160" stroke={K.ink} stroke-width="1.6" />
        {[0, 1].map(j => <g key={j}><rect x={92} y={52 + j * 30} width={24} height={16} fill={K.paper} stroke={K.S} stroke-width="1.2" /><path d={`M92 ${52 + j * 30} l12 8 l12 -8`} fill="none" stroke={K.S} /></g>)}
        <Arrow x1={180} y1={70} x2={122} y2={64} c={K.S} dash="3 4" w={1.2} />
        <Lbl x={104} y={42} s={10} c={K.S} it>resoconti</Lbl>
      </g>}
      {i === 1 && <path d="M150 146 L164 122 L178 146 Z" fill={K.paper} stroke={K.R} stroke-width="1.5" class="k-fade-in" />}
      {i === 2 && <g class="k-fade-in"><circle cx={250} cy={118} r="30" fill="none" stroke={K.R} stroke-width="1.2" stroke-dasharray="4 4" />
        <Bubble x={112} y={44} w={118} h={26} tx={236} ty={98} text="nella lingua locale" c={K.R} s={10.5} /></g>}
      {i === 3 && <g class="k-fade-in">
        <rect x={40} y={60} width={70} height={90} rx="2" fill={K.paper} stroke={K.ink} stroke-width="1.4" />
        {[0, 1, 2, 3, 4].map(j => <path key={j} d={`M50 ${78 + j * 14} H100`} stroke={K.muted} />)}
        <Lbl x={75} y={168} s={10.5} it>etnografia</Lbl>
        <Arrow x1={226} y1={120} x2={114} y2={104} c={K.R} anim />
      </g>}
      <Fig1 x={pos[i][0]} y={pos[i][1]} s={0.85} c={K.R} fill={K.R} />
    </g>} />
}

// ---------- Socrate ----------
export function Socrate ({ mode }) {
  const phases = [
    { k: 'Domanda', note: 'Socrate chiede una definizione: «Che cos\'è il coraggio?». Il generale Lachete è sicuro di saperlo.' },
    { k: 'Risposta', note: '«Coraggioso è chi resta al suo posto e non fugge davanti al nemico.» Sembra una buona definizione.' },
    { k: 'Controesempio', note: 'E chi combatte ritirandosi, come la cavalleria degli Sciti? È coraggioso anche lui: la definizione non regge (confutazione).' },
    { k: 'Aporia', note: 'Nessuno sa più rispondere. Ma sapere di non sapere è il punto di partenza: ora si può cercare una definizione migliore.' }
  ]
  return <Stages mode={mode} phases={phases} h={180} ms={2800} label="Il metodo di Socrate nel dialogo Lachete"
    caption="Dal dialogo «Lachete» di Platone, semplificato. Il riquadro al centro è la definizione messa alla prova."
    draw={(i) => <g>
      <Person x={56} y={96} s={1} mouth={i === 0 || i === 2} />
      <Person x={280} y={96} s={1} flip mouth={i === 1} />
      <Lbl x={56} y={164} s={11} it>Socrate</Lbl><Lbl x={280} y={164} s={11} it>Lachete</Lbl>
      {i === 0 && <Bubble x={56} y={14} w={160} h={28} tx={70} ty={58} text="«Che cos'è il coraggio?»" c={K.S} s={12} />}
      {i === 1 && <Bubble x={114} y={14} w={192} h={28} tx={262} ty={58} text="«Non fuggire davanti al nemico»" c={K.R} s={11.5} />}
      {i === 2 && <Bubble x={40} y={14} w={204} h={28} tx={70} ty={58} text="«E chi combatte ritirandosi?»" c={K.S} s={11.5} />}
      {i === 3 && <Bubble x={150} y={14} w={150} h={28} tx={262} ty={58} text="«…non lo so più»" c={K.priv} dash="4 3" s={12} />}
      {i >= 1 && <g class="k-fade-in">
        <Box x={116} y={90} w={104} h={44} c={i >= 2 ? K.muted : K.R} label="coraggio =" sub="non fuggire" s={12} />
        {i >= 2 && <Strike x1={112} y1={138} x2={224} y2={86} />}
      </g>}
      {i === 3 && <Lbl x={168} y={160} s={12} c={K.plus} b>so di non sapere → cerco</Lbl>}
    </g>} />
}

// ---------- Cartesio ----------
export function Cartesio ({ mode }) {
  const phases = [
    { k: 'I sensi', note: 'Primo livello di dubbio: i sensi a volte ingannano, come il bastone che nell\'acqua sembra spezzato.' },
    { k: 'Il sogno', note: 'Secondo livello: tutto il mondo che vedo potrebbe essere un sogno molto realistico.' },
    { k: 'Genio maligno', note: 'Terzo livello: un essere potentissimo potrebbe ingannarmi persino su 2 + 3 = 5.' },
    { k: 'Cogito', note: 'Resta una sola certezza: se dubito, penso; e se penso, esisto. Su questo nessun inganno è possibile.' }
  ]
  const rings = [['i sensi', 82, K.S], ['il mondo', 62, K.S], ['la matematica', 42, K.priv]]
  const why = ['i sensi a volte ingannano', 'forse sto sognando', 'un genio maligno?']
  return <Stages mode={mode} phases={phases} h={186} ms={2700} label="Il dubbio metodico di Cartesio, livello per livello"
    caption="Ogni anello è un tipo di conoscenza: il dubbio lo toglie dall'esterno verso l'interno, finché resta il centro."
    draw={(i) => <g>
      {rings.map(([l, r, c], j) => {
        const off = i > j
        return <g key={l} opacity={off ? 0.3 : 1} class="k-ease">
          <circle cx={92} cy={96} r={r} fill={j === 2 ? K.fill : 'none'} stroke={c} stroke-width="1.6" stroke-dasharray={off ? '4 4' : 'none'} />
          <Lbl x={92} y={96 - r + 13} s={10} c={c} b>{l}</Lbl>
        </g>
      })}
      <circle cx={92} cy={106} r="21" fill={i === 3 ? K.gold : K.paper} stroke={K.ink} stroke-width="1.4" class="k-ease" />
      <Lbl x={92} y={104} s={9.5} c={K.ink} b>penso</Lbl><Lbl x={92} y={116} s={9.5} c={K.ink} b>dunque sono</Lbl>
      <Lbl x={192} y={30} a="start" s={12} b>dubito perché…</Lbl>
      {why.map((t, j) => <Lbl key={t} x={192} y={60 + j * 28} a="start" s={11} c={i >= j ? K.R : K.muted} it={i < j}>{(i > j ? '✗ ' : (j + 1) + '. ') + t}</Lbl>)}
      {i === 3 && <g class="k-fade-in"><Lbl x={192} y={152} a="start" s={12} c={K.plus} b>certezza:</Lbl><Lbl x={192} y={168} a="start" s={12} c={K.plus} b>io che penso esisto</Lbl></g>}
    </g>} />
}

// ---------- Test di Turing ----------
export function TestTuring ({ mode }) {
  const phases = [
    { k: 'Domanda', note: 'L\'esaminatore scrive la stessa domanda ai due interlocutori nascosti. Esempio dall\'articolo di Turing: «Scrivimi un sonetto sul ponte sul Forth».' },
    { k: 'Risposte', note: 'Arrivano due risposte scritte. Una macchina ben fatta non deve essere perfetta: deve sembrare umana, anche nei limiti. La risposta immaginata da Turing: «Non contare su di me, non ho mai saputo scrivere poesie».' },
    { k: 'Giudizio', note: 'L\'esaminatore deve dire chi è la macchina. Se sbaglia spesso quanto farebbe con due persone, la macchina ha superato il test.' }
  ]
  return <Stages mode={mode} phases={phases} h={180} ms={3000} label="Il gioco dell'imitazione proposto da Turing"
    caption="Il muro impedisce di vedere e sentire: si comunica solo per iscritto. A e B sono in ordine casuale."
    draw={(i) => <g>
      <Person x={44} y={92} s={1} />
      <Lbl x={44} y={162} s={11} it>esaminatore</Lbl>
      <rect x={150} y={14} width={10} height={150} fill={K.ink} />
      <Box x={210} y={24} w={70} h={50} c={K.priv} label="A" sub="macchina" s={14} />
      <path d="M228 74 V84 H262 V74" fill="none" stroke={K.priv} stroke-width="1.4" />
      <Person x={246} y={128} s={0.62} />
      <Lbl x={290} y={150} a="start" s={11} b>B</Lbl><Lbl x={290} y={162} a="start" s={10} it>persona</Lbl>
      {i === 0 && <g class="k-fade-in"><Arrow x1={84} y1={70} x2={206} y2={50} c={K.S} anim /><Arrow x1={84} y1={90} x2={224} y2={116} c={K.S} anim />
        <Lbl x={74} y={26} a="start" s={10.5} c={K.S} it>«un sonetto</Lbl><Lbl x={74} y={38} a="start" s={10.5} c={K.S} it>sul Forth»</Lbl></g>}
      {i === 1 && <g class="k-fade-in"><Arrow x1={206} y1={56} x2={86} y2={74} c={K.R} anim /><Arrow x1={224} y1={120} x2={86} y2={94} c={K.R} anim />
        <Lbl x={74} y={26} a="start" s={10} c={K.R} it>A: «Non contare</Lbl><Lbl x={74} y={38} a="start" s={10} c={K.R} it>su di me…»</Lbl><Lbl x={84} y={146} a="start" s={10} c={K.R} it>B: «Il Forth?»</Lbl></g>}
      {i === 2 && <g class="k-fade-in"><Bubble x={8} y={14} w={130} h={28} tx={50} ty={56} text="«Chi è la macchina?»" c={K.ink} s={11.5} />
        <Lbl x={300} y={54} s={26} d c={K.R}>?</Lbl><Lbl x={214} y={130} s={26} d c={K.R}>?</Lbl></g>}
    </g>} />
}

// ---------- Il linguaggio privato ----------
const Beetle = ({ x, y, kind }) => kind === 0
  ? <g transform={`translate(${x} ${y})`}><ellipse cx="0" cy="0" rx="7" ry="9" fill={K.priv} /><path d="M-7 -4 h-5 M-7 2 h-5 M7 -4 h5 M7 2 h5 M0 -9 v-3" stroke={K.priv} stroke-width="1.2" /></g>
  : kind === 1 ? <path transform={`translate(${x} ${y})`} d="M-9 6 L0 -9 L9 6 Z" fill={K.priv} />
    : <Lbl x={x} y={y + 4} s={10} c={K.muted} it>vuota</Lbl>
export function LinguaggioPrivato ({ mode }) {
  const phases = [
    { k: 'Il diario', note: 'Scrivo «S» ogni volta che provo una certa sensazione. Ma la volta dopo, come controllo di usare «S» nel modo giusto? Qualunque cosa mi sembri giusta sarà giusta: quindi non c\'è una regola.' },
    { k: 'Lo scarabeo', note: 'Ognuno ha una scatola con uno «scarabeo» che solo lui vede. Dentro potrebbe esserci qualcosa di diverso per ciascuno, o niente: la parola «scarabeo» funziona lo stesso. Il contenuto privato non conta per il significato.' },
    { k: 'Uso pubblico', note: 'Le parole per ciò che sentiamo prendono senso dentro attività condivise, legate a segni visibili e a regole che gli altri possono controllare e correggere.' }
  ]
  return <Stages mode={mode} phases={phases} h={180} ms={3200} label="Gli argomenti di Wittgenstein contro il linguaggio privato"
    caption="Due esempi delle «Ricerche filosofiche» (§258 e §293), semplificati. Viola tratteggiato = ciò che è privato."
    draw={(i) => <g key={i} class="k-fade-in">
      {i === 0 && <g>
        <rect x={20} y={24} width={168} height={120} rx="3" fill={K.paper} stroke={K.ink} stroke-width="1.4" />
        {Array.from({ length: 21 }, (_, j) => {
          const x = 26 + (j % 7) * 23, y = 32 + Math.floor(j / 7) * 36
          return <g key={j}><rect x={x} y={y} width={21} height={32} fill="none" stroke={K.line} />{[2, 6, 11, 15, 19].includes(j) && <Lbl x={x + 10.5} y={y + 22} s={14} d c={K.priv}>S</Lbl>}</g>
        })}
        <Person x={270} y={88} s={0.9} flip />
        <Bubble x={196} y={14} w={132} h={26} tx={266} ty={54} text="«è la stessa di prima?»" c={K.priv} dash="4 3" s={10.5} />
        <Lbl x={104} y={164} s={11} it c={K.R}>nessun controllo esterno: nessuna regola</Lbl>
      </g>}
      {i === 1 && <g>
        {[0, 1, 2].map(j => {
          const x = 60 + j * 108
          return <g key={j}>
            <Person x={x} y={108} s={0.7} />
            <rect x={x - 18} y={130} width={36} height={22} fill={K.fill} stroke={K.ink} stroke-width="1.3" />
            <circle cx={x} cy={54} r="16" fill="none" stroke={K.priv} stroke-width="1.2" stroke-dasharray="3 3" />
            <Beetle x={x} y={54} kind={j} />
            <Lbl x={x} y={168} s={11} c={K.R} it>«scarabeo»</Lbl>
          </g>
        })}
        <Lbl x={168} y={20} s={10.5} it>ciò che ognuno vede nella propria scatola</Lbl>
      </g>}
      {i === 2 && <g>
        <Person x={70} y={92} s={0.95} mouth />
        <Bubble x={10} y={14} w={110} h={26} tx={70} ty={54} text="«Mi fa male»" c={K.R} s={12} />
        <Person x={266} y={92} s={0.95} flip mouth />
        <Bubble x={200} y={14} w={126} h={26} tx={262} ty={54} text="«Dove? Qui?»" c={K.R} s={12} />
        <Arrow x1={110} y1={92} x2={226} y2={92} c={K.R} anim /><Arrow x1={226} y1={106} x2={110} y2={106} c={K.R} anim />
        <Lbl x={168} y={158} s={11} c={K.plus} b>un gioco con regole condivise</Lbl>
        <Lbl x={168} y={173} s={10.5} it>gli altri possono capire, chiedere e correggere</Lbl>
      </g>}
    </g>} />
}
