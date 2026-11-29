// Schemi dell'ondata 20: etica nel mondo reale.
import { K, Lbl, Arrow, ArrowQ, Box, Bubble, Stages } from './kit'

const Fig1 = ({ x, y, c = K.ink, fill = K.fill, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op} class="k-ease">
    <circle cx="0" cy="-14" r="5" fill={fill} stroke={c} stroke-width="1.3" />
    <path d="M-7 8 C-7 -4 -4 -7 0 -7 C4 -7 7 -4 7 8 Z" fill={fill} stroke={c} stroke-width="1.3" />
  </g>
)

// key: bioetica -> Bioetica
export function Bioetica ({ mode }) {
  const P = [['autonomia', 'rispettare le scelte', K.S], ['beneficenza', 'fare il bene', K.plus], ['non maleficenza', 'non nuocere', K.minus], ['giustizia', 'distribuire con equità', K.priv]]
  const phases = [
    { k: 'I principi', note: 'Quattro principi da tenere presenti insieme: autonomia, beneficenza, non maleficenza, giustizia.' },
    { k: 'Lo scontro', note: 'Un paziente capace rifiuta una cura che lo salverebbe: l\'autonomia pesa contro la beneficenza. Bisogna bilanciare, caso per caso.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="I quattro principi della bioetica"
    caption="Modello di Beauchamp e Childress; la bilancia è un esempio, non una regola."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Fig1 x={168} y={104} s={1.4} />
          {P.map(([n, d, c], j) => { const x = j % 2 ? 258 : 78, y = j < 2 ? 46 : 140
            return <g key={n}><Box x={x - 70} y={y - 22} w={140} h={44} label={n} sub={d} c={c} s={11} /></g> })}
        </g>
      }
      return <g>
        <path d="M168 60 V150 M128 160 h80" stroke={K.ink} stroke-width="2" />
        <g class="k-swing" style={{ transformOrigin: '168px 60px' }}>
          <path d="M70 60 H266" stroke={K.ink} stroke-width="2" />
          <path d="M70 60 l-24 40 h48 z M266 60 l-24 40 h48 z" fill="none" stroke={K.ink} />
          <Lbl x={70} y={116} s={11} b c={K.S}>autonomia</Lbl><Lbl x={70} y={130} s={10} it>«non voglio»</Lbl>
          <Lbl x={266} y={116} s={11} b c={K.plus}>beneficenza</Lbl><Lbl x={266} y={130} s={10} it>«la cura salva»</Lbl>
        </g>
        <Lbl x={168} y={36} s={10.5} it>quale pesa di più, in questo caso?</Lbl>
      </g>
    }} />
}

