// Schemi dell'ondata 13: psicologia sociale 2. Fasi quante ne servono.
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

// ---------- Norme sociali (2) ----------
export function NormeSociali ({ mode }) {
  const phases = [
    { k: 'Gli asciugamani', note: 'Riutilizzo degli asciugamani in hotel con tre cartelli diversi (Goldstein, Cialdini e Griskevicius, 2008): circa 35%, 44% e 49%.' },
    { k: 'Il boomerang', note: 'Dire «molti sprecano» rende lo spreco normale. Nelle bollette, chi consumava meno della media tendeva a risalire; un sorriso accanto al dato lo evitava.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Le norme sociali"
    caption="Percentuali arrotondate dell'esperimento del 2008."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <path d="M20 140 H316" stroke={K.ink} />
          <Bar x={40} base={140} h={35 * 2} w={70} c={K.muted} val="35%" label="«per l'ambiente»" />
          <Bar x={133} base={140} h={44 * 2} w={70} c={K.S} val="44%" label="«gli ospiti…»" />
          <Bar x={226} base={140} h={49 * 2} w={70} c={K.plus} val="49%" label="«…di questa stanza»" />
          <Lbl x={168} y={178} s={10} it>più gli altri sono simili, più la norma pesa</Lbl>
        </g>
      }
      return <g>
        <Box x={14} y={30} w={150} h={46} label="«molti sprecano»" sub="lo spreco sembra normale" c={K.R} s={10.5} />
        <Arrow x1={89} y1={78} x2={89} y2={110} c={K.R} />
        <Lbl x={89} y={128} s={11} b c={K.R}>consumi ↑</Lbl>
        <Box x={176} y={30} w={150} h={46} label="«consumi meno: ☺»" sub="approvazione" c={K.plus} s={10.5} />
        <Arrow x1={251} y1={78} x2={251} y2={110} c={K.plus} />
        <Lbl x={251} y={128} s={11} b c={K.plus}>consumi stabili</Lbl>
      </g>
    }} />
}

