// Schemi dei pacchetti Antropologia e Filosofia.
import { K, Lbl, Arrow, ArrowQ, Box, Bubble, Person, Stages } from './kit'

// pacchetto regalo
const Gift = ({ x, y, c = K.R, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-10" y="-8" width="20" height="16" rx="1.5" fill={K.paper} stroke={c} stroke-width="1.5" />
    <path d="M0 -8 V8 M-10 -1 H10" stroke={c} stroke-width="1.3" />
    <path d="M0 -8 C-6 -16 -10 -10 0 -8 C10 -10 6 -16 0 -8" fill="none" stroke={c} stroke-width="1.3" />
  </g>
)
// piccola figura umana (per gruppi)
const Fig1 = ({ x, y, c = K.ink, fill = K.fill, s = 1, op = 1, badge }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op} class="k-ease">
    <circle cx="0" cy="-14" r="5" fill={fill} stroke={c} stroke-width="1.3" />
    <path d="M-7 8 C-7 -4 -4 -7 0 -7 C4 -7 7 -4 7 8 Z" fill={fill} stroke={c} stroke-width="1.3" />
    {badge && <path d="M0 -26 l2 4 4.4 .6 -3.2 3 .8 4.4 -4 -2.1 -4 2.1 .8 -4.4 -3.2 -3 4.4 -.6z" fill={K.gold} stroke={K.ink} stroke-width=".6" />}
  </g>
)

// ---------- Il dono e l'anello kula ----------
export function Dono ({ mode }) {
  const phases = [
    { k: 'Dare', note: 'Obbligo di dare: per stringere o confermare un legame si offre qualcosa.' },
    { k: 'Ricevere', note: 'Obbligo di ricevere: rifiutare il dono è un\'offesa, quasi rifiutare la relazione. Accettandolo, chi riceve resta in debito.' },
    { k: 'Ricambiare', note: 'Obbligo di ricambiare: più tardi e in altra forma. Il debito che passa avanti e indietro tiene vivo il legame.' },
    { k: 'Anello kula', note: 'Nelle isole Trobriand (Malinowski, 1922) le collane di conchiglia girano in senso orario e i bracciali in senso antiorario, da partner a partner. Nessuno li tiene per sempre.' }
  ]
  return <Stages mode={mode} phases={phases} h={190} ms={2800} label="Il dono secondo Mauss e l'anello kula"
    caption="Il dono crea un legame (la linea tra le persone) che si rafforza a ogni scambio. Kula: schema semplificato, senza la geografia reale."
    draw={(i) => i < 3
      ? <g>
        <Person x={56} y={90} s={1.05} />
        <Person x={280} y={90} s={1.05} flip />
        <Lbl x={56} y={160} s={11.5} b>A</Lbl><Lbl x={280} y={160} s={11.5} b>B</Lbl>
        <path d="M86 140 H250" stroke={K.gold} stroke-width={1 + i * 1.6} stroke-dasharray={i < 2 ? '4 4' : 'none'} class="k-ease" />
        <Lbl x={168} y={156} c={K.gold} s={11} it>{['inizia un legame', 'B è in debito', 'il legame si rafforza'][i]}</Lbl>
        {i === 0 && <g><ArrowQ x1={88} y1={60} cx={168} cy={20} x2={248} y2={60} c={K.R} anim /><g class="k-slide" style={{ '--dx': '110px' }}><Gift x={110} y={46} /></g>
          <Lbl x={168} y={20} c={K.R} s={12} b>dare</Lbl></g>}
        {i === 1 && <g class="k-fade-in"><Gift x={238} y={122} s={1.2} /><Lbl x={168} y={78} c={K.S} s={12} b>ricevere</Lbl>
          <Lbl x={168} y={98} s={11} it>(rifiutare = offendere)</Lbl></g>}
        {i === 2 && <g class="k-fade-in"><Gift x={238} y={122} s={1} />
          <ArrowQ x1={248} y1={66} cx={168} cy={24} x2={88} y2={66} c={K.plus} anim />
          <Gift x={168} y={44} c={K.plus} s={1.15} />
          <Lbl x={168} y={20} c={K.plus} s={12} b>ricambiare, più tardi</Lbl></g>}
      </g>
      : <g class="k-fade-in">
        {[0, 1, 2, 3, 4, 5].map(j => {
          const a = (j * 60 - 90) * Math.PI / 180; const x = 168 + 66 * Math.cos(a), y = 98 + 66 * Math.sin(a)
          return <g key={j}><ellipse cx={x} cy={y} rx="15" ry="9" fill={K.fill} stroke={K.ink} stroke-width="1.2" /><Fig1 x={x} y={y + 2} s={0.5} /></g>
        })}
        {[0, 1, 2, 3, 4, 5].map(j => {
          const a1 = (j * 60 - 90 + 14), a2 = (j * 60 - 30 - 14), am = (j * 60 - 60)
          const pt = (a, r) => [168 + r * Math.cos(a * Math.PI / 180), 98 + r * Math.sin(a * Math.PI / 180)]
          const [x1, y1] = pt(a1, 84), [x2, y2] = pt(a2, 84), [cx, cy] = pt(am, 96)
          const [u1, v1] = pt(a2, 48), [u2, v2] = pt(a1, 48), [ux, uy] = pt(am, 40)
          return <g key={j}><ArrowQ x1={x1} y1={y1} cx={cx} cy={cy} x2={x2} y2={y2} c={K.R} w={1.6} head={6} />
            <ArrowQ x1={u1} y1={v1} cx={ux} cy={uy} x2={u2} y2={v2} c={K.S} w={1.6} head={6} /></g>
        })}
        <g class="k-rot" style={{ transformOrigin: '168px 98px' }}><circle cx={168} cy={10} r="4.5" fill={K.R} /><circle cx={168} cy={186} r="4.5" fill={K.R} /></g>
        <g class="k-rot-rev" style={{ transformOrigin: '168px 98px' }}><circle cx={168} cy={54} r="4" fill="none" stroke={K.S} stroke-width="2" /><circle cx={168} cy={142} r="4" fill="none" stroke={K.S} stroke-width="2" /></g>
        <Lbl x={6} y={20} a="start" c={K.R} s={11.5} b>collane</Lbl><Lbl x={6} y={34} a="start" c={K.R} s={10.5} it>senso orario</Lbl>
        <Lbl x={330} y={20} a="end" c={K.S} s={11.5} b>bracciali</Lbl><Lbl x={330} y={34} a="end" c={K.S} s={10.5} it>senso antiorario</Lbl>
      </g>} />
}

