# Nosce

*Nosce te ipsum*, «conosci te stesso». App personale per imparare psicologia, antropologia e filosofia con schede brevi e schemi animati: feed di schede, mappa delle connessioni tra idee, quiz sulle schede già lette e salvati organizzati in quaderni. È la sorella di [Invenio](https://github.com/GabP-ux/Invenio), con cui condivide la struttura.

È un'**app web installabile** (PWA): si apre dal browser, si aggiunge alla schermata Home e funziona anche offline.

## Lettura e accessibilità
- Carattere del testo: **Literata**, pensato per leggere a lungo sullo schermo; titoli in **IM Fell English**, ispirato alla stampa del Seicento. I caratteri sono inclusi nell'app (niente Google Fonts, funzionano offline).
- Dal pulsante **Aa** nel feed: carta *pergamena* o *lume di candela* (scuro), testo normale / grande / molto grande, animazioni attive o ferme.
- Contrasti del testo sopra il livello AA, pulsanti di almeno 44 px, schemi con descrizione per i lettori di schermo.

## Come è fatta
| Cartella | Contenuto |
|---|---|
| `src/screens/` | Feed, Scheda, Mappa (connessioni, costellazione 3D, aree), Quiz, Salvati |
| `src/diagrams/` | Gli schemi animati, con il kit in stile incisione (regole in `docs/skill-nosce-schemi.md`) |
| `tools/content/` | **I contenuti**: `indice.py` (discipline, scuole, idee cardine) e un file per disciplina |
| `tools/build_data.py` | Controlla le schede e genera `public/data/` |

## Aggiungere schede
1. Scrivi la scheda in `tools/content/<disciplina>.py`, partendo dalla voce di Wikipedia indicata in `source`.
2. Disegna lo schema in `src/diagrams/` seguendo `docs/skill-nosce-schemi.md` e registralo in `registry.jsx`.
3. `python3 tools/build_data.py` (controlli e dati), poi `npm run build`.
4. Carica su GitHub: la pubblicazione automatica rifà i controlli e aggiorna l'app.

I dati personali (schede lette, salvati, quaderni, quiz) restano solo sul telefono; dal menu `•••` in Salvati si esporta un backup.