// key: etica-ricerca -> EticaRicerca
export function EticaRicerca ({ mode }) {
  const phases = [
    { k: 'Gli scandali', note: 'Esperimenti dei medici nazisti; Tuskegee (1932–1972), dove la sifilide non fu curata; esperimenti psicologici con forte stress. Da qui nascono le regole.' },
    { k: 'Le regole', note: 'Oggi un comitato etico valuta lo studio; i partecipanti danno il consenso, possono ritirarsi, e se sono stati ingannati ricevono una spiegazione finale.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="L'etica della ricerca"
    caption="Le date principali: Norimberga 1947, Helsinki 1964, Belmont 1979."
    draw={(i) => {
      if (i === 0) {
        const E = [[1947, 'Norimberga'], [1964, 'Helsinki'], [1972, 'Tuskegee rivelato'], [1979, 'Belmont']]
        const X = y => 30 + (y - 1930) / 55 * 276
        return <g>
          <Arrow x1={20} y1={100} x2={318} y2={100} c={K.ink} />
          <rect x={X(1932)} y={150} width={X(1972) - X(1932)} height={10} fill={K.R} opacity=".35" />
          <Lbl x={X(1932)} y={176} s={10} a="start" c={K.R}>Tuskegee: 40 anni senza cure (1932–1972)</Lbl>
          {E.map(([y, t], j) => <g key={t}><circle cx={X(y)} cy={100} r={5} fill={j === 2 ? K.R : K.S} />
            <Lbl x={X(y)} y={j % 2 ? 124 : 70} s={10} c={j === 2 ? K.R : K.S}>{t}</Lbl><Lbl x={X(y)} y={j % 2 ? 138 : 84} s={9.5}>{y}</Lbl></g>)}
        </g>
      }
      const R = [['comitato etico', K.priv], ['consenso informato', K.S], ['libertà di ritirarsi', K.plus], ['debriefing', K.minus]]
      return <g>
        <Fig1 x={50} y={120} s={1.8} c={K.S} /><Lbl x={50} y={160} s={10.5} c={K.S}>partecipante</Lbl>
        {R.map(([t, c], j) => <g key={t}><Box x={130} y={18 + j * 40} w={190} h={32} label={t} c={c} s={11} />
          <Arrow x1={128} y1={34 + j * 40} x2={72} y2={100} c={c} op={0.6} /></g>)}
      </g>
    }} />
}

// key: etica-animali -> EticaAnimali
export function EticaAnimali ({ mode }) {
  const phases = [
    { k: 'Il criterio', note: 'Per Bentham e Singer conta la capacità di soffrire, non la specie, l\'intelligenza o il linguaggio.' },
    { k: 'Uguale considerazione', note: 'Sofferenze simili hanno lo stesso peso, chiunque le provi. Ignorarle solo per la specie è «specismo».' }
  ]
  const Pig = ({ x, y, c }) => <g transform={`translate(${x} ${y})`}><ellipse cx="0" cy="0" rx="22" ry="14" fill={K.fill} stroke={c} stroke-width="1.5" /><circle cx="22" cy="-4" r="9" fill={K.fill} stroke={c} stroke-width="1.5" /><ellipse cx="30" cy="-3" rx="3" ry="4" fill="none" stroke={c} />{[-12, 12].map(l => <path key={l} d={`M${l} 12 v10`} stroke={c} stroke-width="1.5" />)}</g>
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="La considerazione morale degli animali"
    caption="Schema semplificato della posizione utilitarista; altre teorie ragionano in termini di diritti."
    draw={(i) => {
      if (i === 0) {
        const Q = [['ragiona?', false], ['parla?', false], ['soffre?', true]]
        return <g>
          <Pig x={70} y={110} c={K.ink} />
          {Q.map(([q, ok], j) => <g key={q} opacity={ok ? 1 : 0.45}>
            <Box x={160} y={24 + j * 50} w={150} h={36} label={q} c={ok ? K.R : K.muted} s={12} dash={ok ? undefined : '3 3'} /></g>)}
          <Arrow x1={158} y1={142} x2={104} y2={118} c={K.R} anim />
          <Lbl x={235} y={182} s={10} it c={K.R}>la domanda che conta</Lbl>
        </g>
      }
      return <g>
        <path d="M168 50 V150 M128 160 h80 M70 50 H266" stroke={K.ink} stroke-width="2" />
        <path d="M70 50 l-24 40 h48 z M266 50 l-24 40 h48 z" fill="none" stroke={K.ink} />
        <Fig1 x={70} y={76} s={1} c={K.R} /><Pig x={260} y={78} c={K.R} />
        <Lbl x={70} y={112} s={10.5} c={K.R}>dolore</Lbl><Lbl x={266} y={112} s={10.5} c={K.R}>dolore simile</Lbl>
        <Lbl x={168} y={182} s={10.5} it>stesso peso</Lbl>
      </g>
    }} />
}

// key: etica-ambientale -> EticaAmbientale
export function EticaAmbientale ({ mode }) {
  const C = [['umani di oggi', 30, K.S], ['generazioni future', 54, K.priv], ['tutti i viventi', 76, K.plus], ['ecosistemi', 96, K.minus]]
  const phases = [
    { k: 'Chi conta?', note: 'L\'etica tradizionale guarda agli esseri umani vicini. L\'etica ambientale allarga il cerchio: generazioni future, viventi, ecosistemi interi.' },
    { k: 'Il futuro', note: 'Jonas: agisci in modo che le conseguenze delle tue azioni siano compatibili con la permanenza di una vita autenticamente umana sulla Terra.' }
  ]
  return <Stages mode={mode} phases={phases} h={196} ms={3600} label="L'etica ambientale"
    caption="I cerchi riassumono posizioni diverse: antropocentrismo, biocentrismo, ecocentrismo."
    draw={(i) => {
      if (i === 0) {
        return <g>{C.slice().reverse().map(([n, r, c]) => <g key={n}><circle cx={168} cy={100} r={r} fill={c} opacity=".1" stroke={c} stroke-width="1.5" /></g>)}
          {C.map(([n, r, c]) => <Lbl key={n} x={168} y={100 - r + 14} s={10} b c={c}>{n}</Lbl>)}
          <Fig1 x={168} y={110} s={0.9} c={K.S} /></g>
      }
      return <g>
        <Arrow x1={20} y1={150} x2={318} y2={150} c={K.ink} />
        <Lbl x={40} y={172} s={10}>oggi</Lbl><Lbl x={300} y={172} s={10}>tra 100 anni</Lbl>
        <Fig1 x={50} y={128} s={1.4} c={K.S} />
        {[160, 210, 260, 300].map((x, j) => <Fig1 key={x} x={x} y={130} s={1 - j * 0.08} c={K.priv} op={0.8 - j * 0.15} />)}
        <ArrowQ x1={66} y1={110} cx={160} cy={40} x2={250} y2={106} c={K.R} anim />
        <Lbl x={160} y={46} s={10.5} it c={K.R}>le conseguenze arrivano dopo</Lbl>
      </g>
    }} />
}

// key: etica-cura -> EticaCura
export function EticaCura ({ mode }) {
  const phases = [
    { k: 'Due voci', note: 'Davanti al dilemma di Heinz, Jake calcola: la vita vale più del denaro. Amy cerca una soluzione che non rompa le relazioni: parlare, chiedere un prestito.' },
    { k: 'Giustizia e cura', note: 'La giustizia chiede quali sono i diritti di ciascuno; la cura chiede come rispondere ai bisogni di chi dipende da noi. Si trovano in tutti, uomini e donne.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="L'etica della cura"
    caption="Esempio dal libro di Carol Gilligan (1982)."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Fig1 x={70} y={130} s={1.6} c={K.S} /><Lbl x={70} y={170} s={10.5} c={K.S}>Jake, 11 anni</Lbl>
          <Box x={14} y={30} w={130} h={40} label="vita > denaro" sub="un calcolo" c={K.S} s={11} />
          <Fig1 x={266} y={130} s={1.6} c={K.R} /><Lbl x={266} y={170} s={10.5} c={K.R}>Amy, 11 anni</Lbl>
          <Box x={192} y={30} w={130} h={40} label="parliamone" sub="non rompere i legami" c={K.R} s={11} />
        </g>
      }
      return <g>
        <Lbl x={84} y={30} s={11} b c={K.S}>giustizia</Lbl>
        {[0, 1, 2].map(j => <g key={j}><Fig1 x={44 + j * 40} y={110} s={1.2} c={K.S} /><rect x={30 + j * 40} y={130} width={28} height={8} fill={K.S} opacity=".4" /></g>)}
        <Lbl x={84} y={160} s={10} it>diritti uguali, regole</Lbl>
        <Lbl x={252} y={30} s={11} b c={K.R}>cura</Lbl>
        <Fig1 x={252} y={104} s={1.5} c={K.R} />
        {[[200, 146], [304, 146], [306, 70]].map(([x, y], j) => <g key={j}><Fig1 x={x} y={y} s={0.9} c={K.R} /><path d={`M${x < 252 ? 244 : 260} 100 L${x} ${y - 12}`} stroke={K.gold} stroke-width="1.6" /></g>)}
        <Lbl x={252} y={176} s={10} it>legami, bisogni</Lbl>
      </g>
    }} />
}

// key: kohlberg -> Kohlberg
export function Kohlberg ({ mode }) {
  const L = [['preconvenzionale', '«se ruba lo puniscono»', K.minus], ['convenzionale', '«rubare è contro la legge»', K.S], ['postconvenzionale', '«la vita vale più della proprietà»', K.priv]]
  const phases = [
    { k: 'Il dilemma', note: 'La moglie di Heinz muore se non ha un farmaco; il farmacista chiede dieci volte il costo. Heinz deve rubarlo? Contano le ragioni, non il sì o il no.' },
    { k: 'Preconvenzionale', note: 'Giusto è ciò che evita la punizione o porta un vantaggio.' },
    { k: 'Convenzionale', note: 'Giusto è ciò che approvano gli altri e ciò che prescrive la legge.' },
    { k: 'Postconvenzionale', note: 'Giusto è ciò che rispetta accordi equi e principi universali, anche contro una legge ingiusta.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="Gli stadi del giudizio morale di Kohlberg"
    caption="Tre livelli, ognuno con due stadi; schema semplificato."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Fig1 x={60} y={120} s={1.7} c={K.R} /><Lbl x={60} y={160} s={10.5} c={K.R}>Heinz</Lbl>
          <rect x={220} y={70} width={90} height={70} fill={K.fill} stroke={K.ink} /><Lbl x={265} y={64} s={10.5}>farmacia</Lbl>
          <rect x={256} y={100} width={18} height={26} rx={3} fill={K.plus} opacity=".6" />
          <Lbl x={265} y={160} s={10.5} c={K.minus}>prezzo: 10 volte il costo</Lbl>
          <Arrow x1={84} y1={110} x2={214} y2={110} c={K.R} dash="4 4" />
          <Lbl x={150} y={98} s={12} b c={K.R}>rubare?</Lbl>
        </g>
      }
      const EX = [['«se ruba', 'lo puniscono»'], ['«rubare è contro', 'la legge»'], ['«la vita vale più', 'della proprietà»']]
      return <g>{L.map(([n, e, c], j) => { const on = j === i - 1
        return <g key={n} class="k-ease" opacity={on ? 1 : 0.35}>
          <rect x={14 + j * 14} y={140 - j * 50} width={150} height={40} rx={4} fill={c} opacity={on ? 0.22 : 0.1} stroke={c} stroke-width={on ? 2 : 1} />
          <Lbl x={89 + j * 14} y={165 - j * 50} s={11} b c={c}>{n}</Lbl>
          {on && <g><Arrow x1={170 + j * 14} y1={160 - j * 50} x2={196 + j * 14} y2={160 - j * 50} c={c} />
            <Lbl x={262} y={156 - j * 50} s={10.5} it c={c}>{EX[j][0]}</Lbl><Lbl x={262} y={170 - j * 50} s={10.5} it c={c}>{EX[j][1]}</Lbl></g>}
        </g> })}
      </g>
    }} />
}