// ---------- Riti di passaggio ----------
export function Riti ({ mode }) {
  const phases = [
    { k: 'Prima', note: 'La persona (in rosso) fa parte della comunità con la sua condizione di prima: per esempio, è ancora considerata un ragazzo.' },
    { k: 'Separazione', note: 'Riti di separazione: viene allontanata dal gruppo e dal ruolo di prima. Spesso cambia abiti, aspetto o luogo.' },
    { k: 'Margine', note: 'La fase liminale, sulla soglia: non è più ciò che era e non ancora ciò che sarà. Chi la vive insieme stringe un legame forte (communitas).' },
    { k: 'Aggregazione', note: 'Riti di aggregazione: rientra nella comunità con una condizione nuova (la stella), riconosciuta da tutti.' }
  ]
  const pos = [[56, 112], [104, 112], [168, 112], [282, 112]]
  return <Stages mode={mode} phases={phases} h={176} label="Le tre fasi dei riti di passaggio di van Gennep"
    caption="Van Gennep (1909): separazione → margine → aggregazione. La zona tratteggiata è la soglia (limen)."
    draw={(i) => <g>
      <rect x={4} y={34} width={104} height={110} rx="6" fill={K.paper} stroke={K.ink} stroke-width="1.3" />
      <rect x={116} y={34} width={104} height={110} rx="6" fill={K.fill} stroke={K.priv} stroke-width="1.5" stroke-dasharray="5 4" />
      <rect x={228} y={34} width={104} height={110} rx="6" fill={K.paper} stroke={K.ink} stroke-width="1.3" />
      <Lbl x={56} y={26} s={11.5} b>comunità · prima</Lbl>
      <Lbl x={168} y={26} c={K.priv} s={11.5} b>soglia</Lbl>
      <Lbl x={280} y={26} s={11.5} b>comunità · dopo</Lbl>
      {[[28, 76], [56, 66], [84, 78], [32, 124], [80, 124]].map(([x, y], j) => <Fig1 key={'a' + j} x={x} y={y} s={0.8} />)}
      {[[252, 76], [280, 64], [308, 78], [256, 124], [306, 124]].map(([x, y], j) => <Fig1 key={'b' + j} x={x} y={y} s={0.8} badge={j === 1 || j === 3} />)}
      {i === 2 && [[144, 90], [194, 90]].map(([x, y], j) => <Fig1 key={'c' + j} x={x} y={y} s={0.8} c={K.priv} fill={K.paper} />)}
      {i === 2 && <Lbl x={168} y={136} c={K.priv} s={10.5} it>communitas</Lbl>}
      <Fig1 x={pos[i][0]} y={pos[i][1] - (i === 2 ? 4 : 0)} s={0.95} c={K.R} fill={i === 2 ? K.paper : K.R} badge={i === 3} />
      {i === 1 && <Arrow x1={72} y1={136} x2={112} y2={136} c={K.R} anim />}
      <path d="M12 164 H324" stroke={K.ink} stroke-width="1" />
      {['separazione', 'margine', 'aggregazione'].map((l, j) => <Lbl key={l} x={112 + j * 56} y={160} s={10} c={i === j + 1 ? K.R : K.muted} b={i === j + 1}>{l}</Lbl>)}
    </g>} />
}

