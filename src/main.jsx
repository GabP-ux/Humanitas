import { render } from 'preact'
import '@fontsource/literata/latin-400.css'
import '@fontsource/literata/latin-400-italic.css'
import '@fontsource/literata/latin-600.css'
import '@fontsource/im-fell-english/latin-400.css'
import '@fontsource/im-fell-english/latin-400-italic.css'
import './styles.css'
import './settings'
import { current } from './router'
import { loadData, index, loadError } from './data'
import { loadState, ready } from './store'
import { Nav } from './components/ui'
import { Feed } from './screens/Feed'
import { Detail } from './screens/Detail'
import { MapScreen } from './screens/MapScreen'
import { Quiz } from './screens/Quiz'
import { Saved } from './screens/Saved'
import { Percorso } from './screens/Percorso'
import { Cerca } from './screens/Cerca'
import { TermSheet } from './components/rich'

function App () {
  if (loadError.value) return <div class="shell"><div class="empty">{loadError.value}<div style="margin-top:16px"><button class="btn primary" onClick={() => location.reload()}>Riprova</button></div></div></div>
  if (!index.value || !ready.value) return <div class="shell"><div class="empty">humanitas…</div></div>
  const { name, params } = current.value
  const tab = name === 't' ? 'feed' : name
  let screen
  if (name === 't') screen = <Detail id={params[0]} />
  else if (name === 'mappa') screen = <MapScreen focus={params[0]} />
  else if (name === 'quiz') screen = <Quiz />
  else if (name === 'salvati') screen = <Saved />
  else if (name === 'percorso') screen = <Percorso mod={params[0]} />
  else if (name === 'cerca' || name === 'glossario') screen = <Cerca mode={name} q={params[0]} />
  else screen = <Feed />
  return <div class="shell">{screen}<Nav current={tab} /><TermSheet /></div>
}

render(<App />, document.getElementById('app'))
loadState()
loadData()
