// Schemi dell'ondata 6: nascita dell'antropologia, tecniche del corpo, habitus, descrizione densa,
// antropologia e colonialismo, Gestalt, pensiero veloce e lento, effetto spettatore, fondamenti morali, Saussure.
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
const Tree = ({ x, y, s = 1, c = K.plus }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M0 0 V-16" stroke={K.minus} stroke-width="3" />
  <circle cx="0" cy="-26" r="13" fill={c} opacity=".75" />
</g>

// ---------- Nasce l'antropologia ----------
export function NascitaAntropologia ({ mode }) {
  const phases = [
    { k: 'La scala', note: 'Lewis Henry Morgan (1877): tutte le società passerebbero per gli stessi stadi, dallo stato selvaggio alla barbarie alla civiltà. In cima, l\'Europa del suo tempo.' },
    { k: 'Da poltrona', note: 'Molti studiosi lavoravano su resoconti di viaggiatori, missionari e funzionari coloniali, senza andare sul posto: per questo sono detti antropologi «da poltrona».' },
    { k: 'Boas', note: 'Franz Boas: ogni cultura ha una storia propria e va capita nei suoi termini. Non c\'è una sola scala, ma tante storie diverse.' },
    { k: 'Sul campo', note: 'Malinowski vive nelle isole Trobriand tra il 1915 e il 1918, impara la lingua e partecipa alla vita del villaggio: nasce l\'osservazione partecipante.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="La nascita dell'antropologia"
    caption="Schema semplificato: le idee della prima fase sono oggi considerate sbagliate."
    draw={(i) => {
      if (i === 0) {
        return <g>
          {['stato selvaggio', 'barbarie', 'civiltà'].map((l, j) => <g key={l}>
            <rect x={30 + j * 96} y={140 - (j + 1) * 30} width={96} height={(j + 1) * 30} fill={K.fill} stroke={K.ink} stroke-width="1.2" />
            <Lbl x={78 + j * 96} y={130 - (j + 1) * 30} s={11} b c={K.ink}>{l}</Lbl>
          </g>)}
          <Arrow x1={40} y1={162} x2={300} y2={162} c={K.R} />
          <Lbl x={168} y={180} s={10} it c={K.R}>un'unica scala del «progresso» (idea abbandonata)</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <rect x={136} y={110} width={64} height={30} rx={6} fill={K.minus} opacity=".6" />
          <Fig1 x={168} y={104} s={1.3} />
          <rect x={150} y={70} width={36} height={8} fill={K.S} opacity=".7" />
          {[[30, 40, 'missionari'], [30, 120, 'viaggiatori'], [246, 40, 'funzionari'], [246, 120, 'mercanti']].map(([x, y, l]) => <g key={l}>
            <rect x={x} y={y} width={60} height={26} fill={K.paper} stroke={K.ink} />
            <Lbl x={x + 30} y={y + 17} s={10}>{l}</Lbl>
            <Arrow x1={x < 100 ? x + 62 : x - 2} y1={y + 13} x2={x < 100 ? 140 : 196} y2={y < 80 ? 84 : 112} c={K.muted} w={1.2} anim />
          </g>)}
          <Lbl x={168} y={170} s={10.5} it>lettere e resoconti, senza viaggiare</Lbl>
        </g>
      }
      if (i === 2) {
        return <g>
          {[0, 1, 2, 3].map(j => {
            const x = 54 + j * 76
            return <g key={j}>
              <path d={`M${x} 160 C${x + (j % 2 ? 16 : -16)} 120 ${x + (j % 2 ? -12 : 12)} 80 ${x + (j % 2 ? 6 : -6)} 40`} fill="none" stroke={[K.S, K.plus, K.priv, K.minus][j]} stroke-width="3" />
              <circle cx={x + (j % 2 ? 6 : -6)} cy={38} r={6} fill={[K.S, K.plus, K.priv, K.minus][j]} />
            </g>
          })}
          <Lbl x={168} y={180} s={10.5} it>tante storie diverse, nessuna in cima</Lbl>
        </g>
      }
      return <g>
        <path d="M18 150 H318" stroke={K.ink} />
        {[60, 120, 250, 300].map(x => <g key={x}><rect x={x - 14} y={128} width={28} height={22} fill={K.fill} stroke={K.ink} /><path d={`M${x - 18} 128 L${x} 112 L${x + 18} 128 Z`} fill={K.minus} opacity=".7" /></g>)}
        <path d="M168 150 L186 118 L204 150 Z" fill={K.paper} stroke={K.R} stroke-width="1.4" />
        <Fig1 x={168} y={146} s={0.8} c={K.R} />
        <Fig1 x={150} y={146} s={0.8} /><Fig1 x={222} y={146} s={0.8} />
        <Bubble x={110} y={40} w={150} tx={170} ty={110} text="stare, ascoltare, partecipare" c={K.R} s={11} />
        <Lbl x={186} y={172} s={10} c={K.R}>la tenda dell'antropologo</Lbl>
      </g>
    }} />
}

// ---------- Tecniche del corpo ----------
export function TecnicheCorpo ({ mode }) {
  const phases = [
    { k: 'Nuotare', note: 'Mauss ricorda che la sua generazione nuotava in un modo che poi cambiò del tutto: anche un gesto che sembra naturale ha una storia.' },
    { k: 'Le vanghe', note: 'Nella Prima guerra mondiale soldati inglesi e francesi non sapevano usare le vanghe gli uni degli altri: ogni esercito aveva imparato un gesto diverso.' },
    { k: 'Camminare', note: 'Mauss notò in un ospedale di New York un modo di camminare delle infermiere, poi lo ritrovò tra le ragazze di Parigi: veniva dal cinema.' },
    { k: 'Imitare', note: 'Si imitano le persone che hanno prestigio. Con la ripetizione il gesto diventa automatico e sembra «naturale».' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="Le tecniche del corpo secondo Mauss"
    caption="Schema semplificato degli esempi della conferenza di Mauss (1934)."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <path d="M10 110 Q40 102 70 110 T130 110 T190 110 T250 110 T310 110 T330 110" fill="none" stroke={K.S} stroke-width="1.6" />
          <g transform="translate(90 106)"><circle cx="0" cy="0" r="6" fill={K.fill} stroke={K.ink} /><path d="M6 2 L40 6" stroke={K.ink} stroke-width="3" /><path d="M4 -2 L-10 -14" stroke={K.ink} stroke-width="2" /></g>
          <Lbl x={100} y={146} s={10.5}>ieri</Lbl>
          <g transform="translate(236 108)"><circle cx="0" cy="0" r="6" fill={K.fill} stroke={K.ink} /><path d="M6 2 L44 2" stroke={K.ink} stroke-width="3" /><path d="M2 -4 Q-8 -20 -20 -6" fill="none" stroke={K.ink} stroke-width="2" /></g>
          <Lbl x={250} y={146} s={10.5}>oggi</Lbl>
          <Arrow x1={140} y1={70} x2={196} y2={70} anim />
          <Lbl x={168} y={58} s={10.5} it>lo stile cambia</Lbl>
        </g>
      }
      if (i === 1) {
        const Sp = ({ x, c, long }) => <g><path d={`M${x} 40 V${long ? 130 : 112}`} stroke={K.minus} stroke-width="4" />
          <path d={`M${x - 12} ${long ? 130 : 112} h24 l-4 26 h-16 z`} fill={c} opacity=".75" stroke={K.ink} />
          {!long && <path d={`M${x - 10} 40 h20`} stroke={K.minus} stroke-width="4" />}</g>
        return <g>
          <Sp x={90} c={K.S} /><Lbl x={90} y={166} s={10.5}>vanga inglese</Lbl>
          <Sp x={246} c={K.R} long /><Lbl x={246} y={176} s={10.5}>vanga francese</Lbl>
          <Lbl x={168} y={92} s={11} b c={K.R}>≠</Lbl>
          <Lbl x={168} y={24} s={10.5} it>ogni esercito sapeva usare solo la sua</Lbl>
        </g>
      }
      if (i === 2) {
        return <g>
          <rect x={14} y={50} width={80} height={56} fill={K.ink} opacity=".85" />
          <Fig1 x={54} y={92} s={0.9} c={K.gold} fill={K.paper} />
          <Lbl x={54} y={124} s={10}>cinema</Lbl>
          <Arrow x1={98} y1={80} x2={134} y2={80} anim />
          <Fig1 x={168} y={96} s={1.2} c={K.S} />
          <Lbl x={168} y={124} s={10}>infermiere</Lbl><Lbl x={168} y={137} s={10}>a New York</Lbl>
          <Arrow x1={200} y1={80} x2={236} y2={80} anim />
          <Fig1 x={270} y={96} s={1.2} c={K.R} />
          <Lbl x={270} y={124} s={10}>ragazze</Lbl><Lbl x={270} y={137} s={10}>a Parigi</Lbl>
          <Lbl x={168} y={170} s={10.5} it>la stessa camminata, copiata</Lbl>
        </g>
      }
      return <g>
        <Fig1 x={62} y={100} s={1.5} c={K.gold} />
        <Lbl x={62} y={132} s={10.5}>modello</Lbl><Lbl x={62} y={145} s={10.5}>prestigioso</Lbl>
        <Arrow x1={90} y1={90} x2={132} y2={90} anim />
        <Lbl x={111} y={80} s={10} it>imito</Lbl>
        <Fig1 x={168} y={100} s={1.2} />
        <Arrow x1={194} y1={90} x2={236} y2={90} anim />
        <Lbl x={215} y={80} s={10} it>ripeto</Lbl>
        <Box x={240} y={70} w={84} h={40} label="automatico" sub="«naturale»" c={K.priv} s={11} />
      </g>
    }} />
}

// ---------- Habitus ----------
export function Habitus ({ mode }) {
  const phases = [
    { k: 'Si forma', note: 'In famiglia e a scuola si assorbono gusti, parole, gesti e posture, senza sceglierli.' },
    { k: 'Seconda natura', note: 'Il gusto sembra spontaneo, ma nella Francia degli anni \'60 e \'70 Bourdieu trovò che preferenze musicali e artistiche seguivano da vicino istruzione e origine sociale.' },
    { k: 'Capitali', note: 'Tre tipi di risorse: economico (denaro e beni), culturale (titoli di studio, conoscenze, gusto), sociale (relazioni).' },
    { k: 'Riproduzione', note: 'La scuola premia chi ha già il capitale culturale atteso; i figli tendono così a ritrovare la posizione dei genitori.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="L'habitus secondo Bourdieu"
    caption="Schema semplificato: descrive tendenze, non destini individuali."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Box x={14} y={40} w={84} h={36} label="famiglia" c={K.S} s={11} />
          <Box x={14} y={108} w={84} h={36} label="scuola" c={K.plus} s={11} />
          <Arrow x1={100} y1={58} x2={150} y2={86} anim /><Arrow x1={100} y1={126} x2={150} y2={100} anim />
          <Person x={180} y={130} s={1} />
          {['gusti', 'parole', 'gesti'].map((l, j) => <Lbl key={l} x={270} y={64 + j * 26} s={11} c={K.priv}>{l}</Lbl>)}
          <path d="M214 60 Q236 92 214 124" fill="none" stroke={K.priv} stroke-dasharray="3 3" />
        </g>
      }
      if (i === 1) {
        return <g>
          <Bubble x={120} y={22} w={170} tx={92} ty={84} text="«mi piace e basta»" c={K.priv} s={11} />
          <Person x={80} y={130} s={1} />
          <Arrow x1={150} y1={110} x2={200} y2={110} c={K.muted} dash />
          <Box x={204} y={88} w={120} h={44} label="istruzione" sub="origine sociale" c={K.minus} s={11} />
          <Lbl x={264} y={160} s={10.5} it>dietro il gusto,</Lbl><Lbl x={264} y={175} s={10.5} it>una storia sociale</Lbl>
        </g>
      }
      if (i === 2) {
        return <g>
          {[['economico', K.minus, 'denaro, beni'], ['culturale', K.priv, 'studi, gusto'], ['sociale', K.S, 'relazioni']].map(([l, c, sub], j) => <g key={l}>
            {[0, 1, 2, 3].map(k => <ellipse key={k} cx={64 + j * 104} cy={126 - k * 14} rx={28} ry={7} fill={c} opacity={0.35 + k * 0.15} stroke={K.ink} stroke-width=".8" />)}
            <Lbl x={64 + j * 104} y={60} s={11} b c={K.ink}>{l}</Lbl>
            <Lbl x={64 + j * 104} y={156} s={10}>{sub}</Lbl>
          </g>)}
          <Lbl x={168} y={28} s={10.5} it>tre tipi di capitale</Lbl>
        </g>
      }
      return <g>
        <Box x={128} y={20} w={80} h={34} label="genitori" c={K.S} s={11} />
        <Box x={236} y={98} w={88} h={34} label="scuola" c={K.plus} s={11} />
        <Box x={128} y={146} w={80} h={34} label="figli" c={K.R} s={11} />
        <Box x={12} y={98} w={96} h={34} label="stessa posizione" c={K.minus} s={10} />
        <ArrowQ x1={210} y1={40} cx={280} cy={44} x2={280} y2={96} anim />
        <ArrowQ x1={280} y1={134} cx={280} cy={170} x2={210} y2={164} anim />
        <ArrowQ x1={126} y1={164} cx={60} cy={170} x2={60} y2={134} anim />
        <ArrowQ x1={60} y1={96} cx={60} cy={40} x2={126} y2={38} anim />
      </g>
    }} />
}

// ---------- Descrizione densa ----------
export function DescrizioneDensa ({ mode }) {
  const phases = [
    { k: 'Sottile', note: 'Descrizione sottile: «contrae la palpebra destra». Vera per entrambi i ragazzi, ma non dice che cosa sta succedendo.' },
    { k: 'Densa', note: 'Descrizione densa: uno ha un tic, l\'altro fa l\'occhiolino a un amico. Per distinguerli serve conoscere il codice condiviso.' },
    { k: 'La rete', note: 'Per Geertz la cultura è una rete di significati tessuta dalle persone stesse: l\'antropologo la legge e la interpreta, come un testo.' },
    { k: 'Bali', note: 'Il combattimento dei galli a Bali, per Geertz, è un racconto che i balinesi fanno a se stessi su status, onore e rivalità.' }
  ]
  const Eye = ({ x, y, wink }) => <g>
    <circle cx={x} cy={y} r={24} fill={K.paper} stroke={K.ink} stroke-width="1.4" />
    <circle cx={x - 9} cy={y - 5} r={2.2} fill={K.ink} />
    {wink ? <path d={`M${x + 4} ${y - 5} h10`} stroke={K.ink} stroke-width="2" /> : <circle cx={x + 9} cy={y - 5} r={2.2} fill={K.ink} />}
    <path d={`M${x - 8} ${y + 9} Q${x} ${y + 13} ${x + 8} ${y + 9}`} fill="none" stroke={K.ink} stroke-width="1.4" />
  </g>
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="La descrizione densa di Geertz"
    caption="L'esempio del tic e dell'occhiolino viene dal filosofo Gilbert Ryle."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Eye x={100} y={84} wink /><Eye x={236} y={84} wink />
          <Lbl x={168} y={144} s={11} it>«contrae la palpebra destra»</Lbl>
          <Lbl x={168} y={162} s={10.5}>entrambi: stesso movimento</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <Eye x={80} y={84} wink /><Eye x={236} y={84} wink />
          <Box x={30} y={124} w={100} h={30} label="tic" sub="involontario" c={K.muted} s={11} />
          <Box x={176} y={124} w={120} h={30} label="occhiolino" sub="un messaggio" c={K.R} s={11} />
          <Fig1 x={306} y={72} s={0.8} />
          <ArrowQ x1={262} y1={76} cx={284} cy={58} x2={298} y2={62} c={K.R} w={1.3} />
        </g>
      }
      if (i === 2) {
        const N = [[60, 50], [130, 40], [210, 56], [280, 44], [90, 110], [170, 104], [250, 116], [130, 160], [220, 160]]
        const E = [[0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 5], [3, 6], [4, 5], [5, 6], [4, 7], [5, 7], [5, 8], [6, 8], [7, 8]]
        return <g>
          {E.map(([a, b], j) => <path key={j} d={`M${N[a][0]} ${N[a][1]} L${N[b][0]} ${N[b][1]}`} stroke={K.priv} stroke-width="1.2" opacity=".7" />)}
          {N.map(([x, y], j) => <circle key={j} cx={x} cy={y} r={j === 5 ? 8 : 5} fill={j === 5 ? K.R : K.paper} stroke={K.priv} stroke-width="1.4" />)}
          <Lbl x={192} y={98} s={10} a="start" c={K.R}>un gesto</Lbl>
          <Lbl x={168} y={182} s={10} it>il significato dipende dai fili attorno</Lbl>
        </g>
      }
      return <g>
        <ellipse cx={168} cy={110} rx={120} ry={44} fill="none" stroke={K.ink} stroke-dasharray="4 4" />
        <g transform="translate(130 112)"><ellipse cx="0" cy="0" rx="16" ry="11" fill={K.minus} opacity=".8" /><circle cx="14" cy="-10" r="6" fill={K.minus} /><path d="M18 -10 l7 2 l-7 2" fill={K.R} /></g>
        <g transform="translate(206 112) scale(-1 1)"><ellipse cx="0" cy="0" rx="16" ry="11" fill={K.S} opacity=".8" /><circle cx="14" cy="-10" r="6" fill={K.S} /><path d="M18 -10 l7 2 l-7 2" fill={K.R} /></g>
        {[['status', 60, 40], ['onore', 168, 30], ['rivalità', 276, 40]].map(([l, x, y]) => <Lbl key={l} x={x} y={y} s={11} b c={K.priv}>{l}</Lbl>)}
        <Lbl x={168} y={176} s={10.5} it>un gioco che racconta la società</Lbl>
      </g>
    }} />
}

