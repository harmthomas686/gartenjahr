#!/usr/bin/env python3
"""Gartenwetter: Empfehlungen für Pflanzenschutz, Schnitt, Frost und Gießen
für den Obstgarten in Pönning (3141 Kapelln), aus Daten von GeoSphere Austria.

Datenquellen (frei, ohne Anmeldung):
  - Vorhersage: nwp-v2-1h-1km (AROME, ca. 60 Stunden, stündlich, 1 km)
  - Rückblick:  inca-v1-1h-1km (gemessene/analysierte Werte, letzte 7 Tage)

Aufruf:
  python3 gartenwetter.py              # Bericht für heute
  python3 gartenwetter.py --tag 2027-03-20   # Saison simulieren (Regeln eines anderen Tages, aktuelles Wetter)
  python3 gartenwetter.py --json       # zusätzlich maschinenlesbar
Nur Python-Standardbibliothek.
"""
import argparse, json, math, os, re, sys, urllib.request, urllib.parse
from datetime import datetime, date, timedelta, timezone
from zoneinfo import ZoneInfo

ORT = "Pönning (Kapelln)"
LAT, LON = 48.258, 15.764
TZ = ZoneInfo("Europe/Vienna")
API = "https://dataset.api.hub.geosphere.at/v1/timeseries"

# Saisonfenster (Monat, Tag) – für das Alpenvorland bei Kapelln, ca. 1–2 Wochen
# später als im Weinviertel. Bei Bedarf anpassen, wenn der Garten früher/später dran ist.
SAISON = {
    "kraeusel_fruehjahr": ((2, 15), (4, 15)),   # Knospenschwellen bis Austrieb Pfirsich
    "kraeusel_herbst":    ((10, 20), (11, 30)), # Blattfall Pfirsich
    "oel_austrieb":       ((3, 10), (4, 25)),   # Mausohrstadium Apfel, Birne, Zwetschke, Holler
    "neem":               ((4, 1), (5, 15)),    # Apfel: erste Läuse bis Ende der Blüte
    "winterschnitt":      ((1, 15), (3, 31)),   # Apfel, Birne, Beeren, Holler
    "pflanzschnitt":      ((3, 1), (4, 10)),    # Bäume von 2026
    "pfirsichschnitt":    ((3, 25), (4, 30)),   # zur Blüte
    "steinobst_sommer":   ((7, 1), (8, 31)),    # Kirsche, Marille nach der Ernte
    "bluete_frost":       ((3, 10), (5, 15)),   # Marille, Pfirsich, Kirsche, Birne
    "monilia":            ((3, 20), (5, 10)),   # Blüte Steinobst
    "giessen":            ((4, 1), (10, 15)),
    "winter":             ((11, 15), (3, 15)),  # über Jahreswechsel
    "spritzen_allg":      ((3, 1), (9, 30)),
}

def in_saison(tag: date, name: str) -> bool:
    (m1, d1), (m2, d2) = SAISON[name]
    a, b, x = (m1, d1), (m2, d2), (tag.month, tag.day)
    return a <= x <= b if a <= b else (x >= a or x <= b)


def hole(url: str, versuche: int = 3) -> dict:
    # GeoSphere antwortet manchmal erst nach bis zu einer Minute: großzügig warten, 3 Versuche.
    req = urllib.request.Request(url, headers={"User-Agent": "gartenwetter/1.0"})
    for n in range(versuche):
        try:
            with urllib.request.urlopen(req, timeout=150) as r:
                return json.load(r)
        except (TimeoutError, OSError):
            if n == versuche - 1:
                raise


def vorhersage():
    q = urllib.parse.urlencode({"parameters": "2t,tp,10u,10v,10fg,2r,sf,tcc", "lat_lon": f"{LAT},{LON}"})
    d = hole(f"{API}/forecast/nwp-v2-1h-1km?{q}")
    p = d["features"][0]["properties"]["parameters"]
    rows = []
    for i, ts in enumerate(d["timestamps"]):
        t = datetime.fromisoformat(ts).astimezone(TZ)
        g = lambda k: p[k]["data"][i]
        u, v = g("10u"), g("10v")
        rows.append(dict(zeit=t, temp=g("2t"), regen=g("tp") or 0.0, wind=math.hypot(u or 0, v or 0),
                         boe=g("10fg") or 0.0, feuchte=g("2r"), schnee=g("sf") or 0.0, wolken=g("tcc")))
    return d.get("reference_time"), rows


