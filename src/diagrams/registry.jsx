// Registro degli schemi: la chiave è quella scritta nella scheda (campo "diagram").
// mode="auto" nel feed e nel quiz (si anima da solo), mode="play" nella scheda (si esplora passo per passo).
import * as Ps from './psicologia'
import * as Sk from './skinner'
import * as Al from './altre'
import * as O2 from './ondata2'
import * as O3 from './ondata3'

const vis = (C, interactive = true) => ({ C, interactive })

export const VIS = {
  comportamentismo: vis(Ps.Comportamentismo),
  pavlov: vis(Ps.Pavlov),
  'legge-effetto': vis(Ps.LeggeEffetto),
  'skinner-box': vis(Sk.SkinnerBox),
  'rinforzo-punizione': vis(Sk.RinforzoPunizione),
  'programmi-rinforzo': vis(Sk.Programmi),
  modellamento: vis(Sk.Modellamento),
  'comportamento-verbale': vis(Sk.ComportamentoVerbale),
  'eventi-privati': vis(Sk.EventiPrivati),
  bobo: vis(Ps.Bobo),
  cognitivismo: vis(Ps.Cognitivismo),
  clicker: vis(Ps.Clicker),
  'rl-rlhf': vis(Ps.RlRlhf),
  dono: vis(Al.Dono),
  'riti-passaggio': vis(Al.Riti),
  relativismo: vis(Al.Relativismo),
  caverna: vis(Al.Caverna),
  'tabula-rasa': vis(Al.TabulaRasa),
  'stanza-cinese': vis(Al.StanzaCinese),
  'mente-corpo': vis(Al.MenteCorpo),
  // ondata 2
  'metodo-scientifico': vis(O2.MetodoScientifico),
  'impotenza-appresa': vis(O2.ImpotenzaAppresa),
  piaget: vis(O2.Piaget),
  vygotskij: vis(O2.Vygotskij),
  chomsky: vis(O2.Chomsky),
  etnografia: vis(O2.Etnografia),
  socrate: vis(O2.Socrate),
  cartesio: vis(O2.Cartesio),
  'test-turing': vis(O2.TestTuring),
  'linguaggio-privato': vis(O2.LinguaggioPrivato),
  // ondata 3
  'tre-sguardi': vis(O3.TreSguardi),
  'memoria-lavoro': vis(O3.MemoriaLavoro),
  'zona-sviluppo': vis(O3.ZonaSviluppo),
  attaccamento: vis(O3.Attaccamento),
  asch: vis(O3.Asch),
  milgram: vis(O3.Milgram),
  dissonanza: vis(O3.Dissonanza),
  euristiche: vis(O3.Euristiche),
  motivazione: vis(O3.Motivazione),
  freud: vis(O3.Freud),
  cultura: vis(O3.Cultura),
  'sapir-whorf': vis(O3.SapirWhorf),
  hume: vis(O3.Hume),
  stoicismo: vis(O3.Stoicismo),
  'etica-virtu': vis(O3.EticaVirtu),
  utilitarismo: vis(O3.Utilitarismo),
  'kant-imperativo': vis(O3.KantImperativo),
}

export function Visual ({ k, mode }) {
  const v = VIS[k]
  if (!v) return null
  const C = v.C
  return <C mode={mode} />
}
