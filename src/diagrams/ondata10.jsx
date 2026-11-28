// Schemi dell'ondata 10: cervello e casi celebri. Fasi quante ne servono.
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
// cervello visto di lato, fronte a sinistra
const Brain = ({ x = 168, y = 92, s = 1, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-92 6 C-96 -36 -60 -66 -10 -66 C40 -66 86 -46 92 -6 C96 22 76 40 50 40 C40 56 20 58 6 48 C-20 52 -52 50 -70 38 C-86 30 -92 20 -92 6 Z" fill={K.fill} stroke={K.ink} stroke-width="1.5" />
  <path d="M-30 -60 C-24 -30 -30 -6 -18 12 M10 -64 C14 -40 8 -20 20 -4 M-70 0 C-40 8 -10 14 30 10" fill="none" stroke={K.line} stroke-width="1.2" />
  <path d="M40 40 C52 52 70 54 76 44" fill="none" stroke={K.ink} stroke-width="1.2" />
  {children}
</g>

// ---------- Neurotrasmettitori (3) ----------
export function Neurotrasmettitori ({ mode }) {
  const phases = [
    { k: 'La sinapsi', note: 'Il segnale elettrico arriva in fondo al neurone, che libera molecole nella fessura sinaptica; queste si legano ai recettori del neurone successivo.' },
    { k: 'Equilibrio', note: 'Il glutammato spinge ad attivarsi, il GABA frena. Gran parte del lavoro del cervello è il bilanciamento tra i due.' },
    { k: 'Dopamina', note: 'I neuroni della dopamina rispondono di più quando una ricompensa è migliore del previsto, normalmente quando è prevista, meno quando manca (Schultz, 1997). Barre indicative.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="I neurotrasmettitori"
    caption="Schema semplificato della trasmissione chimica tra neuroni."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <path d="M20 60 H120 C150 60 160 80 160 96 C160 112 150 132 120 132 H20" fill={K.fill} stroke={K.S} stroke-width="1.6" />
          <path d="M320 50 H220 C196 50 184 74 184 96 C184 118 196 142 220 142 H320" fill={K.fill} stroke={K.R} stroke-width="1.6" />
          {[[130, 80], [140, 100], [126, 112]].map(([x, y], j) => <circle key={j} cx={x} cy={y} r={7} fill="none" stroke={K.S} />)}
          {[0, 1, 2, 3, 4].map(j => <circle key={j} cx={166 + (j % 2) * 8} cy={78 + j * 9} r={2.6} fill={K.gold} class="k-pulse" style={{ animationDelay: j * 0.15 + 's' }} />)}
          {[78, 96, 114].map(y => <path key={y} d={`M184 ${y - 5} h6 v10 h-6`} fill="none" stroke={K.R} stroke-width="1.6" />)}
          <Lbl x={70} y={154} s={10.5} c={K.S}>neurone che invia</Lbl>
          <Lbl x={262} y={164} s={10.5} c={K.R}>neurone che riceve</Lbl>
          <Lbl x={172} y={40} s={10} it>molecole e recettori</Lbl>
          <Arrow x1={40} y1={96} x2={110} y2={96} c={K.S} anim />
        </g>
      }
      if (i === 1) {
        return <g>
          <path d="M168 60 V150 M128 150 h80" stroke={K.ink} stroke-width="2" />
          <path d="M70 60 H266" stroke={K.ink} stroke-width="2" class="k-ease" />
          <rect x={60} y={60} width={80} height={30} fill={K.R} opacity=".7" /><Lbl x={100} y={80} s={11} c={K.paper} b>glutammato</Lbl>
          <rect x={196} y={60} width={80} height={30} fill={K.S} opacity=".7" /><Lbl x={236} y={80} s={11} c={K.paper} b>GABA</Lbl>
          <Lbl x={100} y={110} s={10.5} c={K.R}>accelera</Lbl><Lbl x={236} y={110} s={10.5} c={K.S}>frena</Lbl>
          <Lbl x={168} y={176} s={10.5} it>un equilibrio continuo</Lbl>
        </g>
      }
      return <g>
        <path d="M30 120 H306" stroke={K.ink} />
        <Bar x={40} base={120} h={84} w={56} c={K.plus} label="meglio del previsto" />
        <Bar x={140} base={120} h={42} w={56} c={K.muted} label="come previsto" />
        <Bar x={240} base={120} h={12} w={56} c={K.R} label="peggio del previsto" />
        <Lbl x={168} y={26} s={10.5} b c={K.ink}>attività dei neuroni della dopamina</Lbl>
        <Lbl x={168} y={170} s={10} it>segnala la sorpresa, non solo il piacere</Lbl>
      </g>
    }} />
}

// ---------- Phineas Gage (3) ----------
export function PhineasGage ({ mode }) {
  const phases = [
    { k: 'L\'incidente', note: '1848: la sbarra di ferro entra sotto lo zigomo sinistro ed esce dalla sommità del cranio, danneggiando soprattutto il lobo frontale sinistro.' },
    { k: 'Il cambiamento', note: 'Secondo il medico Harlow, Gage diventa impulsivo e incapace di seguire i propri piani: «non era più Gage».' },
    { k: 'La storia', note: 'Ricerche storiche più recenti: negli ultimi anni Gage lavora a lungo come cocchiere in Cile. Forse si era in parte ripreso.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="Il caso di Phineas Gage"
    caption="Schema semplificato; il percorso della sbarra è approssimato."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Brain x={170} y={100} s={0.95}>
            <ellipse cx={-56} cy={-24} rx={26} ry={22} fill={K.R} opacity=".3" />
          </Brain>
          <path d="M96 182 L150 20" stroke={K.ink} stroke-width="6" stroke-linecap="round" class="k-ease" />
          <Lbl x={330} y={22} s={10.5} a="end" c={K.R}>lobo frontale sinistro</Lbl>
          <Lbl x={330} y={38} s={9.5} a="end" it>(zona colorata)</Lbl>
          <Lbl x={74} y={30} s={10.5} it>la sbarra</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <Lbl x={84} y={30} s={11} b c={K.ink}>prima</Lbl>
          {['affidabile', 'equilibrato', 'organizzato'].map((l, j) => <Lbl key={l} x={84} y={62 + j * 26} s={11} c={K.plus}>{l}</Lbl>)}
          <path d="M168 20 V170" stroke={K.line} stroke-dasharray="3 4" />
          <Lbl x={252} y={30} s={11} b c={K.ink}>dopo</Lbl>
          {['impulsivo', 'irrispettoso', 'senza piani'].map((l, j) => <Lbl key={l} x={252} y={62 + j * 26} s={11} c={K.R}>{l}</Lbl>)}
          <Lbl x={168} y={170} s={10.5} it>secondo il medico Harlow (1868)</Lbl>
        </g>
      }
      const X = (y) => 30 + (y - 1847) / 14 * 270
      return <g>
        <path d={`M${X(1847)} 100 H${X(1861)}`} stroke={K.ink} />
        {[[1848, 'incidente', K.R], [1852, 'cocchiere in Cile', K.plus], [1860, 'morte', K.ink]].map(([y, l, c], j) => <g key={y}>
          <circle cx={X(y)} cy={100} r={5} fill={c} />
          <Lbl x={X(y)} y={84} s={10.5} b c={K.ink}>{y}</Lbl>
          <Lbl x={X(y)} y={124} s={10.5} c={c}>{l}</Lbl>
        </g>)}
        <rect x={X(1852)} y={95} width={X(1859) - X(1852)} height={10} fill={K.plus} opacity=".35" />
        <Lbl x={168} y={164} s={10.5} it>anni di lavoro: forse un recupero parziale</Lbl>
      </g>
    }} />
}

