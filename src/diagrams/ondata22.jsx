// Schemi dell'ondata 22: psicologia della vita quotidiana.
import { K, Lbl, Arrow, ArrowQ, Box, Bubble, Stages } from './kit'

const Fig1 = ({ x, y, c = K.ink, fill = K.fill, s = 1, op = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op} class="k-ease">
    <circle cx="0" cy="-14" r="5" fill={fill} stroke={c} stroke-width="1.3" />
    <path d="M-7 8 C-7 -4 -4 -7 0 -7 C4 -7 7 -4 7 8 Z" fill={fill} stroke={c} stroke-width="1.3" />
  </g>
)
const Axes = ({ x = 40, y = 150, w = 270, h = 120, xl, yl }) => <g>
  <path d={`M${x} ${y - h} V${y} H${x + w}`} fill="none" stroke={K.ink} />
  {xl && <Lbl x={x + w} y={y + 16} s={9.5} a="end">{xl}</Lbl>}{yl && <Lbl x={x + 4} y={y - h - 6} s={9.5} a="start">{yl}</Lbl>}
</g>

// key: adolescenza -> Adolescenza
export function Adolescenza ({ mode }) {
  const phases = [
    { k: 'Due ritmi', note: 'I sistemi della ricompensa e della sensibilità sociale si accendono con la pubertà; il controllo prefrontale matura più lentamente, fino ai vent\'anni e oltre. Curve qualitative.' },
    { k: 'Gli amici guardano', note: 'In un gioco di guida gli adolescenti rischiavano molto di più quando li guardavano due amici; gli adulti quasi per niente. Barre indicative.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="L'adolescenza"
    caption="Modello «a due sistemi» (Steinberg); curve e barre qualitative."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Axes xl="età" />
          <path d="M40 140 C90 136 110 50 150 44 S230 70 300 90" fill="none" stroke={K.R} stroke-width="2.2" />
          <path d="M40 146 C120 140 200 80 300 40" fill="none" stroke={K.S} stroke-width="2.2" />
          <Lbl x={150} y={36} s={10} c={K.R}>ricompensa, coetanei</Lbl><Lbl x={286} y={32} s={10} c={K.S} a="end">controllo</Lbl>
          <rect x={110} y={30} width={80} height={120} fill={K.gold} opacity=".1" /><Lbl x={150} y={168} s={9.5}>adolescenza</Lbl>
        </g>
      }
      const B = [['adolescenti', 0.45, 0.9], ['adulti', 0.35, 0.38]]
      return <g>
        <Lbl x={130} y={28} s={10.5} c={K.muted}>da soli</Lbl><Lbl x={240} y={28} s={10.5} c={K.R}>con amici che guardano</Lbl>
        {B.map(([t, a, b], j) => <g key={t}><Lbl x={14} y={78 + j * 60} s={10.5} a="start" b c={K.ink}>{t}</Lbl>
          <rect x={100} y={64 + j * 60} width={90 * a} height={16} fill={K.muted} opacity=".55" />
          <rect x={200} y={64 + j * 60} width={120 * b} height={16} fill={K.R} opacity=".55" class="k-ease" /></g>)}
        <Lbl x={168} y={178} s={10} it>rischi presi nel gioco di guida</Lbl>
      </g>
    }} />
}

