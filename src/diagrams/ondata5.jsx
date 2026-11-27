// Schemi dell'ondata 5: cacciatori-raccoglitori, neolitico, cooperazione, geni e ambiente,
// identità sociale, pregiudizio, emozioni di base, puro e impuro, salute mentale, crisi di replicazione.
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
// Volto semplice: m = forma della bocca/occhi
const Face = ({ x, y, r = 17, m, c = K.ink, label, hi }) => {
  const mouths = {
    gioia: `M${-8} 5 Q0 13 8 5`,
    tristezza: `M${-8} 10 Q0 3 8 10`,
    rabbia: 'M-7 8 H7',
    paura: 'M-5 6 Q0 1 5 6 Q0 12 -5 6',
    sorpresa: null,
    disgusto: 'M-8 8 Q-3 4 0 8 Q4 11 8 6'
  }
  return <g class="k-ease">
    <circle cx={x} cy={y} r={r} fill={K.paper} stroke={hi ? K.R : c} stroke-width={hi ? 2.2 : 1.4} />
    <circle cx={x - 6} cy={y - 4} r={m === 'sorpresa' || m === 'paura' ? 2.6 : 1.8} fill={c} />
    <circle cx={x + 6} cy={y - 4} r={m === 'sorpresa' || m === 'paura' ? 2.6 : 1.8} fill={c} />
    {m === 'rabbia' && <path d={`M${x - 10} ${y - 11} L${x - 3} ${y - 8} M${x + 10} ${y - 11} L${x + 3} ${y - 8}`} stroke={c} stroke-width="1.4" />}
    {m === 'tristezza' && <path d={`M${x - 10} ${y - 9} L${x - 3} ${y - 11} M${x + 10} ${y - 9} L${x + 3} ${y - 11}`} stroke={c} stroke-width="1.4" />}
    {m === 'sorpresa' ? <ellipse cx={x} cy={y + 7} rx="3.5" ry="5" fill="none" stroke={c} stroke-width="1.4" />
      : <path d={mouths[m]} transform={`translate(${x} ${y})`} fill="none" stroke={c} stroke-width="1.4" />}
    {label && <Lbl x={x} y={y + r + 13} s={10}>{label}</Lbl>}
  </g>
}

// ---------- Cacciatori e raccoglitori ----------
export function CacciatoriRaccoglitori ({ mode }) {
  const phases = [
    { k: 'Il tempo', note: 'Homo sapiens esiste da circa 300 000 anni; l\'agricoltura da poco più di 10 000. Per oltre il 95% della nostra storia siamo stati cacciatori-raccoglitori.' },
    { k: 'Il gruppo', note: 'Gruppi mobili di circa 25–50 persone, imparentate e no, che si spostano con le stagioni e cambiano spesso composizione.' },
    { k: 'Condividere', note: 'Chi caccia una grossa preda la divide con tutti. Oggi a me, domani a te: la condivisione protegge dalla sfortuna.' },
    { k: 'Uguaglianza', note: 'Pochi beni da accumulare e nessun capo permanente: chi si vanta viene preso in giro. Le decisioni si prendono discutendo.' }
  ]
  const ring = Array.from({ length: 12 }, (_, j) => j * Math.PI * 2 / 12)
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="La vita dei cacciatori-raccoglitori"
    caption="Schema semplificato: le società di cacciatori-raccoglitori erano e sono molto diverse tra loro."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Lbl x={168} y={38} s={11.5} b c={K.ink}>300 000 anni di Homo sapiens</Lbl>
          <rect x={18} y={70} width={292} height={30} fill={K.plus} opacity=".55" />
          <rect x={310} y={70} width={10} height={30} fill={K.R} opacity=".85" />
          <Lbl x={160} y={90} s={11} c={K.ink}>caccia, pesca e raccolta</Lbl>
          <Arrow x1={300} y1={128} x2={313} y2={104} c={K.R} w={1.4} />
          <Lbl x={290} y={142} s={10.5} c={K.R} a="end">agricoltura: ultimi ~10 000 anni</Lbl>
          <Lbl x={18} y={118} s={10} a="start">300 000 anni fa</Lbl>
          <Lbl x={320} y={60} s={10} a="end">oggi</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          {ring.map((a, j) => <Fig1 key={j} x={168 + 92 * Math.cos(a)} y={98 + 56 * Math.sin(a)} s={0.85} />)}
          <path d="M156 104 L168 84 L180 104 Z" fill={K.minus} opacity=".7" />
          <Lbl x={168} y={120} s={10.5} it>accampamento</Lbl>
          <Lbl x={168} y={178} s={10.5}>da circa 25 a 50 persone</Lbl>
        </g>
      }
      if (i === 2) {
        return <g>
          <ellipse cx={168} cy={96} rx={22} ry={11} fill={K.minus} opacity=".75" />
          <Lbl x={168} y={78} s={10.5} b c={K.ink}>la preda</Lbl>
          {ring.filter((_, j) => j % 2 === 0).map((a, j) => {
            const x = 168 + 118 * Math.cos(a), y = 96 + 62 * Math.sin(a)
            return <g key={j}><Arrow x1={168 + 30 * Math.cos(a)} y1={96 + 16 * Math.sin(a)} x2={168 + 96 * Math.cos(a)} y2={96 + 48 * Math.sin(a)} c={K.plus} w={1.5} anim /><Fig1 x={x} y={y + 6} s={0.8} /></g>
          })}
          <Lbl x={168} y={180} s={10.5}>oggi a me, domani a te</Lbl>
        </g>
      }
      return <g>
        {[0, 1, 2, 3, 4, 5].map(j => <Fig1 key={j} x={48 + j * 48} y={104} />)}
        <path d="M24 116 H312" stroke={K.ink} stroke-width="1.2" />
        <Bubble x={170} y={30} w={140} tx={196} ty={86} text="«non vantarti!»" c={K.priv} />
        <Lbl x={168} y={146} s={10.5}>nessun capo permanente, pochi beni</Lbl>
        <Lbl x={168} y={164} s={10.5} it>le decisioni si discutono insieme</Lbl>
      </g>
    }} />
}