// ---------- H.M. e la memoria (3) ----------
export function MemoriaHM ({ mode }) {
  const phases = [
    { k: 'L\'operazione', note: '1953: per curare l\'epilessia vengono rimosse parti dei lobi temporali, con gran parte dell\'ippocampo. Da allora H.M. non forma più nuovi ricordi duraturi.' },
    { k: 'Lo specchio', note: 'Ricalcando una stella vista allo specchio, gli errori calano giorno dopo giorno; ma ogni volta H.M. dice di non aver mai fatto l\'esercizio. Andamento indicativo.' },
    { k: 'I tipi', note: 'Memoria dichiarativa (episodica e semantica) e non dichiarativa (abilità, abitudini): sistemi diversi, che possono funzionare separatamente.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="H.M. e i tipi di memoria"
    caption="Schema semplificato del caso di Henry Molaison."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Brain x={168} y={96}>
            <path d="M0 18 C16 10 36 12 46 22 C36 30 18 30 0 18 Z" fill={K.R} opacity=".55" stroke={K.R} stroke-dasharray="3 2" />
          </Brain>
          <Lbl x={262} y={150} s={10.5} c={K.R}>ippocampo rimosso</Lbl>
          <Arrow x1={240} y1={140} x2={210} y2={120} c={K.R} w={1.2} />
          <Lbl x={168} y={178} s={10.5} it>il passato resta, il nuovo non si fissa</Lbl>
        </g>
      }
      if (i === 1) {
        const err = [70, 52, 38, 26, 20, 14]
        return <g>
          <path d="M40 30 V140 H210" stroke={K.ink} fill="none" />
          <Lbl x={34} y={36} s={9.5} a="end">errori</Lbl>
          {err.map((e, j) => <rect key={j} x={50 + j * 26} y={140 - e} width={18} height={e} fill={K.S} opacity=".75" />)}
          <Lbl x={125} y={158} s={10}>giorni →</Lbl>
          <Bubble x={210} y={30} w={116} h={44} tx={250} ty={110} text="«mai fatto prima!»" c={K.R} s={11} />
          <Fig1 x={260} y={140} s={1.2} />
        </g>
      }
      return <g>
        <Box x={128} y={14} w={80} h={28} label="memoria" c={K.ink} s={11} />
        <path d="M168 44 V54 M84 54 H252 M84 54 V64 M252 54 V64" stroke={K.ink} fill="none" />
        <Box x={22} y={66} w={124} h={32} label="dichiarativa" sub="si può raccontare" c={K.priv} s={10.5} />
        <Box x={190} y={66} w={124} h={32} label="non dichiarativa" sub="si mostra facendo" c={K.plus} s={10.5} />
        <path d="M84 100 V110 M44 110 H124 M44 110 V120 M124 110 V120" stroke={K.priv} fill="none" />
        <Box x={4} y={122} w={78} h={30} label="episodica" sub="eventi vissuti" c={K.priv} s={10} />
        <Box x={88} y={122} w={78} h={30} label="semantica" sub="conoscenze" c={K.priv} s={10} />
        <Box x={196} y={122} w={112} h={30} label="abilità, abitudini" sub="come lo specchio" c={K.plus} s={10} />
        <Lbl x={168} y={176} s={10} it c={K.R}>H.M. perde la prima, conserva la seconda</Lbl>
      </g>
    }} />
}

