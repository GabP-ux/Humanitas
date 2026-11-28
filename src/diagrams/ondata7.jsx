// Schemi dell'ondata 7: nascita della psicologia, attenzione, Hebb, coscienza, infanzia nelle culture,
// Maslow, stress, errore di attribuzione, contratto sociale, dilemma del carrello.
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

// ---------- Nasce la psicologia ----------
export function NascitaPsicologia ({ mode }) {
  const phases = [
    { k: 'Laboratorio', note: 'Lipsia, 1879: Wundt apre il primo laboratorio di psicologia sperimentale. Le domande sulla mente passano dalla riflessione filosofica agli esperimenti.' },
    { k: 'Reazione', note: 'Si misura il tempo tra uno stimolo (una luce, un suono) e la risposta. Una scelta più complessa richiede più tempo: la differenza rivela lavoro mentale.' },
    { k: 'Introspezione', note: 'Osservatori addestrati descrivono le proprie sensazioni. Ma nessuno può controllare da fuori ciò che riferiscono: è il punto debole del metodo.' },
    { k: 'L\'oblio', note: 'Ebbinghaus (1885) impara liste di sillabe senza senso e misura quanto ricorda: si dimentica molto nelle prime ore, poi sempre più lentamente.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="La nascita della psicologia sperimentale"
    caption="Schema semplificato. Nell'ultima fase la curva mostra solo l'andamento, non valori esatti."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Fig1 x={60} y={110} s={1.3} />
          <rect x={44} y={122} width={34} height={8} fill={K.S} opacity=".7" />
          <Lbl x={60} y={152} s={10.5}>riflettere</Lbl>
          <Arrow x1={96} y1={100} x2={150} y2={100} anim />
          <Lbl x={123} y={88} s={10} it>1879</Lbl>
          <rect x={166} y={56} width={156} height={80} fill={K.fill} stroke={K.ink} />
          <path d="M196 120 L210 74 L224 120 Z" fill={K.paper} stroke={K.ink} />
          <path d="M210 112 L218 82" stroke={K.R} stroke-width="1.6" class="k-swing" style={{ transformOrigin: '210px 112px' }} />
          <Fig1 x={270} y={120} s={1} c={K.S} />
          <Lbl x={244} y={152} s={10.5}>misurare</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <circle cx={60} cy={80} r={14} fill={K.gold} class="k-pulse" />
          <Lbl x={60} y={112} s={10.5}>luce</Lbl>
          <Arrow x1={80} y1={80} x2={240} y2={80} anim />
          <rect x={250} y={70} width={50} height={20} rx={4} fill={K.R} opacity=".8" />
          <Lbl x={275} y={112} s={10.5}>tasto</Lbl>
          <path d="M80 140 H240" stroke={K.ink} />
          <path d="M80 134 V146 M240 134 V146" stroke={K.ink} />
          <Lbl x={160} y={164} s={10.5}>tempo di reazione: frazioni di secondo</Lbl>
        </g>
      }
      if (i === 2) {
        return <g>
          <Person x={110} y={140} s={1.1} />
          <Bubble x={20} y={24} w={170} tx={110} ty={84} text="«sento un suono acuto…»" c={K.priv} s={11} />
          <Fig1 x={260} y={140} s={1.1} c={K.S} />
          <Lbl x={260} y={100} s={22} b c={K.R}>?</Lbl>
          <Lbl x={260} y={170} s={10.5}>verificabile?</Lbl>
        </g>
      }
      return <g>
        <path d="M40 30 V150 H310" stroke={K.ink} fill="none" />
        <path d="M42 36 C60 100 80 112 120 120 S220 130 306 134" fill="none" stroke={K.R} stroke-width="2.2" class="k-draw" style={{ '--len': 400 }} />
        <Lbl x={30} y={40} s={10} a="end">tanto</Lbl>
        <Lbl x={30} y={146} s={10} a="end">poco</Lbl>
        <Lbl x={175} y={170} s={10.5}>tempo (ore → giorni)</Lbl>
        <Lbl x={220} y={110} s={10.5} it c={K.R}>quanto si ricorda</Lbl>
      </g>
    }} />
}

