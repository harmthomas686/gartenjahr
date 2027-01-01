#!/usr/bin/env python3
"""Holt Vorhersage und Rückblick von GeoSphere Austria und schreibt wetter.json für die App.
Läuft alle 3 Stunden bei GitHub (siehe .github/workflows/wetter.yml), weil GeoSphere
manchmal bis zu einer Minute für eine Antwort braucht – zu lang zum Warten am Handy."""
import json, os, sys
from datetime import datetime, timezone
sys.path.insert(0, os.path.dirname(__file__))
import gartenwetter as gw

ref, rows = gw.vorhersage()
hist = gw.rueckblick()
wx = {
    "ref": ref,
    "geladen": datetime.now(timezone.utc).isoformat(timespec="minutes"),
    "hist": hist,
    "rows": [dict(z=r["zeit"].isoformat(timespec="minutes"), t=r["temp"], r=round(r["regen"], 2),
                  w=round(r["wind"], 2), b=r["boe"], s=r["schnee"], c=r["wolken"])
             for r in rows if r["temp"] is not None],
}
ziel = os.path.join(os.path.dirname(__file__), "..", "wetter.json")
with open(ziel, "w", encoding="utf-8") as f:
    json.dump(wx, f, ensure_ascii=False, separators=(",", ":"))
print(len(wx["rows"]), "Stunden, Lauf", ref)