// ---------- Relativismo culturale ----------
export function Relativismo ({ mode }) {
  const phases = [
    { k: 'Etnocentrismo', note: 'L\'osservatore misura un\'usanza altrui con il metro della propria cultura: ciò che non somiglia al suo gli sembra strano o sbagliato.' },
    { k: 'Scala unica', note: 'Nell\'Ottocento molti studiosi (per esempio Morgan, 1877) mettevano i popoli su una sola scala, da «selvaggi» a «civilizzati», con l\'Europa in cima.' },
    { k: 'Tante storie', note: 'Boas rifiuta la scala: ogni cultura ha una sua storia, fatta di contatti, ambienti ed eventi diversi. Non sono gradini, sono strade parallele.' },
    { k: 'Contesto', note: 'Per capire un\'usanza bisogna guardarla dal suo contesto: che significato ha e a che cosa serve per chi la pratica. Capire non vuol dire approvare.' }
  ]
  return <Stages mode={mode} phases={phases} h={180} ms={2800} label="Etnocentrismo e relativismo culturale"
    caption="Schema concettuale. «Selvaggi, barbari, civilizzati» sono le categorie dell'evoluzionismo ottocentesco, oggi abbandonate."
    draw={(i) => <g>
      {(i === 0 || i === 3) && <g class="k-fade-in">
        <Person x={50} y={88} s={1} />
        <Lbl x={50} y={156} s={11} it>osservatore</Lbl>
        {i === 3 && <circle cx={236} cy={90} r={76} fill="none" stroke={K.plus} stroke-width="1.6" stroke-dasharray="5 4" />}
        <Box x={186} y={66} w={100} h={48} c={K.S} label="un'usanza" sub="di un altro popolo" s={12} />
        {i === 0 ? <g>
          <rect x={92} y={84} width={84} height={12} fill={K.minus} opacity=".25" stroke={K.minus} />
          {[0, 1, 2, 3, 4, 5, 6].map(j => <path key={j} d={`M${96 + j * 12} 84 v6`} stroke={K.minus} />)}
          <Lbl x={134} y={78} c={K.minus} s={10.5}>il proprio metro</Lbl>
          <Bubble x={74} y={10} w={94} h={26} tx={62} ty={52} text="«Che strano!»" c={K.minus} s={12} />
        </g> : <g>
          {[['storia', 236, 30], ['significati', 168, 128], ['funzione', 300, 128]].map(([l, x, y]) => <Lbl key={l} x={x} y={y} c={K.plus} s={11} b>{l}</Lbl>)}
          <Arrow x1={84} y1={90} x2={156} y2={90} c={K.plus} anim />
          <Bubble x={60} y={12} w={110} h={26} tx={62} ty={52} text="«Qui ha senso»" c={K.plus} s={12} />
        </g>}
      </g>}
      {i === 1 && <g class="k-fade-in">
        <path d="M120 170 V18 M216 170 V18" stroke={K.ink} stroke-width="1.6" />
        {[150, 100, 50].map((y, j) => <g key={y}><path d={`M120 ${y} H216`} stroke={K.ink} stroke-width="1.6" />
          <Lbl x={168} y={y - 8} s={12} c={j === 2 ? K.minus : K.ink2}>{['«selvaggi»', '«barbari»', '«civilizzati»'][j]}</Lbl></g>)}
        <path d="M100 16 L236 170 M236 16 L100 170" stroke={K.R} stroke-width="2" opacity=".55" />
        <Lbl x={290} y={90} s={11} it c={K.R}>scala rifiutata</Lbl>
      </g>}
      {i === 2 && <g class="k-fade-in">
        <circle cx={40} cy={96} r="6" fill={K.ink} />
        <Lbl x={40} y={124} s={10.5} it>origini comuni</Lbl>
        {[['cultura A', 30], ['cultura B', 72], ['cultura C', 114], ['cultura D', 156]].map(([l, y], j) => (
          <g key={l}><path d={`M46 96 C110 96 120 ${y} 180 ${y} S 240 ${y + (j % 2 ? 8 : -8)} 262 ${y}`} fill="none" stroke={[K.R, K.S, K.plus, K.priv][j]} stroke-width="2" />
            <Lbl x={266} y={y + 4} a="start" s={10.5} c={[K.R, K.S, K.plus, K.priv][j]} b>{l}</Lbl></g>))}
        <Lbl x={170} y={176} s={11} it>storie diverse, nessuna «in cima»</Lbl>
      </g>}
    </g>} />
}

