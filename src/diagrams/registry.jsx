// Registro degli schemi: la chiave è quella scritta nella scheda (campo "diagram").
// mode="auto" nel feed e nel quiz (si anima da solo), mode="play" nella scheda (si esplora passo per passo).
import * as Ps from './psicologia'
import * as Sk from './skinner'
import * as Al from './altre'
import * as O2 from './ondata2'
import * as O3 from './ondata3'
import * as O4 from './ondata4'
import * as O5 from './ondata5'
import * as O6 from './ondata6'
import * as O7 from './ondata7'
import * as O8 from './ondata8'
import * as O9 from './ondata9'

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
  // ondata 4
  'evoluzione-umana': vis(O4.EvoluzioneUmana),
  'cervello-sociale': vis(O4.CervelloSociale),
  'parentela': vis(O4.Parentela),
  'genere-cultura': vis(O4.GenereCultura),
  'sacro-profano': vis(O4.SacroProfano),
  'magia': vis(O4.Magia),
  'neuroni-cervello': vis(O4.NeuroniCervello),
  'sensazione-percezione': vis(O4.SensazionePercezione),
  'falsi-ricordi': vis(O4.FalsiRicordi),
  'intelligenza': vis(O4.Intelligenza),
  'teoria-mente': vis(O4.TeoriaMente),
  'teorie-emozioni': vis(O4.TeorieEmozioni),
  'psicologia-culturale': vis(O4.PsicologiaCulturale),
  'cacciatori-raccoglitori': vis(O5.CacciatoriRaccoglitori),
  'rivoluzione-neolitica': vis(O5.RivoluzioneNeolitica),
  'cooperazione': vis(O5.Cooperazione),
  'geni-ambiente': vis(O5.GeniAmbiente),
  'identita-sociale': vis(O5.IdentitaSociale),
  'pregiudizio': vis(O5.Pregiudizio),
  'emozioni-base': vis(O5.EmozioniBase),
  'puro-impuro': vis(O5.PuroImpuro),
  'salute-mentale': vis(O5.SaluteMentale),
  'crisi-replicazione': vis(O5.CrisiReplicazione),
  'nascita-antropologia': vis(O6.NascitaAntropologia),
  'tecniche-corpo': vis(O6.TecnicheCorpo),
  'habitus': vis(O6.Habitus),
  'descrizione-densa': vis(O6.DescrizioneDensa),
  'colonialismo': vis(O6.Colonialismo),
  'gestalt': vis(O6.Gestalt),
  'sistema-1-2': vis(O6.Sistema12),
  'effetto-spettatore': vis(O6.EffettoSpettatore),
  'fondamenti-morali': vis(O6.FondamentiMorali),
  'saussure': vis(O6.Saussure),
  'nascita-psicologia': vis(O7.NascitaPsicologia),
  'attenzione': vis(O7.Attenzione),
  'hebb': vis(O7.Hebb),
  'coscienza': vis(O7.Coscienza),
  'infanzia-culture': vis(O7.InfanziaCulture),
  'maslow': vis(O7.Maslow),
  'stress': vis(O7.Stress),
  'errore-attribuzione': vis(O7.ErroreAttribuzione),
  'contratto-sociale': vis(O7.ContrattoSociale),
  'dilemma-carrello': vis(O7.DilemmaCarrello),
  'economie': vis(O8.Economie),
  'tcc': vis(O8.Tcc),
  'big-five': vis(O8.BigFive),
  'libero-arbitrio': vis(O8.LiberoArbitrio),
  'popper': vis(O8.Popper),
  'kuhn': vis(O8.Kuhn),
  'origine-linguaggio': vis(O9.OrigineLinguaggio),
  'coevoluzione': vis(O9.Coevoluzione),
  'oralita-scrittura': vis(O9.OralitaScrittura),
  'strutturalismo': vis(O9.Strutturalismo),
  'forme-politiche': vis(O9.FormePolitiche),
  'sciamanesimo': vis(O9.Sciamanesimo),
  'morte-lutto': vis(O9.MorteLutto),
  'globalizzazione': vis(O9.Globalizzazione),
  'antropologia-digitale': vis(O9.AntropologiaDigitale),
  'sonno-sogni': vis(O9.SonnoSogni),
  'erikson': vis(O9.Erikson),
  'prigione-stanford': vis(O9.PrigioneStanford),
  'psicoterapia-umanistica': vis(O9.Rogers),
  'reti-neurali': vis(O9.RetiNeurali),
  'velo-ignoranza': vis(O9.VeloIgnoranza),
  'esistenzialismo': vis(O9.Esistenzialismo),
  'logica-aristotele': vis(O9.LogicaAristotele),
  'kant-conoscenza': vis(O9.KantConoscenza),
}

export function Visual ({ k, mode }) {
  const v = VIS[k]
  if (!v) return null
  const C = v.C
  return <C mode={mode} />
}