// ---------- Antropologia e colonialismo ----------
export function Colonialismo ({ mode }) {
  const phases = [
    { k: 'Accesso', note: 'Il lavoro sul campo avveniva spesso nelle colonie e talvolta su incarico dei governi coloniali, come gli studi di Evans-Pritchard sui Nuer del Sudan.' },
    { k: 'Governo', note: 'Con il «governo indiretto» l\'amministrazione britannica governava attraverso capi locali: conoscere parentela e istituzioni era utile al potere.' },
    { k: 'Critica', note: 'Talal Asad (1973) e Edward Said (1978, «Orientalismo») mostrano come il sapere sugli «altri» fosse intrecciato con il dominio.' },
    { k: 'Riflessività', note: 'Oggi chi fa ricerca dichiara la propria posizione, collabora con le persone studiate e ne condivide i risultati; cresce l\'antropologia fatta da studiosi di ogni paese.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="Antropologia e colonialismo"
    caption="Schema semplificato di un rapporto storico complesso."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Box x={14} y={30} w={110} h={40} label="governo" sub="coloniale" c={K.R} s={11} />
          <Arrow x1={70} y1={72} x2={70} y2={104} anim c={K.R} />
          <Lbl x={80} y={92} s={10} a="start" it>incarico, permessi</Lbl>
          <Fig1 x={70} y={136} s={1.1} c={K.R} /><Lbl x={70} y={170} s={10.5}>antropologo</Lbl>
          <Arrow x1={96} y1={124} x2={196} y2={124} anim />
          {[220, 250, 280, 310].map(x => <Fig1 key={x} x={x} y={136} s={0.9} />)}
          <Lbl x={265} y={170} s={10.5}>popolo studiato</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <Box x={104} y={20} w={128} h={34} label="amministrazione" c={K.R} s={11} />
          <Arrow x1={168} y1={56} x2={168} y2={84} />
          <Box x={114} y={86} w={108} h={30} label="capi locali" c={K.minus} s={11} />
          <Arrow x1={168} y1={118} x2={168} y2={136} />
          {[110, 140, 168, 196, 226].map(x => <Fig1 key={x} x={x} y={162} s={0.8} />)}
          <Fig1 x={292} y={104} s={1} c={K.S} /><Lbl x={292} y={134} s={10}>antropologo</Lbl>
          <ArrowQ x1={282} y1={90} cx={262} cy={40} x2={236} y2={38} c={K.S} dash w={1.3} />
          <Lbl x={290} y={50} s={9.5} it c={K.S}>informa</Lbl>
        </g>
      }
      if (i === 2) {
        const Book = ({ x, y, t, d, c }) => <g><rect x={x} y={y} width={116} height={80} rx={3} fill={K.paper} stroke={c} stroke-width="1.6" />
          <path d={`M${x + 8} ${y} V${y + 80}`} stroke={c} /><Lbl x={x + 62} y={y + 34} s={11} b c={c}>{t}</Lbl><Lbl x={x + 62} y={y + 56} s={10.5}>{d}</Lbl></g>
        return <g>
          <Book x={30} y={40} t="Asad" d="1973" c={K.S} />
          <Book x={190} y={40} t="Said" d="1978" c={K.priv} />
          <Lbl x={168} y={154} s={10.5} it>sapere e potere sono intrecciati</Lbl>
        </g>
      }
      return <g>
        <Fig1 x={110} y={110} s={1.3} c={K.S} />
        <Fig1 x={226} y={110} s={1.3} c={K.plus} />
        <ArrowQ x1={130} y1={84} cx={168} cy={54} x2={206} y2={84} c={K.plus} anim />
        <ArrowQ x1={206} y1={122} cx={168} cy={150} x2={130} y2={122} c={K.S} anim />
        <Lbl x={110} y={150} s={10.5}>chi studia</Lbl>
        <Lbl x={226} y={150} s={10.5}>chi è studiato</Lbl>
        <Lbl x={168} y={36} s={10.5} it>dialogo, collaborazione, posizione dichiarata</Lbl>
      </g>
    }} />
}

