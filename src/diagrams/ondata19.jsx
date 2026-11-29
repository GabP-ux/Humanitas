// Schemi dell'ondata 19: filosofia moderna e contemporanea.
import { K, Lbl, Arrow, ArrowQ, Box, Bubble, Stages } from './kit'

const Fig1 = ({ x, y, c = K.ink, fill = K.fill, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op} class="k-ease">
    <circle cx="0" cy="-14" r="5" fill={fill} stroke={c} stroke-width="1.3" />
    <path d="M-7 8 C-7 -4 -4 -7 0 -7 C4 -7 7 -4 7 8 Z" fill={fill} stroke={c} stroke-width="1.3" />
  </g>
)

// key: rousseau-educazione -> Rousseau
export function Rousseau ({ mode }) {
  const phases = [
    { k: 'Dalle cose', note: 'Educazione negativa: l\'adulto non predica, protegge e lascia che il bambino impari dalle conseguenze naturali delle sue azioni.' },
    { k: 'Le tappe', note: 'Prima il corpo e i sensi, poi la ragione legata alle cose concrete, infine la ragione astratta, la morale e la vita sociale.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="L'educazione secondo Rousseau"
    caption="Schema semplificato dell'«Emilio»; le età delle tappe sono indicative."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Fig1 x={70} y={130} s={1.7} c={K.muted} />
          <Bubble x={14} y={40} w={110} h={26} tx={70} ty={96} text="«non si fa!»" c={K.muted} s={11} dash="3 3" />
          <path d="M20 30 L130 74" stroke={K.R} stroke-width="1.6" />
          <Fig1 x={210} y={140} s={1.1} c={K.S} />
          <rect x={250} y={120} width={30} height={30} fill={K.minus} opacity=".5" stroke={K.minus} />
          <Arrow x1={220} y1={130} x2={246} y2={130} c={K.S} anim />
          <ArrowQ x1={264} y1={116} cx={248} cy={84} x2={216} y2={112} c={K.plus} anim />
          <Lbl x={250} y={74} s={10.5} c={K.plus}>la conseguenza insegna</Lbl>
          <Lbl x={70} y={170} s={10} it c={K.muted}>la predica no</Lbl>
        </g>
      }
      const T = [['corpo e sensi', 'fino a 12 anni', K.plus], ['ragione concreta', '12–15', K.S], ['morale e società', '15–20', K.priv]]
      return <g>
        <Arrow x1={20} y1={150} x2={318} y2={150} c={K.ink} />
        {T.map(([a, b, c], j) => <g key={a}>
          <Fig1 x={60 + j * 104} y={120} s={0.9 + j * 0.3} c={c} />
          <Lbl x={60 + j * 104} y={40} s={10.5} b c={c}>{a}</Lbl><Lbl x={60 + j * 104} y={170} s={10} it>{b}</Lbl>
        </g>)}
      </g>
    }} />
}