// key: invecchiamento -> Invecchiamento
export function Invecchiamento ({ mode }) {
  const phases = [
    { k: 'Due intelligenze', note: 'La velocità di ragionare su problemi nuovi (fluida) cala gradualmente; le conoscenze (cristallizzata) crescono fino a tarda età. Curve qualitative.' },
    { k: 'Il tempo che resta', note: 'Con un orizzonte lungo si cercano novità e molte conoscenze; con un orizzonte breve si scelgono poche relazioni significative.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Invecchiare"
    caption="Curve illustrative; la teoria della selettività è di Laura Carstensen."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Axes xl="età" />
          <path d="M40 120 C70 60 100 50 150 60 S250 110 300 130" fill="none" stroke={K.S} stroke-width="2.2" />
          <path d="M40 130 C100 100 160 60 230 50 S290 56 300 64" fill="none" stroke={K.plus} stroke-width="2.2" />
          <Lbl x={110} y={42} s={10} c={K.S}>fluida</Lbl><Lbl x={250} y={40} s={10} c={K.plus}>cristallizzata</Lbl>
          {[['20', 60], ['50', 170], ['80', 262]].map(([t, x]) => <Lbl key={t} x={x} y={166} s={9.5}>{t}</Lbl>)}
        </g>
      }
      return <g>
        <Lbl x={84} y={26} s={10.5} b c={K.S}>tempo lungo davanti</Lbl>
        <Fig1 x={84} y={110} s={1.4} c={K.S} />
        {[[30, 60], [50, 150], [130, 150], [140, 70], [84, 50], [24, 110], [146, 112]].map(([x, y], j) => <g key={j}><Fig1 x={x} y={y} s={0.7} c={K.muted} /><path d={`M84 100 L${x} ${y}`} stroke={K.line} /></g>)}
        <path d="M168 20 V170" stroke={K.line} stroke-dasharray="3 4" />
        <Lbl x={252} y={26} s={10.5} b c={K.plus}>tempo breve davanti</Lbl>
        <Fig1 x={252} y={110} s={1.4} c={K.plus} />
        {[[212, 140], [292, 140], [252, 54]].map(([x, y], j) => <g key={j}><Fig1 x={x} y={y} s={1} c={K.plus} /><path d={`M252 104 L${x} ${y - 6}`} stroke={K.gold} stroke-width="2" /></g>)}
        <Lbl x={168} y={182} s={10} it>molti legami nuovi · pochi legami profondi</Lbl>
      </g>
    }} />
}

// key: autoefficacia -> Autoefficacia
export function Autoefficacia ({ mode }) {
  const F = [['successi', 'la più forte', K.plus], ['modelli', '«se ce la fa lei…»', K.S], ['incoraggiamenti', 'da chi ci fidiamo', K.gold], ['stati del corpo', 'ansia letta come limite', K.R]]
  const phases = F.map(([n, d], j) => ({ k: n[0].toUpperCase() + n.slice(1), note: [
    'Riuscire in un compito, soprattutto superando difficoltà: è la fonte più forte di autoefficacia.',
    'Vedere qualcuno simile a noi che ce la fa: «se ce la fa lei, posso anch\'io».',
    'Incoraggiamenti credibili da persone di cui ci fidiamo: aiutano, ma meno dell\'esperienza.',
    'Batticuore e stanchezza vengono letti come segni di incapacità; reinterpretarli aiuta.'][j] }))
  return <Stages mode={mode} phases={phases} h={186} ms={2800} label="Le quattro fonti dell'autoefficacia"
    caption="Secondo Albert Bandura (1977)."
    draw={(i) => <g>
      <Fig1 x={262} y={110} s={1.9} c={K.priv} />
      <Bubble x={206} y={30} w={116} h={26} tx={262} ty={72} text="«ce la posso fare»" c={K.priv} s={10.5} />
      {F.map(([n, d, c], j) => { const on = j === i
        return <g key={n} class="k-ease" opacity={on ? 1 : 0.35}>
          <Box x={10} y={14 + j * 42} w={150} h={36} label={n} sub={on ? d : ''} c={c} s={10.5} />
          {on && <Arrow x1={162} y1={32 + j * 42} x2={240} y2={104} c={c} anim w={j === 0 ? 3 : 1.8} />}
        </g> })}
    </g>} />
}