// ---------- Rivoluzione neolitica ----------
export function RivoluzioneNeolitica ({ mode }) {
  const phases = [
    { k: 'Domesticare', note: 'Si seminano i semi delle piante più utili, per esempio spighe che non si sgranano da sole. Generazione dopo generazione le piante cambiano. Lo stesso accade con capre, pecore e bovini.' },
    { k: 'Restare', note: 'Per curare i campi bisogna restare. Nascono i villaggi stabili, poi, millenni dopo, le prime città.' },
    { k: 'Eccedenze', note: 'Si produce più cibo di quanto ne serva subito: lo si conserva nei granai. Chi controlla le scorte acquista potere: compaiono proprietà e disuguaglianze.' },
    { k: 'I costi', note: 'Nei primi millenni la dieta diventa meno varia, la statura media cala e aumentano le malattie infettive, favorite dalla densità e dalla vicinanza con gli animali.' }
  ]
  const House = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-14} y={-14} width={28} height={20} fill={K.fill} stroke={K.ink} stroke-width="1.3" />
    <path d="M-18 -14 L0 -28 L18 -14 Z" fill={K.minus} opacity=".75" stroke={K.ink} stroke-width="1.1" />
  </g>
  const Spike = ({ x, y, big }) => <g>
    <path d={`M${x} ${y} V${y - (big ? 52 : 34)}`} stroke={K.plus} stroke-width="1.6" />
    {Array.from({ length: big ? 7 : 4 }, (_, j) => <ellipse key={j} cx={x + (j % 2 ? 4 : -4)} cy={y - (big ? 52 : 34) + j * 6} rx={big ? 4 : 2.6} ry={big ? 2.4 : 1.6} fill={K.minus} />)}
  </g>
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="La rivoluzione neolitica"
    caption="Processo lento, durato migliaia di anni e avvenuto in modo indipendente in diverse regioni del mondo."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Spike x={80} y={140} /><Spike x={100} y={140} />
          <Lbl x={90} y={160} s={10.5}>spiga selvatica</Lbl>
          <Arrow x1={130} y1={110} x2={200} y2={110} anim />
          <Lbl x={165} y={100} s={10} it>generazioni</Lbl>
          <Spike x={236} y={140} big /><Spike x={258} y={140} big />
          <Lbl x={247} y={160} s={10.5}>spiga coltivata</Lbl>
          <Lbl x={168} y={34} s={11} b c={K.ink}>~12 000 anni fa, Mezzaluna fertile</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <path d="M18 150 H318" stroke={K.ink} stroke-width="1.2" />
          {[70, 120, 170].map(x => <House key={x} x={x} y={144} />)}
          {[220, 250, 280, 310].map(x => <path key={x} d={`M${x - 8} 150 V128 M${x} 150 V124 M${x + 8} 150 V128`} stroke={K.plus} stroke-width="1.4" />)}
          <Lbl x={120} y={172} s={10.5}>villaggio stabile</Lbl>
          <Lbl x={265} y={172} s={10.5}>campi</Lbl>
          <Lbl x={168} y={50} s={11} it>i campi si curano tutto l'anno: si resta</Lbl>
        </g>
      }
      if (i === 2) {
        return <g>
          <rect x={52} y={70} width={70} height={80} fill={K.fill} stroke={K.ink} stroke-width="1.3" />
          {[0, 1, 2, 3].map(j => <rect key={j} x={60} y={136 - j * 16} width={54} height={12} fill={K.minus} opacity=".75" class="k-fade-in" style={{ animationDelay: j * 0.3 + 's' }} />)}
          <Lbl x={87} y={166} s={10.5}>granaio</Lbl>
          <Fig1 x={200} y={110} s={1.35} c={K.R} />
          <Fig1 x={250} y={128} s={0.8} /><Fig1 x={276} y={128} s={0.8} /><Fig1 x={302} y={128} s={0.8} />
          <Lbl x={200} y={150} s={10.5} c={K.R}>chi controlla le scorte</Lbl>
          <Lbl x={276} y={150} s={10.5}>gli altri</Lbl>
          <Lbl x={168} y={40} s={11} b c={K.ink}>cibo in più → proprietà → disuguaglianza</Lbl>
        </g>
      }
      return <g>
        <Lbl x={100} y={36} s={11} b c={K.ink}>statura media</Lbl>
        <Bar x={50} base={150} h={92} c={K.plus} label="prima" />
        <Bar x={114} base={150} h={78} c={K.minus} label="dopo" />
        <Lbl x={100} y={52} s={9.5} it>(cala nei primi millenni)</Lbl>
        <Lbl x={250} y={36} s={11} b c={K.ink}>malattie infettive</Lbl>
        <Bar x={200} base={150} h={34} c={K.plus} label="prima" />
        <Bar x={264} base={150} h={88} c={K.R} label="dopo" />
        <Lbl x={168} y={182} s={9.5} it>altezze delle barre solo indicative</Lbl>
      </g>
    }} />
}