// ---------- Gestalt ----------
export function Gestalt ({ mode }) {
  const phases = [
    { k: 'Movimento', note: 'Due luci si accendono a turno, a breve distanza: vediamo un solo punto che salta avanti e indietro. Il movimento non c\'è: lo costruisce la mente (Wertheimer, 1912).' },
    { k: 'Figura', note: 'Figura e sfondo: nel vaso di Rubin vediamo a turno un vaso bianco o due profili scuri che si guardano, ma mai entrambi nello stesso istante.' },
    { k: 'Gruppi', note: 'Leggi del raggruppamento: uniamo ciò che è vicino e ciò che è simile, e completiamo le figure interrotte (chiusura).' },
    { k: 'Intuizione', note: 'Köhler osservò scimpanzé che, dopo un po\' di tentativi inutili, impilavano casse per raggiungere una banana appesa: la soluzione arrivava all\'improvviso.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3200} label="La psicologia della Gestalt"
    caption="Nella prima fase le luci si accendono davvero a turno: il movimento in mezzo lo aggiunge chi guarda."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <circle cx={110} cy={86} r={14} fill={K.gold} class="k-alt" />
          <circle cx={226} cy={86} r={14} fill={K.gold} class="k-alt k-alt2" />
          <path d="M132 86 H204" stroke={K.muted} stroke-dasharray="3 5" />
          <Lbl x={168} y={74} s={10} it c={K.muted}>movimento visto</Lbl>
          <Lbl x={110} y={124} s={10.5}>luce 1</Lbl><Lbl x={226} y={124} s={10.5}>luce 2</Lbl>
          <Lbl x={168} y={162} s={10.5}>come i fotogrammi del cinema</Lbl>
        </g>
      }
      if (i === 1) {
        const v = 'M128 26 H208 C208 46 186 52 186 70 C186 86 204 94 204 112 C204 132 186 140 184 160 H152 C150 140 132 132 132 112 C132 94 150 86 150 70 C150 52 128 46 128 26 Z'
        return <g>
          <rect x={96} y={26} width={144} height={134} fill={K.ink} opacity=".85" />
          <path d={v} fill={K.paper} />
          <Lbl x={168} y={180} s={10} it>un vaso chiaro, o due profili scuri che si guardano?</Lbl>
        </g>
      }
      if (i === 2) {
        return <g>
          {[0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => <circle key={r + '-' + c} cx={22 + c * 12 + (c > 1 ? 18 : 0)} cy={52 + r * 18} r={4} fill={K.ink} />))}
          <Lbl x={58} y={146} s={10.5}>vicinanza</Lbl>
          {[0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => <circle key={r + '/' + c} cx={142 + c * 16} cy={52 + r * 18} r={4} fill={r % 2 ? K.R : K.paper} stroke={r % 2 ? K.R : K.ink} />))}
          <Lbl x={166} y={146} s={10.5}>somiglianza</Lbl>
          <path d="M262 52 A30 30 0 0 1 300 72 M302 90 A30 30 0 0 1 266 112 M250 108 A30 30 0 0 1 244 64" fill="none" stroke={K.ink} stroke-width="2.4" />
          <Lbl x={272} y={146} s={10.5}>chiusura</Lbl>
          <Lbl x={168} y={176} s={10} it>vediamo colonne, righe, un cerchio</Lbl>
        </g>
      }
      return <g>
        <path d="M14 160 H322" stroke={K.ink} />
        <path d="M250 20 V44" stroke={K.ink} /><path d="M244 44 q6 14 14 2" fill="none" stroke={K.gold} stroke-width="5" stroke-linecap="round" />
        <rect x={210} y={120} width={44} height={40} fill={K.minus} opacity=".7" stroke={K.ink} />
        <rect x={216} y={80} width={40} height={40} fill={K.minus} opacity=".55" stroke={K.ink} class="k-fade-in" />
        <Fig1 x={236} y={66} s={1.1} c={K.S} />
        <Fig1 x={110} y={150} s={1.1} c={K.S} op={0.35} />
        <Arrow x1={130} y1={130} x2={196} y2={90} c={K.muted} dash />
        <Bubble x={40} y={30} w={90} tx={100} ty={120} text="«ah!»" c={K.priv} />
      </g>
    }} />
}