// key: hume-passioni -> HumePassioni
export function HumePassioni ({ mode }) {
  const phases = [
    { k: 'Scopi e mezzi', note: 'La passione stabilisce dove voglio arrivare; la ragione trova la strada. Senza un desiderio, la ragione da sola non muove all\'azione.' },
    { k: 'Senza emozioni', note: 'Damasio descrisse pazienti con lesioni prefrontali che ragionavano bene ma, privi di segnali emotivi, restavano bloccati anche davanti a scelte banali.' }
  ]
  const Heart = ({ x, y, c }) => <path d={`M${x} ${y + 10} C${x - 18} ${y - 4} ${x - 10} ${y - 16} ${x} ${y - 6} C${x + 10} ${y - 16} ${x + 18} ${y - 4} ${x} ${y + 10}Z`} fill={c} opacity=".6" stroke={c} />
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="La ragione e le passioni secondo Hume"
    caption="Il secondo esempio viene dalle neuroscienze del Novecento."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Heart x={50} y={60} c={K.R} /><Lbl x={50} y={92} s={10.5} c={K.R}>passione</Lbl>
          <Arrow x1={74} y1={60} x2={270} y2={60} c={K.R} anim /><circle cx={290} cy={60} r={14} fill="none" stroke={K.R} stroke-width="2" /><circle cx={290} cy={60} r={5} fill={K.R} />
          <Lbl x={170} y={50} s={10.5} c={K.R}>sceglie lo scopo</Lbl>
          <path d="M40 150 C100 110 140 170 200 136 S270 120 290 80" fill="none" stroke={K.S} stroke-width="2" stroke-dasharray="5 4" class="k-flow" />
          <Lbl x={130} y={176} s={10.5} c={K.S}>la ragione trova la strada</Lbl>
        </g>
      }
      return <g>
        <Fig1 x={168} y={120} s={1.7} />
        <Box x={14} y={40} w={96} h={34} label="martedì?" c={K.S} s={11} />
        <Box x={226} y={40} w={96} h={34} label="giovedì?" c={K.S} s={11} />
        <ArrowQ x1={150} y1={90} cx={130} cy={70} x2={112} y2={62} c={K.muted} dash="3 3" />
        <ArrowQ x1={186} y1={90} cx={206} cy={70} x2={224} y2={62} c={K.muted} dash="3 3" />
        <Lbl x={168} y={36} s={11} b c={K.muted}>?</Lbl>
        <Lbl x={168} y={170} s={10.5} it>ragionamento intatto, nessuna preferenza</Lbl>
      </g>
    }} />
}

// key: hegel-riconoscimento -> Hegel
export function Hegel ({ mode }) {
  const phases = [
    { k: 'La lotta', note: 'Due coscienze vogliono essere riconosciute come libere e si affrontano rischiando la vita.' },
    { k: 'Padrone e servo', note: 'Chi teme di più la morte cede e diventa servo. Il padrone gode dei prodotti senza lavorare.' },
    { k: 'Il rovesciamento', note: 'Il servo, lavorando, trasforma il mondo e si riconosce in ciò che fa; il padrone dipende da lui. Il vero riconoscimento può essere solo reciproco.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3200} label="La dialettica servo-padrone"
    caption="Schema semplificato di una parabola della «Fenomenologia dello spirito»."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Fig1 x={110} y={110} s={1.8} c={K.S} /><Fig1 x={226} y={110} s={1.8} c={K.R} />
          <Arrow x1={130} y1={96} x2={196} y2={96} c={K.S} anim /><Arrow x1={206} y1={110} x2={140} y2={110} c={K.R} anim />
          <Lbl x={168} y={40} s={10.5} it>«riconoscimi!»</Lbl><Lbl x={168} y={170} s={10.5} it>rischiando la vita</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <rect x={60} y={74} width={70} height={10} fill={K.ink} opacity=".3" />
          <Fig1 x={95} y={60} s={1.6} c={K.S} /><Lbl x={95} y={104} s={10.5} c={K.S}>padrone</Lbl>
          <Fig1 x={236} y={150} s={1.2} c={K.R} /><Lbl x={236} y={176} s={10.5} c={K.R}>servo</Lbl>
          <rect x={150} y={120} width={22} height={22} fill={K.minus} opacity=".6" />
          <Arrow x1={176} y1={128} x2={120} y2={86} c={K.minus} anim />
          <Lbl x={146} y={176} s={10} it>i frutti del lavoro</Lbl>
        </g>
      }
      return <g>
        <Fig1 x={95} y={140} s={1.2} c={K.S} op={0.5} /><Lbl x={95} y={170} s={10} c={K.S}>dipende</Lbl>
        <Fig1 x={236} y={90} s={1.6} c={K.R} />
        <path d="M210 150 h56 v-20 l-28 -16 l-28 16 z" fill={K.minus} opacity=".35" stroke={K.minus} />
        <Arrow x1={236} y1={104} x2={236} y2={124} c={K.R} anim />
        <ArrowQ x1={124} y1={136} cx={170} cy={120} x2={206} y2={136} c={K.muted} dash="3 3" />
        <Lbl x={236} y={40} s={10.5} c={K.R}>lavorando forma il mondo</Lbl><Lbl x={236} y={56} s={10.5} c={K.R}>e se stesso</Lbl>
      </g>
    }} />
}

