# Filiera dei dati di Humanitas: raccoglie le schede di tutti i pacchetti, le controlla e scrive i file
# che l'app legge (public/data/index.json e un file per pacchetto).
#   python3 tools/build_data.py
#
# Filiera completa per aggiungere schede:
#   1. scrivi le schede in tools/content/<pacchetto>.py (testi dalla voce di Wikipedia indicata in "source")
#   2. python3 tools/commons.py              -> autore e licenza delle immagini, da Commons
#   3. python3 tools/build_data.py           -> controlli automatici e file per l'app
#   4. python3 tools/contact_sheet.py <pack> -> provino delle foto da controllare a occhio
import importlib, json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'content'))
import lib

PACKS = [  # ordine dei pacchetti: id, nome mostrato
    ("psicologia", "Psicologia"),
    ("antropologia", "Antropologia"),
    ("filosofia", "Filosofia"),
]
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'data')


def load_content():
    if lib.CARDS:
        return
    for pid, _ in PACKS:
        lib.set_pack(pid)
        importlib.import_module(pid)


def check(indice):
    errors = []
    ids = [c["id"] for c in lib.CARDS]
    dup = {i for i in ids if ids.count(i) > 1}
    if dup:
        errors.append(f"id ripetuti: {dup}")
    pids = {p["id"] for p in indice.principles}
    areas = {a["id"] for a in indice.areas}
    used_principles = set()
    for c in lib.CARDS:
        where = f'[{c["id"]}]'
        for f in ("name", "hook", "short", "steps", "source", "quiz", "area", "sub", "principles"):
            if not c.get(f):
                errors.append(f"{where} campo mancante: {f}")
        if c.get("area") not in areas:
            errors.append(f"{where} area sconosciuta: {c.get('area')}")
        if c.get("sub") not in indice.subs:
            errors.append(f"{where} sottocategoria sconosciuta: {c.get('sub')}")
        for p in c.get("principles", []):
            if p not in pids:
                errors.append(f"{where} principio sconosciuto: {p}")
            used_principles.add(p)
        for r in c.get("related", []):
            if r not in ids:
                errors.append(f"{where} collegamento a scheda inesistente: {r}")
            if r == c["id"]:
                errors.append(f"{where} collegata a se stessa")
        for q in c.get("quiz", []):
            if not (0 <= q["correct"] < len(q["options"])):
                errors.append(f"{where} risposta corretta fuori elenco: {q['q'][:40]}")
            if len(set(q["options"])) != len(q["options"]):
                errors.append(f"{where} risposte ripetute: {q['q'][:40]}")
            if not q.get("expl"):
                errors.append(f"{where} domanda senza spiegazione: {q['q'][:40]}")
        if not str(c.get("source", {}).get("url", "")).startswith("https://"):
            errors.append(f"{where} fonte senza link")
        if c.get("diagram") and c["diagram"] not in DIAGRAMS:
            errors.append(f"{where} schema inesistente nel registro dell'app: {c['diagram']}")
        if not c.get("diagram"):
            NO_DIAGRAM.append(c["id"])
    clash = pids & set(ids)
    if clash:
        errors.append(f"stesso id usato da una scheda e da un principio (la mappa li confonderebbe): {clash}")
    for f in lib.FILES:
        if f not in lib.CACHE:
            errors.append(f"immagine non verificata su Commons: {f} (esegui tools/commons.py)")
    unused = pids - used_principles
    return errors, unused


# schemi disponibili nell'app: letti dal registro src/diagrams/registry.jsx
import re as _re
_reg = open(os.path.join(os.path.dirname(__file__), '..', 'src', 'diagrams', 'registry.jsx')).read()
_reg = _reg[_reg.index('export const VIS'):]
DIAGRAMS = set(_re.findall(r"^\s+'?([a-z0-9-]+)'?:\s*(?:anim|vis|\{)", _reg, _re.M))
NO_DIAGRAM = []

# ---------------- percorso, lessico e collegamenti nel testo ----------------
import re
LINK_RE = re.compile(r"\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]")


