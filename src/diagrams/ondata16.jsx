// Schemi dell'ondata 16: potere, scambio, conflitto. Fasi quante ne servono.
import { K, Lbl, Arrow, ArrowQ, Box, Bubble, Person, Stages } from './kit'

const Fig1 = ({ x, y, c = K.ink, fill = K.fill, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op} class="k-ease">
    <circle cx="0" cy="-14" r="5" fill={fill} stroke={c} stroke-width="1.3" />
    <path d="M-7 8 C-7 -4 -4 -7 0 -7 C4 -7 7 -4 7 8 Z" fill={fill} stroke={c} stroke-width="1.3" />
  </g>
)
const Chain = ({ y, items, c, cross }) => <g>
  {items.map((l, j) => <g key={l}><Box x={10 + j * 110} y={y} w={96} h={30} label={l} c={c} s={10.5} />{j < items.length - 1 && <Arrow x1={108 + j * 110} y1={y + 15} x2={118 + j * 110} y2={y + 15} w={1.2} head={5} />}</g>)}
  {cross && <path d={`M10 ${y + 15} H326`} stroke={K.R} stroke-width="2" />}
</g>

// ---------- Debito (2) ----------
export function Debito ({ mode }) {
  const phases = [
    { k: 'Due storie', note: 'I manuali: baratto, poi moneta, poi credito. Gli antropologi: prima crediti e debiti tra persone che si conoscono, poi moneta, poi di nuovo credito.' },
    { k: 'Il condono', note: 'Nella Mesopotamia antica i re proclamavano periodicamente la cancellazione dei debiti, per evitare la schiavitù per debiti.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Il debito secondo Graeber"
    caption="Schema semplificato delle tesi di David Graeber (2011)."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Lbl x={168} y={22} s={10.5} it c={K.muted}>il racconto dei manuali (mai osservato)</Lbl>
          <Chain y={32} items={['baratto', 'moneta', 'credito']} c={K.muted} cross />
          <Lbl x={168} y={104} s={10.5} it c={K.plus}>ciò che trovano storici e antropologi</Lbl>
          <Chain y={114} items={['credito', 'moneta', 'credito']} c={K.plus} />
        </g>
      }
      return <g>
        {[0, 1, 2, 3].map(k => <g key={k}><rect x={40 + k * 30} y={60} width={24} height={34} rx={3} fill={K.minus} opacity=".55" stroke={K.ink} />
          {[0, 1, 2].map(r => <path key={r} d={`M${44 + k * 30} ${68 + r * 8} h16`} stroke={K.ink} stroke-width=".6" />)}</g>)}
        <Lbl x={95} y={116} s={10.5}>tavolette dei debiti</Lbl>
        <Arrow x1={170} y1={77} x2={210} y2={77} c={K.plus} anim />
        <path d="M230 50 l60 60 M290 50 l-60 60" stroke={K.plus} stroke-width="4" />
        <Lbl x={260} y={140} s={11} b c={K.plus}>tutto cancellato</Lbl>
      </g>
    }} />
}

// ---------- Resistenza (2) ----------
export function Resistenza ({ mode }) {
  const phases = [
    { k: 'In pubblico', note: 'Davanti al proprietario: rispetto e obbedienza. Ma il lavoro va un po\' più lento, e qualcosa sparisce.' },
    { k: 'In privato', note: 'Tra loro: ironia, critiche, storie che rovesciano i ruoli. È il «copione nascosto».' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Le armi dei deboli"
    caption="Schema semplificato delle idee di James C. Scott."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Fig1 x={70} y={110} s={1.6} c={K.R} />
          <path d="M58 76 l6 -8 l6 8 l6 -8 l6 8 z" fill={K.gold} />
          {[180, 230, 280].map(x => <g key={x}><g transform={`rotate(-18 ${x} 120)`}><Fig1 x={x} y={120} s={1.1} c={K.S} /></g></g>)}
          <Bubble x={170} y={20} w={150} h={28} tx={230} ty={86} text="«certo, signore»" c={K.S} s={11} />
          <Lbl x={230} y={168} s={10} it>e intanto, si lavora piano</Lbl>
        </g>
      }
      return <g>
        {[110, 168, 226].map(x => <Fig1 key={x} x={x} y={130} s={1.2} c={K.S} />)}
        <Bubble x={60} y={30} w={220} h={36} tx={168} ty={98} text="«ha detto che il raccolto è scarso… per lui!»" c={K.priv} s={10.5} />
        <Lbl x={168} y={170} s={10.5} it>il copione nascosto</Lbl>
      </g>
    }} />
}

