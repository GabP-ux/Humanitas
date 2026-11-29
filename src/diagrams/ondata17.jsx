// Schemi dell'ondata 17: antropologia italiana, natura e religione. Fasi quante ne servono.
import { K, Lbl, Arrow, ArrowQ, Box, Bubble, Person, Stages } from './kit'

const Fig1 = ({ x, y, c = K.ink, fill = K.fill, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op} class="k-ease">
    <circle cx="0" cy="-14" r="5" fill={fill} stroke={c} stroke-width="1.3" />
    <path d="M-7 8 C-7 -4 -4 -7 0 -7 C4 -7 7 -4 7 8 Z" fill={fill} stroke={c} stroke-width="1.3" />
  </g>
)
const Spider = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cx="0" cy="0" rx="7" ry="9" fill={K.ink} /><circle cx="0" cy="-11" r="4" fill={K.ink} />
  {[-1, 1].map(d => [0, 1, 2, 3].map(k => <path key={d + '' + k} d={`M${d * 5} ${-6 + k * 4} l${d * 10} ${-6 + k * 4} l${d * 4} 6`} fill="none" stroke={K.ink} stroke-width="1.2" />))}
</g>

// ---------- Tarantismo (3) ----------
export function Tarantismo ({ mode }) {
  const phases = [
    { k: 'Il morso', note: 'D\'estate compare la crisi, attribuita al morso della taranta: malessere, agitazione, tristezza.' },
    { k: 'La cura', note: 'Arrivano i suonatori; la tarantata danza al ritmo della pizzica per ore, a volte per giorni, finché il ragno «muore».' },
    { k: 'Il ri-morso', note: 'Ogni anno la crisi può tornare: il passato non risolto ritorna, e il rito lo rielabora davanti alla comunità.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="Il tarantismo secondo de Martino"
    caption="Schema semplificato di «La terra del rimorso» (1961)."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Spider x={90} y={110} s={1.4} />
          <Arrow x1={116} y1={104} x2={180} y2={104} c={K.R} anim />
          <Fig1 x={226} y={120} s={1.6} c={K.R} />
          <Lbl x={226} y={164} s={10.5} c={K.R}>la crisi</Lbl>
          <Lbl x={168} y={30} s={10.5} it>un nome per una sofferenza</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          {[40, 80].map(x => <g key={x}><Fig1 x={x} y={130} s={1.1} c={K.S} /><circle cx={x + 10} cy={124} r={8} fill="none" stroke={K.S} /></g>)}
          {[0, 1, 2].map(k => <path key={k} d={`M${100 + k * 16} 100 q8 10 0 20`} stroke={K.gold} fill="none" stroke-width="1.6" class="k-pulse" style={{ animationDelay: k * 0.2 + 's' }} />)}
          <g class="k-swing" style={{ transformOrigin: '230px 140px' }}><Fig1 x={230} y={120} s={1.6} c={K.R} /></g>
          <Lbl x={60} y={164} s={10.5} c={K.S}>suonatori</Lbl><Lbl x={230} y={164} s={10.5} c={K.R}>la tarantata danza</Lbl>
        </g>
      }
      return <g>
        <circle cx={168} cy={96} r={60} fill="none" stroke={K.priv} stroke-width="1.6" stroke-dasharray="4 4" />
        {[['estate: crisi', -90], ['rito', 30], ['quiete', 150]].map(([l, a]) => { const r = a * Math.PI / 180; return <g key={l}><circle cx={168 + 60 * Math.cos(r)} cy={96 + 60 * Math.sin(r)} r={6} fill={K.priv} /><Lbl x={168 + 92 * Math.cos(r)} y={100 + 74 * Math.sin(r)} s={10.5} c={K.priv}>{l}</Lbl></g> })}
        <Lbl x={168} y={100} s={10.5} it>ogni anno</Lbl>
      </g>
    }} />
}