// ---------- Cooperazione ----------
export function Cooperazione ({ mode }) {
  const phases = [
    { k: 'Aiutare', note: 'Warneken e Tomasello (2006): un adulto con le mani piene urta contro un armadietto chiuso. Molti bambini di 18 mesi si alzano e lo aprono, senza richiesta né premio.' },
    { k: 'Indicare', note: 'I bambini indicano anche solo per informare: «guarda, è lì». Gli scimpanzé, di solito, indicano per ottenere qualcosa.' },
    { k: 'Insieme', note: 'Intenzionalità condivisa: entrambi sanno di avere lo stesso scopo e sanno che l\'altro lo sa. Così si dividono i ruoli.' },
    { k: 'Cricchetto', note: 'Ogni generazione impara ciò che sapeva la precedente e aggiunge qualcosa: la cultura si accumula e non torna indietro, come un cricchetto.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="Cooperazione secondo Tomasello"
    caption="Schema semplificato degli esperimenti e delle idee di Michael Tomasello."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Person x={86} y={120} s={1.05} />
          <rect x={64} y={92} width={44} height={20} fill={K.minus} opacity=".7" stroke={K.ink} />
          <Lbl x={86} y={176} s={10}>mani piene</Lbl>
          <rect x={130} y={60} width={50} height={100} fill={K.fill} stroke={K.ink} stroke-width="1.3" />
          <path d="M180 60 L198 70 V170 L180 160" fill={K.paper} stroke={K.ink} stroke-width="1.3" class="k-swing" style={{ transformOrigin: '180px 110px' }} />
          <Fig1 x={262} y={150} s={0.75} c={K.plus} />
          <Arrow x1={248} y1={140} x2={206} y2={124} c={K.plus} anim />
          <Lbl x={262} y={176} s={10} c={K.plus}>bambino, 18 mesi</Lbl>
          <Lbl x={168} y={34} s={11} it>nessuno glielo chiede, nessun premio</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <Fig1 x={70} y={120} s={0.8} c={K.plus} />
          <Arrow x1={82} y1={110} x2={130} y2={92} c={K.plus} />
          <Lbl x={70} y={150} s={10}>bambino</Lbl>
          <Bubble x={20} y={36} w={124} tx={70} ty={96} text="«guarda, è lì!»" c={K.plus} />
          <path d="M138 80 h20 v14 h-20 z" fill={K.minus} opacity=".7" />
          <path d="M168 30 V170" stroke={K.line} stroke-dasharray="3 4" />
          <Fig1 x={226} y={120} s={1} c={K.S} />
          <Arrow x1={240} y1={108} x2={282} y2={92} c={K.S} />
          <Lbl x={226} y={150} s={10}>scimpanzé</Lbl>
          <circle cx={294} cy={86} r={8} fill={K.R} opacity=".7" />
          <Bubble x={196} y={36} w={124} tx={236} ty={96} text="«dammelo»" c={K.S} />
        </g>
      }
      if (i === 2) {
        return <g>
          <Person x={96} y={124} s={1} />
          <Person x={240} y={124} s={1} flip />
          <rect x={104} y={92} width={128} height={10} rx={4} fill={K.minus} opacity=".8" class="k-ease" />
          <Bubble x={98} y={24} w={140} tx={168} ty={74} text="lo stesso scopo" c={K.priv} />
          <Lbl x={168} y={176} s={10.5}>e ognuno sa che l'altro lo sa</Lbl>
        </g>
      }
      return <g>
        {[0, 1, 2, 3].map(j => <g key={j}>
          <rect x={30 + j * 72} y={150 - (j + 1) * 26} width={64} height={(j + 1) * 26} fill={K.gold} opacity={0.3 + j * 0.17} stroke={K.ink} stroke-width="1" />
          <Lbl x={62 + j * 72} y={168} s={10}>{j + 1}ª gen.</Lbl>
          {j < 3 && <Arrow x1={70 + j * 72} y1={140 - (j + 1) * 26} x2={98 + j * 72} y2={136 - (j + 2) * 26} c={K.plus} w={1.4} />}
        </g>)}
        <Lbl x={168} y={24} s={11} b c={K.ink}>ogni generazione aggiunge un gradino</Lbl>
      </g>
    }} />
}