// ---------- Attenzione ----------
export function Attenzione ({ mode }) {
  const phases = [
    { k: 'Cocktail', note: 'In una festa rumorosa seguiamo una sola conversazione. Cherry (1953): con due messaggi diversi nelle due orecchie, di quello ignorato non resta quasi nulla.' },
    { k: 'Il tuo nome', note: 'Se nel messaggio ignorato compare il nostro nome, spesso lo notiamo: il filtro lascia passare ciò che conta per noi.' },
    { k: 'Il gorilla', note: 'Simons e Chabris (1999): contando i passaggi della squadra in bianco, circa metà delle persone non vede la persona vestita da gorilla che attraversa la scena.' },
    { k: 'Risorse', note: 'L\'attenzione è limitata: due compiti impegnativi insieme si dividono le risorse e vengono svolti entrambi peggio.' }
  ]
  const Head = () => <g><Person x={168} y={150} s={1.2} /></g>
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="L'attenzione"
    caption="Schema semplificato: i filtri dell'attenzione non sono un solo «cancello» nel cervello."
    draw={(i) => {
      if (i < 2) {
        return <g>
          <Head />
          <Box x={6} y={30} w={110} h={38} label="conversazione" sub="seguita" c={K.S} s={11} />
          <Arrow x1={116} y1={58} x2={146} y2={94} c={K.S} w={2} anim />
          <Box x={220} y={30} w={110} h={38} label={i === 0 ? 'altre voci' : '«…Gabriele…»'} sub={i === 0 ? 'ignorate' : 'il tuo nome'} c={i === 0 ? K.muted : K.R} s={11} />
          <Arrow x1={220} y1={58} x2={190} y2={94} c={i === 0 ? K.muted : K.R} w={i === 0 ? 1 : 2} dash={i === 0} anim={i === 1} />
          {i === 0 && <Lbl x={260} y={100} s={18} c={K.muted}>✗</Lbl>}
        </g>
      }
      if (i === 2) {
        return <g>
          {[[50, 80], [120, 130], [200, 70], [280, 120]].map(([x, y], j) => <Fig1 key={j} x={x} y={y} s={1} c={K.ink} fill={K.paper} />)}
          <path d="M56 70 Q90 50 114 118 M126 118 Q160 40 194 60 M206 60 Q250 40 274 108" fill="none" stroke={K.S} stroke-width="1.4" stroke-dasharray="3 3" />
          <g opacity=".35"><circle cx={168} cy={104} r={10} fill={K.ink} /><path d="M152 150 C150 118 158 114 168 114 C178 114 186 118 184 150 Z" fill={K.ink} /></g>
          <Lbl x={168} y={176} s={10.5} it>circa metà non lo vede</Lbl>
          <Lbl x={290} y={30} s={10.5} c={K.S}>passaggi: 15</Lbl>
        </g>
      }
      return <g>
        <Lbl x={90} y={36} s={11} b c={K.ink}>un compito</Lbl>
        <rect x={50} y={50} width={80} height={90} fill={K.plus} opacity=".75" />
        <Lbl x={90} y={160} s={10.5}>tutte le risorse</Lbl>
        <Lbl x={246} y={36} s={11} b c={K.ink}>due compiti</Lbl>
        <rect x={206} y={50} width={38} height={90} fill={K.S} opacity=".75" />
        <rect x={248} y={50} width={38} height={90} fill={K.R} opacity=".75" />
        <Lbl x={246} y={160} s={10.5}>metà a testa, o meno</Lbl>
      </g>
    }} />
}

// ---------- Hebb ----------
export function Hebb ({ mode }) {
  const phases = [
    { k: 'Debole', note: 'Due neuroni collegati da una sinapsi: all\'inizio il segnale dall\'uno all\'altro passa a fatica.' },
    { k: 'Insieme', note: 'Si attivano spesso insieme (vedi un viso e senti un nome): la sinapsi si rafforza.' },
    { k: 'Associazione', note: 'Ora basta che si attivi il primo perché risponda anche il secondo: il viso richiama il nome.' },
    { k: 'Le prove', note: 'Bliss e Lømo (1973): dopo stimolazioni ripetute la stessa sinapsi risponde più forte per ore o giorni. È il potenziamento a lungo termine.' }
  ]
  const Neuron = ({ x, y, on, c }) => <g>
    <circle cx={x} cy={y} r={22} fill={on ? c : K.paper} opacity={on ? 0.85 : 1} stroke={c} stroke-width="1.6" class={on ? 'k-pulse' : ''} />
    {[-1, 0, 1].map(k => <path key={k} d={`M${x - 20} ${y + k * 10} l-18 ${k * 10}`} stroke={c} stroke-width="1.2" />)}
  </g>
  return <Stages mode={mode} phases={phases} h={186} ms={2800} label="La regola di Hebb"
    caption="Schema semplificato: in realtà ogni neurone ha migliaia di sinapsi."
    draw={(i) => {
      const w = [1, 4, 4, 4][i]
      if (i < 3) {
        return <g>
          <Neuron x={90} y={90} on={i === 1 || i === 2} c={K.S} />
          <path d={`M112 90 H218`} stroke={K.ink} stroke-width={w} class="k-ease" />
          <Neuron x={246} y={90} on={i === 1 || i === 2} c={K.R} />
          <Lbl x={90} y={138} s={10.5}>{i === 0 ? 'neurone A' : 'vedo un viso'}</Lbl>
          <Lbl x={246} y={138} s={10.5}>{i === 0 ? 'neurone B' : 'il suo nome'}</Lbl>
          {i === 2 && <Arrow x1={130} y1={74} x2={210} y2={74} c={K.plus} anim />}
          <Lbl x={168} y={168} s={10.5} it>{['connessione debole', 'insieme, tante volte → si rafforza', 'A richiama B'][i]}</Lbl>
        </g>
      }
      return <g>
        <path d="M40 150 H296" stroke={K.ink} />
        <Bar x={90} base={150} h={44} w={50} c={K.muted} label="prima" />
        <Bar x={196} base={150} h={96} w={50} c={K.plus} label="dopo" />
        <Lbl x={168} y={36} s={11} b c={K.ink}>risposta della sinapsi</Lbl>
        <Lbl x={168} y={182} s={10} it>altezze indicative</Lbl>
      </g>
    }} />
}