// key: altruismo-efficace -> AltruismoEfficace
export function AltruismoEfficace ({ mode }) {
  const phases = [
    { k: 'Lo stagno', note: 'Salveresti un bambino che annega anche rovinandoti le scarpe. Per Singer la distanza non cambia il dovere: un bambino lontano conta quanto quello vicino.' },
    { k: 'Le prove', note: 'Le stesse risorse possono fare molto più o molto meno bene secondo l\'intervento: l\'altruismo efficace sceglie in base alle prove. Barre indicative.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="L'altruismo efficace"
    caption="L'esperimento mentale è di Peter Singer (1972)."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <ellipse cx={90} cy={130} rx={70} ry={22} fill={K.S} opacity=".25" stroke={K.S} />
          <circle cx={90} cy={124} r={6} fill={K.fill} stroke={K.ink} /><path d="M80 116 l-6 -10 M100 116 l6 -10" stroke={K.ink} />
          <Fig1 x={40} y={84} s={1.4} c={K.R} /><Arrow x1={52} y1={88} x2={80} y2={112} c={K.R} anim />
          <Lbl x={90} y={176} s={10.5}>vicino</Lbl>
          <path d="M168 40 V170" stroke={K.line} stroke-dasharray="3 4" />
          <circle cx={262} cy={110} r={40} fill="none" stroke={K.muted} stroke-dasharray="3 3" />
          <Fig1 x={262} y={118} s={1.2} c={K.ink} /><Lbl x={262} y={176} s={10.5}>lontano</Lbl>
          <Lbl x={168} y={28} s={10.5} it c={K.R}>stesso dovere?</Lbl>
        </g>
      }
      const B = [['intervento A', 0.25], ['intervento B', 0.5], ['intervento C', 1]]
      return <g>
        <Lbl x={20} y={26} s={10.5} a="start" it>stessa somma, bene fatto:</Lbl>
        {B.map(([t, v], j) => <g key={t}><Lbl x={20} y={64 + j * 40} s={10.5} a="start">{t}</Lbl>
          <rect x={110} y={52 + j * 40} width={200 * v} height={16} fill={j === 2 ? K.plus : K.muted} opacity=".55" class="k-ease" /></g>)}
        <Lbl x={210} y={178} s={10} it c={K.plus}>scegliere guardando le prove</Lbl>
      </g>
    }} />
}