// key: nietzsche -> Nietzsche
export function Nietzsche ({ mode }) {
  const phases = [
    { k: 'Dio è morto', note: 'Il fondamento che reggeva i valori europei è crollato. Il rischio è il nichilismo: sentire che niente vale più.' },
    { k: 'Genealogia', note: 'Per i nobili «buono» era ciò che erano loro, e «cattivo» il misero. Per risentimento i deboli rovesciarono i valori: buoni gli umili, malvagi i potenti.' },
    { k: 'Prospettive', note: 'Non c\'è uno sguardo da nessun luogo: ogni conoscenza è un\'interpretazione da una prospettiva.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3200} label="Tre idee di Nietzsche"
    caption="Schema semplificato; Nietzsche è letto in modi molto diversi."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <path d="M120 160 h96 v-12 h-10 v-40 h10 v-12 h-96 v12 h10 v40 h-10 z" fill={K.fill} stroke={K.ink} />
          <Lbl x={168} y={80} s={22} c={K.muted}>?</Lbl>
          {['bene', 'verità', 'dovere'].map((w, j) => <g key={w} class="k-pulse" style={{ animationDelay: j * 0.4 + 's' }}><Lbl x={60 + j * 108} y={40} s={11} c={K.priv} it>{w}</Lbl></g>)}
          <Lbl x={168} y={182} s={10} it>su che cosa si reggono ora i valori?</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <Lbl x={84} y={26} s={11} b c={K.S}>morale dei signori</Lbl>
          <Box x={20} y={40} w={128} h={34} label="buono = noi, i forti" c={K.S} s={10.5} />
          <Box x={20} y={90} w={128} h={34} label="cattivo = il misero" c={K.muted} s={10.5} />
          <Lbl x={252} y={26} s={11} b c={K.R}>morale degli schiavi</Lbl>
          <Box x={188} y={40} w={128} h={34} label="malvagio = i potenti" c={K.R} s={10.5} />
          <Box x={188} y={90} w={128} h={34} label="buono = noi, gli umili" c={K.plus} s={10.5} />
          <Arrow x1={152} y1={110} x2={184} y2={60} c={K.R} anim />
          <Lbl x={168} y={160} s={10.5} it c={K.R}>il risentimento rovescia i valori</Lbl>
        </g>
      }
      return <g>
        <rect x={146} y={74} width={44} height={44} fill={K.minus} opacity=".35" stroke={K.minus} transform="rotate(20 168 96)" />
        {[[40, 50, 'qui'], [300, 60, 'lì'], [60, 160, 'da sotto'], [290, 160, 'da lontano']].map(([x, y, t]) => <g key={t}>
          <circle cx={x} cy={y} r={6} fill={K.priv} /><Arrow x1={x} y1={y} x2={x + (168 - x) * 0.6} y2={y + (96 - y) * 0.6} c={K.priv} dash="3 3" />
          <Lbl x={x} y={y + (y > 100 ? 20 : -12)} s={10} c={K.priv}>{t}</Lbl></g>)}
      </g>
    }} />
}