// ---------- Geni e ambiente ----------
export function GeniAmbiente ({ mode }) {
  const phases = [
    { k: 'Gemelli', note: 'I gemelli identici condividono quasi tutti i geni, quelli fraterni circa la metà. Se gli identici si somigliano di più in una caratteristica, i geni vi contribuiscono.' },
    { k: 'Altezza', note: 'L\'altezza è molto ereditabile, eppure in molti paesi la statura media è cresciuta di parecchi centimetri in un secolo, grazie a cibo e salute migliori.' },
    { k: 'Dieta', note: 'Fenilchetonuria: una variante genetica impedisce di smaltire una sostanza dei cibi, che danneggia il cervello. Con una dieta adatta dalla nascita il danno si evita.' },
    { k: 'Intreccio', note: 'Geni e ambiente non si sommano come due ingredienti separati: si influenzano a vicenda per tutta la vita.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="Geni e ambiente"
    caption="Schema qualitativo: le altezze delle barre non sono misure reali."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Fig1 x={60} y={80} /><Fig1 x={86} y={80} />
          <Lbl x={73} y={108} s={10.5}>identici</Lbl>
          <Fig1 x={226} y={80} /><Fig1 x={252} y={80} c={K.S} />
          <Lbl x={239} y={108} s={10.5}>fraterni</Lbl>
          <Lbl x={168} y={128} s={10.5} it>quanto si somigliano?</Lbl>
          <rect x={40} y={140} width={120} height={14} fill={K.R} opacity=".75" />
          <rect x={206} y={140} width={66} height={14} fill={K.R} opacity=".45" />
          <Lbl x={100} y={172} s={10}>di più</Lbl><Lbl x={239} y={172} s={10}>di meno</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <path d="M30 150 H306" stroke={K.ink} />
          <Fig1 x={110} y={136} s={1.7} />
          <Fig1 x={226} y={130} s={2.05} c={K.plus} />
          <Lbl x={110} y={172} s={10.5}>bisnonni</Lbl>
          <Lbl x={226} y={172} s={10.5}>oggi</Lbl>
          <Lbl x={168} y={30} s={11} b c={K.ink}>stessi geni di fondo, più cibo e salute</Lbl>
          <Arrow x1={140} y1={70} x2={196} y2={60} c={K.plus} anim />
        </g>
      }
      if (i === 2) {
        return <g>
          <Box x={12} y={74} w={84} h={36} label="variante" sub="genetica" c={K.priv} s={11} />
          <Arrow x1={98} y1={84} x2={170} y2={52} />
          <Arrow x1={98} y1={102} x2={170} y2={136} />
          <Box x={172} y={30} w={150} h={40} label="dieta normale" sub="danno al cervello" c={K.R} s={11} />
          <Box x={172} y={116} w={150} h={40} label="dieta adatta" sub="sviluppo normale" c={K.plus} s={11} />
          <Lbl x={168} y={180} s={10.5} it>stesso gene, ambiente diverso</Lbl>
        </g>
      }
      const pts = (ph) => Array.from({ length: 29 }, (_, j) => `${30 + j * 10},${96 + 30 * Math.sin(j * 0.55 + ph)}`).join(' ')
      return <g>
        <polyline points={pts(0)} fill="none" stroke={K.priv} stroke-width="3" />
        <polyline points={pts(Math.PI)} fill="none" stroke={K.plus} stroke-width="3" />
        <Lbl x={30} y={52} s={11} a="start" c={K.priv} b>geni</Lbl>
        <Lbl x={306} y={52} s={11} a="end" c={K.plus} b>ambiente</Lbl>
        <Lbl x={168} y={160} s={10.5}>si intrecciano per tutta la vita</Lbl>
      </g>
    }} />
}

// ---------- Identità sociale ----------
export function IdentitaSociale ({ mode }) {
  const phases = [
    { k: 'Dividere', note: 'Tajfel (1970–71): ragazzi divisi in due gruppi, apparentemente secondo la preferenza per i quadri di Klee o di Kandinsky. Non si conoscono e non interagiscono.' },
    { k: 'Dare', note: 'Ognuno distribuisce piccole somme ad altri due ragazzi anonimi, sapendo solo a quale gruppo appartengono.' },
    { k: 'Favorire', note: 'Molti preferiscono una scelta che dà meno al proprio gruppo, pur di dargli più che all\'altro: conta la differenza.' },
    { k: 'La teoria', note: 'Tajfel e Turner (1979): ci classifichiamo in gruppi, ci identifichiamo con il nostro e lo confrontiamo con gli altri per sentirci di valore.' }
  ]
  const L = (x) => [0, 1, 2].map(j => <Fig1 key={j} x={x + j * 24} y={110} c={K.S} s={0.9} />)
  const R = (x) => [0, 1, 2].map(j => <Fig1 key={j} x={x + j * 24} y={110} c={K.minus} s={0.9} />)
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="Il paradigma del gruppo minimo"
    caption="Schema semplificato degli esperimenti di Henri Tajfel. Le cifre della terza fase sono un esempio."
    draw={(i) => {
      if (i === 0) {
        return <g>
          {L(40)}{R(248)}
          <Box x={24} y={32} w={96} h={30} label="«gruppo Klee»" c={K.S} s={11} />
          <Box x={216} y={32} w={110} h={30} label="«gruppo Kandinsky»" c={K.minus} s={11} />
          <path d="M168 30 V170" stroke={K.line} stroke-dasharray="3 4" />
          <Lbl x={168} y={160} s={10.5} it>un criterio banale</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <Fig1 x={168} y={70} s={1.1} c={K.S} />
          <Lbl x={168} y={100} s={10}>tu (Klee)</Lbl>
          <Arrow x1={150} y1={86} x2={80} y2={128} c={K.gold} anim />
          <Arrow x1={186} y1={86} x2={256} y2={128} c={K.gold} anim />
          <Fig1 x={68} y={150} s={0.9} c={K.S} /><Lbl x={68} y={176} s={10}>uno del tuo gruppo</Lbl>
          <Fig1 x={268} y={150} s={0.9} c={K.minus} /><Lbl x={268} y={176} s={10}>uno dell'altro</Lbl>
        </g>
      }
      if (i === 2) {
        return <g>
          <Lbl x={92} y={30} s={10.5} b c={K.ink}>scelta A</Lbl>
          <Bar x={50} base={140} h={57} c={K.S} val="19" label="tuo gr." />
          <Bar x={100} base={140} h={75} c={K.minus} val="25" label="altro" />
          <Lbl x={246} y={30} s={10.5} b c={K.R}>scelta B (molto scelta)</Lbl>
          <Bar x={204} base={140} h={21} c={K.S} val="7" label="tuo gr." />
          <Bar x={254} base={140} h={3} c={K.minus} val="1" label="altro" />
          <Lbl x={168} y={178} s={10.5} it>meno per sé, ma più dell'altro</Lbl>
        </g>
      }
      return <g>
        <Box x={8} y={72} w={96} h={44} label="categorizzo" sub="noi / loro" c={K.S} s={11} />
        <Arrow x1={106} y1={94} x2={124} y2={94} />
        <Box x={126} y={72} w={96} h={44} label="mi identifico" sub="«io sono dei nostri»" c={K.priv} s={11} />
        <Arrow x1={224} y1={94} x2={240} y2={94} />
        <Box x={242} y={72} w={88} h={44} label="confronto" sub="«noi meglio»" c={K.R} s={11} />
        <Lbl x={168} y={150} s={10.5} it>Tajfel e Turner, 1979</Lbl>
      </g>
    }} />
}