def rueckblick(tage=30):
    ende = datetime.now(timezone.utc).replace(minute=0, second=0, microsecond=0)
    start = ende - timedelta(days=tage)
    q = urllib.parse.urlencode({"parameters": "RR,T2M", "lat_lon": f"{LAT},{LON}",
                                "start": start.strftime("%Y-%m-%dT%H:%M"), "end": ende.strftime("%Y-%m-%dT%H:%M")})
    d = hole(f"{API}/historical/inca-v1-1h-1km?{q}")
    p = d["features"][0]["properties"]["parameters"]
    rr = [x or 0.0 for x in p["RR"]["data"]]
    tt = [x for x in p["T2M"]["data"] if x is not None]
    # Tageswerte (Ortszeit) für die Wasserbilanz beim Gießen; der erste, unvollständige Tag fällt weg.
    je_tag = {}
    for ts, r, t in zip(d["timestamps"], rr, p["T2M"]["data"]):
        je_tag.setdefault(datetime.fromisoformat(ts).astimezone(TZ).date().isoformat(), []).append((r, t))
    tageswerte = []
    for tg, w in list(je_tag.items())[1:]:
        temp = [t for _, t in w if t is not None]
        if temp:
            tageswerte.append(dict(d=tg, r=round(sum(r for r, _ in w), 1), n=min(temp), x=max(temp)))
    rr, tt = rr[-168:], [x for x in p["T2M"]["data"][-168:] if x is not None]
    return dict(regen_7t=round(sum(rr), 1), tmin_7t=min(tt) if tt else None, tmax_7t=max(tt) if tt else None,
                tage=tageswerte)


# ---- Gießen: Wasserbilanz. Gleiche Rechnung wie in index.html, Regeln stehen in daten.js.
def daten(name):
    with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "daten.js"), encoding="utf-8") as f:
        return json.loads(re.search(r"^var " + name + r"=(\[.*?\n?\]);$", f.read(), re.S | re.M).group(1))


def verdunstung(tag: str, tmin: float, tmax: float) -> float:
    """Referenzverdunstung in mm pro Tag nach Hargreaves, aus Temperatur und Sonnenstand."""
    j = date.fromisoformat(tag).timetuple().tm_yday
    b = math.radians(LAT)
    dekl = 0.409 * math.sin(2 * math.pi * j / 365 - 1.39)
    ws = math.acos(-math.tan(b) * math.tan(dekl))
    ra = 37.586 * (1 + 0.033 * math.cos(2 * math.pi * j / 365)) * (
        ws * math.sin(b) * math.sin(dekl) + math.cos(b) * math.cos(dekl) * math.sin(ws))
    return max(0.0, 0.0023 * 0.408 * ra * ((tmin + tmax) / 2 + 17.8) * math.sqrt(max(0.0, tmax - tmin)))


def defizit(tageswerte, kc, heute: str, schwelle):
    # Mehr als das 1,5-Fache der Schwelle kann der Wurzelraum nicht austrocknen. So zählt ein kräftiger Regen voll.
    d = 0.0
    for t in tageswerte:
        regen = t["r"] if t["r"] >= 2 else 0.0  # Regen unter 2 mm erreicht die Wurzeln kaum
        d = min(1.5 * schwelle, d + (kc * verdunstung(t["d"], t["n"], t["x"]) if t["d"] < heute else 0.0))
        d = max(0.0, d - regen)
    return d


def giessen(rows, hist, heute: date):
    """Liefert (gruppe, pflanzen, zustand) mit zustand "tun", "warten" oder "ok"."""
    kommt = sum(r["regen"] for r in rows)
    out = []
    for g in daten("GIESSEN"):
        if "alter" in g:
            a, b = g["alter"]
            namen = [f"{t[0]} {t[1]}" for t in daten("TREES") if a <= heute.year - t[2] <= b]
            if not namen:
                continue
        else:
            namen = [g["pflanzen"]]
        d = defizit(hist["tage"], g["kc"], datetime.now(TZ).date().isoformat(), g["schwelle"])
        z = "ok" if d < g["schwelle"] else "warten" if d - kommt < g["schwelle"] * 0.6 else "tun"
        out.append((g, namen, z))
    return out


