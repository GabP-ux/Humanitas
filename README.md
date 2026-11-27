# Humanitas

*Humanitas*: ciò che rende umani. App personale per imparare psicologia, antropologia e filosofia con schede brevi e schemi animati: un percorso di apprendimento a moduli, feed di schede, mappa delle connessioni tra idee, quiz sulle schede già lette e salvati organizzati in quaderni. È la sorella di [Invenio](https://github.com/GabP-ux/Invenio), con cui condivide la struttura.

È un'**app web installabile** (PWA): si apre dal browser, si aggiunge alla schermata Home e funziona anche offline.

## Lettura e accessibilità
- Carattere del testo: **Literata**, pensato per leggere a lungo sullo schermo; titoli in **IM Fell English**, ispirato alla stampa del Seicento. I caratteri sono inclusi nell'app (niente Google Fonts, funzionano offline).
- Dal pulsante **Aa** nel feed: carta *pergamena* o *lume di candela* (scuro), testo normale / grande / molto grande, animazioni attive o ferme.
- Contrasti del testo sopra il livello AA, pulsanti di almeno 44 px, schemi con descrizione per i lettori di schermo.

## Come è fatta
| Cartella | Contenuto |
|---|---|
| `src/screens/` | Feed, Scheda, Mappa (connessioni, costellazione 3D, aree), Quiz, Salvati |
| `src/diagrams/` | Gli schemi animati, con il kit in stile incisione (regole in `docs/skill-humanitas-schemi.md`) |
| `tools/content/` | **I contenuti**: `indice.py` (discipline, scuole, idee cardine) e un file per disciplina |
| `tools/build_data.py` | Controlla le schede e genera `public/data/` |

## Percorso, mappa degli argomenti e lessico
- `tools/content/percorso.py` è la **mappa degli argomenti**: 12 moduli in ordine di studio, con le schede già scritte e quelle da scrivere (con l'ondata in cui arriveranno). `docs/mappa-argomenti.md` ne è la versione leggibile, rigenerata a ogni build.
- `tools/content/lessico.py` contiene le voci brevi (persone e concetti) e l'elenco delle parole che `build_data.py` collega da solo nel testo delle schede. Si può anche scrivere a mano `[[id|parola]]` nel testo.
- Nella scheda le parole sottolineate portano a un'altra scheda (linea piena) o aprono una definizione (puntini); in fondo ci sono «Per approfondire», le domande per verificarsi e la lezione successiva del percorso.

## Aggiungere schede
1. Scegli il prossimo argomento dalla mappa (ondata più bassa) e scrivi la scheda in `tools/content/<disciplina>.py`, con lo stesso id, partendo dalla voce di Wikipedia indicata in `source`.
2. Disegna lo schema in `src/diagrams/` seguendo `docs/skill-humanitas-schemi.md` e registralo in `registry.jsx`.
3. `python3 tools/build_data.py` (controlli e dati), poi `npm run build`.
4. Carica su GitHub: la pubblicazione automatica rifà i controlli e aggiorna l'app.

I dati personali (schede lette, salvati, quaderni, quiz) restano solo sul telefono; dal menu `•••` in Salvati si esporta un backup.
