# Indice di Nosce: discipline (aree), scuole e filoni (sottocategorie) e idee cardine (i "principi" della mappa).
# Le idee cardine collegano schede di discipline diverse: sono i centri dei gruppi sulla mappa.
areas = [
    {"id": "psicologia", "name": "Psicologia", "color": "#B0412E", "pack": "psicologia"},
    {"id": "antropologia", "name": "Antropologia", "color": "#4F7F5A", "pack": "antropologia"},
    {"id": "filosofia", "name": "Filosofia", "color": "#4A64A0", "pack": "filosofia"},
]
subs = {
    "comportamentismo-classico": ("psicologia", "Comportamentismo classico"),
    "analisi-comportamento": ("psicologia", "Analisi del comportamento (Skinner)"),
    "oltre-comportamentismo": ("psicologia", "Oltre il comportamentismo"),
    "eredita": ("psicologia", "Eredità e applicazioni"),
    "antropologia-sociale": ("antropologia", "Antropologia economica e sociale"),
    "antropologia-rito": ("antropologia", "Antropologia del rito"),
    "teoria-metodo": ("antropologia", "Teoria e metodo"),
    "filosofia-antica": ("filosofia", "Filosofia antica"),
    "conoscenza": ("filosofia", "Teoria della conoscenza"),
    "filosofia-mente": ("filosofia", "Filosofia della mente"),
}
principles = [
    {"id": "osservabile", "name": "Ciò che si osserva",
     "text": "Una scienza della mente può partire solo da ciò che chiunque può vedere e misurare: stimoli, azioni, conseguenze. È il punto di partenza del comportamentismo e la base di molte discussioni filosofiche su che cosa sia la mente."},
    {"id": "associazione", "name": "Associazione",
     "text": "Cose che si presentano insieme finiscono per richiamarsi a vicenda. Dai filosofi empiristi (Locke, Hume) al condizionamento di Pavlov, è una delle idee più antiche su come impariamo."},
    {"id": "conseguenze", "name": "Conseguenze",
     "text": "Un'azione seguita da qualcosa di gradito tende a ripetersi, una seguita da qualcosa di sgradito tende a sparire. Da Thorndike a Skinner, fino agli algoritmi che imparano per tentativi."},
    {"id": "linguaggio", "name": "Linguaggio e pensiero",
     "text": "Che cosa facciamo quando parliamo, e quando pensiamo in silenzio? Per alcuni il linguaggio è un comportamento come gli altri, per altri richiede strutture mentali e significati che il comportamento da solo non spiega."},
    {"id": "mente-informazione", "name": "Mente come elaborazione",
     "text": "Tra stimolo e risposta c'è un lavoro interno: attenzione, memoria, aspettative, regole. È l'idea della psicologia cognitiva, ed è anche il cuore del dibattito sulle macchine che pensano."},
    {"id": "reciprocita", "name": "Reciprocità",
     "text": "Dare, ricevere e ricambiare: gli scambi creano legami e obblighi tra persone e gruppi. Per l'antropologia è una delle forze che tengono insieme le società."},
    {"id": "soglia", "name": "Soglie e passaggi",
     "text": "Le società segnano i cambiamenti di condizione (nascita, età adulta, matrimonio, morte) con riti che separano, sospendono e poi reintegrano la persona."},
    {"id": "contesto-culturale", "name": "Il contesto culturale",
     "text": "Un'usanza, un gesto o un valore si capiscono davvero solo all'interno della cultura che li ha prodotti, non giudicandoli con il metro della propria."},
    {"id": "apparenza-realta", "name": "Apparenza e realtà",
     "text": "Ciò che percepiamo potrebbe essere solo un'ombra di come stanno le cose. Una delle domande più antiche della filosofia."},
    {"id": "esperienza", "name": "Esperienza",
     "text": "Empirismo: tutto ciò che sappiamo viene, alla fine, da ciò che abbiamo sentito e vissuto. Si contrappone all'idea di conoscenze o capacità innate."},
]