// ---------- Il mito della caverna ----------
const FX = 210, FY = 132, WX = 46     // fuoco e bordo della parete di fondo
const proj = (ox, oy) => FY + (oy - FY) * (FX - WX) / (FX - ox)   // ombra sulla parete: proiezione dal fuoco
export function Caverna ({ mode }) {
  const phases = [
    { k: 'Le ombre', note: 'I prigionieri, incatenati, vedono solo la parete di fondo. Il fuoco alle loro spalle proietta le ombre degli oggetti portati dietro il muretto: per loro sono la realtà.' },
    { k: 'Liberato', note: 'Uno viene liberato e costretto a voltarsi: vede il fuoco e gli oggetti veri. La luce lo abbaglia e all\'inizio crede ancora che le ombre fossero più reali.' },
    { k: 'Fuori', note: 'Trascinato fuori lungo la salita, vede prima riflessi e ombre, poi le cose, infine il sole, che rende visibile ogni cosa: per Platone, l\'idea del Bene.' },
    { k: 'Il ritorno', note: 'Se tornasse giù, al buio non vedrebbe più le ombre e gli altri lo deriderebbero: «sei salito per rovinarti gli occhi». Potrebbero perfino ucciderlo, come Socrate.' }
  ]
  const vase = [[146, 104], [150, 120]]   // cima e base del vaso
  const y1 = proj(150, 104), y2 = proj(150, 120)
  return <Stages mode={mode} phases={phases} h={190} ms={3000} label="Il mito della caverna di Platone, in sezione"
    caption="Sezione della caverna: la grandezza e la posizione dell'ombra sono calcolate proiettando dal fuoco. L'ombra (a sinistra) è vista di fronte."
    draw={(i) => <g>
      {/* caverna */}
      <path d="M10 166 V22 Q10 12 24 12 H230 Q258 12 262 40 L330 4 V36 L274 92 V166 Z" fill={K.fill} stroke={K.ink} stroke-width="1.4" />
      <path d="M274 92 L330 36 V4" fill="none" stroke={K.ink} stroke-width="1.4" />
      <circle cx={318} cy={20} r="9" fill={K.gold} opacity={i >= 2 ? 1 : 0.5} />
      {i >= 2 && <g stroke={K.gold} stroke-width="1.2">{[0, 1, 2, 3, 4, 5, 6, 7].map(j => <path key={j} d={`M${318 + 12 * Math.cos(j * 0.785)} ${20 + 12 * Math.sin(j * 0.785)} l${5 * Math.cos(j * 0.785)} ${5 * Math.sin(j * 0.785)}`} />)}</g>}
      {/* parete di fondo vista di fronte */}
      <rect x={14} y={18} width={32} height={146} fill={K.paper} stroke={K.ink} stroke-width="1" opacity=".9" />
      <Lbl x={30} y={182} s={10}>parete</Lbl>
      <g opacity={i === 0 || i === 1 ? 1 : 0.5} class="k-flicker" style={{ transformOrigin: '30px 132px' }}>
        <path d={`M24 ${y1} H36 C38 ${y1 + 8} 44 ${(y1 + y2) / 2} 40 ${y2 - 6} L36 ${y2} H24 L20 ${y2 - 6} C16 ${(y1 + y2) / 2} 22 ${y1 + 8} 24 ${y1} Z`} fill={K.ink} opacity=".8" />
      </g>
      {/* raggi dal fuoco attraverso il vaso */}
      {i === 0 && <g stroke={K.gold} stroke-width="1" stroke-dasharray="3 3"><path d={`M${FX} ${FY} L${WX} ${y1}`} /><path d={`M${FX} ${FY} L${WX} ${y2}`} /></g>}
      {/* muretto, vaso, portatore */}
      <rect x={140} y={124} width={14} height={42} fill={K.paper} stroke={K.ink} stroke-width="1.3" />
      <Lbl x={147} y={180} s={10}>muretto</Lbl>
      <path d={`M${vase[0][0]} ${vase[0][1]} H154 C156 108 158 114 154 120 H146 C142 114 144 108 146 104 Z`} fill={K.minus} stroke={K.ink} stroke-width="1" />
      <path d="M150 120 L160 160" stroke={K.ink} stroke-width="1.4" />
      {/* fuoco */}
      <g class="k-flicker" style={{ transformOrigin: `${FX}px 160px` }}>
        <path d={`M${FX - 12} 162 C${FX - 14} 146 ${FX - 4} 140 ${FX - 2} 124 C${FX + 6} 138 ${FX + 14} 146 ${FX + 12} 162 Z`} fill={K.gold} stroke={K.R} stroke-width="1.2" />
      </g>
      <Lbl x={FX} y={180} s={10}>fuoco</Lbl>
      {/* prigionieri (guardano la parete, a sinistra) */}
      {[64, 92, 120].map((x, j) => {
        const freed = j === 2 && (i === 1)
        if (j === 2 && i === 2) return null
        return <g key={x}>
          <g transform={freed ? `translate(${x} 138)` : `translate(${x} 138)`}><Person x={0} y={0} s={0.5} flip={!freed} /></g>
          {!freed && <path d={`M${x - 8} 162 h16`} stroke={K.ink} stroke-width="2" stroke-dasharray="2 2" />}
          {freed && <g stroke={K.gold} stroke-width="1.2">{[-0.5, 0, 0.5].map(a => <path key={a} d={`M${x + 12} ${126 + a * 10} l10 ${a * 6}`} />)}</g>}
        </g>
      })}
      {i === 2 && <g class="k-fade-in"><g transform="translate(298 52)"><Person x={0} y={0} s={0.42} /></g><Lbl x={304} y={124} s={10.5} it c={K.gold}>fuori: il sole</Lbl></g>}
      {i === 3 && <g class="k-fade-in"><Bubble x={60} y={30} w={130} h={24} tx={84} ty={112} text="«ti sei rovinato gli occhi»" c={K.R} s={10.5} /></g>}
    </g>} />
}