// ---------- Cervello diviso (3) ----------
export function CervelloDiviso ({ mode }) {
  const phases = [
    { k: 'Vie incrociate', note: 'Ciò che sta a sinistra del punto fissato arriva all\'emisfero destro, ciò che sta a destra al sinistro. Con il corpo calloso tagliato, le due metà non si scambiano l\'informazione.' },
    { k: 'La chiave', note: 'La parola «chiave» appare a sinistra: il paziente dice di non aver visto nulla, ma la sua mano sinistra trova la chiave tra oggetti nascosti.' },
    { k: 'L\'interprete', note: 'All\'emisfero sinistro una zampa di gallina, al destro la neve. La mano sinistra sceglie una pala; il paziente spiega: «serve a pulire il pollaio».' }
  ]
  const Hemis = ({ hl, hr }) => <g>
    <path d="M166 96 C166 60 150 40 120 40 C88 40 70 64 70 96 C70 128 88 150 120 150 C150 150 166 132 166 96 Z" fill={hl ? K.S : K.fill} fill-opacity={hl ? 0.25 : 1} stroke={K.S} stroke-width="1.6" />
    <path d="M170 96 C170 60 186 40 216 40 C248 40 266 64 266 96 C266 128 248 150 216 150 C186 150 170 132 170 96 Z" fill={hr ? K.R : K.fill} fill-opacity={hr ? 0.25 : 1} stroke={K.R} stroke-width="1.6" />
    <path d="M168 50 V142" stroke={K.ink} stroke-dasharray="3 3" />
    <Lbl x={118} y={100} s={10.5} c={K.S} b>sinistro</Lbl><Lbl x={218} y={100} s={10.5} c={K.R} b>destro</Lbl>
    <Lbl x={118} y={116} s={9.5} c={K.S}>parla</Lbl>
  </g>
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Il cervello diviso"
    caption="Schema semplificato: emisferi visti dall'alto; il taglio del corpo calloso è la linea tratteggiata."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Hemis />
          <Lbl x={30} y={20} s={10.5} c={K.R} a="start">vedo a sinistra →</Lbl>
          <Lbl x={306} y={20} s={10.5} c={K.S} a="end">← vedo a destra</Lbl>
          <ArrowQ x1={40} y1={30} cx={150} cy={14} x2={230} y2={44} c={K.R} anim />
          <ArrowQ x1={296} y1={30} cx={186} cy={14} x2={106} y2={44} c={K.S} anim />
          <Lbl x={168} y={176} s={10.5} it>le informazioni si incrociano</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <Hemis hr />
          <Lbl x={290} y={30} s={13} b c={K.R}>CHIAVE</Lbl>
          <Bubble x={8} y={6} w={120} h={26} tx={90} ty={46} text="«non ho visto nulla»" c={K.S} s={10.5} />
          <path d="M300 150 l-12 -16 h-14" stroke={K.R} fill="none" stroke-width="1.6" />
          <circle cx={272} cy={170} r={5} fill="none" stroke={K.gold} stroke-width="2" /><path d="M277 170 h14 m-4 0 v5" stroke={K.gold} stroke-width="2" />
          <Lbl x={210} y={178} s={10} c={K.R}>la mano sinistra trova la chiave</Lbl>
        </g>
      }
      return <g>
        <Hemis hl hr />
        <Lbl x={40} y={22} s={10.5} c={K.S}>zampa di gallina</Lbl>
        <Lbl x={330} y={22} s={10.5} a="end" c={K.R}>paesaggio di neve</Lbl>
        <Lbl x={290} y={170} s={10.5} c={K.R} b>sceglie: pala</Lbl>
        <Bubble x={6} y={164} w={190} h={20} tx={104} ty={152} text="«serve a pulire il pollaio»" c={K.S} s={10.5} />
      </g>
    }} />
}