// ---------- Persuasione (3 coppie di principi) ----------
export function Persuasione ({ mode }) {
  const P = [
    [['reciprocità', 'un regalo crea un debito'], ['coerenza', 'piccolo sì → grande sì']],
    [['riprova sociale', 'faccio come gli altri'], ['simpatia', 'sì a chi mi piace']],
    [['autorità', 'mi fido dell\'esperto'], ['scarsità', 'raro = prezioso']]
  ]
  const phases = [
    { k: 'Dare e restare coerenti', note: 'Reciprocità: chi riceve si sente obbligato. Coerenza: dopo un piccolo impegno, si tende ad accettarne uno più grande.' },
    { k: 'Gli altri', note: 'Riprova sociale: se lo fanno gli altri, sarà giusto. Simpatia: diciamo sì più facilmente a chi ci piace o ci somiglia.' },
    { k: 'Esperti e occasioni', note: 'Autorità: seguiamo chi sembra esperto. Scarsità: ciò che sta finendo appare più prezioso.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="I principi della persuasione"
    caption="I sei principi di Robert Cialdini (1984)."
    draw={(i) => <g>
      {P[i].map(([t, sub], j) => <g key={t}>
        <Box x={14 + j * 166} y={50} w={142} h={60} label={t} sub={sub} c={[[K.R, K.S], [K.plus, K.gold], [K.priv, K.minus]][i][j]} s={11.5} />
      </g>)}
      <Lbl x={168} y={150} s={10.5} it>scorciatoie utili, che si possono usare contro di noi</Lbl>
      <Lbl x={168} y={28} s={10} c={K.muted}>{i * 2 + 1}–{i * 2 + 2} di 6</Lbl>
    </g>} />
}

// ---------- Minoranza attiva (2) ----------
export function MinoranzaAttiva ({ mode }) {
  const phases = [
    { k: 'L\'esperimento', note: 'Sei persone guardano diapositive blu; due complici dicono sempre «verde».' },
    { k: 'I risultati', note: 'Risposte «verde» dei partecipanti veri: circa l\'8% con una minoranza coerente, circa l\'1% con una incoerente, meno dell\'1% senza complici (Moscovici e colleghi, 1969).' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="L'influenza della minoranza"
    caption="Percentuali arrotondate dell'esperimento di Moscovici, Lage e Naffrechoux (1969)."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <rect x={118} y={20} width={100} height={60} fill="#3A6FB0" opacity=".85" stroke={K.ink} />
          {[0, 1, 2, 3, 4, 5].map(j => <Fig1 key={j} x={48 + j * 48} y={140} s={1} c={j < 2 ? K.plus : K.ink} />)}
          <Bubble x={14} y={94} w={84} h={22} tx={60} ty={120} text="«verde»" c={K.plus} s={10.5} />
          <Lbl x={72} y={176} s={10} c={K.plus}>complici</Lbl>
          <Lbl x={216} y={176} s={10}>partecipanti</Lbl>
        </g>
      }
      return <g>
        <path d="M30 140 H306" stroke={K.ink} />
        <Lbl x={168} y={24} s={10.5} b c={K.ink}>risposte «verde»</Lbl>
        <Bar x={50} base={140} h={8.4 * 10} w={60} c={K.plus} val="~8%" label="coerente" />
        <Bar x={138} base={140} h={1.25 * 10} w={60} c={K.minus} val="~1%" label="incoerente" />
        <Bar x={226} base={140} h={3} w={60} c={K.muted} val="<1%" label="senza complici" />
      </g>
    }} />
}

// ---------- Pensiero di gruppo (2) ----------
export function PensieroGruppo ({ mode }) {
  const phases = [
    { k: 'Il problema', note: 'Il leader fa capire che cosa vuole, i membri tacciono i dubbi, tutti credono che gli altri siano d\'accordo: l\'unanimità è solo apparente.' },
    { k: 'I rimedi', note: 'Il leader parla per ultimo, qualcuno fa l\'avvocato del diavolo, si ascoltano esperti esterni, si discute in sottogruppi.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="Il pensiero di gruppo"
    caption="Schema semplificato del modello di Irving Janis (1972)."
    draw={(i) => {
      const ring = [0, 1, 2, 3, 4].map(j => j * 2 * Math.PI / 5 - Math.PI / 2)
      return <g>
        <ellipse cx={168} cy={100} rx={90} ry={50} fill={K.fill} stroke={K.ink} />
        {ring.map((a, j) => <Fig1 key={j} x={168 + 116 * Math.cos(a)} y={108 + 64 * Math.sin(a)} s={1} c={j === 0 ? K.R : K.ink} />)}
        {i === 0 && <>
          <Bubble x={118} y={2} w={100} h={22} tx={168} ty={30} text="«facciamolo!»" c={K.R} s={10.5} />
          {ring.slice(1).map((a, j) => <Lbl key={j} x={168 + 116 * Math.cos(a) + (Math.cos(a) > 0 ? 14 : -14)} y={104 + 64 * Math.sin(a)} a={Math.cos(a) > 0 ? 'start' : 'end'} s={10} c={K.muted} it>(dubbio)</Lbl>)}
          <Lbl x={168} y={104} s={10.5} it>«siamo tutti d'accordo»</Lbl>
        </>}
        {i === 1 && <>
          <Bubble x={214} y={22} w={116} h={22} tx={276} ty={72} text="«e se fallisse?»" c={K.priv} s={10.5} />
          <Lbl x={168} y={96} s={10.5} c={K.plus}>leader parla per ultimo</Lbl>
          <Lbl x={168} y={112} s={10.5} c={K.plus}>esperti esterni</Lbl>
        </>}
      </g>
    }} />
}

// ---------- Leadership (3 stili) ----------
export function Leadership ({ mode }) {
  const phases = [
    { k: 'Autoritario', note: 'Il leader decide e ordina: lavoro intenso quando è presente, che si ferma quando esce; più aggressività o apatia.' },
    { k: 'Democratico', note: 'Il leader propone e discute, il gruppo decide: il lavoro continua anche in sua assenza, con più soddisfazione.' },
    { k: 'Lasciar fare', note: 'Il leader non guida: si produce meno e con più confusione.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="I tre stili di leadership di Lewin"
    caption="Esperimento di Lewin, Lippitt e White (1939), semplificato."
    draw={(i) => {
      const ring = [0, 1, 2, 3, 4].map(j => j * 2 * Math.PI / 5 + Math.PI / 2)
      const L = [168, 60]
      return <g>
        <Fig1 x={L[0]} y={L[1]} s={1.4} c={[K.R, K.plus, K.muted][i]} />
        {ring.map((a, j) => { const x = 168 + 110 * Math.cos(a), y = 120 + 44 * Math.sin(a)
          return <g key={j}><Fig1 x={x} y={y} s={0.9} />
            {i === 0 && <Arrow x1={L[0]} y1={L[1] + 14} x2={x} y2={y - 18} c={K.R} w={1.2} />}
            {i === 1 && <path d={`M${L[0]} ${L[1] + 14} L${x} ${y - 18}`} stroke={K.plus} stroke-width="1.2" stroke-dasharray="3 3" />}
          </g> })}
        {i === 1 && ring.map((a, j) => { const b = ring[(j + 1) % 5]; return <path key={'r' + j} d={`M${168 + 110 * Math.cos(a)} ${116 + 44 * Math.sin(a)} L${168 + 110 * Math.cos(b)} ${116 + 44 * Math.sin(b)}`} stroke={K.plus} stroke-width=".8" opacity=".6" /> })}
        <Lbl x={168} y={20} s={11} b c={[K.R, K.plus, K.muted][i]}>{['ordini dall\'alto', 'si decide insieme', 'nessuna guida'][i]}</Lbl>
      </g>
    }} />
}

// ---------- Attrazione (3) ----------
export function Attrazione ({ mode }) {
  const phases = [
    { k: 'Vicinanza', note: 'Nelle residenze per studenti le amicizie nascevano soprattutto tra vicini di porta (Festinger, Schachter e Back, 1950).' },
    { k: 'Familiarità', note: 'Più vediamo una persona o un oggetto, più tende a piacerci: l\'effetto della semplice esposizione (Zajonc, 1968). Curva indicativa.' },
    { k: 'Somiglianza', note: 'Ci attirano di più persone con atteggiamenti e interessi simili; all\'inizio conta anche molto l\'aspetto.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="Che cosa ci attira"
    caption="Schema semplificato di alcuni fattori classici dell'attrazione."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <rect x={20} y={70} width={296} height={50} fill={K.fill} stroke={K.ink} />
          {[0, 1, 2, 3, 4, 5].map(j => <path key={j} d={`M${20 + (j + 1) * 296 / 7} 70 V120`} stroke={K.ink} />)}
          {[0, 1, 2, 3, 4, 5, 6].map(j => <Fig1 key={j} x={41 + j * 296 / 7} y={104} s={0.7} c={j === 3 ? K.R : K.ink} />)}
          <ArrowQ x1={170} y1={76} cx={150} cy={50} x2={130} y2={76} c={K.R} w={1.4} />
          <ArrowQ x1={170} y1={76} cx={190} cy={50} x2={210} y2={76} c={K.R} w={1.4} />
          <Lbl x={168} y={40} s={10.5} c={K.R}>amici: i vicini di porta</Lbl>
          <Lbl x={168} y={146} s={10.5} it>un corridoio di appartamenti</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>
          <path d="M40 20 V150 H310" stroke={K.ink} fill="none" />
          <path d="M44 140 C100 100 180 60 300 44" fill="none" stroke={K.plus} stroke-width="2.2" />
          <Lbl x={46} y={16} s={9.5} a="start">quanto piace</Lbl>
          <Lbl x={260} y={168} s={10}>quante volte visto →</Lbl>
        </g>
      }
      return <g>
        <Fig1 x={90} y={120} s={1.4} c={K.S} /><Fig1 x={246} y={120} s={1.4} c={K.S} />
        {['musica', 'idee', 'humour'].map((l, j) => <g key={l}><Lbl x={168} y={70 + j * 22} s={10.5} c={K.plus}>{l}</Lbl></g>)}
        <path d="M112 100 H150 M186 100 H224" stroke={K.plus} stroke-dasharray="3 3" />
        <Lbl x={168} y={168} s={10.5} it>«gli opposti si attraggono»? poco</Lbl>
      </g>
    }} />
}

// ---------- Altruismo (3) ----------
export function Altruismo ({ mode }) {
  const phases = [
    { k: 'Parenti', note: 'Fratelli condividono in media metà delle varianti genetiche, cugini primi un ottavo: aiutare i parenti può diffondere geni comuni (Hamilton, 1964).' },
    { k: 'Reciprocità', note: 'Tra non parenti: aiuto oggi, ricambio domani. Serve ricordare chi ricambia e chi no (Trivers, 1971). Conta anche la reputazione.' },
    { k: 'Empatia', note: 'Batson: chi prova empatia per qualcuno lo aiuta anche quando potrebbe facilmente andarsene.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="Perché aiutiamo"
    caption="Tre spiegazioni dell'altruismo, che non si escludono."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Fig1 x={168} y={60} s={1.3} c={K.R} /><Lbl x={168} y={92} s={10}>io</Lbl>
          {[[70, '½', 'fratello'], [130, '½', 'sorella'], [206, '⅛', 'cugino'], [266, '⅛', 'cugina']].map(([x, r, l]) => <g key={l}>
            <path d={`M168 74 L${x} 116`} stroke={K.muted} />
            <Fig1 x={x} y={134} s={1} c={r === '½' ? K.S : K.minus} />
            <Lbl x={x} y={164} s={10}>{l}</Lbl><Lbl x={x} y={178} s={11} b c={r === '½' ? K.S : K.minus}>{r}</Lbl>
          </g>)}
        </g>
      }
      if (i === 1) {
        return <g>
          <Fig1 x={84} y={120} s={1.4} c={K.S} /><Fig1 x={252} y={120} s={1.4} c={K.plus} />
          <ArrowQ x1={110} y1={92} cx={168} cy={50} x2={226} y2={92} c={K.S} anim /><Lbl x={168} y={44} s={10.5} c={K.S}>oggi a te</Lbl>
          <ArrowQ x1={226} y1={130} cx={168} cy={170} x2={110} y2={130} c={K.plus} anim /><Lbl x={168} y={176} s={10.5} c={K.plus}>domani a me</Lbl>
        </g>
      }
      return <g>
        <Fig1 x={110} y={120} s={1.4} c={K.S} /><Fig1 x={226} y={120} s={1.4} c={K.R} />
        <path d="M218 120 l-6 10" stroke={K.R} stroke-width="2" />
        <path d="M130 100 C160 80 186 80 206 100" fill="none" stroke={K.S} stroke-width="1.6" class="k-flow" />
        <Lbl x={168} y={70} s={10.5} c={K.S}>empatia → aiuto</Lbl>
        <Arrow x1={90} y1={150} x2={40} y2={150} c={K.muted} dash />
        <Lbl x={60} y={170} s={9.5} c={K.muted}>uscita facile</Lbl>
      </g>
    }} />
}

// ---------- Aggressività (2) ----------
export function Aggressivita ({ mode }) {
  const phases = [
    { k: 'Le cause', note: 'Un obiettivo bloccato genera frustrazione e rabbia; modelli aggressivi, stimoli come un\'arma in vista, caldo, alcol e norme di gruppo aumentano la probabilità di aggredire.' },
    { k: 'La storia', note: 'In Europa il tasso di omicidi è sceso di decine di volte dal Medioevo a oggi (studi di Manuel Eisner). Curva indicativa, scala compressa.' }
  ]
  return <Stages mode={mode} phases={phases} h={186} ms={3600} label="L'aggressività"
    caption="Schema semplificato delle cause e dell'andamento storico."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Box x={10} y={70} w={96} h={40} label="frustrazione" c={K.minus} s={11} />
          <Arrow x1={108} y1={90} x2={130} y2={90} anim />
          <Box x={132} y={70} w={70} h={40} label="rabbia" c={K.R} s={11} />
          <Arrow x1={204} y1={90} x2={226} y2={90} anim />
          <Box x={228} y={70} w={100} h={40} label="aggressione?" c={K.R} s={11} />
          {['modelli', 'armi in vista', 'alcol, caldo', 'norme'].map((l, j) => <g key={l}><Lbl x={60 + j * 72} y={150} s={10} c={K.priv}>{l}</Lbl></g>)}
          <ArrowQ x1={168} y1={138} cx={220} cy={130} x2={262} y2={112} c={K.priv} dash w={1.2} />
        </g>
      }
      const X = (y) => 40 + (y - 1300) / 700 * 266
      return <g>
        <path d="M40 20 V150 H310" stroke={K.ink} fill="none" />
        <path d={`M${X(1300)} 36 C${X(1500)} 50 ${X(1650)} 90 ${X(1800)} 124 S${X(1950)} 140 ${X(2000)} 142`} fill="none" stroke={K.R} stroke-width="2.2" />
        {[1300, 1500, 1700, 1900, 2000].map(y => <Lbl key={y} x={X(y)} y={166} s={9.5}>{y}</Lbl>)}
        <Lbl x={46} y={16} s={9.5} a="start">omicidi ogni 100 000 abitanti</Lbl>
      </g>
    }} />
}