// ---------- Tabula rasa ----------
export function TabulaRasa ({ mode }) {
  const phases = [
    { k: 'Foglio bianco', note: 'Alla nascita la mente non ha idee innate: è come un foglio bianco, capace però di ricevere ed elaborare.' },
    { k: 'Sensazione', note: 'Dai sensi arrivano le idee semplici: rosso, rotondo, dolce, liscio.' },
    { k: 'Riflessione', note: 'La mente osserva le proprie operazioni e ne ricava altre idee semplici: pensare, dubitare, volere.' },
    { k: 'Idee complesse', note: 'La mente combina le idee semplici in idee complesse: rosso + rotondo + dolce + liscio = «mela».' }
  ]
  const simple = [['rosso', 150, 62], ['rotondo', 186, 82], ['dolce', 150, 102], ['liscio', 186, 122]]
  return <Stages mode={mode} phases={phases} h={176} label="La mente come tabula rasa secondo Locke"
    caption="Locke (1690): sensazione e riflessione portano idee semplici, che la mente combina in idee complesse."
    draw={(i) => <g>
      <path d="M124 26 H214 V150 Q196 142 180 150 Q160 158 124 150 Z" fill={K.paper} stroke={K.ink} stroke-width="1.5" />
      <Lbl x={169} y={20} s={11.5} b>la mente</Lbl>
      {i === 0 && <><Lbl x={169} y={86} s={11} it c={K.muted}>nessuna idea</Lbl><Lbl x={169} y={100} s={11} it c={K.muted}>innata</Lbl></>}
      {/* sensi */}
      <g opacity={i >= 1 ? 1 : 0.35} class="k-ease">
        <path d="M18 58 Q34 46 50 58 Q34 70 18 58 Z" fill={K.paper} stroke={K.S} stroke-width="1.4" /><circle cx={34} cy={58} r="4" fill={K.S} />
        <Lbl x={34} y={80} c={K.S} s={10.5}>vista</Lbl>
        <path d="M24 112 Q34 100 44 112 Q44 124 34 124 Q24 124 24 112 Z" fill={K.paper} stroke={K.S} stroke-width="1.4" />
        <Lbl x={34} y={140} c={K.S} s={10.5}>gusto, tatto</Lbl>
        <Lbl x={34} y={30} c={K.S} s={11.5} b>sensazione</Lbl>
        {i >= 1 && <><Arrow x1={56} y1={60} x2={120} y2={70} c={K.S} anim /><Arrow x1={50} y1={114} x2={120} y2={108} c={K.S} anim /></>}
      </g>
      {i >= 1 && simple.map(([l, x, y]) => <Lbl key={l} x={x - 2} y={y} s={11.5} c={K.S} class="k-fade-in" a="middle">{l}</Lbl>)}
      {i >= 2 && <g class="k-fade-in">
        <ArrowQ x1={214} y1={50} cx={262} cy={30} x2={216} y2={84} c={K.priv} anim />
        <Lbl x={262} y={22} c={K.priv} s={11.5} b>riflessione</Lbl>
        <Lbl x={169} y={44} c={K.priv} s={10.5} it>pensare · dubitare</Lbl>
      </g>}
      {i === 3 && <g class="k-fade-in">
        <path d="M218 58 Q232 60 232 92 Q232 124 218 126" fill="none" stroke={K.R} stroke-width="1.4" />
        <Arrow x1={234} y1={92} x2={250} y2={92} c={K.R} anim />
        <Box x={252} y={72} w={78} h={40} c={K.R} label="«mela»" sub="idea complessa" s={13} />
      </g>}
    </g>} />
}