// ---------- Pregiudizio ----------
export function Pregiudizio ({ mode }) {
  const phases = [
    { k: 'Tre livelli', note: 'Stereotipo: un\'idea su un gruppo. Pregiudizio: un atteggiamento, spesso ostile. Discriminazione: un comportamento che tratta peggio le persone di quel gruppo.' },
    { k: 'Scorciatoia', note: 'La mente raggruppa per semplificare. Il rischio è applicare l\'etichetta a ogni individuo, ignorando quanto le persone di uno stesso gruppo siano diverse.' },
    { k: 'Contatto', note: 'Allport (1954): il contatto tra gruppi riduce il pregiudizio soprattutto con pari status, obiettivi comuni, collaborazione e sostegno delle istituzioni.' },
    { k: 'Le prove', note: 'Pettigrew e Tropp (2006) hanno riunito oltre 500 studi: nella grande maggioranza il contatto si accompagna a meno pregiudizio.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="Stereotipi, pregiudizio e contatto"
    caption="Schema semplificato delle idee di Gordon Allport e delle ricerche successive."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Box x={8} y={70} w={96} h={48} label="stereotipo" sub="un'idea" c={K.priv} s={11.5} />
          <Arrow x1={106} y1={94} x2={122} y2={94} anim />
          <Box x={124} y={70} w={96} h={48} label="pregiudizio" sub="un atteggiamento" c={K.minus} s={11.5} />
          <Arrow x1={222} y1={94} x2={238} y2={94} anim />
          <Box x={240} y={70} w={90} h={48} label="discriminaz." sub="un'azione" c={K.R} s={11.5} />
          <Lbl x={168} y={150} s={10.5} it>pensare · sentire · fare</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          {[0, 1, 2, 3, 4].map(j => <Fig1 key={j} x={56 + j * 56} y={130} s={[0.8, 1.1, 0.95, 1.25, 0.85][j]} c={[K.S, K.plus, K.priv, K.minus, K.R][j]} />)}
          <rect x={26} y={92} width={284} height={56} fill="none" stroke={K.ink} stroke-width="1.4" stroke-dasharray="5 4" />
          <Box x={98} y={30} w={140} h={30} label="«sono tutti così»" c={K.ink} s={11} />
          <Arrow x1={168} y1={62} x2={168} y2={90} />
          <Lbl x={168} y={170} s={10.5} it>l'etichetta nasconde le differenze</Lbl>
        </g>
      }
      if (i === 2) {
        const conds = ['pari status', 'obiettivi comuni', 'collaborazione', 'sostegno istituzioni']
        return <g>
          <Fig1 x={110} y={70} c={K.S} /><Fig1 x={136} y={70} c={K.S} />
          <Fig1 x={200} y={70} c={K.minus} /><Fig1 x={226} y={70} c={K.minus} />
          <ArrowQ x1={146} y1={56} cx={168} cy={36} x2={190} y2={56} c={K.plus} w={1.4} />
          {conds.map((c, j) => <g key={c}>
            <rect x={j % 2 ? 176 : 26} y={110 + Math.floor(j / 2) * 30} width={136} height={24} rx={4} fill={K.paper} stroke={K.plus} />
            <Lbl x={(j % 2 ? 176 : 26) + 68} y={126 + Math.floor(j / 2) * 30} s={10.5}>{c}</Lbl>
          </g>)}
        </g>
      }
      return <g>
        <Lbl x={168} y={30} s={11} b c={K.ink}>oltre 500 studi riuniti (2006)</Lbl>
        {Array.from({ length: 40 }, (_, j) => <circle key={j} cx={40 + (j % 10) * 28} cy={60 + Math.floor(j / 10) * 24} r={8}
          fill={j % 10 === 9 && j < 20 ? K.muted : K.plus} opacity=".75" />)}
        <Lbl x={168} y={170} s={10.5} it>la grande maggioranza: contatto → meno pregiudizio</Lbl>
      </g>
    }} />
}