def fmt_h(t):
    return t.strftime("%H")


def wochentag(t):
    return ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"][t.weekday()] + " " + t.strftime("%d.%m")


def fenster(rows, ok, min_len=2):
    """Zusammenhängende Stundenblöcke, in denen ok(i) gilt (nur 7–19 Uhr)."""
    out, cur = [], []
    for i, r in enumerate(rows):
        if 7 <= r["zeit"].hour <= 19 and ok(i):
            if cur and (r["zeit"] - rows[cur[-1]]["zeit"]) > timedelta(hours=1):
                out.append(cur); cur = []
            cur.append(i)
        elif cur:
            out.append(cur); cur = []
    if cur:
        out.append(cur)
    return [c for c in out if len(c) >= min_len]


def regen_danach(rows, i, stunden):
    return sum(r["regen"] for r in rows[i:i + stunden])


def text_fenster(rows, blocks, n=3):
    s = []
    for b in blocks[:n]:
        a, e = rows[b[0]]["zeit"], rows[b[-1]]["zeit"] + timedelta(hours=1)
        s.append(f"{wochentag(a)} {fmt_h(a)}–{fmt_h(e)} Uhr")
    return ", ".join(s)


def tage(rows):
    d = {}
    for r in rows:
        d.setdefault(r["zeit"].date(), []).append(r)
    return d