// ---------- Aree del linguaggio (3) ----------
export function AreeLinguaggio ({ mode }) {
  const phases = [
    { k: 'Le aree', note: 'Area di Broca nel lobo frontale sinistro, area di Wernicke nel lobo temporale sinistro, collegate da un fascio di fibre.' },
    { k: 'Due afasie', note: 'Broca: si capisce, ma si parla con fatica e a frammenti. Wernicke: si parla in modo fluente, ma con poco senso, e si capisce poco.' },
    { k: 'Anche i segni', note: 'Chi usa la lingua dei segni ha, dopo lesioni simili, difficoltà simili nei segni: le aree servono alla lingua, non solo alla voce.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="Le aree del linguaggio"
    caption="Schema semplificato: il linguaggio coinvolge reti molto più ampie."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Brain x={168} y={100}>
            <circle cx={-52} cy={0} r={14} fill={K.S} opacity=".6" />
            <circle cx={38} cy={4} r={14} fill={K.R} opacity=".6" />
            <path d="M-40 -6 C-10 -30 20 -24 30 -6" fill="none" stroke={K.priv} stroke-width="2" class="k-flow" />
          </Brain>
          <Lbl x={70} y={170} s={10.5} c={K.S} b>Broca</Lbl><Lbl x={70} y={184} s={9.5} c={K.S}>produrre</Lbl>
          <Lbl x={240} y={170} s={10.5} c={K.R} b>Wernicke</Lbl><Lbl x={240} y={184} s={9.5} c={K.R}>capire</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <Lbl x={84} y={30} s={11} b c={K.S}>afasia di Broca</Lbl>
          <Bubble x={10} y={50} w={148} h={30} tx={84} ty={120} text="«Tan… tan… casa… ieri…»" c={K.S} s={10.5} />
          <Fig1 x={84} y={140} s={1.2} c={K.S} />
          <Lbl x={84} y={172} s={10} it>capisce, parla a fatica</Lbl>
          <path d="M168 20 V176" stroke={K.line} stroke-dasharray="3 4" />
          <Lbl x={252} y={30} s={11} b c={K.R}>afasia di Wernicke</Lbl>
          <Bubble x={178} y={50} w={150} h={30} tx={252} ty={120} text="«il tavolo cantava, sai, vero»" c={K.R} s={10.5} />
          <Fig1 x={252} y={140} s={1.2} c={K.R} />
          <Lbl x={252} y={172} s={10} it>fluente, ma senza senso</Lbl>
        </g>
      }
      return <g>
        <Fig1 x={168} y={130} s={1.6} c={K.priv} />
        <path d="M150 112 l-30 -26 m0 0 l-6 -12 m6 12 l-12 -4 M186 112 l30 -26 m0 0 l6 -12 m-6 12 l12 -4" stroke={K.priv} stroke-width="2" fill="none" stroke-linecap="round" />
        <Lbl x={168} y={36} s={11} it>la lingua dei segni usa le stesse aree</Lbl>
        <Lbl x={168} y={176} s={10.5}>le lesioni producono afasie nei segni</Lbl>
      </g>
    }} />
}