// ---------- La stanza cinese ----------
export function StanzaCinese ({ mode }) {
  const phases = [
    { k: 'Domanda', note: 'Da fuori, una persona che parla cinese scrive una domanda («Come stai?») e la infila nella fessura.' },
    { k: 'Regole', note: 'Dentro, chi non sa il cinese confronta le forme dei segni con il manuale: «se ricevi questi segni, scrivi questi altri». Lavora solo sulle forme.' },
    { k: 'Risposta', note: 'Copia i segni indicati («Sto bene») e li passa fuori. La risposta è corretta.' },
    { k: 'Da fuori', note: 'Chi è fuori è convinto che dentro qualcuno capisca il cinese. Ma chi è dentro non sa che cosa ha scritto: per Searle, sintassi non è semantica.' }
  ]
  const Sheet = ({ x, y, t, c = K.S }) => <g transform={`translate(${x} ${y})`}><rect x="-32" y="-12" width="64" height="24" rx="2" fill={K.paper} stroke={c} stroke-width="1.4" /><Lbl x={0} y={5} c={c} s={13}>{t}</Lbl></g>
  return <Stages mode={mode} phases={phases} h={186} ms={2800} label="L'esperimento mentale della stanza cinese di Searle"
    caption="Esperimento mentale di Searle (1980). I segni cinesi sono trattati solo come forme: «你好吗？» = «come stai?», «我很好» = «sto bene»."
    draw={(i) => <g>
      <rect x={118} y={16} width={212} height={150} rx="3" fill={K.fill} stroke={K.ink} stroke-width="1.8" />
      <rect x={114} y={84} width={8} height={24} fill={K.paper} stroke={K.ink} />
      <Lbl x={224} y={182} s={10.5}>la stanza</Lbl>
      <Person x={46} y={92} s={1} mouth={i === 3} />
      <Lbl x={46} y={160} s={10.5} it>parla cinese</Lbl>
      <Person x={226} y={100} s={0.95} />
      <Lbl x={226} y={160} s={10.5} it>non sa il cinese</Lbl>
      {/* manuale */}
      <path d="M270 92 l26 -6 l26 6 v34 l-26 -6 l-26 6 z" fill={K.paper} stroke={K.ink} stroke-width="1.4" />
      <path d="M296 86 v34" stroke={K.ink} />
      <Lbl x={296} y={142} s={10.5}>manuale</Lbl>
      {i === 0 && <g class="k-fade-in"><Sheet x={80} y={60} t="你好吗？" /><Arrow x1={92} y1={74} x2={116} y2={94} c={K.S} anim /></g>}
      {i === 1 && <g class="k-fade-in">
        <Sheet x={176} y={62} t="你好吗？" />
        <ArrowQ x1={204} y1={56} cx={250} cy={40} x2={280} y2={84} c={K.muted} dash="3 3" />
        <rect x={178} y={22} width={150} height={22} rx="2" fill={K.paper} stroke={K.ink} stroke-width="1" />
        <Lbl x={253} y={37} s={10.5}>se 你好吗？ → scrivi 我很好</Lbl>
      </g>}
      {i === 2 && <g class="k-fade-in"><Sheet x={176} y={62} t="我很好" c={K.R} /><Arrow x1={150} y1={70} x2={112} y2={84} c={K.R} anim /><Sheet x={86} y={52} t="我很好" c={K.R} /></g>}
      {i === 3 && <g class="k-fade-in">
        <Bubble x={8} y={14} w={100} h={28} tx={50} ty={60} text="«Capisce!»" c={K.plus} s={13} />
        <Bubble x={152} y={26} w={150} h={26} tx={226} ty={66} text="«Che cosa ho scritto?»" c={K.priv} dash="4 3" s={11.5} />
        <Lbl x={160} y={120} s={11} c={K.ink2} it>sintassi</Lbl><Lbl x={160} y={134} s={11} c={K.ink2} it>≠ semantica</Lbl>
      </g>}
    </g>} />
}