// ---------- Pensiero veloce e lento ----------
export function Sistema12 ({ mode }) {
  const phases = [
    { k: 'Il problema', note: 'Mazza e palla costano insieme 1,10 €. La mazza costa 1 € più della palla. Quanto costa la palla?' },
    { k: 'Veloce', note: 'Il Sistema 1 risponde all\'istante: «10 centesimi». Ma allora la mazza costerebbe 1,10 € e il totale 1,20 €.' },
    { k: 'Lento', note: 'Il Sistema 2 verifica: palla 0,05 €, mazza 1,05 €, totale 1,10 €, differenza 1 €. Serve attenzione e sforzo.' },
    { k: 'Due modi', note: 'Il Sistema 1 lavora sempre, veloce e senza fatica; il Sistema 2 interviene quando serve, ma è pigro e spesso si fida del primo.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3200} label="Sistema 1 e Sistema 2"
    caption="Sistema 1 e Sistema 2 sono etichette per due modi di pensare, non due zone del cervello."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <path d="M80 120 L180 60" stroke={K.minus} stroke-width="9" stroke-linecap="round" />
          <circle cx={230} cy={112} r={12} fill={K.paper} stroke={K.ink} stroke-width="1.4" />
          <Lbl x={168} y={154} s={12} b c={K.ink}>insieme: 1,10 €</Lbl>
          <Lbl x={168} y={174} s={11}>la mazza costa 1 € più della palla</Lbl>
          <Lbl x={230} y={86} s={14} b c={K.R}>?</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <path d="M70 40 L52 82 H68 L58 120 L92 70 H74 Z" fill={K.gold} />
          <Bubble x={120} y={40} w={150} tx={140} ty={92} text="«10 centesimi!»" c={K.R} s={12} />
          <Lbl x={70} y={142} s={10.5}>Sistema 1</Lbl>
          <Lbl x={210} y={130} s={11}>0,10 + 1,10 = <tspan fill="var(--d-resp)" font-weight="600">1,20</tspan></Lbl>
          <Lbl x={210} y={150} s={10} it>non torna</Lbl>
        </g>
      }
      if (i === 2) {
        return <g>
          <Lbl x={70} y={60} s={10.5}>Sistema 2</Lbl>
          <circle cx={70} cy={100} r={22} fill="none" stroke={K.S} stroke-width="1.6" />
          <path d="M70 100 V84 M70 100 L82 106" stroke={K.S} stroke-width="1.6" />
          <Lbl x={220} y={60} s={11.5} c={K.ink}>palla = 0,05 €</Lbl>
          <Lbl x={220} y={84} s={11.5} c={K.ink}>mazza = 1,05 €</Lbl>
          <path d="M160 94 H280" stroke={K.ink} />
          <Lbl x={220} y={112} s={12} b c={K.plus}>totale 1,10 € ✓</Lbl>
          <Lbl x={220} y={134} s={10.5}>differenza 1 € ✓</Lbl>
        </g>
      }
      return <g>
        <Box x={20} y={30} w={136} h={120} label="" c={K.gold} />
        <Lbl x={88} y={54} s={12} b c={K.ink}>Sistema 1</Lbl>
        {['veloce', 'automatico', 'senza fatica', 'intuitivo'].map((l, j) => <Lbl key={l} x={88} y={80 + j * 18} s={10.5}>{l}</Lbl>)}
        <Box x={180} y={30} w={136} h={120} label="" c={K.S} />
        <Lbl x={248} y={54} s={12} b c={K.ink}>Sistema 2</Lbl>
        {['lento', 'controllato', 'faticoso', 'calcola'].map((l, j) => <Lbl key={l} x={248} y={80 + j * 18} s={10.5}>{l}</Lbl>)}
      </g>
    }} />
}