// ---------- Neuroni specchio (2) ----------
export function NeuroniSpecchio ({ mode }) {
  const phases = [
    { k: 'Fare', note: 'La scimmia afferra una nocciolina: un neurone dell\'area premotoria F5 si attiva.' },
    { k: 'Vedere', note: 'La scimmia guarda lo sperimentatore afferrare la nocciolina: lo stesso neurone si attiva, anche se lei è ferma. Utile per capire le azioni altrui; non spiega da solo empatia o linguaggio.' }
  ]
  const spikes = (on) => Array.from({ length: 14 }, (_, j) => <path key={j} d={`M${180 + j * 10} 160 v${on && j % 2 === 0 ? -26 : -6}`} stroke={K.R} stroke-width="1.6" />)
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="I neuroni specchio"
    caption="Schema semplificato degli esperimenti del gruppo di Parma sui macachi."
    draw={(i) => <g>
      <g transform="translate(70 96)">
        <circle cx="0" cy="-20" r="16" fill={K.fill} stroke={K.ink} stroke-width="1.4" />
        <circle cx="-14" cy="-28" r="6" fill={K.fill} stroke={K.ink} /><circle cx="14" cy="-28" r="6" fill={K.fill} stroke={K.ink} />
        <path d="M-16 0 C-18 30 18 30 16 0 Z" fill={K.fill} stroke={K.ink} stroke-width="1.4" />
        {i === 0 ? <path d="M14 6 L46 0" stroke={K.ink} stroke-width="3" stroke-linecap="round" /> : <path d="M14 6 L22 24" stroke={K.ink} stroke-width="3" stroke-linecap="round" />}
      </g>
      <Lbl x={70} y={150} s={10.5}>scimmia</Lbl>
      <circle cx={i === 0 ? 122 : 196} cy={96} r={5} fill={K.minus} />
      {i === 1 && <g><Fig1 x={240} y={110} s={1.5} /><path d="M228 96 L202 96" stroke={K.ink} stroke-width="3" stroke-linecap="round" /><Lbl x={240} y={150} s={10.5}>sperimentatore</Lbl>
        <Arrow x1={92} y1={70} x2={190} y2={84} c={K.muted} dash w={1.2} /></g>}
      <Lbl x={300} y={18} s={10.5} b c={K.R}>neurone F5</Lbl>
      <g transform="translate(-20 -96)">{spikes(true)}</g>
      <Lbl x={168} y={176} s={10.5} it>{i === 0 ? 'fa l\'azione → si attiva' : 'la vede fare → si attiva lo stesso'}</Lbl>
    </g>} />
}

