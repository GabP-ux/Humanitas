// Registro degli schemi: la chiave è quella scritta nella scheda (campo "diagram").
// mode="auto" nel feed e nel quiz (si anima da solo), mode="play" nella scheda (si esplora passo per passo).
import * as Ps from './psicologia'
import * as Sk from './skinner'
import * as Al from './altre'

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
}

export function Visual ({ k, mode }) {
  const v = VIS[k]
  if (!v) return null
  const C = v.C
  return <C mode={mode} />
}