// ---------- Coscienza ----------
export function Coscienza ({ mode }) {
  const phases = [
    { k: 'Pipistrello', note: 'Il pipistrello emette suoni e ascolta l\'eco per orientarsi. Possiamo misurare tutto, ma non sapere che effetto fa «vedere» con l\'eco (Nagel, 1974).' },
    { k: 'Qualia', note: 'Il rosso di una fragola, il gusto del caffè: le qualità dell\'esperienza in prima persona, difficili da spiegare a parole.' },
    { k: 'Mary', note: 'Mary sa tutto della visione dei colori ma vive in una stanza in bianco e nero. Quando esce e vede il rosso, impara qualcosa di nuovo? (Jackson, 1982)' },
    { k: 'Il problema', note: 'Spiegare come il cervello elabora informazioni è un problema «facile», cioè affrontabile; spiegare perché c\'è anche un\'esperienza vissuta è il problema difficile (Chalmers, 1995).' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3200} label="Il problema della coscienza"
    caption="Schema degli esperimenti mentali di Nagel, Jackson e Chalmers."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <path d="M60 90 l-24 -14 l8 14 l-8 14 z M60 90 l24 -14 l-8 14 l8 14 z" fill={K.ink} />
          <circle cx={60} cy={90} r={7} fill={K.ink} />
          {[0, 1, 2].map(k => <path key={k} d={`M${90 + k * 22} 66 q14 24 0 48`} fill="none" stroke={K.priv} stroke-width="1.6" class="k-pulse" style={{ animationDelay: k * 0.25 + 's' }} />)}
          <rect x={250} y={50} width={14} height={80} fill={K.minus} opacity=".7" />
          {[0, 1].map(k => <path key={k} d={`M${232 - k * 22} 74 q-12 16 0 32`} fill="none" stroke={K.S} stroke-width="1.4" stroke-dasharray="3 3" />)}
          <Lbl x={168} y={158} s={10.5}>suono → eco → orientamento</Lbl>
          <Lbl x={168} y={176} s={10.5} it>ma che effetto fa?</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <path d="M80 70 C60 70 56 98 80 120 C104 98 100 70 80 70 Z" fill={K.R} />
          <path d="M74 66 l6 6 l6 -6" stroke={K.plus} stroke-width="2" fill="none" />
          <Lbl x={80} y={146} s={10.5}>il rosso</Lbl>
          <rect x={150} y={82} width={36} height={34} rx={4} fill={K.minus} opacity=".8" /><path d="M186 90 q12 6 0 16" fill="none" stroke={K.minus} stroke-width="3" />
          <Lbl x={170} y={146} s={10.5}>il caffè</Lbl>
          <path d="M260 80 l10 30 M250 110 h30" stroke={K.ink} stroke-width="2" />
          <circle cx={262} cy={86} r={4} fill={K.R} class="k-pulse" />
          <Lbl x={262} y={146} s={10.5}>la puntura</Lbl>
          <Lbl x={168} y={40} s={11} it>l'esperienza in prima persona</Lbl>
        </g>
      }
      if (i === 2) {
        return <g>
          <rect x={20} y={40} width={150} height={110} fill={K.fill} stroke={K.ink} />
          <rect x={34} y={56} width={60} height={40} fill={K.paper} stroke={K.muted} />
          {[0, 1, 2].map(k => <path key={k} d={`M40 ${64 + k * 10} h48`} stroke={K.muted} />)}
          <Fig1 x={130} y={130} s={1.1} fill={K.paper} />
          <Lbl x={95} y={168} s={10.5}>tutto in bianco e nero</Lbl>
          <Arrow x1={176} y1={96} x2={220} y2={96} anim />
          <path d="M268 76 C248 76 244 104 268 126 C292 104 288 76 268 76 Z" fill={K.R} />
          <Lbl x={268} y={150} s={11} b c={K.R}>«oh!»</Lbl>
          <Lbl x={268} y={168} s={10.5}>impara qualcosa?</Lbl>
        </g>
      }
      return <g>
        <Box x={10} y={40} w={140} h={44} label="elaborazione" sub="«facile»: si studia" c={K.S} s={11} />
        <Lbl x={162} y={66} s={16} c={K.plus}>✓</Lbl>
        <Box x={186} y={40} w={140} h={44} label="esperienza vissuta" sub="perché c'è?" c={K.priv} s={11} />
        <Lbl x={256} y={110} s={22} b c={K.R}>?</Lbl>
        <Lbl x={168} y={150} s={10.5} it>il problema difficile della coscienza</Lbl>
      </g>
    }} />
}