// ---------- Guerra e violenza (2) ----------
export function GuerraViolenza ({ mode }) {
  const phases = [
    { k: 'Due tesi', note: 'Guerra antica (Keeley): violenza tra gruppi frequente anche senza Stati. Guerra recente (Fry e Söderberg): tra i cacciatori-raccoglitori nomadi, uccisioni soprattutto per dispute personali.' },
    { k: 'Le tracce', note: 'L\'archeologia trova violenza tra gruppi già tra i cacciatori-raccoglitori, ma fortificazioni e massacri diventano molto più frequenti con agricoltura e Stati. Curva indicativa.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Guerra e violenza"
    caption="Schema semplificato di un dibattito ancora aperto."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Box x={10} y={40} w={150} h={70} label="guerra antica" sub="violenza tra gruppi ovunque" c={K.R} s={11} />
          <Box x={176} y={40} w={150} h={70} label="guerra recente" sub="soprattutto liti personali" c={K.S} s={11} />
          <Lbl x={85} y={130} s={10} it>Keeley, 1996</Lbl><Lbl x={251} y={130} s={10} it>Fry e Söderberg, 2013</Lbl>
        </g>
      }
      return <g>
        <path d="M30 20 V150 H316" stroke={K.ink} fill="none" />
        <path d="M30 140 C120 136 170 130 200 110 S260 50 310 40" fill="none" stroke={K.R} stroke-width="2.2" />
        <path d="M190 24 V150" stroke={K.plus} stroke-dasharray="3 4" />
        <Lbl x={194} y={22} s={10} a="start" c={K.plus}>agricoltura</Lbl>
        <Lbl x={36} y={16} s={9.5} a="start">tracce di guerra</Lbl>
        <Lbl x={100} y={168} s={10}>cacciatori-raccoglitori</Lbl><Lbl x={270} y={168} s={10}>villaggi e Stati</Lbl>
      </g>
    }} />
}