// ---------- Il problema mente-corpo ----------
export function MenteCorpo ({ mode }) {
  const phases = [
    { k: 'Dualismo', note: 'Cartesio: due sostanze diverse, la mente che pensa e il corpo esteso nello spazio. Interagiscono, secondo lui, nella ghiandola pineale. Ma come può qualcosa di non fisico muovere la materia?' },
    { k: 'Comporta­mentismo', note: 'Ryle (1949): la mente non è un «fantasma nella macchina». Dire che qualcuno è intelligente o ha sete significa descrivere come tende a comportarsi.' },
    { k: 'Identità', note: 'Teoria dell\'identità (Place, Smart): uno stato mentale è uno stato del cervello. Il dolore «è» una certa attività dei neuroni, come il fulmine «è» una scarica elettrica.' },
    { k: 'Funziona­lismo', note: 'Funzionalismo (Putnam e altri): uno stato mentale è definito dal ruolo che svolge tra cause ed effetti. Lo stesso ruolo potrebbe essere svolto da neuroni o, in teoria, da circuiti di silicio.' }
  ]
  return <Stages mode={mode} phases={phases} h={176} ms={3000} label="Quattro risposte al problema mente-corpo"
    caption="Confronto molto semplificato di quattro posizioni: ognuna ha molte varianti e il dibattito è aperto."
    draw={(i) => <g key={i} class="k-fade-in">
      {i === 0 && <g>
        <Box x={14} y={40} w={120} h={80} c={K.priv} label="mente" sub="pensa, non è estesa" />
        <Box x={202} y={40} w={120} h={80} c={K.ink} label="corpo" sub="esteso, non pensa" fill={K.fill} />
        <Arrow x1={136} y1={72} x2={200} y2={72} c={K.R} anim /><Arrow x1={200} y1={90} x2={136} y2={90} c={K.R} anim />
        <circle cx={168} cy={81} r="5" fill={K.gold} stroke={K.ink} />
        <Lbl x={168} y={140} s={11} it>ghiandola pineale?</Lbl>
      </g>}
      {i === 1 && <g>
        <g opacity=".45"><path d="M40 108 C40 60 60 40 74 40 C88 40 108 60 108 108 L98 98 L90 108 L82 98 L74 108 L66 98 L58 108 L50 98 Z" fill="none" stroke={K.priv} stroke-width="1.6" stroke-dasharray="4 3" />
          <circle cx={64} cy={66} r="3" fill={K.priv} /><circle cx={84} cy={66} r="3" fill={K.priv} /></g>
        <path d="M34 44 L114 116 M114 44 L34 116" stroke={K.R} stroke-width="2" opacity=".6" />
        <Lbl x={74} y={140} c={K.priv} s={11} it>«fantasma nella macchina»</Lbl>
        <Box x={168} y={30} w={156} h={30} c={K.ink} label="corpo che si comporta" s={11.5} fill={K.fill} />
        {['beve quando ha sete', 'risolve problemi', 'evita il dolore'].map((t, j) => <g key={t}><Arrow x1={190} y1={62} x2={196 + j * 52} y2={92} c={K.R} w={1.2} head={5} /><Lbl x={200 + j * 50} y={108 + (j % 2) * 16} s={10} c={K.R}>{t}</Lbl></g>)}
      </g>}
      {i === 2 && <g>
        <circle cx={140} cy={82} r="54" fill="none" stroke={K.priv} stroke-width="1.8" />
        <circle cx={196} cy={82} r="54" fill="none" stroke={K.ink} stroke-width="1.8" />
        <circle cx={168} cy={82} r="54" fill={K.fill} opacity=".7" class="k-blink" />
        <Lbl x={168} y={78} s={12.5} b>dolore</Lbl><Lbl x={168} y={96} s={16} d>=</Lbl><Lbl x={168} y={112} s={11}>attività dei neuroni</Lbl>
        <Lbl x={84} y={150} c={K.priv} s={11} it>mentale</Lbl><Lbl x={252} y={150} s={11} it>cerebrale</Lbl>
      </g>}
      {i === 3 && <g>
        <Box x={8} y={34} w={80} h={40} c={K.S} label="causa" sub="una puntura" />
        <Box x={128} y={30} w={80} h={48} c={K.priv} label="stato X" sub="«dolore»" />
        <Box x={248} y={34} w={80} h={40} c={K.R} label="effetto" sub="ritrae la mano" />
        <Arrow x1={88} y1={54} x2={126} y2={54} c={K.ink} anim /><Arrow x1={208} y1={54} x2={246} y2={54} c={K.ink} anim />
        <Box x={68} y={124} w={86} h={30} c={K.ink} label="neuroni" s={11.5} fill={K.fill} />
        <Box x={182} y={124} w={86} h={30} c={K.ink} label="silicio?" s={11.5} fill={K.fill} dash="4 3" />
        <Arrow x1={111} y1={122} x2={154} y2={82} c={K.muted} w={1.2} dash="3 3" /><Arrow x1={225} y1={122} x2={182} y2={82} c={K.muted} w={1.2} dash="3 3" />
        <Lbl x={168} y={172} s={10.5} it>conta il ruolo, non la materia</Lbl>
      </g>}
    </g>} />
}