// ---------- Crescere in culture diverse ----------
export function InfanziaCulture ({ mode }) {
  const phases = [
    { k: 'Il sonno', note: 'In gran parte del mondo i piccoli dormono con la madre o con la famiglia; la cameretta separata è un\'abitudine diffusa soprattutto in Occidente e relativamente recente.' },
    { k: 'Tante mani', note: 'Nonne, fratelli, zie, padri, vicini: in molte società i bambini hanno molte figure di cura. Hrdy parla di allevamento cooperativo.' },
    { k: 'Stili', note: 'LeVine tra i Gusii del Kenya: neonati tenuti molto in braccio e calmati subito, ma meno conversazione faccia a faccia rispetto alle madri americane. Barre indicative.' },
    { k: 'Compiti', note: 'In molte società i bambini badano presto ai fratelli più piccoli e aiutano nei lavori di casa (studio delle «sei culture», Whiting).' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="Crescere in culture diverse"
    caption="Schema semplificato: dentro ogni società le famiglie variano molto."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <rect x={20} y={100} width={120} height={22} fill={K.fill} stroke={K.ink} />
          <Fig1 x={56} y={98} s={0.9} /><Fig1 x={84} y={100} s={0.55} c={K.R} /><Fig1 x={110} y={98} s={0.9} />
          <Lbl x={80} y={146} s={10.5}>insieme</Lbl>
          <path d="M168 30 V170" stroke={K.line} stroke-dasharray="3 4" />
          <rect x={190} y={100} width={60} height={22} fill={K.fill} stroke={K.ink} /><Fig1 x={220} y={98} s={0.9} />
          <rect x={270} y={92} width={44} height={30} fill="none" stroke={K.ink} /><path d="M270 92 v-6 M314 92 v-6" stroke={K.ink} />
          <Fig1 x={292} y={116} s={0.55} c={K.R} />
          <Lbl x={252} y={146} s={10.5}>stanze separate</Lbl>
        </g>
      }
      if (i === 1) {
        const ring = Array.from({ length: 7 }, (_, j) => j * 2 * Math.PI / 7 - Math.PI / 2)
        return <g>
          <Fig1 x={168} y={100} s={0.8} c={K.R} />
          {ring.map((a, j) => <g key={j}><Fig1 x={168 + 112 * Math.cos(a)} y={100 + 62 * Math.sin(a)} s={0.9} c={[K.S, K.plus, K.minus, K.priv, K.S, K.plus, K.minus][j]} />
            <path d={`M${168 + 26 * Math.cos(a)} ${92 + 16 * Math.sin(a)} L${168 + 90 * Math.cos(a)} ${92 + 50 * Math.sin(a)}`} stroke={K.muted} stroke-dasharray="2 3" /></g>)}
          <Lbl x={168} y={182} s={10} it>molte figure di cura attorno a un bambino</Lbl>
        </g>
      }
      if (i === 2) {
        return <g>
          <Lbl x={92} y={28} s={10.5} b c={K.ink}>tenere in braccio</Lbl>
          <Bar x={50} base={140} h={90} w={34} c={K.plus} label="Gusii" />
          <Bar x={100} base={140} h={50} w={34} c={K.S} label="USA" />
          <Lbl x={246} y={28} s={10.5} b c={K.ink}>parlare al neonato</Lbl>
          <Bar x={204} base={140} h={40} w={34} c={K.plus} label="Gusii" />
          <Bar x={254} base={140} h={90} w={34} c={K.S} label="USA" />
          <Lbl x={168} y={178} s={10} it>scopi diversi, non migliori o peggiori</Lbl>
        </g>
      }
      return <g>
        <Fig1 x={150} y={130} s={1.2} c={K.S} />
        <Fig1 x={166} y={112} s={0.55} c={K.R} />
        <Lbl x={150} y={164} s={10.5}>bambina di 7 anni</Lbl>
        <path d="M230 130 h30 v-18 h-30 z" fill={K.minus} opacity=".7" />
        <Lbl x={246} y={150} s={10}>lavori</Lbl>
        <Lbl x={168} y={40} s={11} it>responsabilità affidate presto</Lbl>
      </g>
    }} />
}

