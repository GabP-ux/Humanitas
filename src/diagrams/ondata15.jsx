// Schemi dell'ondata 15: identità, corpo, cultura. Fasi quante ne servono.
import { K, Lbl, Arrow, ArrowQ, Box, Bubble, Person, Stages } from './kit'

const Fig1 = ({ x, y, c = K.ink, fill = K.fill, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op} class="k-ease">
    <circle cx="0" cy="-14" r="5" fill={fill} stroke={c} stroke-width="1.3" />
    <path d="M-7 8 C-7 -4 -4 -7 0 -7 C4 -7 7 -4 7 8 Z" fill={fill} stroke={c} stroke-width="1.3" />
  </g>
)

// ---------- Razza come costrutto (2) ----------
export function RazzaCostrutto ({ mode }) {
  const phases = [
    { k: 'Dentro e tra', note: 'Circa l\'85% della variazione genetica umana si trova all\'interno delle popolazioni; solo una piccola parte distingue i grandi gruppi continentali (Lewontin, 1972).' },
    { k: 'Senza confini', note: 'I tratti cambiano gradualmente nello spazio, come il colore della pelle con i raggi ultravioletti: non ci sono linee dove una «razza» finisce e un\'altra comincia.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="La variazione genetica umana"
    caption="Valori arrotondati; la seconda fase è uno schema qualitativo."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <rect x={30} y={70} width={276} height={36} fill={K.fill} stroke={K.ink} />
          <rect x={30} y={70} width={276 * 0.85} height={36} fill={K.S} opacity=".6" />
          <Lbl x={30 + 276 * 0.425} y={93} s={11} b c={K.paper}>~85% dentro le popolazioni</Lbl>
          <Lbl x={290} y={60} s={10} a="end" c={K.R}>tra i grandi gruppi</Lbl>
          <Arrow x1={286} y1={62} x2={290} y2={72} c={K.R} w={1.2} />
          <Lbl x={168} y={140} s={10.5} it>due vicini possono differire più di due lontani</Lbl>
        </g>
      }
      return <g>
        <defs><linearGradient id="skin" x1="0" x2="1"><stop offset="0" stop-color="#5A3A22" /><stop offset=".5" stop-color="#B07A50" /><stop offset="1" stop-color="#EBC9A6" /></linearGradient></defs>
        <rect x={30} y={60} width={276} height={40} fill="url(#skin)" />
        <Lbl x={40} y={124} s={10} a="start">molti UV (equatore)</Lbl><Lbl x={300} y={124} s={10} a="end">pochi UV</Lbl>
        <Lbl x={168} y={44} s={10.5} it>un passaggio continuo, nessun confine netto</Lbl>
      </g>
    }} />
}