// ---------- Risolvere i conflitti (2) ----------
export function DirittoConflitti ({ mode }) {
  const phases = [
    { k: 'Il mediatore', note: 'Tra i Nuer, dopo un omicidio, il «capo dalla pelle di leopardo» trattava tra le famiglie un risarcimento in bestiame, per evitare la vendetta.' },
    { k: 'Punire o riparare', note: 'La giustizia penale chiede: quale legge è stata violata, chi è colpevole, quale pena? Quella riparativa: chi è stato ferito, che cosa serve, chi deve rimediare?' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Risolvere i conflitti"
    caption="Schema semplificato di forme diverse di giustizia."
    draw={(i) => {
      if (i === 0) {
        return <g>
          {[60, 84].map(x => <Fig1 key={x} x={x} y={120} s={1.1} c={K.R} />)}
          {[252, 276].map(x => <Fig1 key={x} x={x} y={120} s={1.1} c={K.S} />)}
          <Fig1 x={168} y={90} s={1.4} c={K.gold} />
          <ArrowQ x1={100} y1={110} cx={130} cy={70} x2={152} y2={84} c={K.muted} w={1.2} />
          <ArrowQ x1={236} y1={110} cx={206} cy={70} x2={184} y2={84} c={K.muted} w={1.2} />
          <Lbl x={168} y={48} s={10.5} c={K.gold} b>mediatore</Lbl>
          {[0, 1, 2].map(k => <ellipse key={k} cx={140 + k * 28} cy={150} rx={10} ry={6} fill={K.minus} opacity=".7" />)}
          <Lbl x={168} y={176} s={10} it>risarcimento in bestiame</Lbl>
        </g>
      }
      return <g>
        <Box x={10} y={30} w={150} h={110} label="" c={K.R} />
        <Lbl x={85} y={52} s={11} b c={K.R}>punire</Lbl>
        {['quale legge?', 'chi è colpevole?', 'quale pena?'].map((l, j) => <Lbl key={l} x={85} y={78 + j * 20} s={10}>{l}</Lbl>)}
        <Box x={176} y={30} w={150} h={110} label="" c={K.plus} />
        <Lbl x={251} y={52} s={11} b c={K.plus}>riparare</Lbl>
        {['chi è stato ferito?', 'che cosa serve?', 'chi rimedia?'].map((l, j) => <Lbl key={l} x={251} y={78 + j * 20} s={10}>{l}</Lbl>)}
      </g>
    }} />
}

// ---------- Lavoro e tempo (2) ----------
export function LavoroTempo ({ mode }) {
  const phases = [
    { k: 'Tempo dei compiti', note: 'Prima delle fabbriche: lavoro irregolare, intenso quando serve, mescolato con la vita, legato a stagioni e luce.' },
    { k: 'Tempo dell\'orologio', note: 'In fabbrica il lavoro di molti va sincronizzato: orari, campane, multe per i ritardi. Il tempo diventa denaro.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Lavoro e tempo"
    caption="Schema semplificato delle idee di E. P. Thompson (1967)."
    draw={(i) => {
      const X = (h) => 30 + h * 11.5
      return <g>
        <path d="M30 140 H306" stroke={K.ink} />
        {[0, 6, 12, 18, 24].map(h => <Lbl key={h} x={X(h)} y={156} s={9.5}>{h}:00</Lbl>)}
        {i === 0 && [[5, 3, 70], [9, 1.5, 30], [13, 4, 90], [19, 1, 20]].map(([h, d, v], j) => <rect key={j} x={X(h)} y={140 - v} width={d * 11.5} height={v} fill={K.plus} opacity=".7" />)}
        {i === 1 && <><rect x={X(7)} y={60} width={X(19) - X(7)} height={80} fill={K.S} opacity=".7" />
          <circle cx={X(7)} cy={40} r={12} fill={K.paper} stroke={K.ink} /><path d={`M${X(7)} 40 V32 M${X(7)} 40 h6`} stroke={K.ink} />
          <Lbl x={X(13)} y={104} s={11} b c={K.paper}>12 ore di fabbrica</Lbl></>}
        <Lbl x={168} y={176} s={10.5} it>{i === 0 ? 'quando serve, finché il lavoro è fatto' : 'a orario fisso, con la campana'}</Lbl>
      </g>
    }} />
}

// ---------- Città (2) ----------
export function Citta ({ mode }) {
  const phases = [
    { k: 'Troppi stimoli', note: 'Simmel: la metropoli bombarda di impressioni; per difendersi si diventa riservati e un po\' indifferenti. In cambio, anonimato e libertà.' },
    { k: 'Un mosaico', note: 'La scuola di Chicago: la città come insieme di quartieri con culture proprie, da studiare con l\'etnografia.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="La città"
    caption="Schema semplificato delle idee di Simmel e della scuola di Chicago."
    draw={(i) => {
      if (i === 0) {
        return <g>
          {Array.from({ length: 18 }, (_, j) => <rect key={j} x={20 + (j % 9) * 34} y={j < 9 ? 30 : 140} width={20} height={14} fill={K.minus} opacity={0.3 + (j % 3) * 0.2} />)}
          {Array.from({ length: 10 }, (_, j) => <Arrow key={j} x1={30 + j * 30} y1={j % 2 ? 50 : 136} x2={168 + (j - 5) * 4} y2={j % 2 ? 84 : 110} c={K.R} w={0.8} head={4} />)}
          <Fig1 x={168} y={108} s={1.3} />
          <rect x={156} y={88} width={24} height={4} fill={K.ink} />
          <Lbl x={250} y={100} s={10.5} c={K.ink} it>«blasé»</Lbl>
        </g>
      }
      const Q = [['italiani', K.S], ['artisti', K.priv], ['operai', K.minus], ['banche', K.ink], ['cinesi', K.R], ['studenti', K.plus]]
      return <g>{Q.map(([l, c], j) => <g key={l}><rect x={20 + (j % 3) * 102} y={30 + Math.floor(j / 3) * 70} width={94} height={62} fill={c} opacity=".15" stroke={c} /><Lbl x={67 + (j % 3) * 102} y={66 + Math.floor(j / 3) * 70} s={10.5} c={c} b>{l}</Lbl></g>)}
        <Lbl x={168} y={180} s={9.5} it>quartieri d'esempio, come nella Chicago degli anni '20</Lbl></g>
    }} />
}

// ---------- Sviluppo (2) ----------
export function SviluppoEconomico ({ mode }) {
  const phases = [
    { k: 'Il progetto', note: 'Lesotho (Ferguson, 1990): obiettivo, far crescere l\'agricoltura e il commercio. Risultato: pochi effetti economici, ma più presenza dello Stato nelle campagne.' },
    { k: 'Le capacità', note: 'Sen (1999): lo sviluppo si misura con ciò che le persone possono davvero essere e fare: salute, istruzione, libertà di scelta, non solo reddito.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Lo sviluppo"
    caption="Schema semplificato di due riflessioni sullo sviluppo."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Box x={120} y={14} w={96} h={30} label="progetto" c={K.ink} s={11} />
          <Arrow x1={150} y1={46} x2={84} y2={80} c={K.muted} dash />
          <Arrow x1={186} y1={46} x2={252} y2={80} c={K.R} />
          <Box x={14} y={82} w={140} h={44} label="atteso" sub="più raccolti e commercio" c={K.muted} s={10.5} />
          <Box x={182} y={82} w={140} h={44} label="avvenuto" sub="più Stato nelle campagne" c={K.R} s={10.5} />
          <Lbl x={84} y={146} s={14} c={K.muted}>✗</Lbl><Lbl x={252} y={146} s={14} c={K.R}>!</Lbl>
        </g>
      }
      return <g>
        <Fig1 x={168} y={110} s={1.6} />
        {[['salute', 60, 50], ['istruzione', 276, 50], ['scelte', 60, 160], ['reddito', 276, 160]].map(([l, x, y], j) => <g key={l}><Arrow x1={x + (x < 168 ? 30 : -30)} y1={y} x2={168 + (x < 168 ? -16 : 16)} y2={110 + (y < 100 ? -20 : 10)} c={j === 3 ? K.muted : K.plus} w={1.2} /><Lbl x={x} y={y + 4} s={10.5} c={j === 3 ? K.muted : K.plus}>{l}</Lbl></g>)}
      </g>
    }} />
}

// ---------- Marx (2) ----------
export function MarxAlienazione ({ mode }) {
  const phases = [
    { k: 'Quattro distanze', note: 'Il lavoratore diventa estraneo al prodotto, all\'attività, alle proprie capacità umane e agli altri.' },
    { k: 'Il feticismo', note: 'Nel negozio vediamo un oggetto con un prezzo; non vediamo le persone e i rapporti che lo hanno prodotto.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Marx e l'alienazione"
    caption="Schema semplificato delle idee di Karl Marx."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Fig1 x={168} y={110} s={1.6} c={K.R} />
          {[['prodotto', 60, 40], ['attività', 276, 40], ['capacità', 60, 160], ['altri', 276, 160]].map(([l, x, y]) => <g key={l}><path d={`M${168 + (x < 168 ? -20 : 20)} ${110 + (y < 100 ? -24 : 8)} L${x + (x < 168 ? 34 : -34)} ${y}`} stroke={K.muted} stroke-dasharray="2 5" /><Lbl x={x} y={y + 4} s={10.5} c={K.ink}>{l}</Lbl></g>)}
          <Lbl x={168} y={176} s={10} it>legami che si allentano</Lbl>
        </g>
      }
      return <g>
        <rect x={120} y={50} width={60} height={60} fill={K.S} opacity=".6" stroke={K.ink} />
        <path d="M180 60 l40 -10 v24 z" fill={K.paper} stroke={K.ink} /><Lbl x={204} y={68} s={10} b>€ 9,99</Lbl>
        {[40, 70, 100].map((x, j) => <Fig1 key={x} x={x} y={150} s={0.9} op={0.3} />)}
        <Lbl x={70} y={176} s={10} it c={K.muted}>chi l'ha fatto?</Lbl>
        <Lbl x={240} y={140} s={10.5} it>vediamo il prezzo, non le persone</Lbl>
      </g>
    }} />
}

// ---------- Foucault (2) ----------
export function FoucaultPotere ({ mode }) {
  const phases = [
    { k: 'Due punizioni', note: '1757: un supplizio pubblico. Ottant\'anni dopo: il regolamento di un istituto per giovani detenuti, scandito ora per ora.' },
    { k: 'Il Panopticon', note: 'Una torre al centro, celle tutt\'intorno: chi è dentro non sa quando è osservato, e si comporta sempre come se lo fosse.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Foucault e la disciplina"
    caption="Schema semplificato di «Sorvegliare e punire» (1975)."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Lbl x={84} y={26} s={10.5} b c={K.R}>1757: in piazza</Lbl>
          <Fig1 x={84} y={100} s={1.4} c={K.R} />
          {[40, 128, 56, 112].map((x, j) => <Fig1 key={j} x={x} y={j < 2 ? 140 : 150} s={0.7} c={K.muted} />)}
          <path d="M168 20 V170" stroke={K.line} stroke-dasharray="3 4" />
          <Lbl x={252} y={26} s={10.5} b c={K.S}>1838: l'orario</Lbl>
          {['sveglia', 'preghiera', 'lavoro', 'scuola', 'pasto', 'a letto'].map((l, j) => <Lbl key={l} x={252} y={52 + j * 20} s={10.5}>{['6:00', '6:15', '6:30', '10:45', '13:00', '21:00'][j] + ' ' + l}</Lbl>)}<Lbl x={252} y={176} s={9} it c={K.muted}>orari semplificati</Lbl>
        </g>
      }
      return <g>
        <circle cx={168} cy={96} r={76} fill="none" stroke={K.ink} stroke-width="1.4" />
        {Array.from({ length: 16 }, (_, j) => { const a = j / 16 * 2 * Math.PI; return <g key={j}><path d={`M${168 + 60 * Math.cos(a)} ${96 + 60 * Math.sin(a)} L${168 + 76 * Math.cos(a)} ${96 + 76 * Math.sin(a)}`} stroke={K.ink} /><circle cx={168 + 68 * Math.cos(a + 0.2)} cy={96 + 68 * Math.sin(a + 0.2)} r={3} fill={K.S} /></g> })}
        <circle cx={168} cy={96} r={16} fill={K.ink} opacity=".85" />
        <path d="M168 96 L240 70 A76 76 0 0 1 244 110 Z" fill={K.gold} opacity=".25" class="k-rot" style={{ transformOrigin: '168px 96px' }} />
        <Lbl x={168} y={182} s={10} it>vedere senza essere visti</Lbl>
      </g>
    }} />
}