// key: william-james -> WilliamJames
export function WilliamJames ({ mode }) {
  const phases = [
    { k: 'Flusso', note: 'La coscienza non è una catena di pezzi separati: è un fiume, con un centro vivo e una frangia di sensazioni vaghe ai margini.' },
    { k: 'Pragmatismo', note: 'Per capire un\'idea, chiediti quali differenze pratiche farebbe se fosse vera. Se non ne fa nessuna, la disputa è vuota.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="William James"
    caption="Schema semplificato dei «Principi di psicologia» e del «Pragmatismo»."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <g opacity=".45">{[0, 1, 2, 3, 4].map(j => <ellipse key={j} cx={44 + j * 30} cy={44} rx={16} ry={9} fill="none" stroke={K.muted} stroke-width="2" />)}
            <path d="M20 24 L184 64" stroke={K.R} stroke-width="1.6" /></g>
          <Lbl x={260} y={48} s={10.5} it c={K.muted}>non una catena…</Lbl>
          <path d="M10 130 C80 100 140 160 200 124 S290 100 326 130" fill="none" stroke={K.S} stroke-width="14" opacity=".18" />
          <path d="M10 130 C80 100 140 160 200 124 S290 100 326 130" fill="none" stroke={K.S} stroke-width="2" class="k-flow" />
          {[['caffè', 60, 116], ['la lettera', 150, 136], ['un ricordo', 240, 112]].map(([t, x, y]) => <Lbl key={t} x={x} y={y - 16} s={10} c={K.priv} it>{t}</Lbl>)}
          <Lbl x={168} y={176} s={10.5} c={K.S}>…ma un fiume</Lbl>
        </g>
      }
      return <g>
        <Box x={14} y={66} w={96} h={40} label="un'idea" c={K.priv} s={12} />
        <Arrow x1={112} y1={86} x2={170} y2={50} c={K.priv} anim /><Arrow x1={112} y1={86} x2={170} y2={122} c={K.priv} anim />
        <Box x={174} y={30} w={148} h={36} label="che cosa cambia?" c={K.plus} s={11} />
        <Box x={174} y={106} w={148} h={36} label="niente: disputa vuota" c={K.muted} s={10.5} />
      </g>
    }} />
}

// key: fenomenologia -> Fenomenologia
export function Fenomenologia ({ mode }) {
  const phases = [
    { k: 'Intenzionalità', note: 'La coscienza è sempre coscienza di qualcosa. La stessa mela può essere percepita, ricordata o immaginata: cambia il modo in cui si dà.' },
    { k: 'Epoché', note: 'Si mette tra parentesi la domanda «esiste davvero?» (senza negarla) e si descrive con cura come l\'esperienza si presenta.' }
  ]
  const Apple = ({ x, y, c, dash }) => <g><circle cx={x} cy={y} r={14} fill={c} opacity=".35" stroke={c} stroke-dasharray={dash} /><path d={`M${x} ${y - 14} q3 -8 8 -9`} stroke={K.plus} fill="none" stroke-width="1.6" /></g>
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="La fenomenologia di Husserl"
    caption="Schema semplificato del metodo fenomenologico."
    draw={(i) => {
      if (i === 0) {
        const M = [['percepisco', K.R, undefined], ['ricordo', K.S, '3 3'], ['immagino', K.priv, '1 3']]
        return <g>
          <Fig1 x={50} y={110} s={1.7} />
          {M.map(([t, c, d], j) => <g key={t}><Arrow x1={70} y1={92} x2={196} y2={44 + j * 50} c={c} dash={d} />
            <Apple x={218} y={44 + j * 50} c={c} dash={d} /><Lbl x={240} y={48 + j * 50} s={10} c={c} a="start">{t}</Lbl></g>)}
          <Lbl x={130} y={180} s={10.5} it>sempre coscienza di qualcosa</Lbl>
        </g>
      }
      return <g>
        <path d="M70 40 q-20 0 -20 20 v60 q0 20 20 20 M266 40 q20 0 20 20 v60 q0 20 -20 20" fill="none" stroke={K.priv} stroke-width="2.4" />
        <Lbl x={168} y={70} s={11} it c={K.muted}>esiste davvero?</Lbl>
        <path d="M110 66 H226" stroke={K.muted} stroke-width="1.2" />
        <Apple x={168} y={110} c={K.R} />
        <Lbl x={168} y={166} s={10.5} c={K.priv}>descrivere come appare</Lbl>
      </g>
    }} />
}

