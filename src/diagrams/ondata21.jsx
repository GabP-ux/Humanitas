// Schemi dell'ondata 21: antropologia di oggi.
import { K, Lbl, Arrow, ArrowQ, Box, Bubble, Stages } from './kit'

const Fig1 = ({ x, y, c = K.ink, fill = K.fill, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op} class="k-ease">
    <circle cx="0" cy="-14" r="5" fill={fill} stroke={c} stroke-width="1.3" />
    <path d="M-7 8 C-7 -4 -4 -7 0 -7 C4 -7 7 -4 7 8 Z" fill={fill} stroke={c} stroke-width="1.3" />
  </g>
)

// key: antropologia-medica -> AntropologiaMedica
export function AntropologiaMedica ({ mode }) {
  const phases = [
    { k: 'Tre aspetti', note: 'Disease: l\'alterazione che la medicina misura. Illness: la malattia vissuta, con paure e significati. Sickness: il ruolo che la comunità riconosce al malato.' },
    { k: 'Due modelli', note: 'Medico e paziente possono avere idee diverse su causa, gravità e cura. Chiedere al paziente il suo modello esplicativo aiuta a capirsi.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Malattia, cultura e cura"
    caption="Distinzioni proposte da Arthur Kleinman (1980)."
    draw={(i) => {
      if (i === 0) {
        const T = [['disease', 'il corpo misurato', K.S, 60], ['illness', 'l\'esperienza vissuta', K.R, 168], ['sickness', 'il ruolo sociale', K.priv, 276]]
        return <g>
          <Fig1 x={168} y={126} s={1.7} />
          {T.map(([a, b, c, x]) => <g key={a}><Box x={x - 54} y={24} w={108} h={42} label={a} sub={b} c={c} s={11} />
            <Arrow x1={x} y1={68} x2={x === 168 ? 168 : 168 + (x - 168) * 0.12} y2={96} c={c} dash="3 3" /></g>)}
          <Lbl x={168} y={176} s={10.5} it>la stessa malattia, tre facce</Lbl>
        </g>
      }
      return <g>
        <Fig1 x={60} y={130} s={1.7} c={K.S} /><Lbl x={60} y={170} s={10.5} c={K.S}>medico</Lbl>
        <Fig1 x={276} y={130} s={1.7} c={K.R} /><Lbl x={276} y={170} s={10.5} c={K.R}>paziente</Lbl>
        <Bubble x={10} y={30} w={130} h={26} tx={60} ty={96} text="«è epilessia»" c={K.S} s={11} />
        <Bubble x={196} y={30} w={130} h={26} tx={276} ty={96} text="«ha perso l'anima»" c={K.R} s={10.5} />
        <ArrowQ x1={90} y1={110} cx={168} cy={80} x2={246} y2={110} c={K.plus} anim />
        <ArrowQ x1={246} y1={124} cx={168} cy={154} x2={90} y2={124} c={K.plus} anim />
        <Lbl x={168} y={182} s={10} it c={K.plus}>«che cosa pensa che sia?»</Lbl>
      </g>
    }} />
}

// key: migrazioni -> Migrazioni
export function Migrazioni ({ mode }) {
  const phases = [
    { k: 'Due luoghi', note: 'Si parte, ma i legami restano: rimesse di denaro, telefonate, feste, case costruite al paese. Si vive tra due paesi insieme.' },
    { k: 'Doppia assenza', note: 'Sayad: l\'emigrato è assente dal paese d\'origine, che lo aspetta, e non del tutto presente in quello d\'arrivo, che lo considera provvisorio.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Le migrazioni"
    caption="Schema semplificato degli studi sul transnazionalismo e di Sayad."
    draw={(i) => {
      const Land = ({ x, l, c }) => <g><ellipse cx={x} cy={150} rx={60} ry={18} fill={c} opacity=".18" stroke={c} /><Lbl x={x} y={180} s={10.5} c={c}>{l}</Lbl></g>
      if (i === 0) {
        return <g>
          <Land x={70} l="paese d'origine" c={K.minus} /><Land x={266} l="paese d'arrivo" c={K.S} />
          <Fig1 x={70} y={136} s={1.1} c={K.minus} /><Fig1 x={92} y={140} s={0.9} c={K.minus} />
          <Fig1 x={266} y={136} s={1.4} c={K.R} />
          <ArrowQ x1={250} y1={110} cx={168} cy={20} x2={86} y2={110} c={K.plus} anim /><Lbl x={168} y={40} s={10.5} c={K.plus}>rimesse, chiamate</Lbl>
          <ArrowQ x1={90} y1={118} cx={168} cy={70} x2={246} y2={118} c={K.minus} anim /><Lbl x={168} y={118} s={10.5} c={K.minus}>notizie, cibo, visite</Lbl>
        </g>
      }
      return <g>
        <Land x={70} l="lo aspettano" c={K.minus} /><Land x={266} l="«provvisorio»" c={K.S} />
        <circle cx={70} cy={132} r={12} fill="none" stroke={K.minus} stroke-dasharray="3 3" />
        <Fig1 x={168} y={110} s={1.6} c={K.R} op={0.65} />
        <circle cx={266} cy={132} r={12} fill="none" stroke={K.S} stroke-dasharray="3 3" />
        <Lbl x={168} y={40} s={10.5} it c={K.R}>né del tutto qui, né del tutto là</Lbl>
      </g>
    }} />
}

// key: turismo -> Turismo
export function Turismo ({ mode }) {
  const phases = [
    { k: 'Il retroscena', note: 'Il turista vuole entrare «dietro le quinte», vedere la vita vera; così nascono retroscena preparati per essere visti.' },
    { k: 'Un rito', note: 'Per Graburn la vacanza è un tempo separato dalla vita ordinaria: si parte, si vive diversamente, si torna cambiati, come in un rito di passaggio.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Il turismo"
    caption="Idee di MacCannell (1976) e Graburn (1977)."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <rect x={30} y={40} width={110} height={110} fill={K.fill} stroke={K.ink} /><Lbl x={85} y={34} s={10.5}>palcoscenico</Lbl>
          <rect x={196} y={40} width={110} height={110} fill={K.gold} opacity=".15" stroke={K.gold} stroke-dasharray="4 3" /><Lbl x={251} y={34} s={10.5} c={K.gold}>«retroscena» preparato</Lbl>
          <Fig1 x={85} y={110} s={1.5} c={K.S} />
          <Arrow x1={100} y1={100} x2={190} y2={100} c={K.S} anim />
          <Fig1 x={240} y={110} s={1.2} c={K.R} /><Fig1 x={270} y={110} s={1.2} c={K.R} />
          <Lbl x={251} y={172} s={10} it>la vita «vera», messa in scena</Lbl>
        </g>
      }
      const S = [['partenza', K.S], ['tempo diverso', K.gold], ['ritorno', K.plus]]
      return <g>
        <path d="M20 120 H316" stroke={K.ink} />
        <path d="M110 120 C130 50 210 50 230 120" fill={K.gold} opacity=".15" stroke={K.gold} />
        {S.map(([t, c], j) => <g key={t}><circle cx={60 + j * 108} cy={j === 1 ? 70 : 120} r={6} fill={c} /><Lbl x={60 + j * 108} y={j === 1 ? 56 : 146} s={10.5} c={c}>{t}</Lbl></g>)}
        <Lbl x={168} y={176} s={10.5} it>come un rito di passaggio</Lbl>
      </g>
    }} />
}

// key: vita-oggetti -> VitaOggetti
export function VitaOggetti ({ mode }) {
  const phases = [
    { k: 'La biografia', note: 'Un orologio è merce in negozio, ricordo quando lo regala il nonno, di nuovo merce all\'asta: gli oggetti entrano ed escono dallo stato di merce.' },
    { k: 'Il viaggio', note: 'Un oggetto rituale africano portato in Europa diventa «arte primitiva» in un museo; oggi alcuni tornano nei luoghi d\'origine.' }
  ]
  const Watch = ({ x, y, c }) => <g><circle cx={x} cy={y} r={14} fill={K.paper} stroke={c} stroke-width="2" /><path d={`M${x} ${y} v-8 M${x} ${y} h6`} stroke={c} stroke-width="1.6" /></g>
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="La vita sociale delle cose"
    caption="Idee di Appadurai e Kopytoff (1986); esempi illustrativi."
    draw={(i) => {
      if (i === 0) {
        const P = [['merce', 'negozio', K.minus], ['ricordo', 'regalo del nonno', K.R], ['merce', 'asta', K.minus]]
        return <g>{P.map(([a, b, c], j) => <g key={j}><Watch x={60 + j * 108} y={90} c={c} /><Lbl x={60 + j * 108} y={56} s={11} b c={c}>{a}</Lbl><Lbl x={60 + j * 108} y={130} s={10} it>{b}</Lbl></g>)}
          <Arrow x1={80} y1={90} x2={146} y2={90} anim /><Arrow x1={188} y1={90} x2={254} y2={90} anim />
          <Lbl x={168} y={170} s={10.5} it>lo stesso oggetto, valori diversi</Lbl></g>
      }
      return <g>
        <path d="M40 140 l10 -40 h20 l10 40 z" fill={K.minus} opacity=".5" stroke={K.minus} /><Lbl x={60} y={160} s={10.5}>oggetto rituale</Lbl>
        <rect x={236} y={70} width={70} height={80} fill={K.fill} stroke={K.ink} /><path d="M246 140 l10 -40 h20 l10 40 z" fill={K.minus} opacity=".5" stroke={K.minus} />
        <Lbl x={271} y={64} s={10.5}>museo: «arte»</Lbl>
        <ArrowQ x1={84} y1={100} cx={168} cy={30} x2={232} y2={90} c={K.S} anim />
        <ArrowQ x1={232} y1={130} cx={168} cy={180} x2={84} y2={136} c={K.plus} dash="4 4" />
        <Lbl x={168} y={176} s={10} c={K.plus}>restituzione?</Lbl>
      </g>
    }} />
}

// key: laboratorio-scienza -> Laboratorio
export function Laboratorio ({ mode }) {
  const phases = [
    { k: 'Iscrizioni', note: 'Gli strumenti trasformano campioni in grafici; i grafici diventano figure di articoli; gli articoli vengono letti e citati.' },
    { k: 'Da ipotesi a fatto', note: '«X suggerisce che forse A» → «A, come mostrato da X» → «A». Quando nessuno lo contesta più, l\'affermazione diventa un fatto senza autore.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Etnografia di un laboratorio"
    caption="Schema semplificato di «Laboratory Life» di Latour e Woolgar."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <path d="M30 70 v50 q0 12 12 12 q12 0 12 -12 v-50" fill={K.S} opacity=".25" stroke={K.ink} /><Lbl x={42} y={154} s={10}>campione</Lbl>
          <Arrow x1={62} y1={100} x2={96} y2={100} anim />
          <rect x={100} y={74} width={60} height={52} fill={K.fill} stroke={K.ink} /><path d="M106 116 l10 -20 l10 12 l10 -26 l10 30" fill="none" stroke={K.R} stroke-width="1.6" /><Lbl x={130} y={154} s={10}>grafico</Lbl>
          <Arrow x1={164} y1={100} x2={198} y2={100} anim />
          <rect x={202} y={66} width={46} height={64} fill={K.paper} stroke={K.ink} />{[0, 1, 2, 3].map(j => <path key={j} d={`M208 ${78 + j * 12} h34`} stroke={K.muted} />)}<Lbl x={225} y={154} s={10}>articolo</Lbl>
          <Arrow x1={252} y1={100} x2={280} y2={100} anim />
          <Lbl x={306} y={96} s={10} c={K.priv}>citato</Lbl><Lbl x={306} y={110} s={10} c={K.priv}>×100</Lbl>
        </g>
      }
      const F = [['«X suggerisce che', 'forse A»'], ['«A, come mostrato', 'da X»'], ['«A»', '']]
      return <g>{F.map(([a, b], j) => <g key={j}><Box x={14 + j * 108} y={56} w={96} h={56} c={j === 2 ? K.plus : K.muted} s={11} />
        <Lbl x={62 + j * 108} y={80} s={10.5} it c={j === 2 ? K.plus : K.ink2}>{a}</Lbl><Lbl x={62 + j * 108} y={96} s={10.5} it>{b}</Lbl></g>)}
        <Arrow x1={110} y1={84} x2={122} y2={84} /><Arrow x1={218} y1={84} x2={230} y2={84} />
        <Lbl x={168} y={150} s={10.5} it>le discussioni si chiudono, l'autore sparisce</Lbl>
      </g>
    }} />
}

// key: writing-culture -> WritingCulture
export function WritingCulture ({ mode }) {
  const phases = [
    { k: 'Una voce', note: 'L\'etnografo scrive «i X credono che…»: una sola voce sicura, che nasconde la sua presenza e le differenze tra le persone.' },
    { k: 'Più voci', note: 'Dopo «Writing Culture» molti scrivono anche di sé, mostrano dubbi e rapporti, e lasciano spazio alle voci delle persone studiate.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Scrivere le culture"
    caption="Schema semplificato del dibattito aperto nel 1986."
    draw={(i) => <g>
      <rect x={120} y={40} width={96} height={120} fill={K.paper} stroke={K.ink} />
      {[0, 1, 2, 3, 4, 5].map(j => <path key={j} d={`M130 ${58 + j * 16} h76`} stroke={i === 0 || j % 2 ? K.S : [K.R, K.plus, K.priv][j % 3]} stroke-width="2" opacity=".7" />)}
      <Fig1 x={60} y={110} s={1.7} c={K.S} /><Arrow x1={80} y1={100} x2={116} y2={100} c={K.S} />
      {[250, 280, 310].map((x, j) => <g key={x}><Fig1 x={x} y={100 + j * 14} s={1.1} c={[K.R, K.plus, K.priv][j]} op={i ? 1 : 0.4} />
        {i === 1 && <Arrow x1={x - 12} y1={96 + j * 14} x2={220} y2={70 + j * 30} c={[K.R, K.plus, K.priv][j]} dash="3 3" />}</g>)}
      <Lbl x={168} y={180} s={10.5} it>{i ? 'l\'autore si mostra, altre voci entrano' : '«i X credono che…»'}</Lbl>
    </g>} />
}

// key: eta-generazioni -> EtaGenerazioni
export function EtaGenerazioni ({ mode }) {
  const phases = [
    { k: 'Postfigurativa', note: 'Il futuro ripete il passato: i giovani imparano dagli anziani.' },
    { k: 'Cofigurativa', note: 'Il mondo dei genitori non basta più: i giovani imparano soprattutto dai coetanei.' },
    { k: 'Prefigurativa', note: 'Il cambiamento è così rapido che gli adulti imparano dai giovani.' }
  ]
  const G = [['anziani', 50, 1.7], ['adulti', 168, 1.4], ['giovani', 286, 1.1]]
  const A = [[[50, 168], [168, 286]], [[262, 310]], [[286, 168], [168, 50]]]
  return <Stages mode={mode} phases={phases} h={186} ms={3200} label="Le tre culture di Margaret Mead"
    caption="Da «Generazioni in conflitto» (1970); le frecce indicano chi insegna a chi."
    draw={(i) => <g>
      {G.map(([t, x, s]) => <g key={t}><Fig1 x={x} y={120} s={s} c={t === 'giovani' ? K.R : t === 'adulti' ? K.S : K.minus} /><Lbl x={x} y={166} s={10.5}>{t}</Lbl></g>)}
      {i === 1 && <Fig1 x={316} y={124} s={1.1} c={K.R} />}
      {A[i].map(([a, b], j) => i === 1
        ? <ArrowQ key={j} x1={290} y1={90} cx={300} cy={60} x2={314} y2={96} c={K.plus} anim />
        : <ArrowQ key={j} x1={a + (b > a ? 20 : -20)} y1={90} cx={(a + b) / 2} cy={50} x2={b + (b > a ? -16 : 16)} y2={92} c={K.plus} anim />)}
      <Lbl x={168} y={28} s={11} b c={K.plus}>{['dagli anziani', 'dai coetanei', 'dai giovani'][i]}</Lbl>
    </g>} />
}

// key: tempo-culture -> TempoCulture
export function TempoCulture ({ mode }) {
  const phases = [
    { k: 'Il tempo delle mucche', note: 'Tra i Nuer le ore del giorno si dicevano con le attività del bestiame: mungitura, uscita al pascolo, ritorno.' },
    { k: 'Il ritmo dei paesi', note: 'Levine misurò in 31 paesi la velocità del cammino, il tempo allo sportello e la precisione degli orologi. Barre indicative, non i suoi dati.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Il tempo nelle culture"
    caption="Esempi da Evans-Pritchard (1940) e Robert Levine (1999)."
    draw={(i) => {
      if (i === 0) {
        const A = [['mungitura', -150], ['al pascolo', -60], ['riposo', 30], ['ritorno', 120]]
        return <g>
          <circle cx={168} cy={96} r={58} fill="none" stroke={K.ink} stroke-dasharray="3 4" />
          {A.map(([t, a]) => { const r = a * Math.PI / 180; return <g key={t}><circle cx={168 + 58 * Math.cos(r)} cy={96 + 58 * Math.sin(r)} r={6} fill={K.minus} /><Lbl x={168 + 92 * Math.cos(r)} y={100 + 74 * Math.sin(r)} s={10.5} c={K.minus}>{t}</Lbl></g> })}
          <Lbl x={168} y={100} s={10.5} it>la giornata</Lbl>
        </g>
      }
      const B = [['passo a piedi', 0.85], ['sportello', 0.6], ['orologi precisi', 0.75]]
      return <g>
        <Lbl x={110} y={26} s={10.5} b c={K.S}>ritmo più rapido</Lbl><Lbl x={250} y={26} s={10.5} b c={K.plus}>ritmo più lento</Lbl>
        {B.map(([t, v], j) => <g key={t}><Lbl x={14} y={64 + j * 40} s={10} a="start">{t}</Lbl>
          <rect x={110} y={52 + j * 40} width={90 * v} height={14} fill={K.S} opacity=".55" />
          <rect x={210} y={52 + j * 40} width={90 * (1.1 - v)} height={14} fill={K.plus} opacity=".55" /></g>)}
        <Lbl x={168} y={178} s={10} it>più rapido nei paesi ricchi e freddi</Lbl>
      </g>
    }} />
}

// key: spazio-prossemica -> Prossemica
export function Prossemica ({ mode }) {
  const Z = [['intima', 18, K.R], ['personale', 44, K.minus], ['sociale', 84, K.S], ['pubblica', 140, K.priv]]
  const phases = Z.map(([n], j) => ({ k: n[0].toUpperCase() + n.slice(1), note: [
    'Distanza intima, fino a circa 45 cm: abbracci, confidenze, consolazione.',
    'Distanza personale, circa 45–120 cm: conversazioni tra amici e conoscenti.',
    'Distanza sociale, circa 1,2–3,6 m: incontri di lavoro, rapporti formali.',
    'Distanza pubblica, oltre 3,6 m: conferenze, discorsi. Le misure valgono per il gruppo studiato da Hall e cambiano tra culture.'][j] }))
  return <Stages mode={mode} phases={phases} h={186} ms={2800} label="Le quattro zone di Hall"
    caption="Misure di Hall (1966) per americani della classe media; cerchi non in scala."
    draw={(i) => <g>
      {Z.slice().reverse().map(([n, r, c]) => { const on = n === Z[i][0]
        return <circle key={n} cx={60} cy={96} r={r} fill={c} opacity={on ? 0.22 : 0.06} stroke={c} stroke-width={on ? 2 : 1} class="k-ease" /> })}
      <Fig1 x={60} y={104} s={1.2} />
      <Fig1 x={60 + [14, 34, 70, 124][i]} y={104} s={1.1} c={Z[i][2]} />
      <Lbl x={270} y={80} s={13} b c={Z[i][2]}>{Z[i][0]}</Lbl>
      <Lbl x={270} y={100} s={10.5}>{['fino a 45 cm', '45–120 cm', '1,2–3,6 m', 'oltre 3,6 m'][i]}</Lbl>
    </g>} />
}

// key: colori-lingue -> ColoriLingue
export function ColoriLingue ({ mode }) {
  const S = [['chiaro', 'scuro'], ['rosso'], ['verde', 'giallo'], ['blu'], ['marrone'], ['viola', 'rosa', 'arancio', 'grigio']]
  const col = { chiaro: '#F4EFE4', scuro: '#2C2622', rosso: '#B0412E', verde: '#4F7F5A', giallo: '#D9B44A', blu: '#3F5E9C', marrone: '#7A5232', viola: '#6E4A8C', rosa: '#D68FA0', arancio: '#D9823B', grigio: '#8C8C8C' }
  const phases = [
    { k: 'La sequenza', note: 'Le lingue aggiungono termini di base in un ordine: chiaro/scuro, rosso, verde e giallo, blu, marrone, poi gli altri. Schema semplificato.' },
    { k: 'Due blu', note: 'Il russo ha due termini di base per il blu, chiaro (goluboj) e scuro (sinij): due blu di categorie diverse vengono distinti un po\' più in fretta.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="I termini di colore nelle lingue"
    caption="Ricerca di Berlin e Kay (1969); qui i colori sono quelli reali, non quelli del tema."
    draw={(i) => {
      if (i === 0) {
        return <g>{S.map((g, j) => <g key={j}>
          <Lbl x={30 + j * 55} y={30} s={10} c={K.muted}>{j + 1}</Lbl>
          {g.map((c, k) => <g key={c}><rect x={14 + j * 55} y={42 + k * 34} width={32} height={18} rx={3} fill={col[c]} stroke={K.ink} stroke-width=".8" />
            <Lbl x={30 + j * 55} y={70 + k * 34} s={8.5}>{c}</Lbl></g>)}
          {j < 5 && <Arrow x1={48 + j * 55} y1={51} x2={66 + j * 55} y2={51} c={K.ink} w={1.2} head={5} />}
        </g>)}</g>
      }
      return <g>
        <rect x={40} y={50} width={120} height={60} rx={4} fill="#8FB4E0" stroke={K.ink} /><Lbl x={100} y={130} s={11} b c={K.S}>goluboj</Lbl><Lbl x={100} y={146} s={10} it>blu chiaro</Lbl>
        <rect x={176} y={50} width={120} height={60} rx={4} fill="#2E4A8C" stroke={K.ink} /><Lbl x={236} y={130} s={11} b c={K.S}>sinij</Lbl><Lbl x={236} y={146} s={10} it>blu scuro</Lbl>
        <Lbl x={168} y={30} s={10.5} it>per chi parla russo, due colori diversi</Lbl>
      </g>
    }} />
}

// key: antropologia-visiva -> AntropologiaVisiva
export function AntropologiaVisiva ({ mode }) {
  const phases = [
    { k: 'Documentare', note: 'La macchina registra ciò che le parole dicono male: gesti, tecniche, danze. Ma ogni inquadratura è una scelta, e a volte la scena è ricostruita.' },
    { k: 'Condividere', note: 'Jean Rouch mostrava i suoi film alle persone filmate e ne raccoglieva i commenti: un\'«antropologia condivisa».' }
  ]
  const Cam = ({ x, y }) => <g><rect x={x} y={y} width={44} height={28} rx={3} fill={K.fill} stroke={K.ink} /><circle cx={x + 10} cy={y - 6} r={8} fill="none" stroke={K.ink} /><circle cx={x + 30} cy={y - 6} r={8} fill="none" stroke={K.ink} /><path d={`M${x + 44} ${y + 8} l14 -8 v24 l-14 -8`} fill={K.fill} stroke={K.ink} /></g>
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="L'antropologia visiva"
    caption="Da «Nanuk l'eschimese» (1922) ai film di Jean Rouch."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Cam x={20} y={84} /><path d="M80 90 L230 50 M80 104 L230 150" stroke={K.gold} stroke-dasharray="4 4" />
          <rect x={190} y={60} width={100} height={80} fill={K.gold} opacity=".08" stroke={K.gold} />
          <Fig1 x={240} y={120} s={1.6} c={K.R} /><path d="M252 100 l30 -30" stroke={K.ink} stroke-width="2" />
          <Lbl x={240} y={160} s={10.5} c={K.R}>la scena scelta</Lbl>
          <Lbl x={240} y={40} s={10} it>fuori campo: il fucile</Lbl>
        </g>
      }
      return <g>
        <rect x={100} y={30} width={136} height={80} rx={4} fill={K.ink} opacity=".75" /><Fig1 x={168} y={84} s={1.6} c={K.paper} />
        {[110, 168, 226].map((x, j) => <g key={x}><Fig1 x={x} y={156} s={1.3} c={[K.R, K.plus, K.S][j]} /></g>)}
        <Bubble x={240} y={120} w={90} h={24} tx={240} ty={146} text="«quello sono io»" c={K.R} s={10} />
        <ArrowQ x1={110} y1={130} cx={60} cy={80} x2={98} y2={70} c={K.plus} anim />
        <Lbl x={40} y={60} s={10} c={K.plus}>commenti</Lbl>
      </g>
    }} />
}

// key: egualitarismo -> Egualitarismo
export function Egualitarismo ({ mode }) {
  const phases = [
    { k: 'Chi si vanta', note: 'Il cacciatore fortunato viene preso in giro: «quel mucchio di ossa?». Il ridicolo impedisce che qualcuno si senta superiore.' },
    { k: 'La coalizione', note: 'Pettegolezzo, ridicolo, disobbedienza, abbandono: i molti si alleano contro chi vuole comandare. È la gerarchia di dominanza rovesciata.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Società egualitarie"
    caption="Esempi da Richard Lee (1969) e Christopher Boehm (1993)."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Fig1 x={168} y={90} s={1.8} c={K.R} /><path d="M150 112 h36 l-6 12 h-24 z" fill={K.minus} opacity=".6" />
          <Bubble x={160} y={14} w={140} h={24} tx={180} ty={54} text="«guardate che preda!»" c={K.R} s={10} />
          {[60, 100, 236, 276].map((x, j) => <Fig1 key={x} x={x} y={150} s={1.2} c={K.S} />)}
          <Bubble x={10} y={88} w={120} h={24} tx={70} ty={128} text="«un mucchio di ossa»" c={K.S} s={10} />
        </g>
      }
      return <g>
        <Fig1 x={168} y={60} s={1.8} c={K.R} op={0.7} />
        <Lbl x={168} y={24} s={10.5} c={K.R}>vuole comandare</Lbl>
        {[50, 100, 150, 200, 250, 300].map((x, j) => <g key={x}><Fig1 x={x} y={150} s={1.2} c={K.S} />
          <Arrow x1={x} y1={130} x2={168 + (x - 175) * 0.15} y2={86} c={K.S} op={0.5} anim /></g>)}
        <Lbl x={168} y={182} s={10.5} it c={K.S}>i molti tengono a bada uno</Lbl>
      </g>
    }} />
}