// ---------- Emozioni di base ----------
export function EmozioniBase ({ mode }) {
  const phases = [
    { k: 'Sei volti', note: 'Le sei emozioni di base proposte da Paul Ekman: felicità, tristezza, rabbia, paura, sorpresa e disgusto.' },
    { k: 'I Fore', note: 'Ekman e Friesen (1971), Papua Nuova Guinea: si racconta una storia («gli è morto un figlio») e si chiede di scegliere il volto adatto. Le scelte coincidono spesso con quelle occidentali.' },
    { k: 'Le regole', note: 'Regole di esibizione: ogni cultura stabilisce quando mostrare un\'emozione. Davanti a un film sgradevole, studenti giapponesi da soli reagivano come quelli americani; con uno sperimentatore presente, mascheravano di più.' },
    { k: 'I dubbi', note: 'Quando si chiede di descrivere i volti con parole proprie l\'accordo tra culture cala. Nelle isole Trobriand il volto della «paura» veniva letto come minaccia.' }
  ]
  const six = [['gioia', 'felicità'], ['tristezza', 'tristezza'], ['rabbia', 'rabbia'], ['paura', 'paura'], ['sorpresa', 'sorpresa'], ['disgusto', 'disgusto']]
  return <Stages mode={mode} phases={phases} h={186} ms={3200} label="Le emozioni di base e le culture"
    caption="Volti stilizzati: le espressioni reali sono molto più varie."
    draw={(i) => {
      if (i === 0) {
        return <g>{six.map(([m, l], j) => <Face key={m} x={60 + (j % 3) * 108} y={50 + Math.floor(j / 3) * 76} m={m} label={l} />)}</g>
      }
      if (i === 1) {
        return <g>
          <Bubble x={14} y={22} w={170} tx={60} ty={98} text="«gli è morto un figlio»" c={K.priv} s={11} />
          <Person x={60} y={116} s={1} />
          <Lbl x={60} y={178} s={10}>si racconta</Lbl>
          {[['gioia'], ['tristezza'], ['rabbia']].map(([m], j) => <Face key={m} x={168 + j * 58} y={124} m={m} hi={m === 'tristezza'} />)}
          <Lbl x={226} y={170} s={10}>quale volto?</Lbl>
        </g>
      }
      if (i === 2) {
        return <g>
          <Lbl x={84} y={30} s={10.5} b c={K.ink}>da soli</Lbl>
          <Face x={56} y={80} m="disgusto" /><Face x={112} y={80} m="disgusto" />
          <Lbl x={84} y={124} s={10}>espressioni simili</Lbl>
          <path d="M168 24 V170" stroke={K.line} stroke-dasharray="3 4" />
          <Lbl x={252} y={30} s={10.5} b c={K.ink}>con un estraneo</Lbl>
          <Face x={224} y={80} m="disgusto" /><Face x={280} y={80} m="gioia" />
          <Lbl x={224} y={124} s={10}>Stati Uniti</Lbl><Lbl x={280} y={124} s={10}>Giappone</Lbl>
          <Lbl x={168} y={160} s={10.5} it>la cultura decide quando mostrare</Lbl>
        </g>
      }
      return <g>
        <Face x={70} y={74} m="paura" r={22} />
        <Lbl x={70} y={120} s={10.5}>lo stesso volto</Lbl>
        <Arrow x1={104} y1={64} x2={176} y2={50} />
        <Arrow x1={104} y1={84} x2={176} y2={104} />
        <Box x={180} y={32} w={140} h={34} label="«paura»" sub="lettura occidentale" c={K.S} s={11} />
        <Box x={180} y={88} w={140} h={34} label="«minaccia»" sub="lettura trobriandese" c={K.R} s={11} />
        <Lbl x={168} y={160} s={10.5} it>universali o costruite? il dibattito è aperto</Lbl>
      </g>
    }} />
}