def analysiere(rows, hist, heute: date):
    E = []  # (stufe, titel, text) stufe: "warn" | "tun" | "info"
    per_tag = tage(rows)
    nacht_min = {}
    for tg, rs in per_tag.items():
        nacht = [r["temp"] for r in rs if r["zeit"].hour <= 8 or r["zeit"].hour >= 20]
        if nacht:
            nacht_min[tg] = min(nacht)
    regen_ges = round(sum(r["regen"] for r in rows), 1)

    # ---- Spritzfenster allgemein
    def spritz_ok(i, tmin=5, tmax=25, nach=6):
        r = rows[i]
        return (r["regen"] < 0.1 and r["wind"] < 3.0 and r["boe"] < 7 and tmin <= r["temp"] <= tmax
                and regen_danach(rows, i, nach) < 0.5)

    if in_saison(heute, "kraeusel_fruehjahr") or in_saison(heute, "kraeusel_herbst"):
        f = fenster(rows, lambda i: spritz_ok(i, tmin=3, tmax=25, nach=6))
        infekt = [r for r in rows if r["regen"] >= 0.5 and r["temp"] >= 7]
        if in_saison(heute, "kraeusel_fruehjahr") and infekt:
            t0 = infekt[0]["zeit"]
            if f and rows[f[0][0]]["zeit"] < t0:
                E.append(("warn", "Pfirsich: Kräuselkrankheit",
                          f"Infektionswetter ab {wochentag(t0)} (Regen bei über 7 °C). Vorher mit Kupfer spritzen: {text_fenster(rows, [b for b in f if rows[b[0]]['zeit'] < t0])}."))
            else:
                E.append(("warn", "Pfirsich: Kräuselkrankheit",
                          f"Infektionswetter ab {wochentag(t0)}, aber vorher kein gutes Spritzfenster. Sobald es abgetrocknet ist, spritzen."))
        elif f:
            was = "Kupferspritzung bei Knospenschwellen" if in_saison(heute, "kraeusel_fruehjahr") else "Kupferspritzung bei ca. ¾ Blattfall"
            E.append(("tun", "Pfirsich: Kräuselkrankheit", f"{was} möglich: {text_fenster(rows, f)}."))
        else:
            E.append(("info", "Pfirsich: Kräuselkrankheit", "In den nächsten 2½ Tagen kein gutes Spritzfenster (Regen, Wind oder Kälte)."))

    if in_saison(heute, "oel_austrieb"):
        frost48 = min(nacht_min.values()) if nacht_min else 99
        f = fenster(rows, lambda i: spritz_ok(i, tmin=8, tmax=25, nach=6))
        if frost48 < 0:
            E.append(("info", "Austriebsspritzung mit Öl", f"Noch warten: Nachtfrost bis {frost48:.0f} °C angesagt, Öl braucht frostfreie Tage danach."))
        elif f:
            E.append(("tun", "Austriebsspritzung mit Öl", f"Gutes Fenster (über 8 °C, trocken, windstill, frostfrei): {text_fenster(rows, f)}. Apfel, Birne, Zwetschke, Holler, Pfaffenhütchen."))
        else:
            E.append(("info", "Austriebsspritzung mit Öl", "Kein passendes Fenster (zu kühl, nass oder windig)."))

    elif in_saison(heute, "spritzen_allg"):
        f = fenster(rows, lambda i: spritz_ok(i))
        E.append(("info", "Spritzfenster allgemein",
                  f"Trocken, windstill, 6 h kein Regen danach: {text_fenster(rows, f)}." if f else "Kein gutes Spritzfenster in den nächsten 2½ Tagen."))

    if in_saison(heute, "neem"):
        f = fenster(rows, lambda i: spritz_ok(i, tmin=8))
        E.append(("info", "Apfel: NeemAzal bei Blattläusen",
                  "Nur bei sichtbarem Befall und bis Ende der Blüte, nicht an Birne (auch keine Abdrift). "
                  + (f"Spritzfenster: {text_fenster(rows, f)}." if f else "Derzeit kein gutes Spritzfenster.")))

    # ---- Schnitt
    def schnitt_tage(trocken_nach_h, tmin=-5):
        gute = []
        for tg, rs in per_tag.items():
            tag_rs = [r for r in rs if 8 <= r["zeit"].hour <= 16]
            if len(tag_rs) < 6:
                continue
            i0 = rows.index(tag_rs[0])
            if i0 + trocken_nach_h > len(rows):
                continue  # Vorhersage reicht nicht weit genug, um die Tage danach zu beurteilen
            if (min(r["temp"] for r in tag_rs) > tmin and sum(r["regen"] for r in tag_rs) < 0.3
                    and regen_danach(rows, i0, trocken_nach_h) < 1.0):
                gute.append(tg)
        return gute

    if in_saison(heute, "winterschnitt"):
        g = schnitt_tage(24)
        E.append(("tun" if g else "info", "Winterschnitt Apfel, Birne, Beeren, Holler",
                  ("Gute Tage (über −5 °C, trocken): " + ", ".join(wochentag(datetime.combine(x, datetime.min.time())) for x in g) + ".") if g
                  else "Kein guter Schnitttag: zu kalt (unter −5 °C) oder nass."))
    stein = []
    if in_saison(heute, "pflanzschnitt"): stein.append("Pflanzschnitt Bäume 2026 (Kirsche, Haganta, Aramis)")
    if in_saison(heute, "pfirsichschnitt"): stein.append("Pfirsichschnitt zur Blüte")
    if in_saison(heute, "steinobst_sommer"): stein.append("Kirsche und Marille nach der Ernte")
    if stein:
        g = schnitt_tage(36, tmin=0)
        E.append(("tun" if g else "info", " · ".join(stein),
                  ("Steinobst braucht trockene Tage danach, damit die Wunden abtrocknen. Gut: " + ", ".join(wochentag(datetime.combine(x, datetime.min.time())) for x in g) + ".") if g
                  else "Lieber warten: Regen innerhalb von 1½ Tagen nach dem Schnitt erhöht das Risiko für Pilzinfektionen und Gummifluss."))

    # ---- Frost in der Blüte
    if in_saison(heute, "bluete_frost"):
        for tg, tmin in sorted(nacht_min.items()):
            if tmin <= -1:
                E.append(("warn", f"Frostwarnung Nacht auf {wochentag(datetime.combine(tg, datetime.min.time()))}",
                          f"Bis {tmin:.1f} °C. Blühende Marillen und Pfirsiche (Buschbäume) abends mit Vlies abdecken, morgens abnehmen. Ab −2 °C auch Kirsche und Birne gefährdet."))
            elif tmin <= 1:
                E.append(("info", f"Knapp über Null: Nacht auf {wochentag(datetime.combine(tg, datetime.min.time()))}",
                          f"Bis {tmin:.1f} °C. In Mulden kann es kälter werden, Vlies bereitlegen."))

    # ---- Monilia
    if in_saison(heute, "monilia"):
        nass = sum(r["regen"] for r in rows)
        if nass >= 2 or hist["regen_7t"] >= 5:
            E.append(("tun", "Monilia-Spitzendürre", f"Nasse Blütezeit (Vorhersage {nass:.0f} mm, letzte 7 Tage {hist['regen_7t']:.0f} mm). Marille, Kirsche, Pfirsich in den nächsten Tagen auf welkende Triebspitzen prüfen und ins Gesunde schneiden."))

    # ---- Gießen
    if in_saison(heute, "giessen"):
        tmax = max(r["temp"] for r in rows)
        faellig = [g for g, _, z in giessen(rows, hist, heute) if z == "tun"]
        if faellig:
            E.append(("tun", "Gießen",
                      " ".join(f"{g['name']}: {g['menge']}." for g in faellig)
                      + (" Es wird heiß: am besten früh am Morgen." if tmax >= 28 else "")
                      + " Schon gegossen? Dann gilt die Anzeige in der App."))

    # ---- Winter
    if in_saison(heute, "winter"):
        tmin = min(nacht_min.values()) if nacht_min else 99
        if tmin <= -10:
            E.append(("warn", "Rosmarin schützen", f"Kahlfrost bis {tmin:.0f} °C: Rosmarin mit Vlies oder Reisig abdecken."))
        sonnig_kalt = any(r["temp"] > 3 and (r["wolken"] or 100) < 30 for r in rows) and tmin <= -5
        if sonnig_kalt:
            E.append(("tun", "Weißanstrich kontrollieren", "Sonnige Tage mit starkem Nachtfrost: Gefahr von Frostrissen. Kalkanstrich an Marille und Pfirsich prüfen."))
        schnee = sum(r["schnee"] for r in rows)
        if schnee >= 5:
            E.append(("tun", "Schneelast", f"Rund {schnee:.0f} cm Neuschnee möglich: nassen Schnee von jungen Kronen abschütteln."))

    if not E:
        E.append(("info", "Nichts Dringendes", "Für die nächsten 2½ Tage gibt es keine wetterabhängige Arbeit."))
    return E