// ---------- Effetto spettatore ----------
export function EffettoSpettatore ({ mode }) {
  const phases = [
    { k: 'L\'esperimento', note: 'Darley e Latané (1968): il partecipante parla via interfono; un altro studente sembra avere una crisi epilettica. Il partecipante crede di essere l\'unico ad ascoltare, oppure uno di cinque.' },
    { k: 'Il risultato', note: 'Chi credeva di essere solo chiedeva aiuto prima della fine della crisi nell\'85% dei casi; chi credeva di essere con altri quattro, nel 31%.' },
    { k: 'Diffusione', note: 'Da solo, la responsabilità è tutta tua; con altri sembra divisa in parti, e ognuno aspetta che si muova qualcun altro.' },
    { k: 'Cinque passi', note: 'Per aiutare bisogna notare, capire che è un\'emergenza, sentirsi responsabili, sapere come fare e decidere. La presenza degli altri può fermare ogni passo.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3200} label="L'effetto spettatore"
    caption="Percentuali dello studio di Darley e Latané (1968)."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <rect x={20} y={40} width={110} height={110} fill={K.fill} stroke={K.ink} />
          <Fig1 x={75} y={110} s={1.2} />
          <Lbl x={75} y={168} s={10.5}>partecipante</Lbl>
          <path d="M132 90 H198" stroke={K.muted} stroke-dasharray="2 4" />
          <path d="M148 80 q6 10 0 20 M158 74 q10 16 0 32" fill="none" stroke={K.priv} stroke-width="1.4" class="k-pulse" />
          <rect x={206} y={40} width={110} height={110} fill={K.fill} stroke={K.ink} />
          <Fig1 x={261} y={110} s={1.2} c={K.R} />
          <Lbl x={261} y={168} s={10.5} c={K.R}>«crisi»</Lbl>
          <Lbl x={168} y={28} s={10} it>solo voce, nessuno si vede</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <path d="M40 150 H296" stroke={K.ink} />
          <Bar x={90} base={150} h={85 * 1.25} w={50} c={K.plus} val="85%" label="«solo io»" />
          <Bar x={196} base={150} h={31 * 1.25} w={50} c={K.R} val="31%" label="«con altri 4»" />
          <Lbl x={168} y={182} s={10} it>aiuto prima della fine della crisi</Lbl>
        </g>
      }
      if (i === 2) {
        const pie = (cx, n, c) => Array.from({ length: n }, (_, k) => {
          const a0 = k / n * 2 * Math.PI - Math.PI / 2, a1 = (k + 1) / n * 2 * Math.PI - Math.PI / 2, r = 30
          return n === 1 ? <circle key={k} cx={cx} cy={60} r={r} fill={c} opacity=".75" />
            : <path key={k} d={`M${cx} 60 L${cx + r * Math.cos(a0)} ${60 + r * Math.sin(a0)} A${r} ${r} 0 0 1 ${cx + r * Math.cos(a1)} ${60 + r * Math.sin(a1)} Z`} fill={c} opacity={0.35 + (k % 2) * 0.3} stroke={K.paper} />
        })
        return <g>
          {pie(84, 1, K.plus)}{pie(252, 5, K.R)}
          <Fig1 x={84} y={136} s={1.1} />
          {[212, 232, 252, 272, 292].map(x => <Fig1 key={x} x={x} y={136} s={0.8} />)}
          <Lbl x={84} y={168} s={10.5}>tutta a me</Lbl>
          <Lbl x={252} y={168} s={10.5}>un quinto a testa?</Lbl>
        </g>
      }
      const st = ['notare', 'emergenza?', 'tocca a me?', 'so come?', 'aiuto']
      return <g>
        {st.map((l, j) => <g key={l}>
          <rect x={6 + j * 66} y={74} width={60} height={34} rx={4} fill={K.paper} stroke={j === 4 ? K.plus : K.S} stroke-width="1.4" />
          <Lbl x={36 + j * 66} y={95} s={9.5} c={K.ink}>{l}</Lbl>
          {j < 4 && <Arrow x1={66 + j * 66} y1={91} x2={72 + j * 66} y2={91} w={1.2} head={5} />}
        </g>)}
        <Lbl x={168} y={140} s={10.5} it>ogni passo può bloccarsi se «ci sono già altri»</Lbl>
      </g>
    }} />
}