// ---------- Maslow ----------
export function Maslow ({ mode }) {
  const levels = [['fisiologici', K.minus], ['sicurezza', K.S], ['appartenenza', K.plus], ['stima', K.priv], ['autorealizzazione', K.gold]]
  const phases = [
    { k: 'Base', note: 'Prima vengono i bisogni del corpo (cibo, acqua, sonno) e la sicurezza.' },
    { k: 'Gli altri', note: 'Poi l\'appartenenza (affetti, amicizie, gruppo) e la stima (riconoscimento, rispetto di sé).' },
    { k: 'In cima', note: 'L\'autorealizzazione: sviluppare i propri talenti. Per Maslow emerge quando i bisogni precedenti sono abbastanza soddisfatti.' },
    { k: 'I dati', note: 'Tay e Diener (2011), 123 paesi: tutti questi bisogni contano per il benessere, ma non si soddisfano per forza uno dopo l\'altro.' }
  ]
  const lit = [2, 4, 5, 5]
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="La gerarchia dei bisogni di Maslow"
    caption="Maslow descrisse una gerarchia flessibile; la piramide è un disegno nato dopo."
    draw={(i) => {
      if (i < 3) {
        return <g>{levels.map(([l, c], j) => {
          const y = 150 - j * 28, half = 150 - j * 26
          return <g key={l} opacity={j < lit[i] ? 1 : 0.2} class="k-ease">
            <path d={`M${168 - half} ${y} L${168 + half} ${y} L${168 + half - 26} ${y - 26} L${168 - half + 26} ${y - 26} Z`} fill={c} opacity=".35" stroke={c} stroke-width="1.2" />
            <Lbl x={168} y={y - 9} s={j === 4 ? 9.5 : 11} b c={K.ink}>{l}</Lbl>
          </g>
        })}</g>
      }
      return <g>
        {levels.map(([l, c], j) => {
          const x = [70, 170, 270, 110, 230][j], y = [70, 52, 74, 130, 128][j]
          return <g key={l}><circle cx={x} cy={y} r={30} fill={c} opacity=".3" stroke={c} /><Lbl x={x} y={y + 4} s={j === 4 ? 8.5 : 10.5} b c={K.ink}>{l}</Lbl></g>
        })}
        <Lbl x={168} y={180} s={10} it>tutti contano, anche insieme</Lbl>
      </g>
    }} />
}