// key: etica-ia -> EticaIA
export function EticaIA ({ mode }) {
  const phases = [
    { k: 'Dati e pregiudizi', note: 'Un modello impara dai dati del passato: se contengono discriminazioni, le può ripetere nelle decisioni su prestiti, lavoro, giustizia.' },
    { k: 'Chi risponde?', note: 'Se la decisione è opaca e causa un danno, chi ne risponde: chi ha costruito il sistema, chi lo usa, chi lo ha venduto? Servono trasparenza e regole.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="L'etica dell'intelligenza artificiale"
    caption="Schema semplificato; esempi reali nel testo della scheda."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <rect x={14} y={60} width={80} height={70} rx={4} fill={K.fill} stroke={K.ink} />
          {[0, 1, 2, 3].map(j => <path key={j} d={`M22 ${74 + j * 14} h${j === 2 ? 40 : 64}`} stroke={j === 2 ? K.R : K.ink} stroke-width="2" />)}
          <Lbl x={54} y={150} s={10}>dati del passato</Lbl><Lbl x={54} y={50} s={10} c={K.R}>con discriminazioni</Lbl>
          <Arrow x1={98} y1={95} x2={136} y2={95} anim />
          <rect x={140} y={66} width={60} height={58} rx={6} fill={K.ink} opacity=".75" /><Lbl x={170} y={100} s={11} c={K.paper}>modello</Lbl>
          <Arrow x1={204} y1={95} x2={240} y2={95} anim />
          <Box x={244} y={74} w={82} h={42} label="decisione" sub="ingiusta?" c={K.R} s={11} />
        </g>
      }
      return <g>
        <rect x={128} y={20} width={80} height={56} rx={6} fill={K.ink} opacity=".75" /><Lbl x={168} y={52} s={18} c={K.paper}>?</Lbl>
        {[['chi l\'ha costruito', 50], ['chi lo usa', 168], ['chi lo vende', 286]].map(([t, x]) => <g key={t}>
          <Fig1 x={x} y={146} s={1.3} c={K.S} /><Lbl x={x} y={176} s={10} c={K.S}>{t}</Lbl>
          <Arrow x1={168} y1={80} x2={x} y2={118} c={K.muted} dash="3 3" /></g>)}
      </g>
    }} />
}

