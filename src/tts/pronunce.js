// Pronunce per la lettura ad alta voce.
// Il testo mostrato non cambia: alla voce del telefono si passa una versione "scritta come si dice",
// con l'accento grave o acuto sulla sillaba da marcare. Per correggere una parola: aggiungila qui.

const NOMI = {
  // composti (prima dei nomi singoli)
  'Lévi-Strauss': 'Levì-Stros', 'Merleau-Ponty': 'Merlò-Pontì', 'Sapir-Whorf': 'Sapìr-Uorf', 'James-Lange': 'Gèims-Lànghe',
  'Dunning-Kruger': 'Dàning-Krùgher', 'Kübler-Ross': 'Kùbler-Ros', 'Kabat-Zinn': 'Kàbat-Zin', 'Müller-Lyer': 'Miùller-Lìer',
  'Jean-Paul': 'Gian-Pòl', 'Jean-Jacques': 'Gian-Giàk', 'FBI-CIA-NASA': 'effe bi i, ci i a, nasa', 'DSM-5': 'di esse emme cinque',
  'DSM-III': 'di esse emme tre', 'Writing Culture': 'Ràiting Càlcer', 'AI Act': 'ei ai ect', 'Jebel Irhoud': 'Gèbel Irùd',
  'Göbekli Tepe': 'Gobèkli Tèpe', 'de Waal': 'de Vaal', 'GiveWell': 'Ghiv Uèl', 'Csíkszentmihályi': 'Cìcsentmihai',
  // psicologia
  'Csikszentmihalyi': 'Cìcsentmihai', 'Mihály': 'Mìhai', 'Mihaly': 'Mìhai', 'Chomsky': 'Ciòmski', 'Vygotskij': 'Vigòtski', 'Watson': 'Uòtson',
  'Freud': 'Fròid', 'Kahneman': 'Kàneman', 'Tversky': 'Tvèrski', 'Ekman': 'Èkman', 'Maslow': 'Màslou', 'Wundt': 'Vunt',
  'Thorndike': 'Tòrndaik', 'Asch': 'Esh', 'Tajfel': 'Tàifel', 'Lewin': 'Lèvin', 'Baddeley': 'Bàdeli', 'Harlow': 'Hàrlou',
  'Phineas': 'Fìnias', 'Wernicke': 'Vèrnike', 'Ebbinghaus': 'Èbbinghaus', 'Rosch': 'Rosh', 'Janis': 'Gènis', 'Freeman': 'Frìman',
  'Atkinson': 'Àtkinson', 'Shiffrin': 'Shìffrin', 'Keller': 'Kèller', 'Maier': 'Màier', 'Wood': 'Uud', 'Ainsworth': 'Èinsuort',
  'Reicher': 'Ràiker', 'Greene': 'Grin', 'Spearman': 'Spìrman', 'Flynn': 'Flin', 'Shweder': 'Shuèider', 'Köhler': 'Kòler',
  'Selye': 'Sèlie', 'Schultz': 'Sciults', 'Wason': 'Uèison', 'Sunstein': 'Sànstin', 'Stanley': 'Stènli', 'Rayner': 'Rèiner',
  'Pryor': 'Pràior', 'Bowlby': 'Bòulbi', 'Carlsmith': 'Kàrlsmit', 'Ryan': 'Ràian', 'Jung': 'Iung', 'Klein': 'Klàin',
  'Segall': 'Sìgal', 'Campbell': 'Kèmbel', 'Herskovits': 'Hèrskovits', 'Premack': 'Prìmak', 'Woodruff': 'Uùdraf',
  'Leslie': 'Lèsli', 'Frith': 'Frit', 'Warneken': 'Vàrneken', 'Pettigrew': 'Pètigru', 'Friesen': 'Frìsen', 'Wertheimer': 'Vèrtaimer',
  'Darley': 'Dàrli', 'Latané': 'Latanè', 'Wilhelm': 'Vìlhelm', 'Cherry': 'Cèrri', 'Stroop': 'Strup', 'Lømo': 'Lòmo',
  'Hrdy': 'Hùrdi', 'Whiting': 'Uàiting', 'Diener': 'Dìner', 'Jones': 'Giòuns', 'Aserinsky': 'Aserìnski', 'Kleitman': 'Klàitman',
  'McCarley': 'Mac Kàrli', 'Ekirch': 'Èkirc', 'Sperry': 'Spèrri', 'Kaptchuk': 'Kàpciuk', 'Melzack': 'Mèlzak', 'Pashler': 'Pàshler',
  'Bjork': 'Biòrk', 'Karpicke': 'Karpìki', 'Duncker': 'Dùnker', 'Gick': 'Ghik', 'Holyoak': 'Hòlioc', 'Wallas': 'Uòlas',
  'Flavell': 'Flavèl', 'Kruger': 'Krùgher', 'Loewenstein': 'Lòuenstain', 'Bloom': 'Blum', 'Jankowiak': 'Iankòviak',
  'Mischel': 'Mìshel', 'Watts': 'Uots', 'Goldstein': 'Gòldstain', 'Zajonc': 'Zàions', 'Walster': 'Uòlster', 'Berkowitz': 'Bèrkovits',
  'Luhrmann': 'Lùrman', 'Rosenzweig': 'Ròsenzvaig', 'Leary': 'Lìri', 'Huizinga': 'Hòizinga', 'Kuhl': 'Kul', 'Piers': 'Pìrs',
  'Steel': 'Stil', 'Kohlberg': 'Kòlberg', 'Gilligan': 'Ghìligan', 'Bandura': 'Bandùra', 'Kidd': 'Kid', 'Seligman': 'Sèligman',
  'Lally': 'Lèlli', 'McAdams': 'Mac Èdams', 'Neff': 'Nef', 'Cacioppo': 'Caciòppo', 'Holt-Lunstad': 'Hòlt-Lùnstad', 'Saffran': 'Sàffran',
  'Aslin': 'Èslin', 'Newport': 'Niùport', 'Werker': 'Uèrker', 'Steinberg': 'Stàinberg', 'Carstensen': 'Kàrstensen', 'Rosenberg': 'Ròsenberg',
  'Pychyl': 'Pìcil', 'Sirois': 'Siruà', 'Hebb': 'Heb', 'Gazzaniga': 'Gazzanìga', 'Loftus': 'Lòftus', 'Bartlett': 'Bàrtlet',
  'Dweck': 'Duèk', 'Haidt': 'Hait', 'Thaler': 'Tèler', 'Cialdini': 'Cialdìni', 'Moscovici': 'Moscovìci', 'Batson': 'Bètson',
  'Bonanno': 'Bonànno', 'Gross': 'Gros', 'Lazarus': 'Làzarus', 'Rogers': 'Rògers', 'Beck': 'Bek', 'Ellis': 'Èllis',
  // antropologia
  'Mauss': 'Mos', 'Mead': 'Mid', 'Malinowski': 'Malinòvski', 'Geertz': 'Ghirts', 'Durkheim': 'Durkèm', 'Douglas': 'Dàglas',
  'Tylor': 'Tàilor', 'Bourdieu': 'Burdiò', 'Polanyi': 'Polàni', 'Eichmann': 'Àikman', 'Kleinman': 'Klàinman', 'Hertz': 'Èrts',
  'Barth': 'Bart', 'Goody': 'Gùdi', 'Lurija': 'Lùria', 'Arjun': 'Àrgiun', 'Appadurai': 'Appadurài', 'Kwakiutl': 'Kuakiùtl',
  'Yanomami': 'Ianomàmi', 'Boyer': 'Buaiè', 'Blacking': 'Blèking', 'Sayad': 'Saiàd', 'Flaherty': 'Flàerti', 'Rouch': 'Rush',
  'Tuskegee': 'Taskìghi', 'Kroeber': 'Kròuber', 'Kluckhohn': 'Klàkhon', 'Malotki': 'Malòtki', 'Marshall': 'Màrshal',
  'Jared': 'Gèred', 'Parry': 'Pàrri', 'Wengrow': 'Uèngrou', 'Mircea': 'Mìrcea', 'Boellstorff': 'Bòlstorf', 'Lutz': 'Luts',
  'Tangney': 'Tèngni', 'Lewontin': 'Leuòntin', 'Pathan': 'Patàn', 'Hobsbawm': 'Hòbsbom', 'Murdock': 'Mèrdok', 'Nyinba': 'Nìnba',
  'Kayapó': 'Kaiapò', 'Ötzi': 'Òzzi', 'Humphrey': 'Hàmfri', 'Keeley': 'Kìli', 'Söderberg': 'Sòderberg', 'Braithwaite': 'Brèituait',
  'Lesotho': 'Lesùtu', 'Dasein': 'Dàsain', 'Hallowell': 'Hàlouel', 'Whanganui': 'Fanganùi', 'Gluckman': 'Glàkman', 'Goodall': 'Gùdol',
  'Greybeard': 'Grèibird', 'Leakey': 'Lìki', 'Whiten': 'Uàiten', 'Crutzen': 'Krùtzen', 'Glick': 'Glik', 'Basch': 'Besh',
  'MacCannell': 'Mac Kènel', 'Urry': 'Ùrri', 'Kopytoff': 'Kòpitof', 'Sokal': 'Sòukal', 'Latour': 'Latùr', 'Woolgar': 'Uùlgar',
  'Descola': 'Descolà', 'Tsing': 'Tsing', 'Graeber': 'Grèiber', 'Ferguson': 'Fèrgusen', 'Simmel': 'Sìmmel', 'Girard': 'Giràr',
  'Benedict': 'Bènedikt', 'Boas': 'Bòas', 'Turner': 'Tèrner', 'Gennep': 'Ghènnep', 'Frazer': 'Frèizer', 'Evans-Pritchard': 'Èvans-Prìciard',
  'Ostrom': 'Òstrom', 'Hardin': 'Hàrdin', 'Boehm': 'Bòum', 'Dumont': 'Dumòn', 'Fadiman': 'Fàdiman', 'Farmer': 'Fàrmer',
  'Graburn': 'Grèibern', 'Clifford': 'Klìfford', 'Marcus': 'Màrcus', 'Miller': 'Mìller', 'Anderson': 'Ànderson', 'Sahlins': 'Sàlins',
  'Dunbar': 'Danbàr', 'Tomasello': 'Tomasèllo', 'Bateson': 'Bèitson', 'Harris': 'Hèrris', 'Scott': 'Scot', 'Fry': 'Frai',
  'Hmong': 'Mong', '!Kung': 'Kung', 'Nuer': 'Nùer', 'Achuar': 'Aciuàr', 'Inuit': 'Ìnuit', 'Trobriand': 'Tròbriand',
  // filosofia
  'Rousseau': 'Russò', 'Locke': 'Lok', 'Searle': 'Serl', 'Foucault': 'Fucò', 'Wittgenstein': 'Vìtghenstain', 'Kuhn': 'Kun',
  'Rawls': 'Rols', 'Beauvoir': 'Bovuàr', 'Bentham': 'Bèntam', 'Nietzsche': 'Nìcce', 'Ryle': 'Ràil', 'Saussure': 'Sossùr',
  'Heidegger': 'Àidegher', 'Ockham': 'Òkkam', 'Nussbaum': 'Nùsbaum', 'Hume': 'Hiùm', 'Hobbes': 'Òbbs', 'Hegel': 'Èghel',
  'Husserl': 'Ùsserl', 'Sartre': 'Sàrtr', 'Descartes': 'Dekàrt', 'Kierkegaard': 'Kìrkegor', 'Leibniz': 'Làibniz', 'Russell': 'Ràssel',
  'MacIntyre': 'Màkintair', 'Bally': 'Bàlli', 'Sechehaye': 'Sesciè', 'Jackson': 'Gèkson', 'Foot': 'Fut', 'Jarvis': 'Giàrvis',
  'Einstein': 'Àinstain', 'Nozick': 'Nòzik', 'Harsanyi': 'Hàrsani', 'Oppenheimer': 'Oppenàimer', 'Frankl': 'Frànkl', 'Boole': 'Bul',
  'Daodejing': 'Daodegìng', 'Zhuangzi': 'Giuàng-zi', 'Laozi': 'Làozi', 'Wollstonecraft': 'Uòlstonkraft', 'Honneth': 'Hònet',
  'Friedrich': 'Frìdrih', 'Woolf': 'Uulf', 'Joyce': 'Giòis', 'Stein': 'Stàin', 'Maurice': 'Morìs', 'Stangneth': 'Stàngnet',
  'Horkheimer': 'Hòrkaimer', 'Adorno': 'Adòrno', 'Hollywood': 'Hòlliud', 'Beauchamp': 'Bìcem', 'Childress': 'Cìldres',
  'Thoreau': 'Torò', 'Luther': 'Lùter', 'Birmingham': 'Bèrmingam', 'Montgomery': 'Montgòmeri', 'Singer': 'Sìnger',
  'Regan': 'Rìgan', 'Leopold': 'Lìopold', 'Jonas': 'Iònas', 'Noddings': 'Nòddings', 'Tronto': 'Trònto', 'Sen': 'Sen',
  'Arendt': 'Àrendt', 'Mill': 'Mil', 'Popper': 'Pòpper', 'Spinoza': 'Spinòza', 'Avicenna': 'Avicènna', 'Epitteto': 'Epittèto',
  'Thompson': 'Tòmson', 'Stuart': 'Stiùart', 'Hall': 'Hol', 'Haq': 'Hak', 'Malik': 'Màlik', 'Chang': 'Ciang', 'Merleau': 'Merlò',
  'Theaetetus': 'Teetèto', 'Protagora': 'Protàgora', 'Pirrone': 'Pirròne', 'Carneade': 'Carnèade', 'Arcesilao': 'Arcesilào',
  // nomi propri comuni in inglese o francese
  'John': 'Gion', 'James': 'Gèims', 'William': 'Uìliam', 'Williams': 'Uìliams', 'Paul': 'Pol', 'Edward': 'Èduard', 'Mary': 'Mèri',
  'Sally': 'Sèlli', 'Walter': 'Uòlter', 'Henry': 'Hènri', 'Gregory': 'Grègori', 'Eleanor': 'Èlinor', 'Claude': 'Clod', 'Arthur': 'Àrtur',
  'Jonathan': 'Giònatan', 'Elizabeth': 'Elìsabet', 'Ruth': 'Rut', 'Lawrence': 'Lòrens', 'Louis': 'Luì', 'Howard': 'Hàuard',
  'Nathaniel': 'Natàniel', 'Joy': 'Giòi', 'Judy': 'Giùdi', 'Jon': 'Gion', 'Barry': 'Bèrri', 'Wendy': 'Uèndi', 'Lucy': 'Lùsi',
  'Lewis': 'Lùis', 'Jack': 'Gek', 'Catherine': 'Kètrin', 'Levy': 'Lìvi', 'Jane': 'Gein', 'Andrew': 'Èndru', 'Berry': 'Bèrri',
  'Dean': 'Din', 'Judith': 'Giùdit', 'Joshua': 'Giòshua', 'Jean': 'Gian', 'Martha': 'Màrta', 'Jake': 'Gheik', 'Amy': 'Èimi',
  'Jerome': 'Geròm', 'Johan': 'Iòhan', 'Kristin': 'Krìstin', 'Derek': 'Dèrek', 'Harvey': 'Hàrvi', 'Lee': 'Li',
  'Richard': 'Rìciard', 'Michael': 'Màikol', 'Robert': 'Ròbert', 'George': 'Giorg', 'Charles': 'Ciàrls', 'Margaret': 'Màrgaret',
  'Edith': 'Ìdit', 'Ludwig': 'Lùdvig', 'Erik': 'Èrik', 'Karen': 'Kàren', 'Cindy': 'Sìndi', 'Heidi': 'Hàidi', 'Tanya': 'Tània',
  'Laura': 'Làura', 'Saul': 'Sol', 'Kitty': 'Kìtti', 'Stephen': 'Stìven', 'Eugene': 'Iugìn', 'Steve': 'Stiv', 'Bruno': 'Brùno',
  // luoghi e parole straniere
  'York': 'Iork', 'New York': 'Niù Iork', 'Kenya': 'Kènia', 'Kalahari': 'Kalahàri', 'Neanderthal': 'Neandertal', 'Mexico': 'Mèssico',
  'Taiwan': 'Taiuàn', 'Sioux': 'Sìu', 'Yurok': 'Iùrok', 'Saudade': 'Saudàdi', 'Asylums': 'Asàilums', 'Leadership': 'lìdership',
  'Insight': 'ìnsait', 'Software': 'sòftuer', 'Wikipedia': 'Uikipèdia', 'Second Life': 'Sèkond Làif', 'Matrix': 'Mèitriks',
  'Stanford': 'Stènford', 'Harvard': 'Hàrvard', 'Cambridge': 'Kèimbrig', 'Chicago': 'Shicàgo',
  // sigle
  'DSM': 'di esse emme', 'QI': 'qu i', 'PTSD': 'pi ti esse di', 'ADHD': 'a di acca di', 'DNA': 'di enne a', 'IA': 'intelligenza artificiale',
  'RLHF': 'erre elle acca effe', 'RLAIF': 'erre elle a i effe', 'TV': 'tivù', 'IAT': 'i a ti', 'ICD': 'i ci di', 'TCC': 'ti ci ci',
  'ABC': 'a bi ci', 'BBC': 'bi bi ci', 'XOR': 'ics or', 'EMDR': 'e emme di erre', 'SSRI': 'esse esse erre i', 'MBCT': 'emme bi ci ti',
  'FTX': 'effe ti ics', 'WEIRD': 'uìrd', 'REM': 'rem', 'ROSSO': 'rosso', 'GABA': 'gàba', 'FOXP2': 'fox pi due', 'OCEAN': 'òushen',
  'AAA': 'tripla a', 'ONU': 'ònu', 'OMS': 'o emme esse', 'UE': 'unione europea', 'USA': 'stati uniti', 'MBTI': 'emme bi ti i',
  'CAPTCHA': 'càpcia', 'AI': 'ei ai', 'PERMA': 'pèrma'
}