// ---------- Stress ----------
export function Stress ({ mode }) {
  const phases = [
    { k: 'Allarme', note: 'Davanti a una minaccia: adrenalina, cuore più veloce, respiro più rapido, più sangue ai muscoli. Poco dopo sale anche il cortisolo.' },
    { k: 'Resistenza', note: 'Se la minaccia continua, il corpo resta in allerta sopra il livello normale, adattandosi ma consumando risorse (Selye).' },
    { k: 'Esaurimento', note: 'Se lo stress dura troppo a lungo, le risorse calano: stanchezza, sonno disturbato, più rischio di ammalarsi.' },
    { k: 'Valutazione', note: 'Lazarus e Folkman: lo stress dipende dal confronto tra ciò che la situazione chiede e le risorse che pensiamo di avere.' }
  ]
  const curve = 'M30 110 H70 L80 126 C96 60 120 70 140 74 S220 76 236 80 C260 90 270 130 300 150'
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="Lo stress"
    caption="Curva della «sindrome generale di adattamento» di Selye: solo l'andamento, non valori misurati."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Person x={110} y={150} s={1.3} />
          <path d="M52 70 c-9 -12 -24 0 -12 12 l12 12 l12 -12 c12 -12 -3 -24 -12 -12 z" fill={K.R} class="k-pulse" />
          {['adrenalina', 'cuore ↑', 'respiro ↑', 'muscoli pronti'].map((l, j) => <Lbl key={l} x={190} y={52 + j * 26} s={11} a="start" c={K.R}>{l}</Lbl>)}
          <Arrow x1={150} y1={100} x2={182} y2={86} c={K.R} w={1.4} />
        </g>
      }
      if (i < 3) {
        return <g>
          <path d="M30 30 V160 H312" stroke={K.ink} fill="none" />
          <path d="M30 110 H312" stroke={K.muted} stroke-dasharray="3 4" />
          <Lbl x={34} y={102} s={9.5} a="start">normale</Lbl>
          <path d={curve} fill="none" stroke={K.ink} stroke-width="2" />
          <rect x={i === 1 ? 110 : 236} y={36} width={i === 1 ? 126 : 70} height={124} fill={i === 1 ? K.S : K.R} opacity=".12" />
          <Lbl x={75} y={150} s={10}>allarme</Lbl>
          <Lbl x={172} y={52} s={10} b={i === 1} c={i === 1 ? K.S : K.ink2}>resistenza</Lbl>
          <Lbl x={272} y={52} s={10} b={i === 2} c={i === 2 ? K.R : K.ink2}>esaurimento</Lbl>
          <Lbl x={170} y={178} s={10}>tempo →</Lbl>
        </g>
      }
      return <g>
        <path d="M168 60 V150 M128 150 h80" stroke={K.ink} stroke-width="2" />
        <g transform="rotate(-10 168 60)" class="k-ease">
          <path d="M70 60 H266" stroke={K.ink} stroke-width="2" />
          <rect x={60} y={60} width={70} height={30} fill={K.R} opacity=".7" /><Lbl x={95} y={80} s={10.5} c={K.paper} b>richieste</Lbl>
          <rect x={206} y={60} width={70} height={30} fill={K.plus} opacity=".7" /><Lbl x={241} y={80} s={10.5} c={K.paper} b>risorse</Lbl>
        </g>
        <Lbl x={168} y={178} s={10.5} it>«ce la faccio?»: sfida o minaccia</Lbl>
      </g>
    }} />
}