// key: capacita -> Capacita
export function Capacita ({ mode }) {
  const phases = [
    { k: 'La bicicletta', note: 'La stessa bicicletta dà a una persona la libertà di muoversi, a un\'altra no: dipende dal corpo, dalle strade, dalle regole sociali.' },
    { k: 'Che cosa misurare', note: 'Non solo il reddito, non solo la soddisfazione: le capacità, cioè ciò che una persona è davvero libera di fare e di essere.' }
  ]
  const Bike = ({ x, y }) => <g><circle cx={x - 18} cy={y} r={12} fill="none" stroke={K.ink} stroke-width="1.6" /><circle cx={x + 18} cy={y} r={12} fill="none" stroke={K.ink} stroke-width="1.6" /><path d={`M${x - 18} ${y} L${x - 4} ${y - 16} H${x + 12} L${x + 18} ${y} M${x - 4} ${y - 16} L${x} ${y}`} fill="none" stroke={K.ink} stroke-width="1.6" /></g>
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="L'approccio delle capacità"
    caption="Esempio classico di Amartya Sen."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Bike x={80} y={110} /><Fig1 x={80} y={80} s={1.3} c={K.plus} /><Arrow x1={110} y1={128} x2={150} y2={128} c={K.plus} anim />
          <Lbl x={84} y={160} s={10.5} c={K.plus}>può muoversi</Lbl>
          <Bike x={250} y={110} /><Fig1 x={300} y={110} s={1.3} c={K.R} />
          <path d="M210 140 l20 -14 l20 14 l20 -14 l20 14" fill="none" stroke={K.minus} stroke-width="2" />
          <Lbl x={260} y={164} s={10.5} c={K.R}>non può usarla</Lbl>
          <Lbl x={168} y={30} s={10.5} it>stesso bene, libertà diverse</Lbl>
        </g>
      }
      const M = [['reddito', K.muted, '3 3'], ['soddisfazione', K.muted, '3 3'], ['capacità', K.plus, undefined]]
      return <g>{M.map(([t, c, d], j) => <Box key={t} x={20 + j * 104} y={60} w={92} h={50} label={t} c={c} dash={d} s={11.5} />)}
        <Arrow x1={274} y1={130} x2={274} y2={114} c={K.plus} />
        <Lbl x={274} y={148} s={10} it c={K.plus}>che cosa sei libero</Lbl><Lbl x={274} y={162} s={10} it c={K.plus}>di fare e di essere</Lbl>
      </g>
    }} />
}

