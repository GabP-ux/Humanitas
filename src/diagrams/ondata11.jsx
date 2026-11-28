// Schemi dell'ondata 11: imparare e pensare bene. Fasi quante ne servono.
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

// ---------- Ripetizione distanziata (2) ----------
export function RipetizioneDistanziata ({ mode }) {
  const phases = [
    { k: 'I ripassi', note: 'Ogni ripasso fatto quando si sta per dimenticare riporta su il ricordo, che poi cala più lentamente. Gli intervalli possono allungarsi. Curve indicative.' },
    { k: 'Concentrato o no', note: 'Stesso tempo totale: tutto insieme dà un buon risultato subito ma si dimentica presto; distribuito dura molto di più. Barre indicative.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Ripassare a intervalli"
    caption="Andamenti tipici, non dati di un singolo esperimento."
    draw={(i) => {
      if (i === 0) {
        const X = [40, 90, 160, 250], seg = (x0, x1, k) => `M${x0} 40 C${x0 + 10} ${40 + 60 / k} ${x0 + 20} ${60 + 40 / k} ${x1} ${60 + 40 / k}`
        return <g>
          <path d="M30 30 V150 H316" stroke={K.ink} fill="none" />
          <Lbl x={36} y={22} s={9.5} a="start">ricordo</Lbl>
          {X.map((x, j) => <g key={x}>
            <path d={seg(x, X[j + 1] || 312, j + 1)} fill="none" stroke={K.S} stroke-width="2" />
            {j > 0 && <path d={`M${x} ${60 + 40 / j} V40`} stroke={K.plus} stroke-width="2" />}
            {j > 0 && <circle cx={x} cy={40} r={4} fill={K.plus} />}
          </g>)}
          <Lbl x={165} y={170} s={10.5}>tempo → (ripassi sempre più distanziati)</Lbl>
        </g>
      }
      return <g>
        <path d="M30 140 H306" stroke={K.ink} />
        <Lbl x={100} y={24} s={10.5} b c={K.ink}>subito dopo</Lbl>
        <Bar x={44} base={140} h={92} w={40} c={K.R} label="insieme" />
        <Bar x={112} base={140} h={84} w={40} c={K.plus} label="distribuito" />
        <Lbl x={236} y={24} s={10.5} b c={K.ink}>un mese dopo</Lbl>
        <Bar x={184} base={140} h={30} w={40} c={K.R} label="insieme" />
        <Bar x={252} base={140} h={70} w={40} c={K.plus} label="distribuito" />
      </g>
    }} />
}

// ---------- Effetto test (2) ----------
export function EffettoTest ({ mode }) {
  const phases = [
    { k: 'Due metodi', note: 'Stesso testo, stesso tempo: rileggerlo più volte, oppure leggerlo una volta e poi provare a scrivere ciò che si ricorda.' },
    { k: 'Il risultato', note: 'Subito dopo ricorda un po\' di più chi ha riletto; una settimana dopo il risultato si ribalta e vince chi si era messo alla prova (Roediger e Karpicke, 2006). Barre indicative.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="L'effetto test"
    caption="Schema semplificato dell'esperimento di Roediger e Karpicke (2006)."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <rect x={40} y={40} width={80} height={100} fill={K.paper} stroke={K.ink} />
          {[0, 1, 2, 3, 4].map(k => <path key={k} d={`M50 ${58 + k * 14} h60`} stroke={K.muted} />)}
          <Lbl x={80} y={160} s={10.5} c={K.S}>rileggere ×4</Lbl>
          <path d="M168 30 V170" stroke={K.line} stroke-dasharray="3 4" />
          <rect x={216} y={40} width={80} height={100} fill={K.paper} stroke={K.ink} />
          <Lbl x={256} y={92} s={22} c={K.plus}>?</Lbl>
          <Lbl x={256} y={160} s={10.5} c={K.plus}>leggere 1 + provare ×3</Lbl>
        </g>
      }
      return <g>
        <path d="M30 140 H306" stroke={K.ink} />
        <Lbl x={100} y={24} s={10.5} b c={K.ink}>dopo 5 minuti</Lbl>
        <Bar x={50} base={140} h={86} w={40} c={K.S} label="rileggere" />
        <Bar x={110} base={140} h={74} w={40} c={K.plus} label="provare" />
        <Lbl x={236} y={24} s={10.5} b c={K.ink}>dopo una settimana</Lbl>
        <Bar x={186} base={140} h={42} w={40} c={K.S} label="rileggere" />
        <Bar x={246} base={140} h={64} w={40} c={K.plus} label="provare" />
      </g>
    }} />
}

// ---------- Bias di conferma (2) ----------
export function BiasConferma ({ mode }) {
  const phases = [
    { k: 'Confermare', note: 'Ipotesi: «pari che crescono di 2». Si provano 8-10-12, 20-22-24: sempre «sì». L\'ipotesi sembra giusta, ma non è mai stata messa alla prova.' },
    { k: 'Mettere alla prova', note: 'Si prova 1-2-3, che l\'ipotesi escluderebbe: la risposta è «sì». L\'ipotesi era sbagliata: la regola è «tre numeri crescenti».' }
  ]
  const Seq = ({ y, t, ok, test }) => <g>
    <rect x={60} y={y - 16} width={110} height={26} rx={4} fill={K.paper} stroke={test ? K.R : K.ink} stroke-width={test ? 2 : 1} />
    <Lbl x={115} y={y + 2} s={12} b c={K.ink}>{t}</Lbl>
    <Lbl x={196} y={y + 2} s={12} b c={ok ? K.plus : K.R}>{ok ? 'sì ✓' : 'no'}</Lbl>
  </g>
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Il compito 2-4-6 di Wason"
    caption="Il compito 2-4-6 di Peter Wason (1960)."
    draw={(i) => <g>
      <Lbl x={168} y={22} s={11} it>regola segreta? esempio: 2-4-6</Lbl>
      <Seq y={52} t="8-10-12" ok />
      <Seq y={86} t="20-22-24" ok />
      {i === 1 && <Seq y={120} t="1-2-3" ok test />}
      <Lbl x={290} y={70} s={10.5} c={K.priv}>{i === 0 ? '«è giusta!»' : '«era sbagliata!»'}</Lbl>
      <Lbl x={168} y={170} s={10.5} it c={i ? K.R : K.ink2}>{i ? 'la prova utile è quella che può smentire' : 'solo conferme: nessuna prova vera'}</Lbl>
    </g>} />
}

// ---------- Prospect theory (2) ----------
export function ProspectTheory ({ mode }) {
  const phases = [
    { k: 'Le perdite', note: 'Rispetto al punto di riferimento, la curva delle perdite scende più ripida di quanto salga quella dei guadagni: perdere 100 pesa circa come guadagnarne 200.' },
    { k: 'La cornice', note: 'Epidemia, 600 persone. «200 salvati sicuri»: il 72% sceglie la certezza. «400 morti sicuri»: il 78% sceglie il rischio. Stessa situazione, scelte opposte (Tversky e Kahneman, 1981).' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="La teoria del prospetto"
    caption="Curva del valore schematica; percentuali dello studio del 1981."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <path d="M20 96 H316 M168 14 V178" stroke={K.ink} />
          <path d="M168 96 C200 70 240 58 310 50" fill="none" stroke={K.plus} stroke-width="2.4" />
          <path d="M168 96 C150 130 120 156 30 170" fill="none" stroke={K.R} stroke-width="2.4" />
          <Lbl x={300} y={110} s={10} a="end">guadagni →</Lbl><Lbl x={34} y={88} s={10} a="start">← perdite</Lbl>
          <Lbl x={270} y={40} s={10.5} c={K.plus}>piacere</Lbl>
          <Lbl x={80} y={150} s={10.5} c={K.R}>dolore, più forte</Lbl>
          <Lbl x={176} y={22} s={10} a="start">valore percepito</Lbl>
        </g>
      }
      return <g>
        <Box x={10} y={24} w={150} h={56} label="«200 salvati»" sub="sicuro" c={K.plus} s={11} />
        <Box x={176} y={24} w={150} h={56} label="«400 morti»" sub="sicuro" c={K.R} s={11} />
        <path d="M24 140 H150 M190 140 H316" stroke={K.ink} />
        <Bar x={40} base={140} h={72 * 0.5} w={40} c={K.plus} val="72%" label="certezza" />
        <Bar x={96} base={140} h={28 * 0.5} w={40} c={K.muted} val="28%" label="rischio" />
        <Bar x={206} base={140} h={22 * 0.5} w={40} c={K.muted} val="22%" label="certezza" />
        <Bar x={262} base={140} h={78 * 0.5} w={40} c={K.R} val="78%" label="rischio" />
      </g>
    }} />
}

