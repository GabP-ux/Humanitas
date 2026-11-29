# Anno di riferimento di ogni scheda: quando l'idea, lo studio o l'autore principale compaiono.
# Serve alla vista «Correnti 3D», dove il tempo scorre lungo i filamenti delle discipline.
# Gli anni prima di Cristo sono negativi. Date indicative: segnano il momento più rappresentativo.
YEARS = {
    "evoluzione-umana": -300000, "socrate": -399, "caverna": -375, "etica-virtu": -340, "stoicismo": -300,
    "cartesio": 1637, "mente-corpo": 1641, "tabula-rasa": 1690, "hume-induzione": 1748, "kant-imperativo": 1785,
    "utilitarismo": 1789, "cultura": 1871, "metodo-scientifico": 1879, "teorie-emozioni": 1884, "neuroni-cervello": 1891,
    "legge-effetto": 1898, "freud-inconscio": 1900, "condizionamento-classico": 1903, "intelligenza": 1905,
    "riti-passaggio": 1909, "relativismo-culturale": 1911, "sacro-profano": 1912, "comportamentismo": 1913,
    "etnografia": 1922, "dono": 1925, "magia-scienza-religione": 1925, "vygotskij": 1934, "zona-sviluppo": 1935,
    "genere-cultura": 1935, "piaget": 1936, "skinner-box": 1938, "sapir-whorf": 1940, "modellamento": 1943,
    "eventi-privati": 1945, "parentela": 1949, "test-turing": 1950, "asch": 1951, "linguaggio-privato": 1953,
    "rinforzo-punizione": 1953, "cognitivismo": 1956, "programmi-rinforzo": 1957, "comportamento-verbale": 1957,
    "chomsky": 1957, "dissonanza-cognitiva": 1957, "attaccamento": 1958, "apprendimento-osservativo": 1961,
    "milgram": 1963, "sensazione-percezione": 1966, "impotenza-appresa": 1967, "motivazione-intrinseca": 1973,
    "memoria-lavoro": 1974, "euristiche-bias": 1974, "falsi-ricordi": 1974, "stanza-cinese": 1980,
    "clicker-training": 1984, "teoria-mente": 1985, "cervello-sociale": 1992, "psicologia-culturale": 2010,
    "apprendimento-rinforzo": 2017, "tre-sguardi": 2020,
    # ondata 5
    "cacciatori-raccoglitori": -40000, "rivoluzione-neolitica": -10000, "cooperazione": 2009, "geni-ambiente": 1874,
    "identita-sociale": 1971, "pregiudizio": 1954, "emozioni-base": 1971, "puro-impuro": 1966,
    "salute-mentale-culture": 1980, "crisi-replicazione": 2015,
    # ondata 6
    "nascita-antropologia": 1877, "tecniche-corpo": 1934, "habitus": 1979, "descrizione-densa": 1973, "colonialismo": 1973,
    "gestalt": 1912, "sistema-1-2": 2011, "effetto-spettatore": 1968, "fondamenti-morali": 2004, "saussure": 1916,
    # ondata 7
    "nascita-psicologia": 1879, "attenzione": 1953, "hebb": 1949, "coscienza": 1974, "infanzia-culture": 1963,
    "maslow": 1943, "stress": 1936, "errore-attribuzione": 1967, "contratto-sociale": 1651, "dilemma-carrello": 1967,
    # ondata 8
    "economie": 1944, "terapia-cognitivo-comportamentale": 1967, "big-five": 1990, "libero-arbitrio": 1983,
    "popper": 1934, "kuhn": 1962,
    # ondata 9
    "origine-linguaggio": -100000, "coevoluzione": -7500, "oralita-scrittura": 1982, "strutturalismo": 1955,
    "forme-politiche": 1962, "sciamanesimo": 1951, "morte-lutto": 1907, "globalizzazione": 1996, "antropologia-digitale": 2008,
    "sonno-sogni": 1953, "erikson": 1950, "prigione-stanford": 1971, "psicoterapia-umanistica": 1951, "reti-neurali": 1958,
    "velo-ignoranza": 1971, "esistenzialismo": 1946, "logica-aristotele": -350, "kant-conoscenza": 1781,
    # ondata 10
    "neurotrasmettitori": 1997, "phineas-gage": 1848, "memoria-hm": 1957, "cervello-diviso": 1962, "aree-linguaggio": 1861,
    "neuroni-specchio": 1996, "placebo": 1955, "dolore": 1965, "miti-cervello": 2012,
    # ondata 11
    "ripetizione-distanziata": 1885, "effetto-test": 2006, "bias-conferma": 1960, "prospect-theory": 1979, "nudge": 2008,
    "categorie-prototipi": 1975, "problem-solving": 1945, "creativita": 1950, "metacognizione": 1979,
    # ondata 12
    "emozioni-culture": 1988, "vergogna-colpa": 1946, "regolazione-emotiva": 1998, "empatia": 2007, "spinoza-affetti": 1677,
    "felicita": 1978, "psicologia-positiva": 1998, "amore": 1986, "marshmallow": 1972,
    # ondata 13
    "norme-sociali": 2008, "persuasione": 1984, "minoranza-attiva": 1969, "pensiero-gruppo": 1972, "leadership": 1939,
    "attrazione": 1950, "altruismo": 1964, "aggressivita": 1939, "capro-espiatorio": 1972,
    # ondata 14
    "ansia": 1980, "depressione": 1980, "trauma": 1980, "psicosi": 2015, "neurodiversita": 1998, "stigma": 1963,
    "efficacia-terapie": 1936, "psicofarmaci": 2018, "mindfulness": 1979,
    # ondata 15
    "razza-costrutto": 1972, "etnicita": 1969, "nazione-immaginata": 1983, "famiglie-matrimonio": 1967, "cibo-cultura": 1974,
    "corpo-segni": 1980, "modelli-cultura": 1934, "mead-samoa": 1928, "lingue-pericolo": 1992,
    # ondata 16
    "debito": 2011, "resistenza": 1985, "guerra-violenza": 1996, "diritto-conflitti": 1940, "lavoro-tempo": 1967,
    "citta": 1903, "sviluppo-economico": 1990, "marx-alienazione": 1844, "foucault-potere": 1975,
    # ondata 17
    "tarantismo": 1961, "crisi-presenza": 1958, "animismo": 1999, "religione-geertz": 1966, "festa-carnevale": 1965,
    "primatologia": 1960, "ontologie": 2005, "musica-culture": 1973, "antropocene": 2000,
    # ondata 18
    "presocratici": -585, "sofisti": -440, "platone-anima": -370, "aristotele-anima": -350, "epicuro": -306,
    "scetticismo": -320, "agostino-tempo": 398, "avicenna-uomo-volante": 1027, "rasoio-ockham": 1323,
    "confucio": -500, "buddhismo-se": -450, "taoismo": -400,
    # ondata 19
    "rousseau-educazione": 1762, "hume-passioni": 1739, "hegel-riconoscimento": 1807, "nietzsche": 1882,
    "william-james": 1890, "fenomenologia": 1913, "merleau-ponty": 1945, "giochi-linguistici": 1953,
    "de-beauvoir": 1949, "arendt-male": 1963, "industria-culturale": 1947, "mill-liberta": 1859,
    # ondata 20
    "bioetica": 1979, "etica-ricerca": 1947, "etica-animali": 1975, "etica-ambientale": 1949, "etica-cura": 1982,
    "kohlberg": 1958, "altruismo-efficace": 1972, "etica-ia": 2016, "capacita": 1979, "diritti-umani": 1948,
    "beni-comuni": 1990, "disobbedienza-civile": 1849,
    # ondata 21
    "antropologia-medica": 1980, "migrazioni": 1992, "turismo": 1976, "vita-oggetti": 1986, "laboratorio-scienza": 1979,
    "writing-culture": 1986, "eta-generazioni": 1970, "tempo-culture": 1940, "spazio-prossemica": 1966,
    "colori-lingue": 1969, "antropologia-visiva": 1922, "egualitarismo": 1993,
    # ondata 22
    "adolescenza": 1904, "invecchiamento": 1992, "autoefficacia": 1977, "flow": 1975, "abitudini": 2002,
    "autostima": 1965, "identita-narrativa": 1985, "gioco": 1938, "solitudine": 2008,
    "acquisizione-linguaggio": 1996, "psicometria": 1904, "procrastinazione": 2007,
}