// key: diritti-umani -> DirittiUmani
export function DirittiUmani ({ mode }) {
  const phases = [
    { k: '1947–1948', note: 'La Dichiarazione universale (1948) afferma diritti di ogni essere umano. Gli antropologi americani (1947) temono l\'imposizione di valori occidentali.' },
    { k: 'Tradurre', note: 'Oggi molti studiosi mostrano come gruppi e attivisti di ogni cultura traducano i diritti nei propri linguaggi e li usino nelle proprie battaglie.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Diritti umani e culture"
    caption="Schema semplificato del dibattito tra universalismo e relativismo."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Box x={14} y={40} w={140} h={50} label="universalismo" sub="diritti di tutti" c={K.S} s={11.5} />
          <Box x={182} y={40} w={140} h={50} label="relativismo" sub="valori nelle culture" c={K.R} s={11.5} />
          <Arrow x1={156} y1={62} x2={180} y2={62} c={K.ink} /><Arrow x1={180} y1={72} x2={156} y2={72} c={K.ink} />
          <Lbl x={84} y={120} s={10.5}>ONU, 1948</Lbl><Lbl x={252} y={120} s={10.5}>antropologi, 1947</Lbl>
          <Lbl x={168} y={160} s={10.5} it>un confronto ancora aperto</Lbl>
        </g>
      }
      return <g>
        <Box x={118} y={20} w={100} h={34} label="diritti" c={K.S} s={12} />
        {[['parole locali', 60, K.plus], ['attivisti', 168, K.R], ['tribunali', 276, K.priv]].map(([t, x, c]) => <g key={t}>
          <Arrow x1={168} y1={56} x2={x} y2={110} c={c} anim /><Fig1 x={x} y={138} s={1.3} c={c} /><Lbl x={x} y={172} s={10.5} c={c}>{t}</Lbl></g>)}
      </g>
    }} />
}