// ---------- Placebo (3) ----------
export function Placebo ({ mode }) {
  const phases = [
    { k: 'Aspettativa', note: 'Credere di ricevere una cura può ridurre il dolore percepito: il cervello attiva meccanismi propri, anche sostanze antidolorifiche naturali.' },
    { k: 'Nocebo', note: 'Aspettarsi effetti collaterali può farli sentire, anche se la pillola non contiene nulla.' },
    { k: 'Il confronto', note: 'Molti disturbi migliorano da soli; il placebo aggiunge spesso un effetto modesto, soprattutto sui sintomi percepiti; il farmaco deve fare meglio del placebo. Barre indicative.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="L'effetto placebo"
    caption="Schema qualitativo: l'entità dell'effetto cambia molto tra disturbi e studi."
    draw={(i) => {
      if (i < 2) {
        const neg = i === 1
        return <g>
          <rect x={40} y={80} width={40} height={18} rx={9} fill={K.paper} stroke={K.ink} /><path d="M60 80 V98" stroke={K.ink} />
          <Lbl x={60} y={118} s={10}>solo zucchero</Lbl>
          <Arrow x1={88} y1={88} x2={128} y2={88} anim />
          <Bubble x={120} y={14} w={156} h={30} tx={180} ty={70} text={neg ? '«mi farà venire nausea»' : '«questa mi farà bene»'} c={neg ? K.R : K.plus} s={10.5} />
          <Person x={180} y={160} s={1} />
          <Arrow x1={220} y1={100} x2={252} y2={100} anim />
          <Lbl x={290} y={92} s={11} b c={neg ? K.R : K.plus}>{neg ? 'nausea ↑' : 'dolore ↓'}</Lbl>
          <Lbl x={290} y={110} s={10} it>percepito</Lbl>
        </g>
      }
      return <g>
        <path d="M30 140 H306" stroke={K.ink} />
        <Lbl x={168} y={24} s={10.5} b c={K.ink}>miglioramento dei sintomi</Lbl>
        <Bar x={44} base={140} h={40} w={62} c={K.muted} label="nessuna cura" />
        <Bar x={137} base={140} h={58} w={62} c={K.S} label="placebo" />
        <Bar x={230} base={140} h={92} w={62} c={K.plus} label="farmaco efficace" />
        <Lbl x={75} y={92} s={9.5} it>guarisce da sé</Lbl>
      </g>
    }} />
}

// ---------- Dolore (3) ----------
export function Dolore ({ mode }) {
  const phases = [
    { k: 'Il cancello', note: 'Il segnale dalla mano arriva al midollo spinale, dove un «cancello» lo lascia passare più o meno. Strofinare la zona colpita lo chiude un po\'.' },
    { k: 'Il fantasma', note: 'Chi ha perso un braccio può sentire dolore nella mano mancante. Nella scatola di Ramachandran lo specchio mostra la mano sana al posto di quella persa: a volte il dolore cala.' },
    { k: 'Il significato', note: 'Durante la guerra, soldati con ferite gravi chiedevano antidolorifici meno spesso di civili con ferite simili: per loro la ferita voleva dire tornare a casa. Barre indicative.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="Il dolore"
    caption="Schema semplificato della modulazione del dolore."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <circle cx={40} cy={130} r={14} fill={K.fill} stroke={K.ink} /><Lbl x={40} y={160} s={10}>mano</Lbl>
          <path d="M56 130 H140" stroke={K.R} stroke-width="2" class="k-flow" />
          <rect x={140} y={110} width={36} height={40} rx={4} fill={K.paper} stroke={K.ink} />
          <path d="M158 112 V126" stroke={K.priv} stroke-width="3" class="k-swing" style={{ transformOrigin: '158px 112px' }} />
          <Lbl x={158} y={168} s={10}>cancello</Lbl><Lbl x={158} y={181} s={9.5} it>midollo spinale</Lbl>
          <path d="M176 130 C220 130 240 90 250 60" stroke={K.R} stroke-width="2" fill="none" class="k-flow" />
          <ellipse cx={270} cy={46} rx={40} ry={26} fill={K.fill} stroke={K.ink} /><Lbl x={270} y={50} s={10}>cervello</Lbl>
          <ArrowQ x1={250} y1={72} cx={200} cy={92} x2={176} y2={112} c={K.priv} dash w={1.2} />
          <Lbl x={296} y={96} s={9.5} c={K.priv} it>paura apre,</Lbl><Lbl x={296} y={109} s={9.5} c={K.priv} it>calma chiude</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <rect x={150} y={60} width={140} height={70} fill={K.fill} stroke={K.ink} />
          <path d="M150 60 L150 130" stroke={K.S} stroke-width="4" />
          <Lbl x={150} y={50} s={10} c={K.S}>specchio</Lbl>
          <circle cx={100} cy={96} r={14} fill={K.fill} stroke={K.ink} /><Lbl x={100} y={128} s={10}>mano sana</Lbl>
          <circle cx={200} cy={96} r={14} fill={K.fill} stroke={K.S} stroke-dasharray="3 3" /><Lbl x={220} y={148} s={10} c={K.S}>il riflesso: sembra l'altra mano</Lbl>
          <Lbl x={168} y={30} s={10.5} it>il cervello «vede» muovere la mano persa</Lbl>
        </g>
      }
      return <g>
        <path d="M40 140 H296" stroke={K.ink} />
        <Lbl x={168} y={24} s={10.5} b c={K.ink}>chi chiede antidolorifici</Lbl>
        <Bar x={80} base={140} h={40} w={60} c={K.S} label="soldati feriti" />
        <Bar x={196} base={140} h={92} w={60} c={K.R} label="civili, ferite simili" />
        <Lbl x={168} y={176} s={10} it>stessa ferita, significato diverso</Lbl>
      </g>
    }} />
}

// ---------- Miti sul cervello (4 miti) ----------
export function MitiCervello ({ mode }) {
  const M = [
    ['«Usiamo solo il 10% del cervello»', 'Usiamo praticamente tutto, anche se non tutto insieme.'],
    ['«Ognuno impara meglio nel suo stile»', 'Le preferenze esistono, ma adattarsi allo «stile» non migliora i risultati.'],
    ['«Destra creativa, sinistra logica»', 'Ci sono specializzazioni, ma nessuno è «a cervello destro» o «sinistro».'],
    ['«Mozart rende più intelligenti»', 'Un piccolo effetto per pochi minuti in un compito, che si replica male.']
  ]
  const phases = M.map(([a, b], j) => ({ k: ['10%', 'Stili', 'Destra/sinistra', 'Mozart'][j], note: b }))
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="Miti sul cervello"
    caption="Quattro neuromiti diffusi e che cosa dice la ricerca."
    draw={(i) => <g>
      <rect x={20} y={24} width={296} height={50} rx={6} fill={K.paper} stroke={K.R} stroke-width="1.4" />
      <Lbl x={168} y={54} s={12} b c={K.ink}>{M[i][0]}</Lbl>
      <g transform="translate(290 30) rotate(12)"><rect x={-30} y={-12} width={60} height={22} rx={3} fill="none" stroke={K.R} stroke-width="2" /><Lbl x={0} y={4} s={11} b c={K.R}>FALSO</Lbl></g>
      <Arrow x1={168} y1={80} x2={168} y2={100} />
      <foreignObject x={20} y={104} width={296} height={70}>
        <div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Literata,Georgia,serif;font-size:13px;line-height:1.4;color:var(--d-plus);text-align:center">{M[i][1]}</div>
      </foreignObject>
    </g>} />
}