// ---------- Capro espiatorio (3) ----------
export function CaproEspiatorio ({ mode }) {
  const phases = [
    { k: 'Imitare il desiderio', note: 'B desidera il giocattolo solo dopo aver visto A prenderlo: desideriamo secondo un modello.' },
    { k: 'La crisi', note: 'Chi desidera le stesse cose diventa rivale; le rivalità si imitano e si diffondono nel gruppo.' },
    { k: 'Tutti contro uno', note: 'Il gruppo si unisce contro una vittima, spesso diversa o marginale, e ritrova la pace. Poi la vittima viene temuta e sacralizzata.' }
  ]
  const ring = [0, 1, 2, 3, 4, 5].map(j => j * Math.PI / 3)
  return <Stages mode={mode} phases={phases} h={186} ms={3400} label="Il capro espiatorio di Girard"
    caption="Schema semplificato della teoria di René Girard, molto discussa."
    draw={(i) => {
      if (i === 0) {
        return <g>
          <Fig1 x={90} y={120} s={1.4} c={K.S} /><Lbl x={90} y={160} s={10.5}>A</Lbl>
          <rect x={150} y={104} width={30} height={20} fill={K.gold} stroke={K.ink} />
          <Fig1 x={250} y={120} s={1.4} c={K.R} /><Lbl x={250} y={160} s={10.5}>B</Lbl>
          <Arrow x1={108} y1={110} x2={146} y2={112} c={K.S} />
          <ArrowQ x1={236} y1={96} cx={190} cy={60} x2={104} y2={92} c={K.R} dash w={1.2} />
          <Lbl x={176} y={56} s={10} it c={K.R}>B guarda A…</Lbl>
          <Arrow x1={234} y1={112} x2={184} y2={114} c={K.R} anim />
          <Lbl x={168} y={182} s={10} it>…e vuole ciò che vuole A</Lbl>
        </g>
      }
      if (i === 1) {
        return <g>{ring.map((a, j) => { const x = 168 + 100 * Math.cos(a), y = 96 + 56 * Math.sin(a), b = ring[(j + 2) % 6]
          return <g key={j}><Fig1 x={x} y={y + 8} s={1} c={K.R} /><Arrow x1={x} y1={y} x2={168 + 74 * Math.cos(b)} y2={96 + 40 * Math.sin(b)} c={K.R} w={1} /></g> })}
          <Lbl x={168} y={100} s={10.5} it>tutti rivali</Lbl></g>
      }
      return <g>
        {ring.map((a, j) => { const x = 168 + 120 * Math.cos(a), y = 96 + 62 * Math.sin(a)
          return <g key={j}><Fig1 x={x} y={y + 8} s={1} /><Arrow x1={x - (x - 168) * 0.18} y1={y - (y - 96) * 0.18} x2={168 + (x - 168) * 0.3} y2={96 + (y - 96) * 0.3} c={K.ink} w={1.1} /></g> })}
        <Fig1 x={168} y={104} s={1.3} c={K.R} />
        <Lbl x={168} y={128} s={10} c={K.R}>la vittima</Lbl>
      </g>
    }} />
}