// ---------- Crisi della presenza (2) ----------
export function CrisiPresenza ({ mode }) {
  const phases = [
    { k: 'La crisi', note: 'Davanti a un lutto o a un pericolo si rischia di non riuscire più a esserci: pensare, agire, dare senso.' },
    { k: 'Il rito', note: 'Il pianto rituale e la magia offrono forme tradizionali: il dolore si esprime dentro un argine, e si torna nella storia.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="La crisi della presenza"
    caption="Schema semplificato delle idee di Ernesto de Martino."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <path d="M40 60 H296" stroke={K.ink} />
          <Lbl x={300} y={54} s={10} a="end">il mondo dei valori e delle relazioni</Lbl>
          <Fig1 x={168} y={136} s={1.6} c={K.R} op={0.6} />
          <Arrow x1={168} y1={68} x2={168} y2={96} c={K.R} anim />
          <Lbl x={168} y={178} s={10.5} it c={K.R}>si rischia di perdersi</Lbl>
        </g>
      }
      return <g>
        <path d="M40 60 H296" stroke={K.ink} />
        <path d="M110 160 V80 M226 160 V80" stroke={K.plus} stroke-width="3" />
        <Lbl x={110} y={176} s={10} c={K.plus}>formule</Lbl><Lbl x={226} y={176} s={10} c={K.plus}>melodie</Lbl>
        <Fig1 x={168} y={126} s={1.6} />
        <Arrow x1={168} y1={92} x2={168} y2={66} c={K.plus} anim />
        <Lbl x={168} y={44} s={10.5} it c={K.plus}>il rito accompagna il ritorno</Lbl>
      </g>
    }} />
}

// ---------- Animismo (2) ----------
export function Animismo ({ mode }) {
  const phases = [
    { k: 'Tylor', note: 'Per Tylor (1871) l\'animismo era un errore antico: attribuire un\'anima alle cose.' },
    { k: 'Relazioni', note: 'Per il nuovo animismo conta la relazione: si conosce un albero, un animale, una pietra entrandoci in rapporto. Non tutte le pietre sono vive, ma alcune sì.' }
  ]
  const Tree = ({ x, y }) => <g><path d={`M${x} ${y} v-20`} stroke={K.minus} stroke-width="3" /><circle cx={x} cy={y - 30} r={14} fill={K.plus} opacity=".7" /></g>
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="L'animismo"
    caption="Due modi di intendere l'animismo."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Tree x={70} y={130} /><ellipse cx={168} cy={124} rx={18} ry={10} fill={K.muted} /><path d="M250 130 l10 -20 l10 20 z" fill={K.minus} opacity=".7" />
          {[[70, 80], [168, 100], [260, 96]].map(([x, y], j) => <g key={j}><path d={`M${x - 6} ${y} q6 -14 12 0 q-6 6 -12 0`} fill="none" stroke={K.priv} stroke-dasharray="2 2" /></g>)}
          <Lbl x={168} y={40} s={10.5} it c={K.muted}>«un'anima in ogni cosa»: un errore?</Lbl>
        </g>
      }
      return <g>
        <Fig1 x={168} y={110} s={1.4} c={K.S} />
        <Tree x={60} y={150} />
        <g transform="translate(276 120)"><ellipse cx="0" cy="0" rx="20" ry="12" fill={K.minus} opacity=".6" /><circle cx="18" cy="-10" r="7" fill={K.minus} opacity=".6" /></g>
        <ellipse cx={168} cy={164} rx={16} ry={8} fill={K.muted} />
        <ArrowQ x1={150} y1={96} cx={100} cy={70} x2={70} y2={104} c={K.plus} anim />
        <ArrowQ x1={186} y1={96} cx={240} cy={70} x2={268} y2={106} c={K.plus} anim />
        <path d="M168 126 V152" stroke={K.plus} stroke-dasharray="3 3" />
        <Lbl x={168} y={40} s={10.5} it c={K.plus}>persone, non tutte umane</Lbl>
      </g>
    }} />
}