// key: beni-comuni -> BeniComuni
export function BeniComuni ({ mode }) {
  const phases = [
    { k: 'La tragedia', note: 'Ogni pastore aggiunge un animale: il guadagno è suo, il danno al pascolo si divide tra tutti. Alla fine l\'erba finisce.' },
    { k: 'Le regole', note: 'Ostrom: comunità che si danno confini chiari, regole proprie, controlli e sanzioni graduali gestiscono il bene comune per secoli.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="I beni comuni"
    caption="Esempio di Hardin (1968); la risposta di Ostrom (1990). Schema illustrativo."
    draw={(i) => {
      const grass = i === 0 ? 0.15 : 0.55
      const n = i === 0 ? 9 : 4
      return <g>
        <rect x={20} y={60} width={296} height={100} rx={10} fill={K.plus} opacity={grass} stroke={K.plus} class="k-ease" />
        {Array.from({ length: n }).map((_, j) => <g key={j} transform={`translate(${44 + (j % 5) * 58 + (j > 4 ? 26 : 0)} ${88 + (j > 4 ? 40 : 0)})`}>
          <ellipse cx="0" cy="0" rx="12" ry="7" fill={K.paper} stroke={K.ink} /><circle cx="12" cy="-4" r="4" fill={K.paper} stroke={K.ink} /></g>)}
        {i === 0 && <Lbl x={168} y={40} s={10.5} it c={K.R}>«ancora uno, a me conviene»</Lbl>}
        {i === 1 && <g><Box x={88} y={18} w={160} h={30} label="regole decise insieme" c={K.S} s={11} />
          <path d="M20 60 v100" stroke={K.S} stroke-width="3" /><path d="M316 60 v100" stroke={K.S} stroke-width="3" /></g>}
        <Lbl x={168} y={178} s={10.5} c={i ? K.plus : K.R}>{i ? 'il pascolo dura' : 'il pascolo si esaurisce'}</Lbl>
      </g>
    }} />
}

// key: disobbedienza-civile -> Disobbedienza
export function Disobbedienza ({ mode }) {
  const phases = [
    { k: 'La legge ingiusta', note: 'Thoreau rifiutò di pagare una tassa che sosteneva schiavitù e guerra: non voleva prestare aiuto a un\'ingiustizia.' },
    { k: 'Le condizioni', note: 'Pubblica, non violenta, accettando la pena: così, per King, la disobbedienza risveglia la coscienza della comunità.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="La disobbedienza civile"
    caption="Da Thoreau (1849) a Gandhi e Martin Luther King."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <rect x={30} y={40} width={110} height={90} fill={K.paper} stroke={K.ink} />
          {[0, 1, 2, 3].map(j => <path key={j} d={`M42 ${60 + j * 16} h86`} stroke={K.muted} />)}
          <Lbl x={85} y={150} s={10.5} c={K.R}>legge ingiusta</Lbl>
          <Fig1 x={240} y={120} s={1.8} c={K.S} />
          <Bubble x={190} y={34} w={120} h={26} tx={240} ty={84} text="«io non partecipo»" c={K.S} s={10.5} />
          <path d="M150 90 L206 104" stroke={K.R} stroke-width="2" stroke-dasharray="4 4" />
        </g>
      }
      const C = [['pubblica', K.S], ['non violenta', K.plus], ['accetta la pena', K.priv]]
      return <g>
        <Fig1 x={56} y={120} s={1.8} c={K.S} />
        {C.map(([t, c], j) => <g key={t}><Box x={120} y={26 + j * 46} w={150} h={34} label={t} c={c} s={11} /></g>)}
        <Arrow x1={272} y1={90} x2={312} y2={90} c={K.gold} anim />
        <Lbl x={300} y={120} s={10} c={K.gold}>coscienza</Lbl><Lbl x={300} y={134} s={10} c={K.gold}>collettiva</Lbl>
      </g>
    }} />
}