// ---------- Puro e impuro ----------
export function PuroImpuro ({ mode }) {
  const phases = [
    { k: 'Fuori posto', note: 'Una scarpa sul pavimento è normale; la stessa scarpa sul tavolo da pranzo sembra «sporca». Per Mary Douglas lo sporco è materia fuori posto.' },
    { k: 'Categorie', note: 'Ogni cultura ordina il mondo in categorie. Ciò che sta a cavallo tra due categorie, o non rientra in nessuna, appare anomalo e spesso impuro.' },
    { k: 'Levitico', note: 'Per la Bibbia ebraica sono puri i quadrupedi con lo zoccolo diviso che ruminano. Il bue ha entrambi i tratti; il maiale ha lo zoccolo diviso ma non rumina: sfugge alla regola.' },
    { k: 'Confini', note: 'Ciò che entra ed esce dal corpo è spesso regolato con cura: per Douglas i confini del corpo rappresentano i confini del gruppo.' }
  ]
  const Shoe = ({ x, y }) => <path d={`M${x} ${y} h28 q8 0 8 -6 l-10 -6 l-6 -8 h-12 z`} fill={K.minus} opacity=".85" stroke={K.ink} />
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="Puro e impuro secondo Mary Douglas"
    caption="Schema semplificato delle idee di «Purezza e pericolo» (1966)."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <path d="M20 150 H150" stroke={K.ink} stroke-width="1.4" />
          <Shoe x={66} y={150} />
          <Lbl x={84} y={172} s={10.5} c={K.plus}>al suo posto</Lbl>
          <rect x={190} y={100} width={120} height={8} fill={K.fill} stroke={K.ink} />
          <path d="M200 108 V150 M300 108 V150" stroke={K.ink} stroke-width="1.4" />
          <circle cx={222} cy={94} r={8} fill={K.paper} stroke={K.ink} />
          <Shoe x={250} y={100} />
          <Lbl x={250} y={172} s={10.5} c={K.R}>«che schifo!»</Lbl>
          <Lbl x={168} y={36} s={11} b c={K.ink}>stessa scarpa, posto diverso</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <circle cx={110} cy={96} r={62} fill={K.S} opacity=".12" stroke={K.S} />
          <circle cx={226} cy={96} r={62} fill={K.plus} opacity=".12" stroke={K.plus} />
          <Lbl x={82} y={96} s={11} b c={K.S}>categoria A</Lbl>
          <Lbl x={254} y={96} s={11} b c={K.plus}>categoria B</Lbl>
          <circle cx={168} cy={96} r={9} fill={K.R} class="k-pulse" style={{ transformOrigin: '168px 96px' }} />
          <Lbl x={168} y={178} s={10.5} c={K.R}>a cavallo: anomalo, «impuro»</Lbl>
        </g>
      }
      if (i === 2) {
        const rows = [['bue', true, true, true], ['pecora', true, true, true], ['maiale', true, false, false], ['cammello', false, true, false]]
        return <g>
          <Lbl x={140} y={30} s={10} b c={K.ink}>zoccolo diviso</Lbl>
          <Lbl x={222} y={30} s={10} b c={K.ink}>rumina</Lbl>
          <Lbl x={292} y={30} s={10} b c={K.ink}>puro?</Lbl>
          {rows.map(([n, a, b, p], j) => <g key={n}>
            <Lbl x={30} y={60 + j * 30} s={11} a="start" c={n === 'maiale' ? K.R : K.ink}>{n}</Lbl>
            <Lbl x={140} y={60 + j * 30} s={13} c={a ? K.plus : K.R}>{a ? '✓' : '✗'}</Lbl>
            <Lbl x={222} y={60 + j * 30} s={13} c={b ? K.plus : K.R}>{b ? '✓' : '✗'}</Lbl>
            <Lbl x={292} y={60 + j * 30} s={11} b c={p ? K.plus : K.R}>{p ? 'sì' : 'no'}</Lbl>
          </g>)}
          <Lbl x={168} y={180} s={9.5} it>chi ha un solo tratto sfugge alla regola</Lbl>
        </g>
      }
      return <g>
        <Person x={90} y={104} s={1.2} />
        <circle cx={90} cy={86} r={50} fill="none" stroke={K.priv} stroke-dasharray="4 4" />
        <Arrow x1={20} y1={60} x2={50} y2={80} c={K.S} />
        <Arrow x1={130} y1={120} x2={160} y2={140} c={K.minus} />
        <Lbl x={90} y={176} s={10.5}>confini del corpo</Lbl>
        <Lbl x={172} y={104} s={18} c={K.priv}>=</Lbl>
        {[0, 1, 2, 3, 4].map(j => <Fig1 key={j} x={252 + 22 * Math.cos(j * 1.26)} y={104 + 22 * Math.sin(j * 1.26)} s={0.6} />)}
        <circle cx={256} cy={100} r={44} fill="none" stroke={K.priv} stroke-dasharray="4 4" />
        <Lbl x={256} y={176} s={10.5}>confini del gruppo</Lbl>
      </g>
    }} />
}

