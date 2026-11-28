// Schemi dell'ondata 12: emozioni e motivazione. Fasi quante ne servono.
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

// ---------- Emozioni di altre culture (3) ----------
export function EmozioniCulture ({ mode }) {
  const phases = [
    { k: 'Fago', note: 'Ifaluk (Lutz, 1988): il «fago» si prova per chi è in difficoltà o lontano: compassione, amore e tristezza in una sola parola.' },
    { k: 'Song', note: 'Il «song» è una rabbia giusta, provata da chi vede violare una regola: serve a richiamare all\'ordine, non a vendicarsi.' },
    { k: 'Mai con rabbia', note: 'Tra gli Inuit Utku (Briggs, 1970) gli adulti quasi non mostravano la rabbia; perdere la calma era visto come infantile.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="Emozioni di altre culture"
    caption="Esempi da tre etnografie; nomi e significati semplificati."
    draw={(i) => {
      if (i === 0) {
        return <g>
          {[['compassione', K.S, 80], ['amore', K.R, 168], ['tristezza', K.priv, 256]].map(([l, c, x]) => <g key={l}>
            <circle cx={x} cy={70} r={34} fill={c} opacity=".18" stroke={c} /><Lbl x={x} y={74} s={10.5} c={c} b>{l}</Lbl>
            <Arrow x1={x} y1={106} x2={168 + (x - 168) * 0.25} y2={128} c={c} w={1.2} />
          </g>)}
          <Box x={124} y={132} w={88} h={30} label="«fago»" c={K.ink} s={12} />
        </g>
      }
      if (i === 1) {
        return <g>
          <Fig1 x={70} y={120} s={1.2} c={K.R} />
          <Bubble x={10} y={30} w={130} h={28} tx={72} ty={92} text="«non si fa!»" c={K.R} s={11} />
          <Fig1 x={240} y={120} s={1.2} />
          <Lbl x={240} y={152} s={10}>ha violato una regola</Lbl>
          <Arrow x1={96} y1={110} x2={218} y2={110} c={K.R} anim />
          <Lbl x={168} y={176} s={10.5} it>rabbia giusta per ristabilire l'ordine</Lbl>
        </g>
      }
      return <g>
        <Fig1 x={110} y={120} s={1.3} />
        <path d="M100 98 q10 6 20 0" stroke={K.plus} fill="none" stroke-width="1.6" />
        <Lbl x={110} y={158} s={10.5}>adulti: calma</Lbl>
        <Fig1 x={230} y={120} s={1.3} c={K.R} />
        <path d="M222 92 l6 4 l6 -4" stroke={K.R} fill="none" stroke-width="1.6" />
        <Lbl x={230} y={158} s={10.5} c={K.R}>chi perde la pazienza</Lbl>
        <Lbl x={230} y={172} s={10} it>viene evitato</Lbl>
        <Lbl x={168} y={36} s={10.5} it>tra gli Inuit Utku la rabbia si mostra pochissimo</Lbl>
      </g>
    }} />
}

// ---------- Vergogna e colpa (2) ----------
export function VergognaColpa ({ mode }) {
  const phases = [
    { k: 'Benedict', note: 'Benedict (1946): culture della vergogna, dove conta lo sguardo degli altri, e culture della colpa, dove conta la coscienza. Oggi si pensa che ogni società conosca entrambe.' },
    { k: 'Due emozioni', note: 'Tangney: la vergogna giudica tutto il sé e spinge a nascondersi; la colpa giudica un\'azione e spinge a rimediare.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Vergogna e colpa"
    caption="Schema semplificato; la distinzione di Benedict è oggi molto discussa."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Fig1 x={84} y={110} s={1.3} />
          {[[40, 60], [128, 60], [84, 40]].map(([x, y], j) => <g key={j}><circle cx={x} cy={y} r={7} fill={K.paper} stroke={K.R} /><circle cx={x} cy={y} r={2.5} fill={K.R} /></g>)}
          <Lbl x={84} y={150} s={10.5} c={K.R} b>vergogna</Lbl><Lbl x={84} y={164} s={9.5}>gli occhi degli altri</Lbl>
          <Fig1 x={252} y={110} s={1.3} />
          <circle cx={252} cy={70} r={14} fill={K.S} opacity=".2" stroke={K.S} /><Lbl x={252} y={74} s={9} c={K.S}>coscienza</Lbl>
          <Lbl x={252} y={150} s={10.5} c={K.S} b>colpa</Lbl><Lbl x={252} y={164} s={9.5}>la voce interiore</Lbl>
          <path d="M140 100 H196" stroke={K.muted} stroke-dasharray="3 3" /><Lbl x={168} y={92} s={9.5} it c={K.muted}>in ogni cultura</Lbl>
        </g>
      }
      return <g>
        <Box x={14} y={30} w={140} h={46} label="vergogna" sub="«sono sbagliato»" c={K.R} s={11} />
        <Arrow x1={84} y1={78} x2={84} y2={104} c={K.R} />
        <Box x={14} y={106} w={140} h={40} label="nascondersi" sub="o reagire con rabbia" c={K.R} s={10.5} />
        <Box x={182} y={30} w={140} h={46} label="colpa" sub="«ho sbagliato»" c={K.S} s={11} />
        <Arrow x1={252} y1={78} x2={252} y2={104} c={K.S} />
        <Box x={182} y={106} w={140} h={40} label="rimediare" sub="chiedere scusa, riparare" c={K.plus} s={10.5} />
      </g>
    }} />
}

// ---------- Regolazione emotiva (2) ----------
export function RegolazioneEmotiva ({ mode }) {
  const phases = [
    { k: 'Dove intervenire', note: 'Si può agire sulla situazione, sull\'attenzione, sul significato (rivalutare) o sulla risposta già partita (sopprimere).' },
    { k: 'Due strategie', note: 'Rivalutare riduce di più l\'emozione provata; sopprimere riduce soprattutto ciò che si vede, mentre il corpo resta attivato. Barre indicative.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="La regolazione delle emozioni"
    caption="Il modello del processo di James Gross, semplificato."
    draw={(i) => {
      if (i === 0) {
        const st = ['situazione', 'attenzione', 'significato', 'risposta']
        return <g>
          {st.map((l, j) => <g key={l}>
            <Box x={4 + j * 83} y={70} w={76} h={34} label={l} c={K.ink} s={10} />
            {j < 3 && <Arrow x1={80 + j * 83} y1={87} x2={86 + j * 83} y2={87} w={1.2} head={5} />}
          </g>)}
          <Arrow x1={208} y1={40} x2={208} y2={66} c={K.plus} anim /><Lbl x={208} y={30} s={10.5} c={K.plus} b>rivalutare</Lbl>
          <Arrow x1={291} y1={136} x2={291} y2={108} c={K.R} anim /><Lbl x={291} y={150} s={10.5} c={K.R} b>sopprimere</Lbl>
          <Lbl x={84} y={140} s={10} it>scegliere, distrarsi</Lbl>
        </g>
      }
      return <g>
        <path d="M30 140 H306" stroke={K.ink} />
        <Lbl x={100} y={24} s={10.5} b c={K.ink}>emozione provata</Lbl>
        <Bar x={50} base={140} h={40} w={40} c={K.plus} label="rivalutare" />
        <Bar x={110} base={140} h={84} w={40} c={K.R} label="sopprimere" />
        <Lbl x={236} y={24} s={10.5} b c={K.ink}>espressione visibile</Lbl>
        <Bar x={186} base={140} h={44} w={40} c={K.plus} label="rivalutare" />
        <Bar x={246} base={140} h={26} w={40} c={K.R} label="sopprimere" />
      </g>
    }} />
}

// ---------- Empatia (3) ----------
export function Empatia ({ mode }) {
  const phases = [
    { k: 'Sentire', note: 'Empatia affettiva: vedo qualcuno farsi male e provo anch\'io qualcosa di simile.' },
    { k: 'Capire', note: 'Empatia cognitiva: capisco che cosa prova e perché, anche senza provarlo.' },
    { k: 'Il faro', note: 'L\'empatia illumina una persona alla volta: si dona di più per una bambina con un nome che per milioni di persone descritte con numeri.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="L'empatia"
    caption="Schema semplificato dei tipi di empatia e del loro limite."
    draw={(i) => {
      if (i < 2) {
        return <g>
          <Fig1 x={90} y={120} s={1.4} c={K.R} />
          <path d="M82 120 l-6 10" stroke={K.R} stroke-width="2" /><Lbl x={90} y={160} s={10.5}>si è fatto male</Lbl>
          <Fig1 x={250} y={120} s={1.4} c={i === 0 ? K.R : K.S} />
          {i === 0 && <><path d="M116 100 C160 70 190 70 230 100" fill="none" stroke={K.R} stroke-width="1.6" class="k-flow" /><Lbl x={250} y={160} s={10.5} c={K.R}>«ahi!» (lo sento)</Lbl></>}
          {i === 1 && <><Bubble x={182} y={20} w={150} h={28} tx={250} ty={88} text="«gli fa male il polso»" c={K.S} s={10.5} /><Lbl x={250} y={160} s={10.5} c={K.S}>lo capisco</Lbl></>}
        </g>
      }
      return <g>
        <path d="M70 20 L30 170 H110 Z" fill={K.gold} opacity=".25" />
        <Fig1 x={70} y={150} s={1.2} c={K.R} /><Lbl x={70} y={182} s={10}>Rokia, 7 anni</Lbl>
        {Array.from({ length: 30 }, (_, j) => <Fig1 key={j} x={150 + (j % 10) * 18} y={70 + Math.floor(j / 10) * 34} s={0.55} c={K.muted} />)}
        <Lbl x={232} y={170} s={10} c={K.muted}>milioni di persone, in numeri</Lbl>
        <Lbl x={168} y={20} s={10.5} it>più donazioni per una sola</Lbl>
      </g>
    }} />
}

// ---------- Spinoza (2) ----------
export function SpinozaAffetti ({ mode }) {
  const phases = [
    { k: 'Gioia e tristezza', note: 'La gioia è il passaggio a una maggiore potenza di agire, la tristezza a una minore. Gli altri affetti derivano da queste e dal desiderio.' },
    { k: 'Capire', note: 'Una passione nasce da cause che non comprendiamo e ci trascina; quando ne formiamo un\'idea chiara, la subiamo meno.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Spinoza e gli affetti"
    caption="Schema semplificato dell'«Etica» di Spinoza."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <path d="M40 96 H300" stroke={K.muted} stroke-dasharray="3 4" />
          <Lbl x={300} y={90} s={9.5} a="end" c={K.muted}>potenza di agire</Lbl>
          <Arrow x1={110} y1={96} x2={110} y2={40} c={K.plus} w={2.2} anim />
          <Lbl x={110} y={30} s={11} b c={K.plus}>gioia</Lbl>
          <Arrow x1={226} y1={96} x2={226} y2={150} c={K.R} w={2.2} anim />
          <Lbl x={226} y={166} s={11} b c={K.R}>tristezza</Lbl>
          <Lbl x={168} y={182} s={10} it>+ il desiderio: lo sforzo di continuare a essere</Lbl>
        </g>
      }
      return <g>
        <Box x={10} y={60} w={100} h={46} label="passione" sub="cause oscure" c={K.R} s={11} />
        <Arrow x1={112} y1={83} x2={130} y2={83} anim />
        <Box x={132} y={60} w={84} h={46} label="capire" sub="le cause" c={K.priv} s={11} />
        <Arrow x1={218} y1={83} x2={236} y2={83} anim />
        <Box x={238} y={60} w={90} h={46} label="azione" sub="più liberi" c={K.plus} s={11} />
        <Lbl x={168} y={140} s={10.5} it>«non deridere, non piangere, non detestare: capire»</Lbl>
      </g>
    }} />
}

// ---------- Felicità (2) ----------
export function Felicita ({ mode }) {
  const phases = [
    { k: 'Ci si abitua', note: 'Dopo un grande evento, bello o brutto, il benessere cambia, ma col tempo tende a tornare verso il livello di prima. Curve indicative.' },
    { k: 'I soldi', note: 'Il reddito medio di molti paesi è cresciuto molto nei decenni, la felicità media molto meno (paradosso di Easterlin). Curve indicative.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="La felicità"
    caption="Andamenti schematici, non dati misurati."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <path d="M30 20 V160 H316" stroke={K.ink} fill="none" />
          <Lbl x={36} y={16} s={9.5} a="start">benessere</Lbl>
          <path d="M30 100 H110 L118 40 C150 60 200 90 310 96" fill="none" stroke={K.plus} stroke-width="2" />
          <path d="M30 100 H110 L118 150 C150 130 200 112 310 108" fill="none" stroke={K.R} stroke-width="2" />
          <Lbl x={126} y={34} s={10} a="start" c={K.plus}>vincita alla lotteria</Lbl>
          <Lbl x={36} y={176} s={10} a="start" c={K.R}>incidente grave</Lbl>
          <Lbl x={260} y={176} s={10}>tempo →</Lbl>
        </g>
      }
      return <g>
        <path d="M30 20 V160 H316" stroke={K.ink} fill="none" />
        <path d="M40 150 C120 130 200 80 306 30" fill="none" stroke={K.gold} stroke-width="2.2" />
        <path d="M40 110 C120 104 200 102 306 98" fill="none" stroke={K.plus} stroke-width="2.2" />
        <Lbl x={300} y={24} s={10.5} a="end" c={K.gold} b>reddito medio</Lbl>
        <Lbl x={300} y={92} s={10.5} a="end" c={K.plus} b>felicità media</Lbl>
        <Lbl x={260} y={176} s={10}>decenni →</Lbl>
      </g>
    }} />
}

// ---------- Psicologia positiva (2) ----------
export function PsicologiaPositiva ({ mode }) {
  const phases = [
    { k: 'PERMA', note: 'Seligman (2011): emozioni positive, coinvolgimento, relazioni, significato e realizzazione, gli ingredienti del benessere.' },
    { k: 'Il flusso', note: 'Csíkszentmihályi: il flusso nasce quando la sfida è alta e le capacità sono alla sua altezza. Troppo facile annoia, troppo difficile mette ansia.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="La psicologia positiva"
    caption="Schema semplificato del modello PERMA e del flusso."
    draw={(i) => {
      if (i === 0) {
        const P = [['P', 'emozioni positive', K.gold], ['E', 'coinvolgimento', K.S], ['R', 'relazioni', K.R], ['M', 'significato', K.priv], ['A', 'realizzazione', K.plus]]
        return <g>{P.map(([l, t, c], j) => <g key={l}>
          <circle cx={36 + j * 66} cy={80} r={24} fill={c} opacity=".2" stroke={c} stroke-width="1.6" />
          <Lbl x={36 + j * 66} y={87} s={20} b c={c}>{l}</Lbl>
          <Lbl x={36 + j * 66} y={j % 2 ? 140 : 124} s={9.5}>{t}</Lbl>
        </g>)}</g>
      }
      return <g>
        <path d="M40 20 V160 H316" stroke={K.ink} fill="none" />
        <path d="M40 160 L316 20" stroke={K.plus} stroke-width="26" opacity=".25" />
        <Lbl x={200} y={88} s={11} b c={K.plus}>flusso</Lbl>
        <Lbl x={100} y={50} s={10.5} c={K.R}>ansia</Lbl>
        <Lbl x={260} y={140} s={10.5} c={K.muted}>noia</Lbl>
        <Lbl x={30} y={30} s={9.5} a="end">sfida</Lbl>
        <Lbl x={300} y={176} s={9.5}>capacità →</Lbl>
      </g>
    }} />
}

// ---------- Amore (2) ----------
export function Amore ({ mode }) {
  const phases = [
    { k: 'Il triangolo', note: 'Sternberg: intimità, passione, impegno. Tutti e tre insieme formano l\'amore «completo».' },
    { k: 'Le combinazioni', note: 'Solo passione: infatuazione. Intimità e impegno: amore da compagni. Passione e impegno senza intimità: amore «fatuo».' }
  ]
  const A = [168, 22], B = [60, 160], C = [276, 160]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="La teoria triangolare dell'amore"
    caption="Teoria triangolare di Robert Sternberg (1986)."
    draw={(i) => <g>
      <path d={`M${A[0]} ${A[1]} L${B[0]} ${B[1]} L${C[0]} ${C[1]} Z`} fill={K.R} opacity=".08" stroke={K.ink} stroke-width="1.4" />
      <Lbl x={A[0]} y={A[1] - 6} s={11} b c={K.priv}>intimità</Lbl>
      <Lbl x={B[0]} y={B[1] + 18} s={11} b c={K.R}>passione</Lbl>
      <Lbl x={C[0]} y={C[1] + 18} s={11} b c={K.S}>impegno</Lbl>
      {i === 0 && <><circle cx={168} cy={114} r={8} fill={K.R} /><Lbl x={168} y={98} s={10.5} b c={K.ink}>amore completo</Lbl></>}
      {i === 1 && <>
        <Lbl x={92} y={92} s={10} c={K.ink} a="end">romantico</Lbl><Lbl x={92} y={104} s={9} a="end" c={K.muted}>(intimità+passione)</Lbl>
        <Lbl x={168} y={176} s={10} c={K.ink}>fatuo (passione+impegno)</Lbl>
        <Lbl x={60} y={140} s={10} c={K.R} a="start">infatuazione</Lbl>
        <Lbl x={244} y={92} s={10} c={K.ink} a="start">compagni</Lbl><Lbl x={244} y={104} s={9} a="start" c={K.muted}>(intimità+impegno)</Lbl>
      </>}
    </g>} />
}

// ---------- Marshmallow (3) ----------
export function Marshmallow ({ mode }) {
  const phases = [
    { k: 'Il test', note: 'Un dolcetto subito, o due se si aspetta il ritorno dello sperimentatore, circa un quarto d\'ora.' },
    { k: 'La fiducia', note: 'Kidd e colleghi (2013): dopo aver visto lo sperimentatore mantenere una promessa, i bambini aspettavano molto di più. Barre indicative.' },
    { k: 'La replica', note: 'Watts e colleghi (2018): con un campione più ampio il legame con i risultati futuri era circa la metà, e in gran parte spiegato dall\'ambiente familiare.' }
  ]
  const Mm = ({ x, y }) => <rect x={x - 9} y={y - 7} width={18} height={14} rx={5} fill="#FFFFFF" stroke={K.ink} />
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="Il test del marshmallow"
    caption="Schema semplificato degli studi di Mischel e delle ricerche successive."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Fig1 x={70} y={130} s={1.3} c={K.S} />
          <path d="M100 130 H230" stroke={K.ink} stroke-width="2" />
          <Mm x={140} y={122} />
          <Lbl x={140} y={150} s={10.5}>1 subito</Lbl>
          <Arrow x1={170} y1={100} x2={220} y2={100} c={K.muted} dash />
          <Lbl x={196} y={90} s={9.5} it>aspettare…</Lbl>
          <Mm x={260} y={104} /><Mm x={282} y={104} />
          <Lbl x={272} y={130} s={10.5} c={K.plus}>2 dopo</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <path d="M40 140 H296" stroke={K.ink} />
          <Lbl x={168} y={24} s={10.5} b c={K.ink}>quanto aspettano</Lbl>
          <Bar x={80} base={140} h={24} w={60} c={K.R} label="non mantenuta" />
          <Bar x={196} base={140} h={92} w={60} c={K.plus} label="mantenuta" />
          <Lbl x={168} y={176} s={10} it>la promessa precedente dello sperimentatore</Lbl>
        </g>
      }
      return <g>
        <path d="M40 140 H296" stroke={K.ink} />
        <Lbl x={168} y={24} s={10.5} b c={K.ink}>legame con i risultati futuri</Lbl>
        <Bar x={80} base={140} h={90} w={60} c={K.S} label="studi originali" />
        <Bar x={196} base={140} h={44} w={60} c={K.R} label="replica 2018" />
        <Lbl x={226} y={86} s={10} it>circa la metà</Lbl>
      </g>
    }} />
}