// key: merleau-ponty -> MerleauPonty
export function MerleauPonty ({ mode }) {
  const phases = [
    { k: 'Il bastone', note: 'Con l\'abitudine il cieco non sente più il bastone nella mano: sente il marciapiede in punta al bastone. Lo strumento entra nel corpo vissuto.' },
    { k: 'Avere ed essere', note: 'Il medico guarda il mio corpo come un oggetto; io lo vivo come il punto da cui guardo, tocco e mi muovo.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Il corpo vissuto secondo Merleau-Ponty"
    caption="Esempi dalla «Fenomenologia della percezione»."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Fig1 x={90} y={110} s={2} />
          <path d="M104 106 L200 160" stroke={K.ink} stroke-width="2.2" />
          <path d="M20 164 H316" stroke={K.ink} />
          <circle cx={202} cy={161} r={10} fill={K.R} opacity=".25" class="k-pulse" />
          <circle cx={106} cy={106} r={7} fill="none" stroke={K.muted} stroke-dasharray="2 2" />
          <Lbl x={240} y={140} s={10.5} c={K.R} a="start">qui si sente</Lbl>
          <Lbl x={120} y={70} s={10} c={K.muted} a="start">qui no</Lbl>
        </g>
      }
      return <g>
        <path d="M168 24 V170" stroke={K.line} stroke-dasharray="3 4" />
        <Lbl x={84} y={30} s={11} b c={K.S}>ho un corpo</Lbl>
        <Fig1 x={84} y={120} s={2} c={K.S} />
        <circle cx={40} cy={90} r={10} fill="none" stroke={K.S} /><path d="M47 97 l10 10" stroke={K.S} stroke-width="2" />
        <Lbl x={84} y={172} s={10} it>oggetto, visto da fuori</Lbl>
        <Lbl x={252} y={30} s={11} b c={K.R}>sono un corpo</Lbl>
        <Fig1 x={232} y={120} s={2} c={K.R} />
        <Arrow x1={248} y1={88} x2={310} y2={72} c={K.R} anim /><Arrow x1={248} y1={100} x2={310} y2={120} c={K.R} anim />
        <Lbl x={252} y={172} s={10} it>punto da cui percepisco</Lbl>
      </g>
    }} />
}

// key: giochi-linguistici -> GiochiLinguistici
export function GiochiLinguistici ({ mode }) {
  const phases = [
    { k: '«Lastra!»', note: 'Il muratore grida «lastra!» e l\'aiutante gliela porta: la parola non descrive, fa parte di un\'azione comune. Il significato è l\'uso.' },
    { k: 'Somiglianze', note: 'Scacchi, calcio, solitario, girotondo: nessun tratto comune a tutti, ma una rete di somiglianze che si incrociano, come in una famiglia.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="I giochi linguistici di Wittgenstein"
    caption="Esempi dalle «Ricerche filosofiche»; i tratti dei giochi sono scelti a titolo d'esempio."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Fig1 x={70} y={130} s={1.7} c={K.R} /><Bubble x={20} y={40} w={100} h={26} tx={70} ty={96} text="«lastra!»" c={K.R} s={12} />
          <Fig1 x={260} y={130} s={1.7} c={K.S} />
          <rect x={196} y={112} width={40} height={12} fill={K.minus} opacity=".6" stroke={K.minus} class="k-ease" />
          <Arrow x1={190} y1={118} x2={100} y2={118} c={K.S} anim />
          <Lbl x={168} y={176} s={10.5} it>la parola è una mossa nel lavoro comune</Lbl>
        </g>
      }
      const G = ['scacchi', 'calcio', 'solitario', 'girotondo'], F = ['vincere', 'in gruppo', 'abilità', 'regole', 'palla']
      const M = [[1, 0, 1, 1, 0], [1, 1, 1, 1, 1], [1, 0, 1, 1, 0], [0, 1, 0, 0, 0]]
      return <g>
        {F.map((f, k) => <Lbl key={f} x={130 + k * 44} y={30} s={10} c={K.priv}>{f}</Lbl>)}
        {G.map((g, j) => <g key={g}><Lbl x={14} y={64 + j * 30} s={10.5} a="start" b c={K.ink}>{g}</Lbl>
          {M[j].map((v, k) => v ? <circle key={k} cx={130 + k * 44} cy={60 + j * 30} r={6} fill={K.priv} opacity=".7" /> : <circle key={k} cx={130 + k * 44} cy={60 + j * 30} r={6} fill="none" stroke={K.line} />)}</g>)}
        <Lbl x={168} y={182} s={10} it>nessun tratto comune a tutti, ma una rete</Lbl>
      </g>
    }} />
}