def build_roadmap(percorso, ids):
    """Moduli con lezioni: le schede scritte diventano {id}, quelle da scrivere {id,title,line,wave}."""
    errors, mods, planned, placed = [], [], {}, []
    for m in percorso.modules:
        lessons = []
        for l in m["lessons"]:
            if isinstance(l, str):
                if l not in ids:
                    errors.append(f"[percorso {m['id']}] scheda inesistente: {l}")
                lessons.append({"id": l})
                placed.append(l)
            else:
                lid, title, line, wave = l
                if lid in ids:   # scritta nel frattempo: diventa una lezione normale
                    lessons.append({"id": lid}); placed.append(lid)
                else:
                    lessons.append({"id": lid, "title": title, "line": line, "wave": wave, "planned": True})
                    planned[lid] = {"title": title, "line": line, "wave": wave, "module": m["id"]}
                    placed.append(lid)
        mods.append({**{k: m[k] for k in ("id", "title", "question", "intro")}, "threads": m.get("threads", []), "lessons": lessons})
    dup = {x for x in placed if placed.count(x) > 1}
    if dup:
        errors.append(f"lezioni ripetute nel percorso: {dup}")
    missing = [i for i in ids if i not in placed]
    return mods, planned, errors, missing


def autolink(cards, targets, links):
    """Collega la prima occorrenza di ogni parola chiave in ogni scheda (non a se stessa)."""
    pats = sorted(links, key=lambda x: -len(x[0]))
    for c in cards:
        used = {c["id"]}

        def link_text(t):
            if not t:
                return t
            for phrase, tid in pats:
                if tid in used or tid not in targets:
                    continue
                flags = 0 if phrase[0].isupper() else re.I
                # niente collegamenti dentro altri collegamenti già messi
                rx = re.compile(r"(?<![\w\[|])(" + re.escape(phrase) + r")(?![\w\]])", flags)
                parts = LINK_RE.split(t)
                # LINK_RE.split restituisce [testo, id, label, testo, id, label, ...]
                out, done = [], False
                for k in range(0, len(parts), 3):
                    seg = parts[k]
                    if not done:
                        m = rx.search(seg)
                        if m:
                            seg = seg[:m.start()] + f"[[{tid}|{m.group(1)}]]" + seg[m.end():]
                            done = True
                    out.append(seg)
                    if k + 1 < len(parts):
                        out.append(f"[[{parts[k+1]}|{parts[k+2]}]]" if parts[k + 2] else f"[[{parts[k+1]}]]")
                if done:
                    used.add(tid)
                    t = "".join(out)
            return t
        c["short"] = link_text(c["short"])
        c["steps"] = [link_text(s) for s in c["steps"]]
        c["variants"] = [{**v, "text": link_text(v["text"])} for v in c["variants"]]
        c["note"] = link_text(c.get("note"))
        c["terms"] = []
        for f in [c["short"], *c["steps"], *[v["text"] for v in c["variants"]], c["note"] or ""]:
            for tid, _ in LINK_RE.findall(f):
                if tid not in c["terms"]:
                    c["terms"].append(tid)


def roadmap_md(mods):
    L = ["# Mappa degli argomenti di Humanitas", "",
         "Generata da `tools/build_data.py` a partire da `tools/content/percorso.py`. ✅ = scheda scritta · numero = ondata in cui verrà scritta (prima le più importanti).", ""]
    tot = done = 0
    for n, m in enumerate(mods, 1):
        L += [f"## {n}. {m['title']}", f"*{m['question']}*", ""]
        for l in m["lessons"]:
            tot += 1
            if l.get("planned"):
                L.append(f"- ⏳ ondata {l['wave']} · **{l['title']}** — {l['line']}")
            else:
                done += 1
                c = BYID[l["id"]]
                L.append(f"- ✅ **{c['name']}** — {re.sub(LINK_RE, lambda x: x.group(2) or x.group(1), c['hook'])}")
        L.append("")
    L.insert(4, f"**{done} schede scritte su {tot}.**\n")
    return "\n".join(L)


BYID = {}