// ---------- Etnicità (2) ----------
export function Etnicita ({ mode }) {
  const phases = [
    { k: 'Il confine', note: 'L\'etnicità nasce dal confine noi/loro; per segnarlo bastano pochi segni scelti: un abito, un cibo, una festa.' },
    { k: 'Le usanze cambiano', note: 'Nel tempo le usanze di entrambi i gruppi cambiano, e qualcuno passa dall\'altra parte; il confine resta.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Etnicità e confini"
    caption="Schema semplificato dell'idea di Fredrik Barth (1969)."
    draw={(i) => <g>
      <path d="M168 20 V170" stroke={K.R} stroke-width="2.4" stroke-dasharray="6 4" />
      {[0, 1, 2, 3].map(k => <Fig1 key={'a' + k} x={60 + (k % 2) * 40} y={80 + Math.floor(k / 2) * 50} s={1} c={K.S} />)}
      {[0, 1, 2, 3].map(k => <Fig1 key={'b' + k} x={236 + (k % 2) * 40} y={80 + Math.floor(k / 2) * 50} s={1} c={K.minus} />)}
      {i === 0 && <><Lbl x={80} y={36} s={10.5} c={K.S}>«noi»: questo abito</Lbl><Lbl x={256} y={36} s={10.5} c={K.minus}>«loro»: quel cibo</Lbl></>}
      {i === 1 && <><Lbl x={80} y={36} s={10.5} c={K.S}>nuove usanze</Lbl><Lbl x={256} y={36} s={10.5} c={K.minus}>nuove usanze</Lbl>
        <Fig1 x={190} y={150} s={0.9} c={K.S} /><Arrow x1={140} y1={150} x2={180} y2={150} c={K.muted} w={1.2} /><Lbl x={168} y={182} s={10} it>il confine resta</Lbl></>}
    </g>} />
}

// ---------- Nazione immaginata (2) ----------
export function NazioneImmaginata ({ mode }) {
  const phases = [
    { k: 'Sconosciuti', note: 'Migliaia di persone che non si conosceranno mai leggono lo stesso giornale nella stessa mattina: e ognuno sa che gli altri lo fanno.' },
    { k: 'Confini', note: 'La nazione si immagina limitata (non è tutta l\'umanità) e sovrana, titolare del proprio governo.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Comunità immaginate"
    caption="Schema semplificato delle idee di Benedict Anderson (1983)."
    draw={(i) => {
      if (i === 0) {
        return <g>
          {Array.from({ length: 12 }, (_, j) => { const x = 40 + (j % 6) * 52, y = 70 + Math.floor(j / 6) * 66
            return <g key={j}><Fig1 x={x} y={y} s={0.9} /><rect x={x - 9} y={y - 4} width={18} height={12} fill={K.paper} stroke={K.ink} stroke-width=".6" /></g> })}
          <path d="M40 30 C120 10 220 10 300 30" fill="none" stroke={K.priv} stroke-dasharray="3 4" />
          <Lbl x={168} y={14} s={10.5} c={K.priv} it>«noi» che non ci conosciamo</Lbl>
          <Lbl x={168} y={176} s={10} it>lo stesso giornale, la stessa mattina</Lbl>
        </g>
      }
      return <g>
        <path d="M70 40 C130 20 220 30 270 60 C300 100 280 150 220 160 C160 170 90 160 70 120 C56 90 50 60 70 40 Z" fill={K.fill} stroke={K.R} stroke-width="2" stroke-dasharray="6 3" />
        <path d="M150 90 h36 v20 h-36 z M150 90 l18 -12 l18 12" fill={K.paper} stroke={K.S} />
        <Lbl x={168} y={132} s={10.5} c={K.S}>sovrana</Lbl>
        <Lbl x={300} y={30} s={10.5} a="end" c={K.R}>limitata</Lbl>
      </g>
    }} />
}

// ---------- Famiglie e matrimoni (3) ----------
export function FamiglieMatrimonio ({ mode }) {
  const phases = [
    { k: 'Poliginia', note: 'Un uomo con più mogli: permessa in molte società, praticata di solito da una minoranza di uomini.' },
    { k: 'Poliandria', note: 'Una donna con più mariti, spesso fratelli (Nyinba del Nepal): rara, dove la terra è scarsa e va tenuta unita.' },
    { k: 'Senza matrimonio', note: 'Tra i Na gli amanti si fanno visita di notte; ognuno vive con la famiglia della madre, e i figli crescono con la madre e i suoi fratelli.' }
  ]
  const M = (x, y, c = K.S) => <Fig1 x={x} y={y} s={1.1} c={c} />
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="Famiglie e matrimoni"
    caption="Tre forme tra le molte descritte dagli antropologi."
    draw={(i) => {
      if (i === 0) return <g>{M(168, 60)}{[90, 168, 246].map(x => <g key={x}><path d={`M168 78 L${x} 118`} stroke={K.ink} />{M(x, 138, K.R)}</g>)}<Lbl x={168} y={176} s={10.5} it>un marito, più mogli</Lbl></g>
      if (i === 1) return <g>{M(168, 60, K.R)}{[90, 168, 246].map(x => <g key={x}><path d={`M168 78 L${x} 118`} stroke={K.ink} />{M(x, 138)}</g>)}<path d="M90 160 H246" stroke={K.muted} stroke-dasharray="3 3" /><Lbl x={168} y={178} s={10.5} it>mariti fratelli</Lbl></g>
      return <g>
        <rect x={20} y={50} width={120} height={100} fill={K.fill} stroke={K.ink} />
        <rect x={196} y={50} width={120} height={100} fill={K.fill} stroke={K.ink} />
        {M(60, 120, K.R)}{M(100, 120)}<Fig1 x={80} y={140} s={0.6} c={K.R} />
        {M(256, 120)}
        <Lbl x={80} y={40} s={10} c={K.R}>casa della madre</Lbl><Lbl x={256} y={40} s={10}>casa di lui</Lbl>
        <ArrowQ x1={250} y1={100} cx={190} cy={60} x2={130} y2={100} c={K.priv} dash anim />
        <Lbl x={168} y={176} s={10} it>visite notturne; i figli con la madre e i suoi fratelli</Lbl>
      </g>
    }} />
}

// ---------- Cibo (2) ----------
export function CiboCultura ({ mode }) {
  const phases = [
    { k: 'Da pensare', note: 'Lévi-Strauss e Douglas: le regole alimentari ordinano il mondo in categorie (puro, impuro, nostro, loro) e segnano i confini del gruppo.' },
    { k: 'Da mangiare', note: 'Harris: in India i bovini valgono più vivi che morti, perché tirano l\'aratro, danno latte e sterco per fuoco e campi.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Il cibo tra significato e convenienza"
    caption="Due spiegazioni classiche, oggi spesso combinate."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <circle cx={110} cy={96} r={60} fill={K.plus} opacity=".1" stroke={K.plus} /><Lbl x={110} y={60} s={11} b c={K.plus}>si mangia</Lbl>
          <circle cx={226} cy={96} r={60} fill={K.R} opacity=".1" stroke={K.R} /><Lbl x={226} y={60} s={11} b c={K.R}>non si mangia</Lbl>
          {['pane', 'pesce'].map((l, j) => <Lbl key={l} x={96} y={96 + j * 20} s={10.5}>{l}</Lbl>)}
          {['cani', 'insetti'].map((l, j) => <Lbl key={l} x={240} y={96 + j * 20} s={10.5}>{l}</Lbl>)}
          <Lbl x={168} y={176} s={10} it>(esempi: ogni cultura traccia linee diverse)</Lbl>
        </g>
      }
      return <g>
        <g transform="translate(168 100)"><ellipse cx="0" cy="0" rx="34" ry="18" fill={K.paper} stroke={K.ink} stroke-width="1.4" /><circle cx="36" cy="-12" r="10" fill={K.paper} stroke={K.ink} stroke-width="1.4" /><path d="M-24 18 v16 M24 18 v16 M-10 18 v16 M10 18 v16" stroke={K.ink} stroke-width="1.4" /></g>
        {[['aratro', 60, 50, K.minus], ['latte', 290, 60, K.S], ['sterco: fuoco', 60, 160, K.R], ['sterco: campi', 290, 160, K.plus]].map(([l, x, y, c]) => <g key={l}><Arrow x1={168 + (x < 168 ? -40 : 40)} y1={100 + (y < 100 ? -16 : 16)} x2={x + (x < 168 ? 30 : -30)} y2={y} c={c} w={1.2} /><Lbl x={x} y={y + 4} s={10.5} c={c}>{l}</Lbl></g>)}
      </g>
    }} />
}

// ---------- Corpo come superficie (2) ----------
export function CorpoSegni ({ mode }) {
  const phases = [
    { k: 'Segni', note: 'Pitture, tatuaggi, ornamenti e acconciature dicono età, genere, stato, appartenenza: la «pelle sociale».' },
    { k: 'Passaggi', note: 'Molti segni si ricevono durante i riti di passaggio e rendono visibile, a volte per sempre, il nuovo stato.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Il corpo come superficie sociale"
    caption="Schema generale; i significati cambiano da cultura a cultura."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Fig1 x={168} y={130} s={3.2} />
          {[[152, 136], [184, 136], [168, 84]].map(([x, y], j) => <path key={j} d={`M${x - 6} ${y} l6 -6 l6 6 l-6 6 z`} fill={K.R} opacity=".8" />)}
          {[['clan', 50, 60, 162, 84], ['età', 290, 60, 174, 84], ['stato', 50, 150, 146, 138]].map(([l, x, y, tx, ty]) => <g key={l}><Arrow x1={x + (x < 168 ? 24 : -24)} y1={y} x2={tx} y2={ty} c={K.priv} w={1.1} /><Lbl x={x} y={y + 4} s={10.5} c={K.priv}>{l}</Lbl></g>)}
        </g>
      }
      return <g>
        <Fig1 x={70} y={120} s={1.5} /><Lbl x={70} y={160} s={10.5}>prima</Lbl>
        <Box x={128} y={80} w={80} h={36} label="rito" c={K.priv} s={11} />
        <Arrow x1={98} y1={100} x2={124} y2={100} anim /><Arrow x1={210} y1={100} x2={236} y2={100} anim />
        <Fig1 x={266} y={120} s={1.5} c={K.R} />
        <path d="M258 116 l16 0 M258 122 l16 0" stroke={K.R} stroke-width="1.6" />
        <Lbl x={266} y={160} s={10.5} c={K.R}>dopo, con il segno</Lbl>
      </g>
    }} />
}

// ---------- Modelli di cultura (2) ----------
export function ModelliCultura ({ mode }) {
  const phases = [
    { k: 'L\'arco', note: 'Benedict: ogni cultura sceglie solo alcune delle possibilità umane e le organizza attorno a un tema, come una personalità collettiva.' },
    { k: 'Tre culture', note: 'Zuñi «apollinei» e misurati, Kwakiutl «dionisiaci» e competitivi, Dobu diffidenti. Descrizioni oggi giudicate troppo semplici.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Modelli di cultura"
    caption="Schema semplificato del libro di Ruth Benedict (1934)."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <path d="M30 150 A140 120 0 0 1 306 150" fill="none" stroke={K.muted} stroke-width="10" opacity=".4" />
          {[0.15, 0.35, 0.5, 0.65, 0.85].map((t, j) => { const a = Math.PI * (1 - t), x = 168 + 138 * Math.cos(a), y = 150 - 118 * Math.sin(a)
            return <circle key={j} cx={x} cy={y} r={8} fill={j === 1 || j === 3 ? K.R : K.paper} stroke={K.ink} /> })}
          <Lbl x={168} y={176} s={10.5} it>le possibilità umane; ogni cultura ne sceglie alcune</Lbl>
        </g>
      }
      return <g>
        {[['Zuñi', 'misura', K.S], ['Kwakiutl', 'eccesso, prestigio', K.R], ['Dobu', 'sospetto', K.priv]].map(([l, sub, c], j) => <Box key={l} x={8 + j * 110} y={60} w={100} h={50} label={l} sub={sub} c={c} s={11} />)}
        <Lbl x={168} y={140} s={10} it c={K.muted}>descrizioni troppo omogenee, dicono i critici</Lbl>
      </g>
    }} />
}

// ---------- Mead a Samoa (2) ----------
export function MeadSamoa ({ mode }) {
  const phases = [
    { k: 'La domanda', note: 'Se l\'adolescenza fosse turbolenta per natura, lo sarebbe ovunque. Mead cercò un caso contrario a Samoa.' },
    { k: 'Due letture', note: 'Mead (1928): adolescenza serena. Freeman (1983): regole severe, rivalità, e Mead ingannata. Oggi si pensa che entrambi abbiano semplificato.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Margaret Mead a Samoa"
    caption="Schema semplificato della ricerca e della polemica."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Box x={10} y={30} w={140} h={44} label="se fosse biologia" sub="crisi ovunque" c={K.S} s={10.5} />
          <Box x={186} y={30} w={140} h={44} label="se fosse cultura" sub="dipende dal luogo" c={K.plus} s={10.5} />
          <Arrow x1={256} y1={78} x2={256} y2={110} c={K.plus} />
          <Box x={196} y={112} w={120} h={36} label="un caso: Samoa" c={K.plus} s={11} />
        </g>
      }
      return <g>
        <Box x={10} y={50} w={150} h={70} label="Mead, 1928" sub="crescita serena" c={K.plus} s={11} />
        <Box x={176} y={50} w={150} h={70} label="Freeman, 1983" sub="regole severe, conflitti" c={K.R} s={11} />
        <Lbl x={168} y={150} s={10.5} it>la realtà, probabilmente, stava in mezzo</Lbl>
      </g>
    }} />
}