// ---------- Che cos'è una religione (3) ----------
export function ReligioneGeertz ({ mode }) {
  const phases = [
    { k: 'Simboli', note: 'Geertz: simboli che creano stati d\'animo e motivazioni profonde, dentro un\'idea dell\'ordine del mondo che appare l\'unica realistica.' },
    { k: 'Pratiche', note: 'Asad: in molte tradizioni contano di più pratiche, discipline del corpo, autorità e istituzioni delle credenze interiori.' },
    { k: 'La mente', note: 'Boyer: le idee religiose si diffondono perché sfruttano tendenze comuni, come vedere intenzioni dietro un fruscio.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="Che cos'è una religione"
    caption="Tre prospettive sulla religione, che si completano."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Box x={8} y={70} w={96} h={40} label="simboli" c={K.priv} s={11} />
          <Arrow x1={106} y1={90} x2={124} y2={90} anim />
          <Box x={126} y={70} w={96} h={40} label="stati d'animo" sub="motivazioni" c={K.R} s={10.5} />
          <Arrow x1={224} y1={90} x2={242} y2={90} anim />
          <Box x={244} y={70} w={84} h={40} label="ordine" sub="del mondo" c={K.S} s={10.5} />
        </g>
      }
      if (i === 1) {
        return <g>
          {[['preghiera', 60], ['digiuno', 168], ['autorità', 276]].map(([l, x]) => <g key={l}><Fig1 x={x} y={110} s={1.2} c={K.minus} /><Lbl x={x} y={150} s={10.5} c={K.minus}>{l}</Lbl></g>)}
          <Lbl x={168} y={40} s={10.5} it>fare, più che credere</Lbl>
        </g>
      }
      return <g>
        <path d="M40 150 q20 -40 40 0 q20 -50 40 0" fill="none" stroke={K.plus} stroke-width="2" />
        <Lbl x={80} y={170} s={10} c={K.plus}>un fruscio</Lbl>
        <Arrow x1={130} y1={110} x2={186} y2={100} anim />
        <Fig1 x={240} y={110} s={1.4} />
        <Bubble x={190} y={20} w={130} h={28} tx={244} ty={84} text="«c'è qualcuno?»" c={K.priv} s={11} />
      </g>
    }} />
}