if __name__ == "__main__":
    import indice, percorso, lessico
    load_content()
    errors, unused = check(indice)
    ids = [c["id"] for c in lib.CARDS]
    BYID.update({c["id"]: c for c in lib.CARDS})
    mods, planned, e2, missing = build_roadmap(percorso, ids)
    errors += e2
    pids = {p["id"] for p in indice.principles}
    gl = {k: {"name": v[0], "text": v[1]} for k, v in lessico.glossary.items()}
    clash = (set(gl) & (set(ids) | pids | set(planned)))
    if clash:
        errors.append(f"voci del lessico con lo stesso id di schede o argomenti: {clash}")
    targets = set(ids) | set(planned) | set(gl)
    for phrase, tid in lessico.LINKS:
        if tid not in targets:
            errors.append(f"[lessico] collegamento verso destinazione inesistente: {phrase} → {tid}")
    for c in lib.CARDS:   # collegamenti scritti a mano nel testo
        for f in [c["short"], *c["steps"], *[v["text"] for v in c["variants"]], c.get("note") or ""]:
            for tid, _ in LINK_RE.findall(f):
                if tid not in targets:
                    errors.append(f"[{c['id']}] collegamento a voce inesistente: {tid}")
    for m in mods:
        for t in m['threads']:
            if t not in pids:
                errors.append(f"[percorso {m['id']}] filo conduttore inesistente: {t}")
    if errors:
        print("ERRORI:", *errors, sep="\n  ")
        sys.exit(1)
    import anni
    for c in lib.CARDS:
        c['year'] = anni.YEARS.get(c['id'])
        if c['year'] is None:
            print(f"Nota: scheda senza anno (non compare nelle Correnti 3D): {c['id']}")
    autolink(lib.CARDS, targets, lessico.LINKS)
    # Mescola le risposte dei quiz in modo stabile (stesso ordine a ogni build),
    # così la risposta giusta non è sempre nella stessa posizione.
    import hashlib, random
    for c in lib.CARDS:
        for qi, q in enumerate(c.get("quiz", [])):
            rnd = random.Random(int(hashlib.sha1(f"{c['id']}:{qi}".encode()).hexdigest()[:8], 16))
            order = list(range(len(q["options"])))
            rnd.shuffle(order)
            right = q["options"][q["correct"]]
            q["options"] = [q["options"][k] for k in order]
            q["correct"] = q["options"].index(right)
    os.makedirs(OUT, exist_ok=True)
    packs = []
    for pid, name in PACKS:
        cards = [c for c in lib.CARDS if c["pack"] == pid]
        json.dump({"pack": pid, "cards": cards}, open(os.path.join(OUT, f"{pid}.json"), "w"), ensure_ascii=False, separators=(",", ":"))
        packs.append({"id": pid, "name": name, "file": f"{pid}.json", "count": len(cards)})
        print(f"{pid}: {len(cards)} schede, {os.path.getsize(os.path.join(OUT, pid + '.json'))} byte")
    index = {"version": 3, "areas": indice.areas,
             "subs": [{"id": k, "area": v[0], "name": v[1]} for k, v in indice.subs.items()],
             "principles": indice.principles, "packs": packs,
             "modules": mods, "planned": planned, "glossary": gl}
    json.dump(index, open(os.path.join(OUT, "index.json"), "w"), ensure_ascii=False, separators=(",", ":"))
    open(os.path.join(os.path.dirname(__file__), '..', 'docs', 'mappa-argomenti.md'), 'w').write(roadmap_md(mods))
    links = sum(len(c["terms"]) for c in lib.CARDS)
    print(f"Percorso: {len(mods)} moduli, {len(ids)} schede scritte, {len(planned)} argomenti da scrivere. Collegamenti nel testo: {links}.")
    if missing:
        print("Nota: schede non inserite nel percorso:", ", ".join(missing))
    if NO_DIAGRAM:
        print("Nota: schede ancora senza schema:", ", ".join(NO_DIAGRAM))
    if unused:
        print("Nota: fili conduttori senza schede (non compaiono in mappa):", ", ".join(sorted(unused)))
    print("Tutto a posto.")