// key: flow -> Flow
export function Flow ({ mode }) {
  const P = [['ansia', 80, 50, K.R], ['flusso', 200, 70, K.plus], ['noia', 240, 130, K.S]]
  const phases = [
    { k: 'Ansia', note: 'Sfida molto superiore alle capacità: ci si sente sopraffatti.' },
    { k: 'Flusso', note: 'Sfida e capacità alte ed equilibrate: concentrazione totale, il tempo vola, ci si dimentica di sé.' },
    { k: 'Noia', note: 'Sfida molto inferiore alle capacità: l\'attenzione si disperde.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="Il canale del flusso"
    caption="Schema semplificato del modello di Csikszentmihalyi."
    draw={(i) => <g>
      <Axes xl="capacità →" yl="sfida ↑" />
      <path d="M40 150 L310 30 L310 66 L40 150 Z" fill={K.plus} opacity=".08" />
      <path d="M40 150 L300 34 M40 150 L310 70" stroke={K.plus} stroke-dasharray="4 4" />
      {P.map(([t, x, y, c], j) => <g key={t} class="k-ease" opacity={j === i ? 1 : 0.35}><circle cx={x} cy={y} r={j === i ? 9 : 6} fill={c} /><Lbl x={x} y={y - 14} s={11} b c={c}>{t}</Lbl></g>)}
    </g>} />
}

// key: abitudini -> Abitudini
export function Abitudini ({ mode }) {
  const phases = [
    { k: 'Il ciclo', note: 'Un segnale del contesto fa partire l\'azione, che porta una ricompensa. Ripetuto nello stesso contesto, il legame tra segnale e azione diventa automatico.' },
    { k: 'Quanto ci vuole', note: 'In uno studio del 2010 l\'automaticità cresceva in fretta all\'inizio e poi si stabilizzava: in media circa 66 giorni, con enormi differenze. Curva illustrativa.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Le abitudini"
    caption="Il ciclo segnale–azione–ricompensa; dati medi dallo studio di Lally e colleghi."
    draw={(i) => {
      if (i === 0) {
        const C = [['segnale', 'dopo il caffè', K.S, -90], ['azione', 'scrivo 10 minuti', K.R, 30], ['ricompensa', 'soddisfazione', K.plus, 150]]
        return <g>
          {C.map(([a, b, c, ang]) => { const r = ang * Math.PI / 180; const x = 168 + 90 * Math.cos(r), y = 96 + 58 * Math.sin(r)
            return <g key={a}><Box x={x - 58} y={y - 20} w={116} h={40} label={a} sub={b} c={c} s={11} /></g> })}
          <ArrowQ x1={226} y1={42} cx={270} cy={60} x2={258} y2={102} c={K.ink} anim />
          <ArrowQ x1={196} y1={146} cx={168} cy={170} x2={120} y2={150} c={K.ink} anim />
          <ArrowQ x1={78} y1={106} cx={60} cy={60} x2={108} y2={40} c={K.ink} anim />
        </g>
      }
      return <g>
        <Axes xl="giorni" yl="automaticità" />
        <path d="M40 146 C80 80 130 60 200 54 S290 50 310 50" fill="none" stroke={K.R} stroke-width="2.2" class="k-draw" style={{ '--len': 600 }} />
        <path d="M118 30 V150" stroke={K.muted} stroke-dasharray="3 4" /><Lbl x={118} y={166} s={9.5}>~66 in media</Lbl>
        <Lbl x={240} y={84} s={10} it>da 18 a oltre 250 giorni</Lbl>
      </g>
    }} />
}

// key: autostima -> Autostima
export function Autostima ({ mode }) {
  const phases = [
    { k: 'Esclusi', note: 'Quando ci sentiamo rifiutati o esclusi, l\'indicatore dell\'autostima scende.' },
    { k: 'Accolti', note: 'Quando ci sentiamo accettati e apprezzati, sale. Per Leary l\'autostima segnala lo stato dell\'appartenenza, come una spia.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3200} label="L'autostima come sociometro"
    caption="Teoria del sociometro di Mark Leary (1995)."
    draw={(i) => {
      const a = i ? -30 : -150, r = a * Math.PI / 180
      return <g>
        <path d="M200 130 A70 70 0 0 1 340 130" transform="translate(-30 0)" fill="none" stroke={K.ink} stroke-width="2" />
        <path d="M178 130 A60 60 0 0 1 220 75" transform="translate(-8 0)" fill="none" stroke={K.R} stroke-width="6" opacity=".3" />
        <path d="M286 75 A60 60 0 0 1 300 130" transform="translate(-8 0)" fill="none" stroke={K.plus} stroke-width="6" opacity=".3" />
        <path d={`M240 130 L${240 + 56 * Math.cos(r)} ${130 + 56 * Math.sin(r)}`} stroke={K.ink} stroke-width="3" class="k-ease" />
        <circle cx={240} cy={130} r={5} fill={K.ink} />
        <Lbl x={240} y={160} s={11} b c={i ? K.plus : K.R}>autostima</Lbl>
        {i === 0 ? <g><Fig1 x={40} y={120} s={1.4} c={K.R} />{[90, 120, 150].map(x => <Fig1 key={x} x={x} y={80} s={1.1} c={K.muted} />)}
          <Lbl x={80} y={160} s={10.5} c={K.R}>escluso</Lbl></g>
          : <g>{[40, 70, 100, 130].map((x, j) => <Fig1 key={x} x={x} y={110} s={1.1} c={j === 1 ? K.plus : K.S} />)}
            <path d="M40 120 H130" stroke={K.gold} stroke-width="2" /><Lbl x={85} y={160} s={10.5} c={K.plus}>accolto</Lbl></g>}
      </g>
    }} />
}

// key: identita-narrativa -> IdentitaNarrativa
export function IdentitaNarrativa ({ mode }) {
  const phases = [
    { k: 'Redenzione', note: 'Un evento negativo che porta a qualcosa di buono. Racconti così sono più frequenti nelle persone generative e associati a più benessere. Curve illustrative.' },
    { k: 'Contaminazione', note: 'Un evento positivo rovinato da uno negativo. Racconti così sono associati a più depressione.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Il racconto di sé"
    caption="Sequenze descritte da Dan McAdams; l'asse verticale è il tono del racconto."
    draw={(i) => <g>
      <Axes xl="il racconto" />
      <path d="M40 90 H310" stroke={K.line} stroke-dasharray="3 4" />
      {i === 0
        ? <path d="M40 80 C90 80 110 140 150 140 S220 50 300 40" fill="none" stroke={K.plus} stroke-width="2.4" class="k-draw" style={{ '--len': 600 }} />
        : <path d="M40 100 C90 100 120 36 160 36 S230 140 300 140" fill="none" stroke={K.R} stroke-width="2.4" class="k-draw" style={{ '--len': 600 }} />}
      <Lbl x={150} y={i ? 26 : 164} s={10} it>{i ? '«il matrimonio era bellissimo…»' : '«la malattia…»'}</Lbl>
      <Lbl x={i ? 170 : 290} y={i ? 168 : 30} s={10} it a={i ? 'middle' : 'end'} c={i ? K.R : K.plus}>{i ? '«…poi tutto è andato storto»' : '«…mi ha fatto capire che cosa conta»'}</Lbl>
    </g>} />
}

// key: gioco -> Gioco
export function Gioco ({ mode }) {
  const T = [['competizione', 'scacchi, gare', K.S], ['caso', 'dadi, lotterie', K.gold], ['imitazione', 'fare finta, teatro', K.priv], ['vertigine', 'altalene, giostre', K.R]]
  const phases = [
    { k: 'Il cerchio magico', note: 'Chi gioca entra liberamente in uno spazio e un tempo separati, con regole proprie, e ne esce quando il gioco finisce.' },
    { k: 'Quattro tipi', note: 'Roger Caillois distinse competizione, caso, imitazione e vertigine. Molti giochi ne mescolano più d\'uno.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Il gioco"
    caption="Idee di Huizinga (1938) e Caillois (1958)."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <circle cx={168} cy={96} r={66} fill={K.gold} opacity=".1" stroke={K.gold} stroke-width="2" stroke-dasharray="6 4" />
          <Fig1 x={146} y={104} s={1.4} c={K.R} /><Fig1 x={190} y={104} s={1.4} c={K.S} />
          <Lbl x={168} y={60} s={10.5} c={K.gold}>regole proprie</Lbl>
          <Fig1 x={300} y={110} s={1.2} c={K.muted} /><Arrow x1={290} y1={100} x2={238} y2={96} c={K.muted} dash="3 3" />
          <Lbl x={300} y={146} s={10} c={K.muted}>si entra</Lbl><Lbl x={300} y={160} s={10} c={K.muted}>liberamente</Lbl>
          <Lbl x={40} y={100} s={10} it c={K.muted}>vita</Lbl><Lbl x={40} y={114} s={10} it c={K.muted}>ordinaria</Lbl>
        </g>
      }
      return <g>{T.map(([a, b, c], j) => <Box key={a} x={j % 2 ? 176 : 16} y={j < 2 ? 22 : 102} w={144} h={58} label={a} sub={b} c={c} s={12} />)}</g>
    }} />
}

// key: solitudine -> Solitudine
export function Solitudine ({ mode }) {
  const phases = [
    { k: 'Il divario', note: 'La solitudine è il divario tra le relazioni che si desiderano e quelle che si hanno: si può essere soli tra la gente e sereni da soli.' },
    { k: 'Il circolo', note: 'Chi si sente solo a lungo diventa più attento al rifiuto e più diffidente, e si ritira ancora: un circolo che si può interrompere.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="La solitudine"
    caption="Idee di John Cacioppo; schema semplificato."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <rect x={40} y={50} width={40} height={100} fill={K.priv} opacity=".35" stroke={K.priv} /><Lbl x={60} y={168} s={10} c={K.priv}>desiderate</Lbl>
          <rect x={110} y={110} width={40} height={40} fill={K.S} opacity=".45" stroke={K.S} /><Lbl x={130} y={168} s={10} c={K.S}>vissute</Lbl>
          <path d="M86 50 H156 M156 50 V106" stroke={K.R} stroke-dasharray="3 3" /><Lbl x={170} y={84} s={10.5} a="start" c={K.R}>divario = solitudine</Lbl>
          <Fig1 x={290} y={136} s={1.3} c={K.plus} /><Lbl x={290} y={166} s={10} c={K.plus}>solo, ma sereno</Lbl>
        </g>
      }
      const C = [['mi sento solo', -90, K.R], ['vedo rifiuti ovunque', 30, K.minus], ['mi ritiro', 150, K.S]]
      return <g>
        {C.map(([t, a, c]) => { const r = a * Math.PI / 180; const x = 168 + 100 * Math.cos(r), y = 96 + 60 * Math.sin(r)
          return <g key={t}><Box x={x - 66} y={y - 16} w={132} h={32} label={t} c={c} s={10.5} /></g> })}
        <ArrowQ x1={236} y1={40} cx={290} cy={70} x2={268} y2={112} c={K.ink} anim />
        <ArrowQ x1={200} y1={146} cx={168} cy={176} x2={130} y2={148} c={K.ink} anim />
        <ArrowQ x1={66} y1={110} cx={50} cy={60} x2={100} y2={38} c={K.ink} anim />
      </g>
    }} />
}

// key: acquisizione-linguaggio -> AcquisizioneLinguaggio
export function AcquisizioneLinguaggio ({ mode }) {
  const phases = [
    { k: 'Le tappe', note: 'In media: lallazione verso i 6 mesi, prime parole verso l\'anno, esplosione del vocabolario verso i 18 mesi, frasi di due parole verso i 2 anni. Le età variano molto.' },
    { k: 'Le statistiche', note: 'Nel parlato non ci sono pause tra le parole. A otto mesi i bambini notano che certe sillabe compaiono sempre insieme («bi-da-ku») e le riconoscono come parole.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Come i bambini imparano a parlare"
    caption="Età medie indicative; esperimento di Saffran, Aslin e Newport (1996)."
    draw={(i) => {
      if (i === 0) {
        const T = [['6 mesi', '«ba-ba-ba»'], ['12 mesi', 'prime parole'], ['18 mesi', 'tante parole'], ['24 mesi', '«pappa no!»']]
        return <g>
          <Arrow x1={20} y1={120} x2={318} y2={120} c={K.ink} />
          {T.map(([a, b], j) => <g key={a}><circle cx={50 + j * 80} cy={120} r={5} fill={K.R} />
            <Lbl x={50 + j * 80} y={142} s={10}>{a}</Lbl><Lbl x={50 + j * 80} y={100 - (j % 2) * 30} s={10.5} it c={K.R}>{b}</Lbl></g>)}
        </g>
      }
      const Syl = ['bi', 'da', 'ku', 'go', 'la', 'tu', 'bi', 'da', 'ku', 'pa', 'do', 'ti']
      return <g>
        {Syl.map((s, j) => <g key={j}><rect x={10 + j * 26.5} y={60} width={24} height={24} rx={3} fill={j < 3 || (j > 5 && j < 9) ? K.S : K.fill} opacity={j < 3 || (j > 5 && j < 9) ? 0.35 : 1} stroke={K.ink} stroke-width=".6" />
          <Lbl x={22 + j * 26.5} y={76} s={10}>{s}</Lbl></g>)}
        <path d="M10 92 h77 M169 92 h77" stroke={K.S} stroke-width="2" />
        <Lbl x={48} y={108} s={10} c={K.S}>sempre insieme</Lbl><Lbl x={208} y={108} s={10} c={K.S}>di nuovo!</Lbl>
        <Bubble x={150} y={130} w={170} h={26} tx={130} ty={160} text="«bidaku» è una parola" c={K.R} s={10.5} />
        <g transform="translate(112 166)"><circle cx="0" cy="-8" r="7" fill={K.fill} stroke={K.ink} /></g>
      </g>
    }} />
}

// key: psicometria -> Psicometria
export function Psicometria ({ mode }) {
  const T = [
    ['affidabile, non valido', K.minus, [[0.55, -0.5], [0.6, -0.45], [0.5, -0.55], [0.58, -0.58], [0.52, -0.42]]],
    ['né l\'uno né l\'altro', K.R, [[-0.6, 0.3], [0.4, 0.6], [-0.2, -0.7], [0.7, 0.1], [-0.5, -0.3]]],
    ['affidabile e valido', K.plus, [[0.05, 0], [-0.05, 0.06], [0.04, -0.05], [-0.06, -0.03], [0, 0.05]]]
  ]
  const phases = T.map(([t]) => ({ k: t[0].toUpperCase() + t.slice(1), note: {
    'affidabile, non valido': 'Risultati coerenti ma lontani dal bersaglio: il test misura sempre la stessa cosa, ma non quella giusta.',
    'né l\'uno né l\'altro': 'Risultati sparsi: il test non è coerente, quindi non può nemmeno essere valido.',
    'affidabile e valido': 'Risultati coerenti e al centro: il test misura bene ciò che dice di misurare.' }[t] }))
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="Affidabilità e validità"
    caption="L'analogia del bersaglio; il centro è ciò che si vuole misurare."
    draw={(i) => <g>
      {T.map(([t, c, pts], j) => { const cx = 60 + j * 108, on = j === i
        return <g key={t} class="k-ease" opacity={on ? 1 : 0.35}>
          {[44, 30, 16].map(r => <circle key={r} cx={cx} cy={86} r={r} fill="none" stroke={K.ink} />)}<circle cx={cx} cy={86} r={4} fill={K.ink} />
          {pts.map(([x, y], k) => <circle key={k} cx={cx + x * 44} cy={86 + y * 44} r={4} fill={c} />)}
          <Lbl x={cx} y={154} s={10} b={on} c={c}>{t}</Lbl>
        </g> })}
    </g>} />
}

// key: procrastinazione -> Procrastinazione
export function Procrastinazione ({ mode }) {
  const phases = [
    { k: 'Il sollievo', note: 'Il compito fa sentire ansia o noia; rimandarlo dà sollievo subito. Il sollievo è una ricompensa, e rende più probabile rimandare di nuovo.' },
    { k: 'Il conto', note: 'Più tardi arrivano stress e senso di colpa, che rendono il compito ancora più spiacevole: un circolo. Un passo piccolo e un po\' di indulgenza verso sé lo spezzano.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="La procrastinazione"
    caption="Schema basato sulle ricerche sulla regolazione delle emozioni."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Box x={10} y={70} w={92} h={44} label="compito" sub="ansia, noia" c={K.R} s={11} />
          <Arrow x1={104} y1={92} x2={140} y2={92} anim />
          <Box x={142} y={70} w={86} h={44} label="rimando" c={K.minus} s={11.5} />
          <Arrow x1={230} y1={92} x2={250} y2={92} anim />
          <Box x={252} y={70} w={76} h={44} label="sollievo" c={K.plus} s={11} />
          <ArrowQ x1={290} y1={118} cx={240} cy={170} x2={190} y2={118} c={K.plus} anim />
          <Lbl x={240} y={170} s={10} it c={K.plus}>rinforza il rimandare</Lbl>
        </g>
      }
      return <g>
        <Axes xl="tempo" yl="stato d'animo" />
        <path d="M40 100 L90 70 C140 70 160 90 200 120 S280 140 300 146" fill="none" stroke={K.R} stroke-width="2.2" class="k-draw" style={{ '--len': 600 }} />
        <Lbl x={90} y={60} s={10} c={K.plus}>sollievo</Lbl><Lbl x={268} y={130} s={10} c={K.R}>stress, colpa</Lbl>
        <Lbl x={90} y={170} s={9.5} a="middle">rimando</Lbl><Lbl x={240} y={170} s={9.5}>scadenza</Lbl>
      </g>
    }} />
}