// key: de-beauvoir -> DeBeauvoir
export function DeBeauvoir ({ mode }) {
  const phases = [
    { k: 'L\'Altro', note: 'L\'uomo si presenta come la norma, l\'essere umano in generale; la donna viene definita in rapporto a lui, come «l\'Altro».' },
    { k: 'Si diventa', note: 'Giochi, educazione, aspettative e ruoli insegnano alle bambine un modo di essere: ciò che sembra natura è in gran parte cultura.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Il secondo sesso di Simone de Beauvoir"
    caption="Schema semplificato del «Secondo sesso»."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <circle cx={130} cy={96} r={56} fill={K.S} opacity=".1" stroke={K.S} />
          <Fig1 x={130} y={104} s={2} c={K.S} /><Lbl x={130} y={30} s={10.5} c={K.S}>la norma: «l'uomo»</Lbl>
          <Fig1 x={262} y={110} s={1.6} c={K.R} /><Lbl x={262} y={150} s={10.5} c={K.R}>l'Altro</Lbl>
          <Arrow x1={190} y1={100} x2={244} y2={104} c={K.S} dash="4 3" />
          <Lbl x={262} y={170} s={10} it>definita rispetto a lui</Lbl>
        </g>
      }
      return <g>
        <Fig1 x={40} y={130} s={1} c={K.R} /><Fig1 x={168} y={130} s={1.4} c={K.R} /><Fig1 x={296} y={130} s={1.8} c={K.R} />
        <Arrow x1={60} y1={130} x2={146} y2={130} c={K.ink} /><Arrow x1={190} y1={130} x2={272} y2={130} c={K.ink} />
        {[['bambole', 104, 40], ['«fai la brava»', 104, 64], ['aspettative', 232, 40], ['ruoli', 232, 64]].map(([t, x, y]) => <g key={t}>
          <Lbl x={x} y={y} s={10} it c={K.priv}>{t}</Lbl><Arrow x1={x} y1={y + 6} x2={x} y2={118} c={K.priv} dash="2 3" op={0.6} /></g>)}
        <Lbl x={168} y={174} s={10.5} it>«donna non si nasce, lo si diventa»</Lbl>
      </g>
    }} />
}

// key: arendt-male -> Arendt
export function Arendt ({ mode }) {
  const phases = [
    { k: 'Il funzionario', note: 'Eichmann si presentava come un burocrate che aveva eseguito ordini e rispettato la legge, parlando per frasi fatte.' },
    { k: 'Smettere di pensare', note: 'Per Arendt pensare è un dialogo con se stessi: «che cosa sto facendo?». Chi non se lo chiede può partecipare a qualunque cosa.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="La banalità del male"
    caption="Le ricerche successive hanno mostrato che Eichmann era un antisemita convinto."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <path d="M70 130 h140 v8 h-140 z" fill={K.fill} stroke={K.ink} /><path d="M80 138 v30 M200 138 v30" stroke={K.ink} />
          <Fig1 x={140} y={112} s={1.6} c={K.muted} />
          {[0, 1, 2].map(j => <rect key={j} x={168 + j * 10} y={118 - j * 4} width={26} height={12} fill={K.paper} stroke={K.ink} />)}
          <Bubble x={190} y={40} w={136} h={26} tx={150} ty={84} text="«eseguivo ordini»" c={K.muted} s={11} />
          <Lbl x={70} y={40} s={10.5} it>non un mostro</Lbl>
        </g>
      }
      return <g>
        <Fig1 x={90} y={120} s={1.7} c={K.priv} />
        <Bubble x={20} y={30} w={140} h={26} tx={90} ty={86} text="che cosa sto facendo?" c={K.priv} s={10.5} />
        <ArrowQ x1={110} y1={108} cx={130} cy={150} x2={76} y2={140} c={K.priv} anim />
        <Lbl x={90} y={176} s={10} c={K.priv}>pensa: dialogo con sé</Lbl>
        <Fig1 x={250} y={120} s={1.7} c={K.muted} />
        <Arrow x1={270} y1={110} x2={320} y2={110} c={K.muted} />
        <Lbl x={250} y={176} s={10} c={K.muted}>esegue senza chiedersi</Lbl>
      </g>
    }} />
}