// ---------- Nudge (2) ----------
export function Nudge ({ mode }) {
  const phases = [
    { k: 'Disposizione', note: 'Ciò che è all\'altezza degli occhi, vicino e facile viene scelto di più: chi dispone le opzioni orienta le scelte, che lo voglia o no.' },
    { k: 'Predefinito', note: 'Donazione degli organi: dove bisogna iscriversi i consensi sono pochi; dove tutti sono donatori salvo rinuncia, molto più alti. Barre indicative.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Le spinte gentili"
    caption="Schema semplificato; molti nudge hanno effetti piccoli, le opzioni predefinite tra i più solidi."
    draw={(i) => {
      if (i === 0) {
        return <g>
          {[40, 86, 132].map(y => <path key={y} d={`M60 ${y} H276`} stroke={K.ink} stroke-width="2" />)}
          {[0, 1, 2, 3, 4].map(k => <circle key={k} cx={90 + k * 36} cy={74} r={10} fill={K.plus} opacity=".8" />)}
          {[0, 1, 2, 3].map(k => <rect key={k} x={84 + k * 44} y={110} width={26} height={20} fill={K.minus} opacity=".6" />)}
          <Fig1 x={300} y={96} s={1.4} />
          <Arrow x1={286} y1={78} x2={260} y2={74} c={K.plus} anim />
          <Lbl x={168} y={60} s={10} c={K.plus}>frutta all'altezza degli occhi</Lbl>
          <Lbl x={168} y={160} s={10.5} it>nessun divieto, scelte diverse</Lbl>
        </g>
      }
      return <g>
        <path d="M40 140 H296" stroke={K.ink} />
        <Bar x={80} base={140} h={24} w={64} c={K.muted} label="«iscriviti»" />
        <Bar x={196} base={140} h={92} w={64} c={K.plus} label="«salvo rinuncia»" />
        <Lbl x={168} y={24} s={10.5} b c={K.ink}>consensi alla donazione</Lbl>
        <Lbl x={168} y={176} s={10} it>conta ciò che succede se non fai nulla</Lbl>
      </g>
    }} />
}

// ---------- Categorie e prototipi (3) ----------
export function CategoriePrototipi ({ mode }) {
  const phases = [
    { k: 'Il centro', note: 'Il pettirosso è vicino al prototipo di «uccello»: lo riconosciamo più in fretta del pinguino o dello struzzo.' },
    { k: 'I confini', note: 'Il pomodoro è frutta o verdura? Ai confini le categorie sono sfumate e le persone non sono d\'accordo.' },
    { k: 'I colori', note: 'Tra i Dani, con due soli termini di base per i colori, i colori «focali» si ricordavano meglio degli altri.' }
  ]
  const Bird = ({ x, y, c, l, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx="0" cy="0" rx="12" ry="8" fill={c} opacity=".8" /><circle cx="10" cy="-7" r="5" fill={c} /><path d="M15 -7 l5 2 l-5 2" fill={K.minus} /><Lbl x={0} y={22} s={10}>{l}</Lbl></g>
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="Categorie e prototipi"
    caption="Schema semplificato delle ricerche di Eleanor Rosch."
    draw={(i) => {
      if (i === 0) {
        return <g>
          {[30, 58, 84].map(r => <ellipse key={r} cx={168} cy={92} rx={r * 1.8} ry={r} fill="none" stroke={K.muted} stroke-dasharray="3 4" />)}
          <Bird x={162} y={88} c={K.R} l="pettirosso" />
          <Bird x={240} y={70} c={K.S} l="passero" s={0.9} />
          <Bird x={70} y={120} c={K.ink} l="pinguino" s={0.9} />
          <Bird x={290} y={140} c={K.minus} l="struzzo" s={0.9} />
          <Lbl x={168} y={20} s={10.5} b c={K.ink}>«uccello»</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <circle cx={110} cy={96} r={64} fill={K.R} opacity=".1" stroke={K.R} />
          <circle cx={226} cy={96} r={64} fill={K.plus} opacity=".1" stroke={K.plus} />
          <Lbl x={80} y={60} s={11} b c={K.R}>frutta</Lbl><Lbl x={256} y={60} s={11} b c={K.plus}>verdura</Lbl>
          <circle cx={70} cy={100} r={10} fill={K.R} opacity=".7" /><Lbl x={70} y={126} s={9.5}>mela</Lbl>
          <rect x={250} y={92} width={30} height={10} rx={5} fill={K.plus} opacity=".7" /><Lbl x={265} y={126} s={9.5}>carota</Lbl>
          <circle cx={168} cy={98} r={12} fill={K.R} /><path d="M162 86 l6 4 l6 -4" stroke={K.plus} fill="none" stroke-width="2" />
          <Lbl x={168} y={128} s={10} b>pomodoro?</Lbl>
        </g>
      }
      const C = ['#C23B22', '#D98A3A', '#C9B23A', '#4E8A3E', '#3A6FB0', '#7A4E9A']
      return <g>
        {C.map((c, j) => <g key={c}><rect x={30 + j * 48} y={60} width={40} height={40} fill={c} opacity={j % 2 ? 0.55 : 1} stroke={j % 2 ? 'none' : K.ink} stroke-width="1.5" /></g>)}
        <Lbl x={168} y={40} s={10.5} it>colori focali (bordati) e colori intermedi</Lbl>
        <Lbl x={168} y={130} s={10.5}>i focali si ricordano meglio,</Lbl>
        <Lbl x={168} y={146} s={10.5}>anche con poche parole per i colori</Lbl>
      </g>
    }} />
}

// ---------- Problem solving (3) ----------
export function ProblemSolving ({ mode }) {
  const phases = [
    { k: 'Il problema', note: 'Una candela, una scatola piena di puntine, dei fiammiferi: fissare la candela al muro senza far colare la cera sul tavolo.' },
    { k: 'Il blocco', note: 'La scatola sembra solo un contenitore: è la fissità funzionale. Se le puntine sono presentate fuori dalla scatola, la soluzione arriva molto più spesso.' },
    { k: 'La soluzione', note: 'Svuotare la scatola, fissarla al muro con una puntina e usarla come mensola per la candela.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="Il problema della candela di Duncker"
    caption="Il problema della candela di Karl Duncker (1945)."
    draw={(i) => {
      const wall = <g><rect x={220} y={14} width={100} height={150} fill={K.fill} stroke={K.ink} /><Lbl x={270} y={180} s={10}>muro</Lbl></g>
      if (i < 2) {
        return <g>
          {wall}
          <path d="M20 150 H200" stroke={K.ink} />
          <rect x={40} y={118} width={46} height={32} fill={K.minus} opacity=".7" stroke={K.ink} />
          {i === 0 && [0, 1, 2, 3].map(k => <circle key={k} cx={50 + k * 9} cy={128} r={2.4} fill={K.ink} />)}
          {i === 1 && [0, 1, 2, 3].map(k => <circle key={k} cx={50 + k * 9} cy={166} r={2.4} fill={K.ink} />)}
          <rect x={110} y={110} width={10} height={40} fill={K.paper} stroke={K.ink} /><path d="M115 110 q-3 -6 0 -10 q3 4 0 10" fill={K.gold} />
          <path d="M144 146 l34 -10" stroke={K.minus} stroke-width="2" />
          <Lbl x={63} y={110} s={10}>scatola</Lbl>
          {i === 1 && <Lbl x={110} y={180} s={10} c={K.plus} it>puntine fuori dalla scatola: più soluzioni</Lbl>}
        </g>
      }
      return <g>
        {wall}
        <rect x={236} y={86} width={52} height={14} fill={K.minus} opacity=".7" stroke={K.ink} />
        <circle cx={262} cy={92} r={2.6} fill={K.ink} />
        <rect x={256} y={56} width={10} height={30} fill={K.paper} stroke={K.ink} /><path d="M261 56 q-3 -6 0 -10 q3 4 0 10" fill={K.gold} class="k-flicker" />
        <Lbl x={110} y={80} s={11} c={K.plus} b>la scatola</Lbl><Lbl x={110} y={98} s={11} c={K.plus} b>diventa mensola</Lbl>
        <Arrow x1={160} y1={92} x2={230} y2={92} c={K.plus} />
      </g>
    }} />
}

// ---------- Creatività (2) ----------
export function Creativita ({ mode }) {
  const phases = [
    { k: 'Divergere', note: 'Pensiero divergente: un mattone può diventare fermaporta, gradino, peso, martello, vaso… Contano quantità, varietà e originalità delle idee.' },
    { k: 'Le fasi', note: 'Wallas (1926): preparazione, incubazione (il problema messo da parte), illuminazione, verifica.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="La creatività"
    caption="Schema semplificato di due idee classiche sulla creatività."
    draw={(i) => {
      if (i === 0) {
        const U = ['fermaporta', 'gradino', 'peso', 'martello', 'vaso', 'arte']
        return <g>
          <rect x={146} y={84} width={44} height={22} fill={K.R} opacity=".7" stroke={K.ink} />
          {U.map((u, j) => { const a = j / U.length * 2 * Math.PI - Math.PI / 2, x = 168 + 120 * Math.cos(a), y = 95 + 66 * Math.sin(a)
            return <g key={u}><Arrow x1={168 + 30 * Math.cos(a)} y1={95 + 18 * Math.sin(a)} x2={168 + 92 * Math.cos(a)} y2={95 + 50 * Math.sin(a)} c={K.priv} w={1.2} /><Lbl x={x} y={y + 4} s={10.5} c={K.priv}>{u}</Lbl></g> })}
        </g>
      }
      return <g>
        {['preparazione', 'incubazione', 'illuminazione', 'verifica'].map((l, j) => <g key={l}>
          <Box x={4 + j * 83} y={70} w={76} h={36} label={l} c={[K.S, K.muted, K.gold, K.plus][j]} s={9.5} />
          {j < 3 && <Arrow x1={80 + j * 83} y1={88} x2={86 + j * 83} y2={88} w={1.2} head={5} />}
        </g>)}
        <Lbl x={125} y={130} s={10} it c={K.muted}>il problema «riposa»</Lbl>
        <Lbl x={207} y={56} s={14} c={K.gold}>!</Lbl>
      </g>
    }} />
}

// ---------- Metacognizione (2) ----------
export function Metacognizione ({ mode }) {
  const phases = [
    { k: 'Monitorare', note: 'Dopo aver riletto, il testo sembra familiare e ci sentiamo pronti; un piccolo test mostra che cosa sappiamo davvero.' },
    { k: 'Dunning-Kruger', note: 'Nello studio del 1999 chi aveva i punteggi più bassi si stimava sopra la media; i migliori si sottovalutavano un po\'. Una parte dell\'effetto ha però spiegazioni statistiche.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="La metacognizione"
    caption="Schema semplificato; il grafico mostra l'andamento dello studio del 1999, non valori esatti."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Person x={84} y={160} s={1.1} />
          <Bubble x={20} y={16} w={130} h={28} tx={90} ty={92} text="«lo so già!»" c={K.priv} s={11} />
          <Arrow x1={150} y1={110} x2={196} y2={110} anim />
          <rect x={206} y={60} width={100} height={90} fill={K.paper} stroke={K.ink} />
          {[0, 1, 2].map(k => <g key={k}><Lbl x={220} y={84 + k * 24} s={11} a="start">{k + 1}.</Lbl><Lbl x={290} y={84 + k * 24} s={12} b c={k === 1 ? K.plus : K.R}>{k === 1 ? '✓' : '✗'}</Lbl></g>)}
          <Lbl x={256} y={168} s={10.5} it>il test mostra il vero</Lbl>
        </g>
      }
      const X = (q) => 60 + q * 80
      return <g>
        <path d="M40 20 V150 H320" stroke={K.ink} fill="none" />
        <Lbl x={46} y={16} s={9.5} a="start">percentile</Lbl>
        <path d={`M${X(0)} 138 L${X(1)} 104 L${X(2)} 70 L${X(3)} 32`} fill="none" stroke={K.S} stroke-width="2" />
        <path d={`M${X(0)} 84 L${X(1)} 78 L${X(2)} 70 L${X(3)} 58`} fill="none" stroke={K.R} stroke-width="2" stroke-dasharray="5 3" />
        <Lbl x={X(3)} y={24} s={10} c={K.S}>reale</Lbl><Lbl x={X(0) + 6} y={76} s={10} c={K.R} a="start">stimato</Lbl>
        {['più bassi', '2°', '3°', 'più alti'].map((l, j) => <Lbl key={l} x={X(j)} y={166} s={9.5}>{l}</Lbl>)}
      </g>
    }} />
}