// ---------- Errore di attribuzione ----------
export function ErroreAttribuzione ({ mode }) {
  const phases = [
    { k: 'Il saggio', note: 'Jones e Harris (1967): si leggono saggi a favore di Castro. Ai lettori si dice che la posizione è stata imposta all\'autore.' },
    { k: 'Il giudizio', note: 'Eppure i lettori pensano che l\'autore sia almeno in parte davvero favorevole a Castro.' },
    { k: 'Riflettore', note: 'La persona è sotto il riflettore, la situazione resta in ombra: spiegare con il carattere è più immediato.' },
    { k: 'Io e gli altri', note: 'Per gli altri: «è fatto così». Per noi stessi: «ero in quella situazione».' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="L'errore fondamentale di attribuzione"
    caption="Schema semplificato dell'esperimento di Jones e Harris (1967)."
    draw={(i) => {
      if (i < 2) {
        return <g>
          <rect x={30} y={30} width={90} height={110} fill={K.paper} stroke={K.ink} />
          {[0, 1, 2, 3, 4].map(k => <path key={k} d={`M40 ${70 + k * 12} h70`} stroke={K.muted} />)}
          <Lbl x={75} y={52} s={11} b c={K.R}>pro Castro</Lbl>
          <rect x={44} y={124} width={62} height={20} rx={3} fill={K.S} opacity=".85" /><Lbl x={75} y={138} s={9.5} c={K.paper} b>imposto</Lbl>
          <Person x={230} y={150} s={1.1} />
          {i === 1 && <Bubble x={160} y={22} w={160} tx={232} ty={82} text="«ma un po' lo pensa»" c={K.R} s={11} />}
          {i === 0 && <Arrow x1={124} y1={90} x2={196} y2={100} anim />}
        </g>
      }
      if (i === 2) {
        return <g>
          <path d="M168 20 L120 150 H216 Z" fill={K.gold} opacity=".25" />
          <Fig1 x={168} y={140} s={1.4} />
          <Lbl x={168} y={170} s={10.5} b c={K.ink}>la persona</Lbl>
          <rect x={20} y={110} width={70} height={40} fill={K.muted} opacity=".2" /><Lbl x={55} y={134} s={10} c={K.muted}>fretta</Lbl>
          <rect x={250} y={110} width={70} height={40} fill={K.muted} opacity=".2" /><Lbl x={285} y={134} s={10} c={K.muted}>pressioni</Lbl>
          <Lbl x={168} y={182} s={9.5} it c={K.muted}>la situazione resta in ombra</Lbl>
        </g>
      }
      return <g>
        <Lbl x={84} y={30} s={11} b c={K.ink}>gli altri</Lbl>
        <Fig1 x={84} y={146} s={1.3} c={K.R} />
        <Bubble x={20} y={52} w={128} tx={84} ty={112} text="«è fatto così»" c={K.R} s={11} />
        <path d="M168 24 V176" stroke={K.line} stroke-dasharray="3 4" />
        <Lbl x={252} y={30} s={11} b c={K.ink}>io</Lbl>
        <Fig1 x={252} y={146} s={1.3} c={K.S} />
        <Bubble x={178} y={52} w={150} tx={252} ty={112} text="«ero di fretta»" c={K.S} s={11} />
      </g>
    }} />
}

// ---------- Contratto sociale ----------
export function ContrattoSociale ({ mode }) {
  const phases = [
    { k: 'Hobbes', note: 'Stato di natura come guerra di tutti contro tutti. Per avere pace, ognuno cede il potere a un sovrano forte, il Leviatano (1651).' },
    { k: 'Locke', note: 'Diritti naturali a vita, libertà e proprietà. Il governo esiste per proteggerli; se li viola, il popolo può ribellarsi (1689).' },
    { k: 'Rousseau', note: 'Il patto è legittimo se ognuno, obbedendo alla volontà generale, obbedisce in fondo a se stesso (1762).' },
    { k: 'Il metodo', note: 'Non un contratto firmato davvero, ma un esperimento mentale per chiedersi quando un potere è giustificato.' }
  ]
  const ring = Array.from({ length: 6 }, (_, j) => j * Math.PI / 3)
  return <Stages mode={mode} phases={phases} h={186} ms={3200} label="Il contratto sociale"
    caption="Schema semplificato di tre teorie molto più ricche."
    draw={(i) => {
      if (i === 0) {
        return <g>
          {ring.map((a, j) => <Fig1 key={j} x={80 + 46 * Math.cos(a)} y={100 + 40 * Math.sin(a)} s={0.8} c={K.R} />)}
          <path d="M60 90 L100 112 M100 88 L60 110" stroke={K.R} stroke-width="1.6" />
          <Lbl x={80} y={164} s={10.5}>tutti contro tutti</Lbl>
          <Arrow x1={140} y1={100} x2={200} y2={100} anim />
          <Fig1 x={256} y={112} s={1.6} c={K.minus} />
          <path d="M244 72 l4 -10 l8 8 l8 -8 l4 10 z" fill={K.gold} />
          <Lbl x={256} y={164} s={10.5}>il sovrano</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <path d="M60 40 h80 v50 c0 30 -40 50 -40 50 c0 0 -40 -20 -40 -50 z" fill={K.S} opacity=".2" stroke={K.S} stroke-width="1.6" />
          {['vita', 'libertà', 'proprietà'].map((l, j) => <Lbl key={l} x={100} y={66 + j * 22} s={11} b c={K.S}>{l}</Lbl>)}
          <Box x={210} y={50} w={110} h={36} label="governo" c={K.minus} s={11} />
          <Arrow x1={208} y1={74} x2={146} y2={80} c={K.plus} />
          <Lbl x={176} y={64} s={9.5} it c={K.plus}>protegge</Lbl>
          <ArrowQ x1={146} y1={120} cx={200} cy={150} x2={262} y2={90} c={K.R} dash />
          <Lbl x={240} y={150} s={10} c={K.R} it>se li viola: ribellione</Lbl>
        </g>
      }
      if (i === 2) {
        return <g>
          <circle cx={168} cy={96} r={30} fill={K.priv} opacity=".2" stroke={K.priv} />
          <Lbl x={168} y={92} s={10} b c={K.priv}>volontà</Lbl><Lbl x={168} y={106} s={10} b c={K.priv}>generale</Lbl>
          {ring.map((a, j) => {
            const x = 168 + 120 * Math.cos(a), y = 96 + 62 * Math.sin(a)
            return <g key={j}><Fig1 x={x} y={y + 8} s={0.85} c={K.priv} />
              <path d={`M${168 + 34 * Math.cos(a)} ${96 + 32 * Math.sin(a)} L${168 + 100 * Math.cos(a)} ${96 + 50 * Math.sin(a)}`} stroke={K.priv} stroke-width="1.2" class="k-flow" /></g>
          })}
        </g>
      }
      return <g>
        <Box x={8} y={70} w={96} h={44} label="stato" sub="di natura" c={K.muted} s={11} />
        <Arrow x1={106} y1={92} x2={124} y2={92} anim />
        <Box x={126} y={70} w={84} h={44} label="patto" sub="immaginato" c={K.priv} s={11} />
        <Arrow x1={212} y1={92} x2={230} y2={92} anim />
        <Box x={232} y={70} w={96} h={44} label="potere" sub="legittimo?" c={K.plus} s={11} />
        <Lbl x={168} y={150} s={10.5} it>un esperimento mentale</Lbl>
      </g>
    }} />
}

// ---------- Dilemma del carrello ----------
export function DilemmaCarrello ({ mode }) {
  const phases = [
    { k: 'La leva', note: 'Il carrello corre verso cinque persone. Azionando la leva lo devii su un binario con una persona sola. Quasi tutti dicono che è accettabile.' },
    { k: 'Il ponte', note: 'Ora sei su un ponte: solo spingendo giù una persona fermeresti il carrello. Quasi tutti rispondono di no.' },
    { k: 'Il conto', note: 'In entrambi i casi è uno contro cinque. Perché le risposte cambiano? Forse conta usare una persona come mezzo, o toccarla direttamente.' },
    { k: 'Le teorie', note: 'Utilitarismo: contano le conseguenze, salvare più vite. Kant: non si usa mai una persona solo come mezzo. Il dilemma le mette a confronto.' }
  ]
  const Cart = ({ x, y }) => <g class="k-ease"><rect x={x - 14} y={y - 12} width={28} height={14} fill={K.minus} stroke={K.ink} /><circle cx={x - 8} cy={y + 4} r={3} fill={K.ink} /><circle cx={x + 8} cy={y + 4} r={3} fill={K.ink} /></g>
  return <Stages mode={mode} phases={phases} h={186} ms={3200} label="Il dilemma del carrello"
    caption="Esperimenti mentali di Philippa Foot (1967) e Judith Jarvis Thomson."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <path d="M10 110 H140 L320 110 M140 110 L320 60" stroke={K.ink} stroke-width="2" fill="none" />
          <Cart x={60} y={106} />
          <Arrow x1={80} y1={96} x2={120} y2={96} c={K.R} anim />
          {[230, 250, 270, 290, 310].map(x => <Fig1 key={x} x={x} y={106} s={0.7} />)}
          <Fig1 x={290} y={74} s={0.7} />
          <path d="M150 140 L140 120" stroke={K.ink} stroke-width="2.4" /><circle cx={140} cy={120} r={4} fill={K.R} />
          <Fig1 x={170} y={150} s={0.9} c={K.S} /><Lbl x={170} y={176} s={10.5} c={K.S}>tu, alla leva</Lbl>
          <Lbl x={270} y={136} s={10.5}>cinque</Lbl><Lbl x={290} y={50} s={10.5}>una</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <path d="M10 140 H320" stroke={K.ink} stroke-width="2" />
          <Cart x={50} y={136} />
          <Arrow x1={70} y1={126} x2={110} y2={126} c={K.R} anim />
          <rect x={130} y={70} width={80} height={10} fill={K.fill} stroke={K.ink} />
          <path d="M136 80 V140 M204 80 V140" stroke={K.ink} />
          <Fig1 x={160} y={66} s={1} c={K.S} /><Fig1 x={186} y={64} s={1.4} />
          <Lbl x={160} y={36} s={10.5} c={K.S}>tu</Lbl>
          {[240, 260, 280, 300, 316].map(x => <Fig1 key={x} x={x} y={136} s={0.7} />)}
          <Lbl x={278} y={164} s={10.5}>cinque</Lbl>
        </g>
      }
      if (i === 2) {
        return <g>
          <Box x={20} y={40} w={130} h={80} label="" c={K.plus} />
          <Lbl x={85} y={64} s={11} b c={K.ink}>leva</Lbl><Lbl x={85} y={86} s={11}>1 contro 5</Lbl><Lbl x={85} y={108} s={12} b c={K.plus}>«sì»</Lbl>
          <Box x={186} y={40} w={130} h={80} label="" c={K.R} />
          <Lbl x={251} y={64} s={11} b c={K.ink}>ponte</Lbl><Lbl x={251} y={86} s={11}>1 contro 5</Lbl><Lbl x={251} y={108} s={12} b c={K.R}>«no»</Lbl>
          <Lbl x={168} y={150} s={10.5} it>stesso conto, giudizi opposti</Lbl>
        </g>
      }
      return <g>
        <Box x={14} y={50} w={146} h={60} label="utilitarismo" sub="contano le conseguenze" c={K.S} s={11} />
        <Box x={176} y={50} w={146} h={60} label="Kant" sub="mai solo come mezzo" c={K.priv} s={11} />
        <Lbl x={87} y={136} s={10.5} c={K.S}>leva sì, spinta sì?</Lbl>
        <Lbl x={249} y={136} s={10.5} c={K.priv}>spinta no</Lbl>
        <Lbl x={168} y={170} s={10} it>le intuizioni non seguono una sola teoria</Lbl>
      </g>
    }} />
}