// ---------- Fondamenti morali ----------
export function FondamentiMorali ({ mode }) {
  const phases = [
    { k: 'Intuizione', note: 'Il giudizio morale arriva spesso come un\'intuizione immediata; il ragionamento viene dopo, a giustificarla.' },
    { k: 'Fondamenti', note: 'Cura, equità, lealtà, autorità, santità (purezza) e, aggiunta più tardi, libertà: intuizioni presenti ovunque, ma pesate diversamente.' },
    { k: 'Pesi', note: 'Persone e culture diverse danno pesi diversi ai fondamenti: alcune quasi solo a cura ed equità, altre a tutti in modo più uniforme. Le barre sono solo un esempio qualitativo.' },
    { k: 'Shweder', note: 'L\'antropologo Richard Shweder, studiando l\'India, descrisse tre etiche: dell\'autonomia (diritti, danni), della comunità (doveri, ruoli), della divinità (sacro, purezza).' }
  ]
  const F = [['cura', K.plus], ['equità', K.S], ['lealtà', K.minus], ['autorità', K.priv], ['santità', K.gold], ['libertà', K.R]]
  return <Stages mode={mode} phases={phases} h={186} ms={3200} label="La teoria dei fondamenti morali"
    caption="Schema semplificato della teoria di Haidt e colleghi, ancora discussa."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Box x={10} y={70} w={92} h={44} label="intuizione" sub="immediata" c={K.R} s={11} />
          <Arrow x1={104} y1={92} x2={124} y2={92} anim />
          <Box x={126} y={70} w={84} h={44} label="giudizio" sub="«è sbagliato»" c={K.ink} s={11} />
          <Arrow x1={212} y1={92} x2={232} y2={92} anim dash />
          <Box x={234} y={70} w={92} h={44} label="ragioni" sub="cercate dopo" c={K.S} s={11} />
          <Lbl x={168} y={150} s={10.5} it>prima si sente, poi si spiega</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>{F.map(([l, c], j) => {
          const a = j / 6 * 2 * Math.PI - Math.PI / 2, x = 168 + 110 * Math.cos(a), y = 96 + 62 * Math.sin(a)
          return <g key={l}><circle cx={x} cy={y} r={20} fill={c} opacity=".25" stroke={c} stroke-width="1.4" style={j === 5 ? { strokeDasharray: '4 3' } : null} />
            <Lbl x={x} y={y + 4} s={10.5} b c={K.ink}>{l}</Lbl></g>
        })}<Lbl x={168} y={100} s={10} it>morale</Lbl></g>
      }
      if (i === 2) {
        const A = [90, 86, 30, 26, 18], B = [64, 60, 56, 54, 52]
        return <g>
          {F.slice(0, 5).map(([l, c], j) => <g key={l}>
            <rect x={30 + j * 60} y={80 - A[j] * 0.6} width={18} height={A[j] * 0.6} fill={c} opacity=".8" />
            <rect x={50 + j * 60} y={80 - B[j] * 0.6} width={18} height={B[j] * 0.6} fill={c} opacity=".4" />
            <Lbl x={49 + j * 60} y={96} s={10}>{l}</Lbl>
          </g>)}
          <path d="M24 80 H322" stroke={K.ink} />
          <rect x={60} y={130} width={12} height={12} fill={K.ink} opacity=".8" /><Lbl x={78} y={140} s={10} a="start">profilo A</Lbl>
          <rect x={190} y={130} width={12} height={12} fill={K.ink} opacity=".4" /><Lbl x={208} y={140} s={10} a="start">profilo B</Lbl>
          <Lbl x={168} y={170} s={10} it>pesi diversi, stessi fondamenti</Lbl>
        </g>
      }
      return <g>
        <Box x={10} y={60} w={100} h={50} label="autonomia" sub="diritti, danni" c={K.S} s={11} />
        <Box x={118} y={60} w={100} h={50} label="comunità" sub="doveri, ruoli" c={K.minus} s={11} />
        <Box x={226} y={60} w={100} h={50} label="divinità" sub="sacro, purezza" c={K.gold} s={11} />
        <Lbl x={168} y={142} s={10.5} it>le tre etiche di Shweder</Lbl>
      </g>
    }} />
}