// ---------- Salute mentale e culture ----------
export function SaluteMentale ({ mode }) {
  const phases = [
    { k: 'Criteri', note: 'Dal DSM-III (1980) i disturbi si definiscono con elenchi di sintomi osservabili e una durata minima, perché clinici diversi arrivino alla stessa diagnosi.' },
    { k: 'Revisioni', note: 'Le classificazioni cambiano: nel 1973 l\'omosessualità fu tolta dall\'elenco dei disturbi. Le edizioni principali: DSM-I 1952, DSM-III 1980, DSM-5 2013 (revisione 2022).' },
    { k: 'Culture', note: 'Esistono modi di soffrire tipici di certe culture: ataque de nervios in comunità latinoamericane, taijin kyōfushō in Giappone (paura di mettere a disagio gli altri), susto («spavento») in America Latina.' },
    { k: 'Esprimere', note: 'In alcuni contesti il disagio si esprime soprattutto con il corpo (stanchezza, dolori), in altri con parole che nominano emozioni. Kleinman distingue disease (il disturbo) e illness (l\'esperienza).' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3200} label="Salute mentale e culture"
    caption="Schema descrittivo: non serve a fare diagnosi."
    draw={(i) => {
      if (i === 0) {
        return <g>
          {['sintomo 1', 'sintomo 2', 'sintomo 3', 'durata'].map((s, j) => <g key={s}>
            <rect x={30} y={36 + j * 30} width={14} height={14} fill={K.paper} stroke={K.ink} />
            <path d={`M33 ${43 + j * 30} l3 4 l6 -8`} stroke={K.plus} stroke-width="1.8" fill="none" class="k-fade-in" style={{ animationDelay: j * 0.3 + 's' }} />
            <Lbl x={54} y={48 + j * 30} s={11} a="start">{s}</Lbl>
          </g>)}
          <Arrow x1={140} y1={92} x2={196} y2={92} anim />
          <Box x={200} y={70} w={120} h={44} label="stessi criteri" sub="per tutti i clinici" c={K.S} s={11} />
        </g>
      }
      if (i === 1) {
        const ev = [[1952, 'DSM-I'], [1973, 'omosessualità tolta'], [1980, 'DSM-III'], [2013, 'DSM-5']]
        const X = (y) => 30 + (y - 1950) / 75 * 280
        return <g>
          <path d="M24 100 H316" stroke={K.ink} stroke-width="1.4" />
          {ev.map(([y, l], j) => <g key={y}>
            <circle cx={X(y)} cy={100} r={5} fill={j === 1 ? K.R : K.S} />
            <Lbl x={X(y)} y={j % 2 ? 132 : 80} s={10.5} b c={K.ink}>{y}</Lbl>
            <Lbl x={X(y)} y={j % 2 ? 148 : 64} s={10} c={j === 1 ? K.R : K.ink2}>{l}</Lbl>
          </g>)}
          <Lbl x={168} y={180} s={10} it>le categorie riflettono anche un'epoca</Lbl>
        </g>
      }
      if (i === 2) {
        return <g>
          <Box x={14} y={34} w={146} h={46} label="ataque de nervios" sub="comunità latinoamericane" c={K.R} s={11} />
          <Box x={176} y={34} w={146} h={46} label="taijin kyōfushō" sub="Giappone" c={K.priv} s={11} />
          <Box x={95} y={100} w={146} h={46} label="susto" sub="America Latina" c={K.minus} s={11} />
          <Lbl x={168} y={174} s={10.5} it>concetti culturali del disagio</Lbl>
        </g>
      }
      return <g>
        <Person x={84} y={94} s={1.1} />
        <path d="M74 90 l-6 -6 M98 104 l6 4" stroke={K.R} stroke-width="1.6" />
        <Lbl x={84} y={160} s={10.5}>«sono stanco,</Lbl><Lbl x={84} y={174} s={10.5}>mi fa male tutto»</Lbl>
        <path d="M168 24 V176" stroke={K.line} stroke-dasharray="3 4" />
        <Person x={252} y={94} s={1.1} />
        <Bubble x={200} y={12} w={104} tx={252} ty={58} text="«sono triste»" c={K.priv} s={11} />
        <Lbl x={252} y={160} s={10.5}>parole per</Lbl><Lbl x={252} y={174} s={10.5}>le emozioni</Lbl>
      </g>
    }} />
}

// ---------- Crisi di replicazione ----------
export function CrisiReplicazione ({ mode }) {
  const phases = [
    { k: 'Ripetere', note: 'Open Science Collaboration (2015): 100 studi di psicologia rifatti da 270 ricercatori. Negli originali il 97% aveva un risultato significativo; nelle repliche circa il 36%.' },
    { k: 'Effetti', note: 'Anche quando l\'effetto ricompariva, era in media circa la metà di quello pubblicato.' },
    { k: 'Le cause', note: 'Campioni piccoli; analisi scelte dopo aver visto i dati, provando finché qualcosa «risulta» (p-hacking); riviste che pubblicano soprattutto risultati positivi.' },
    { k: 'I rimedi', note: 'Registrare prima ipotesi e analisi, campioni più grandi, dati e materiali condivisi, repliche in molti laboratori.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3000} label="La crisi di replicazione"
    caption="Dati dell'Open Science Collaboration, Science 2015."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <path d="M40 150 H296" stroke={K.ink} />
          <Bar x={86} base={150} h={97 * 1.1} w={50} c={K.S} val="97%" label="originali" />
          <Bar x={200} base={150} h={36 * 1.1} w={50} c={K.R} val="~36%" label="repliche" />
          <Lbl x={168} y={182} s={10} it>studi con risultato significativo</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <path d="M40 150 H296" stroke={K.ink} />
          <Bar x={86} base={150} h={100} w={50} c={K.S} label="pubblicato" />
          <Bar x={200} base={150} h={50} w={50} c={K.R} label="replica" />
          <Lbl x={225} y={92} s={10.5} it>circa la metà</Lbl>
          <Lbl x={168} y={182} s={10} it>dimensione media dell'effetto</Lbl>
        </g>
      }
      if (i === 2) {
        const ends = [40, 70, 100, 130, 160]
        return <g>
          <circle cx={30} cy={100} r={7} fill={K.ink} />
          <Lbl x={30} y={124} s={10}>dati</Lbl>
          {ends.map((y, j) => <g key={y}>
            <ArrowQ x1={38} y1={100} cx={110} cy={y} x2={190} y2={y} c={j === 3 ? K.R : K.muted} w={j === 3 ? 2 : 1.2} />
            <Lbl x={198} y={y + 4} s={10} a="start" c={j === 3 ? K.R : K.muted}>{j === 3 ? 'p < 0,05 → pubblico!' : 'analisi ' + (j + 1)}</Lbl>
          </g>)}
          <Lbl x={168} y={182} s={10} it>provare molte analisi e mostrarne una</Lbl>
        </g>
      }
      return <g>
        <Box x={6} y={70} w={74} h={44} label="ipotesi" sub="registrate" c={K.plus} s={10.5} />
        <Arrow x1={82} y1={92} x2={92} y2={92} />
        <Box x={94} y={70} w={74} h={44} label="dati" sub="raccolti" c={K.S} s={10.5} />
        <Arrow x1={170} y1={92} x2={180} y2={92} />
        <Box x={182} y={70} w={74} h={44} label="analisi" sub="già decise" c={K.S} s={10.5} />
        <Arrow x1={258} y1={92} x2={268} y2={92} />
        <Box x={270} y={70} w={60} h={44} label="dati" sub="aperti" c={K.plus} s={10.5} />
        <Lbl x={168} y={150} s={10.5} it>prima si dichiara, poi si guarda</Lbl>
      </g>
    }} />
}