// ---------- Lingue in pericolo (2) ----------
export function LinguePericolo ({ mode }) {
  const phases = [
    { k: 'Poche e molte', note: 'Poche decine di lingue sono parlate da oltre metà dell\'umanità; migliaia hanno pochi parlanti. Barre indicative.' },
    { k: 'La catena', note: 'Una lingua vive finché i genitori la parlano ai figli. Se la catena si interrompe, in due o tre generazioni può sparire.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Lingue in pericolo"
    caption="Schema semplificato della situazione delle lingue del mondo."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <path d="M30 150 H316" stroke={K.ink} />
          {Array.from({ length: 40 }, (_, j) => { const h = Math.max(2, 120 * Math.exp(-j / 4)); return <rect key={j} x={34 + j * 7} y={150 - h} width={5} height={h} fill={j < 6 ? K.S : K.R} opacity=".75" /> })}
          <Lbl x={70} y={22} s={10.5} c={K.S}>poche lingue, tanti parlanti</Lbl>
          <Lbl x={240} y={120} s={10.5} c={K.R}>migliaia di lingue piccole</Lbl>
        </g>
      }
      return <g>
        {[0, 1, 2].map(k => <g key={k}><Fig1 x={60 + k * 100} y={110} s={1.3 - k * 0.2} c={k < 2 ? K.plus : K.muted} />
          {k < 2 && <Arrow x1={78 + k * 100} y1={100} x2={142 + k * 100} y2={100} c={k === 0 ? K.plus : K.R} dash={k === 1} />}</g>)}
        <Lbl x={110} y={88} s={10} c={K.plus}>la parla ai figli</Lbl>
        <Lbl x={210} y={88} s={10} c={K.R}>non più</Lbl>
        <Lbl x={168} y={160} s={10.5} it>la catena si spezza</Lbl>
      </g>
    }} />
}