const ROMANI = { I: 1, V: 5, X: 10, L: 50 }
const romano = (s) => { let n = 0; for (let i = 0; i < s.length; i++) { const a = ROMANI[s[i]], b = ROMANI[s[i + 1]] || 0; n += a < b ? -a : a } return n }
const ORD = ['', 'primo', 'secondo', 'terzo', 'quarto', 'quinto', 'sesto', 'settimo', 'ottavo', 'nono', 'decimo', 'undicesimo', 'dodicesimo',
  'tredicesimo', 'quattordicesimo', 'quindicesimo', 'sedicesimo', 'diciassettesimo', 'diciottesimo', 'diciannovesimo', 'ventesimo', 'ventunesimo']
const ordinale = (r) => ORD[romano(r)] || r
const DECENNI = { 1: 'dieci', 2: 'venti', 3: 'trenta', 4: 'quaranta', 5: 'cinquanta', 6: 'sessanta', 7: 'settanta', 8: 'ottanta', 9: 'novanta' }

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const chiavi = Object.keys(NOMI).sort((a, b) => b.length - a.length)
const RE_NOMI = new RegExp('(?<![\\p{L}\\d])(' + chiavi.map(esc).join('|') + ')(?![\\p{L}\\d])', 'gu')

export function perVoce (t) {
  return t
    .replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g, (m, id, lab) => lab || id)
    .replace(/\ba\.\s?C\./g, 'avanti Cristo').replace(/\bd\.\s?C\./g, 'dopo Cristo')
    .replace(/\becc\./g, 'eccetera').replace(/\bes\.\s/g, 'esempio ').replace(/\bca\.\s/g, 'circa ')
    .replace(/\b([IVXL]+)(\s*[–-]\s*|\s+e\s+)([IVXL]+)\s+(secolo|secoli)/g, (m, a, s, b, w) => `${ordinale(a)} e ${ordinale(b)} ${w}`)
    .replace(/\b([IVXL]+)\s+(secolo|secoli|libro|millennio)/g, (m, a, w) => `${ordinale(a)} ${w}`)
    .replace(/\b(libro|capitolo)\s+([IVXL]+)\b/g, (m, w, a) => `${w} ${ordinale(a)}`)
    .replace(/\banni\s+['’](\d)0\b/g, (m, d) => 'anni ' + DECENNI[d])
    .replace(/\b'(\d)0\b/g, (m, d) => DECENNI[d])
    .replace(/(\d) (\d{3})\b/g, '$1$2')
    .replace(/(\d)\s*[–-]\s*(\d)/g, '$1 a $2')
    .replace(/(\d)\s*cm\b/g, '$1 centimetri').replace(/(\d)\s*km\b/g, '$1 chilometri').replace(/(\d)\s*kg\b/g, '$1 chili').replace(/(\d)\s*m\b/g, '$1 metri')
    .replace(/(\d)\s*€/g, '$1 euro').replace(/\s*→\s*/g, ', poi, ').replace(/\s×\s/g, ' per ').replace(/\s\+\s/g, ' più ').replace(/\s=\s/g, ' uguale ')
    .replace(/[«»"“”]/g, '').replace(/\s·\s/g, ', ').replace(/\s\/\s/g, ' o ')
    .replace(RE_NOMI, (m) => NOMI[m])
}

export const NUMERO_PRONUNCE = Object.keys(NOMI).length