def zusammenfassung(rows, hist):
    out = []
    for tg, rs in tage(rows).items():
        tmin = min(r["temp"] for r in rs); tmax = max(r["temp"] for r in rs)
        rr = sum(r["regen"] for r in rs); w = max(r["boe"] for r in rs)
        out.append(f"{wochentag(rs[0]['zeit'])}: {tmin:.0f} bis {tmax:.0f} °C, {rr:.1f} mm, Böen bis {w*3.6:.0f} km/h")
    out.append(f"Letzte 7 Tage: {hist['regen_7t']:.1f} mm Regen, {hist['tmin_7t']:.0f} bis {hist['tmax_7t']:.0f} °C")
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--tag", help="Saison eines anderen Tages simulieren (JJJJ-MM-TT)")
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()
    heute = date.fromisoformat(a.tag) if a.tag else datetime.now(TZ).date()
    ref, rows = vorhersage()
    hist = rueckblick()
    E = analysiere(rows, hist, heute)
    sym = {"warn": "⚠️", "tun": "✅", "info": "ℹ️"}
    print(f"Gartenwetter {ORT} · {heute.strftime('%d.%m.%Y')}" + (" (simulierte Saison)" if a.tag else ""))
    print(f"GeoSphere Austria, Lauf {datetime.fromisoformat(ref).astimezone(TZ).strftime('%d.%m. %H:%M')}\n")
    for s, t, x in sorted(E, key=lambda e: ["warn", "tun", "info"].index(e[0])):
        print(f"{sym[s]} {t}\n   {x}\n")
    print("Wetter:")
    for z in zusammenfassung(rows, hist):
        print("  " + z)
    if a.json:
        print(json.dumps([dict(stufe=s, titel=t, text=x) for s, t, x in E], ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
