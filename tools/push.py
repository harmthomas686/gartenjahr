#!/usr/bin/env python3
"""Tägliche Garten-Nachricht ans Handy über ntfy.

Liest die Empfehlungen aus gartenwetter.py (GeoSphere Austria) und schickt sie an
ein ntfy-Thema. Das Thema steht in der Umgebungsvariable NTFY_TOPIC
(bei GitHub als Secret hinterlegt). Warnungen kommen mit hoher Priorität.

  NTFY_TOPIC=mein-thema python3 tools/push.py          # senden
  python3 tools/push.py --trocken                      # nur anzeigen
"""
import os, sys, json, urllib.request
from datetime import datetime
sys.path.insert(0, os.path.dirname(__file__))
import gartenwetter as gw

SYM = {"warn": "⚠️", "tun": "✅", "info": "ℹ️"}


def main():
    trocken = "--trocken" in sys.argv
    heute = datetime.now(gw.TZ).date()
    ref, rows = gw.vorhersage()
    hist = gw.rueckblick()
    E = gw.analysiere(rows, hist, heute)
    # Die Nachricht weiß nicht, ob schon gegossen wurde: nur Mo, Mi und Fr ans Gießen erinnern.
    if heute.weekday() not in (0, 2, 4):
        E = [e for e in E if e[1] != "Gießen"]
    wichtig = [e for e in E if e[0] in ("warn", "tun")]
    # Nur melden, wenn es etwas zu tun gibt, oder am Monatsersten als Erinnerung.
    if not wichtig and heute.day != 1:
        print("Nichts Dringendes, keine Nachricht.")
        return
    teile = [f"{SYM[s]} {t}\n{x}" for s, t, x in (wichtig or E)]
    if heute.day == 1:
        teile.append("📅 Neuer Monat: die Arbeiten stehen in der App unter „Heute“.")
    text = "\n\n".join(teile)
    titel = "Garten: Warnung" if any(e[0] == "warn" for e in E) else "Garten: heute"
    prio = "high" if any(e[0] == "warn" for e in E) else "default"
    print(titel, "\n", text)
    if trocken:
        return
    thema = os.environ["NTFY_TOPIC"].strip()
    url = os.environ.get("APP_URL", "").strip()
    req = urllib.request.Request(f"https://ntfy.sh/{thema}", data=text.encode(), method="POST",
                                 headers={"Title": titel,
                                          "Priority": prio, "Tags": "seedling",
                                          **({"Click": url} if url else {})})
    with urllib.request.urlopen(req, timeout=30) as r:
        print("gesendet:", r.status)


if __name__ == "__main__":
    main()