// ---------- Festa e carnevale (2) ----------
export function FestaCarnevale ({ mode }) {
  const phases = [
    { k: 'Alla rovescia', note: 'Per qualche giorno chi sta in basso sta in alto: il servo diventa re, si ride dei potenti, ci si traveste.' },
    { k: 'E dopo?', note: 'Per Gluckman il rovesciamento è una valvola che conferma l\'ordine; per Bachtin mostra che ogni potere è relativo. A volte la festa diventa davvero rivolta.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="La festa e il carnevale"
    caption="Schema semplificato di alcune teorie sulla festa."
    draw={(i) => {
      const crown = (x, y) => <path d={`M${x - 8} ${y} l3 -8 l5 5 l5 -5 l3 8 z`} fill={K.gold} />
      if (i === 0) {
        return <g>
          <Lbl x={84} y={24} s={10.5} b c={K.ink}>tutti i giorni</Lbl>
          <Fig1 x={84} y={76} s={1.3} c={K.R} />{crown(84, 50)}
          <Fig1 x={84} y={146} s={1} c={K.S} />
          <path d="M168 20 V170" stroke={K.line} stroke-dasharray="3 4" />
          <Lbl x={252} y={24} s={10.5} b c={K.priv}>a carnevale</Lbl>
          <Fig1 x={252} y={76} s={1.3} c={K.S} />{crown(252, 50)}
          <Fig1 x={252} y={146} s={1} c={K.R} />
        </g>
      }
      return <g>
        <Box x={10} y={50} w={150} h={70} label="valvola" sub="poi l'ordine torna più saldo" c={K.S} s={11} />
        <Box x={176} y={50} w={150} h={70} label="critica" sub="ogni potere è relativo" c={K.R} s={11} />
        <Lbl x={85} y={140} s={10} it>Gluckman</Lbl><Lbl x={251} y={140} s={10} it>Bachtin</Lbl>
      </g>
    }} />
}

// ---------- Primatologia (2) ----------
export function Primatologia ({ mode }) {
  const phases = [
    { k: 'Strumenti', note: 'Goodall (1960): uno scimpanzé prepara uno stelo d\'erba e lo usa per pescare termiti dal termitaio.' },
    { k: 'Tradizioni', note: 'Gruppi diversi di scimpanzé hanno abitudini diverse (rompere noci con pietre, pescare termiti, usare foglie come spugne), trasmesse per apprendimento sociale. Esempi indicativi.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Le culture delle scimmie"
    caption="Schema semplificato di alcune scoperte della primatologia."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <path d="M200 160 L230 50 L260 160 Z" fill={K.minus} opacity=".55" stroke={K.ink} />
          {[0, 1, 2].map(k => <circle key={k} cx={222 + k * 8} cy={110 + k * 12} r={2.4} fill={K.ink} />)}
          <g transform="translate(110 118)"><circle cx="0" cy="-22" r="14" fill={K.fill} stroke={K.ink} stroke-width="1.4" /><path d="M-16 0 C-18 34 18 34 16 0 Z" fill={K.fill} stroke={K.ink} stroke-width="1.4" /></g>
          <path d="M124 110 L222 112" stroke={K.plus} stroke-width="2" />
          <Lbl x={170} y={100} s={10.5} c={K.plus}>stelo d'erba</Lbl>
          <Lbl x={110} y={170} s={10.5}>scimpanzé</Lbl>
        </g>
      }
      const G = [['gruppo A', 'noci con pietre'], ['gruppo B', 'pesca termiti'], ['gruppo C', 'foglie spugna']]
      return <g>{G.map(([g, b], j) => <g key={g}>
        <ellipse cx={60 + j * 108} cy={96} rx={50} ry={40} fill={[K.S, K.plus, K.priv][j]} opacity=".12" stroke={[K.S, K.plus, K.priv][j]} />
        <Lbl x={60 + j * 108} y={84} s={10.5} b c={K.ink}>{g}</Lbl><Lbl x={60 + j * 108} y={104} s={10}>{b}</Lbl>
      </g>)}<Lbl x={168} y={168} s={10.5} it>abitudini locali, imparate dagli altri</Lbl></g>
    }} />
}

// ---------- Ontologie (4) ----------
export function Ontologie ({ mode }) {
  const O = [['animismo', 'simile', 'diversa', K.plus, 'Achuar'], ['totemismo', 'simile', 'simile', K.minus, 'Australia'], ['analogismo', 'diversa', 'diversa', K.priv, 'Cina antica'], ['naturalismo', 'diversa', 'simile', K.S, 'Occidente moderno']]
  const phases = O.map(([n, int, fis, , ex]) => ({ k: n[0].toUpperCase() + n.slice(1), note: `${n[0].toUpperCase() + n.slice(1)}: interiorità ${int}, fisicità ${fis}. Esempio: ${ex}.` }))
  const pos = [[0, 1], [0, 0], [1, 1], [1, 0]]
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="Le quattro ontologie di Descola"
    caption="Interiorità e fisicità degli altri esseri: simili o diverse dalle nostre?"
    draw={(i) => <g>
      <Lbl x={20} y={70} s={9.5} a="start" c={K.muted}>interiorità</Lbl><Lbl x={20} y={84} s={9.5} a="start" c={K.muted}>simile</Lbl>
      <Lbl x={20} y={136} s={9.5} a="start" c={K.muted}>diversa</Lbl>
      <Lbl x={150} y={22} s={9.5} c={K.muted}>fisicità simile</Lbl><Lbl x={262} y={22} s={9.5} c={K.muted}>diversa</Lbl>
      {O.map(([n, , , c], j) => { const [r, col] = pos[j], x = col ? 208 : 96, y = r ? 104 : 38, on = j === i
        return <g key={n} class="k-ease" opacity={on ? 1 : 0.35}><rect x={x} y={y} width={108} height={60} rx={6} fill={c} opacity={on ? 0.25 : 0.1} stroke={c} stroke-width={on ? 2 : 1} /><Lbl x={x + 54} y={y + 34} s={11} b c={c}>{n}</Lbl></g> })}
      <Lbl x={168} y={182} s={10} it>{O[i][4]}</Lbl>
    </g>} />
}

// ---------- Musica (2) ----------
export function MusicaCulture ({ mode }) {
  const phases = [
    { k: 'Ovunque', note: 'In tutte le 315 società studiate c\'era musica, legata a danza, bambini, guarigione, amore e lutto (Mehr e colleghi, 2019).' },
    { k: 'Riconoscibile', note: 'Ascoltatori di tutto il mondo riconoscevano meglio del caso ninne nanne e canti da ballo di culture lontane.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="La musica tra le culture"
    caption="Schema semplificato di studi comparativi sulla musica."
    draw={(i) => {
      if (i === 0) {
        const F = ['danza', 'bambini', 'guarigione', 'amore', 'lutto']
        return <g>
          <path d="M156 84 v-30 l24 -6 v30" fill="none" stroke={K.ink} stroke-width="2" /><circle cx={152} cy={86} r={6} fill={K.ink} /><circle cx={176} cy={80} r={6} fill={K.ink} />
          {F.map((l, j) => { const a = j / 5 * 2 * Math.PI - Math.PI / 2; return <Lbl key={l} x={168 + 120 * Math.cos(a)} y={96 + 66 * Math.sin(a)} s={10.5} c={K.priv}>{l}</Lbl> })}
        </g>
      }
      return <g>
        <Box x={14} y={40} w={140} h={44} label="ninna nanna" sub="lenta, dolce" c={K.S} s={11} />
        <Box x={182} y={40} w={140} h={44} label="canto da ballo" sub="veloce, ritmato" c={K.R} s={11} />
        <Fig1 x={168} y={148} s={1.4} />
        <Bubble x={110} y={92} w={116} h={22} tx={168} ty={122} text="«è per dormire!»" c={K.S} s={10.5} />
        <Lbl x={168} y={182} s={10} it>anche senza capire le parole</Lbl>
      </g>
    }} />
}

// ---------- Antropocene (2) ----------
export function Antropocene ({ mode }) {
  const phases = [
    { k: 'La grande accelerazione', note: 'Dalla rivoluzione industriale, e ancor più dagli anni \'50, crescono in fretta popolazione, energia, plastica, emissioni. Curva indicativa.' },
    { k: 'Nelle rovine', note: 'Tsing: il fungo matsutake cresce nelle foreste disturbate dagli umani; intorno a lui si intrecciano alberi, raccoglitori, mercati.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="L'Antropocene"
    caption="Schema semplificato; nel 2024 i geologi hanno respinto l'Antropocene come epoca formale."
    draw={(i) => {
      if (i === 0) {
        const X = (y) => 40 + (y - 1750) / 275 * 266
        return <g>
          <path d="M40 20 V150 H310" stroke={K.ink} fill="none" />
          <path d={`M${X(1750)} 146 C${X(1850)} 140 ${X(1940)} 130 ${X(1960)} 110 S${X(2010)} 40 ${X(2025)} 26`} fill="none" stroke={K.R} stroke-width="2.4" />
          <path d={`M${X(1950)} 24 V150`} stroke={K.muted} stroke-dasharray="3 4" />
          {[1750, 1850, 1950, 2025].map(y => <Lbl key={y} x={X(y)} y={166} s={9.5}>{y}</Lbl>)}
          <Lbl x={46} y={16} s={9.5} a="start">impatto umano</Lbl>
        </g>
      }
      return <g>
        {[50, 90, 260, 300].map(x => <path key={x} d={`M${x} 150 v-40`} stroke={K.minus} stroke-width="4" opacity=".5" />)}
        <path d="M168 150 v-20" stroke={K.ink} stroke-width="5" /><ellipse cx={168} cy={128} rx={18} ry={8} fill={K.minus} />
        <Lbl x={168} y={110} s={10.5} b c={K.minus}>matsutake</Lbl>
        <Fig1 x={226} y={146} s={1} c={K.S} /><Lbl x={226} y={176} s={10}>raccoglitori</Lbl>
        <Lbl x={70} y={176} s={10}>alberi tagliati</Lbl>
        <Lbl x={168} y={36} s={10.5} it>la vita continua, intrecciata</Lbl>
      </g>
    }} />
}