// key: industria-culturale -> IndustriaCulturale
export function IndustriaCulturale ({ mode }) {
  const phases = [
    { k: 'In serie', note: 'Film, canzoni e programmi seguono formule standard, prodotti come merci per fasce di pubblico. Secondo Horkheimer e Adorno, abituano ad accettare il mondo com\'è.' },
    { k: 'Tre letture', note: 'Stuart Hall obiettò che il pubblico non è passivo: lo stesso messaggio può essere accettato, negoziato o letto contro le intenzioni di chi lo ha fatto.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="L'industria culturale e i suoi critici"
    caption="Due posizioni a confronto: Scuola di Francoforte e cultural studies."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <path d="M20 140 V80 l20 -14 v14 l20 -14 v14 l20 -14 v74 z" fill={K.fill} stroke={K.ink} />
          <path d="M84 120 H220" stroke={K.ink} stroke-width="2" />
          {[0, 1, 2, 3].map(j => <rect key={j} x={96 + j * 32} y={104} width={20} height={14} rx={2} fill={K.R} opacity=".55" />)}
          <Arrow x1={222} y1={120} x2={244} y2={120} c={K.R} anim />
          {[0, 1, 2].map(j => <Fig1 key={j} x={264 + j * 24} y={130} s={1} c={K.muted} />)}
          <Lbl x={200} y={76} s={10} it>tutti uguali, con piccole varianti</Lbl>
          <Lbl x={288} y={160} s={10} c={K.muted}>pubblico</Lbl>
        </g>
      }
      const L = [['accettata', K.plus], ['negoziata', K.minus], ['oppositiva', K.R]]
      return <g>
        <rect x={20} y={80} width={60} height={34} rx={3} fill={K.paper} stroke={K.ink} /><Lbl x={50} y={102} s={10.5}>messaggio</Lbl>
        {L.map(([t, c], j) => <g key={t}><Arrow x1={82} y1={97} x2={190} y2={44 + j * 50} c={c} anim />
          <Fig1 x={210} y={52 + j * 50} s={1.1} c={c} /><Lbl x={230} y={50 + j * 50} s={10.5} a="start" c={c}>{t}</Lbl></g>)}
      </g>
    }} />
}

// key: mill-liberta -> MillLiberta
export function MillLiberta ({ mode }) {
  const phases = [
    { k: 'Il danno', note: 'Ciò che riguarda solo me resta libero, anche se mi fa male; si può limitare solo ciò che danneggia gli altri.' },
    { k: 'La parola', note: 'Un\'opinione zittita può essere vera, o in parte vera; e anche se falsa, discuterla impedisce che la verità diventi un dogma.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Mill e la libertà"
    caption="Schema semplificato di «Sulla libertà»."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <circle cx={100} cy={96} r={60} fill={K.plus} opacity=".1" stroke={K.plus} stroke-dasharray="4 4" />
          <Fig1 x={100} y={108} s={1.7} c={K.plus} /><Lbl x={100} y={56} s={10.5} c={K.plus}>riguarda solo me</Lbl>
          <Lbl x={100} y={146} s={11} b c={K.plus}>libero</Lbl>
          <Arrow x1={160} y1={100} x2={236} y2={100} c={K.R} anim />
          <Fig1 x={262} y={110} s={1.5} c={K.ink} /><Lbl x={262} y={150} s={11} b c={K.R}>danno: limitabile</Lbl>
        </g>
      }
      const C = [['può essere vera', K.plus], ['può essere in parte vera', K.minus], ['falsa: tiene viva la verità', K.S]]
      return <g>
        <Fig1 x={40} y={110} s={1.6} c={K.R} /><Bubble x={10} y={36} w={70} h={24} tx={40} ty={76} text="opinione" c={K.R} s={10.5} />
        {C.map(([t, c], j) => <Box key={t} x={110} y={30 + j * 48} w={214} h={36} label={t} c={c} s={10.5} />)}
      </g>
    }} />
}