// ---------- Saussure ----------
export function Saussure ({ mode }) {
  const phases = [
    { k: 'Il segno', note: 'Il segno unisce un significato (il concetto di albero) e un significante (l\'immagine sonora «albero»): due facce inseparabili.' },
    { k: 'Arbitrario', note: 'Nessun legame naturale tra suono e concetto: lo stesso albero è «albero», «tree», «Baum», «arbre».' },
    { k: 'Lingua e parola', note: 'La lingua è il sistema condiviso da tutta la comunità; la parola è ciò che ognuno dice in un momento preciso.' },
    { k: 'Differenze', note: 'Ogni parola vale per ciò che non è: «rosso» si definisce rispetto ad «arancione» e «rosa». Se una parola manca, le vicine si allargano.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3200} label="Il segno linguistico secondo Saussure"
    caption="Schema semplificato del «Corso di linguistica generale» (1916)."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <ellipse cx={168} cy={94} rx={74} ry={64} fill={K.paper} stroke={K.ink} stroke-width="1.4" />
          <path d="M94 94 H242" stroke={K.ink} stroke-width="1.4" />
          <Tree x={168} y={84} s={1.1} />
          <Lbl x={168} y={128} s={14} b c={K.S}>«albero»</Lbl>
          <Lbl x={262} y={64} s={10.5} a="start" c={K.plus}>significato</Lbl>
          <Lbl x={262} y={126} s={10.5} a="start" c={K.S}>significante</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <Tree x={60} y={110} s={1.4} />
          {[['albero', 'italiano'], ['tree', 'inglese'], ['Baum', 'tedesco'], ['arbre', 'francese']].map(([w, l], j) => <g key={w}>
            <Arrow x1={90} y1={90} x2={170} y2={38 + j * 36} c={K.muted} w={1.2} />
            <Lbl x={178} y={42 + j * 36} s={12.5} b a="start" c={K.S}>«{w}»</Lbl>
            <Lbl x={250} y={42 + j * 36} s={10} a="start" it>{l}</Lbl>
          </g>)}
        </g>
      }
      if (i === 2) {
        return <g>
          <rect x={60} y={30} width={216} height={50} rx={8} fill={K.priv} opacity=".12" stroke={K.priv} />
          <Lbl x={168} y={52} s={11.5} b c={K.priv}>lingua (langue)</Lbl>
          <Lbl x={168} y={70} s={10} it>il sistema di tutti</Lbl>
          {[70, 168, 266].map((x, j) => <g key={x}>
            <Fig1 x={x} y={150} s={1} />
            <Arrow x1={x} y1={84} x2={x} y2={124} c={K.priv} w={1.2} dash />
            <Bubble x={x + 8} y={112} w={56} h={20} tx={x + 10} ty={134} text={['«ciao»', '«eccomi»', '«dai!»'][j]} c={K.R} s={10} />
          </g>)}
          <Lbl x={168} y={182} s={10} it c={K.R}>parole (parole): l'uso di ognuno</Lbl>
        </g>
      }
      const bands = [['rosa', '#D98C9A', 70], ['rosso', '#B0412E', 100], ['arancione', '#D9822B', 110]]
      let x0 = 28
      return <g>
        {bands.map(([l, c, w]) => { const x = x0; x0 += w; return <g key={l}><rect x={x} y={60} width={w} height={36} fill={c} opacity=".8" /><Lbl x={x + w / 2} y={116} s={10.5}>«{l}»</Lbl></g> })}
        <rect x={28} y={60} width={280} height={36} fill="none" stroke={K.ink} />
        <Lbl x={168} y={44} s={10.5} it>i colori sono un continuo; le parole lo dividono</Lbl>
        <Lbl x={168} y={150} s={10.5}>ogni parola vale per i suoi confini</Lbl>
      </g>
    }} />
}
