# Gartenjahr

Pflege-App für den Obstgarten in Pönning (Kapelln): Arbeiten nach Monat, Wetter-Empfehlungen
für Spritzen, Schnitt, Frost und Gießen (GeoSphere Austria) und eine tägliche Nachricht aufs Handy.

## Was ist drin

| Datei | Wofür |
|---|---|
| `index.html` | Die App: Heute (Wetter + Empfehlungen + Gießen + Arbeiten), Kalender, Spritzen (Dosierrechner und Spritztagebuch), Bäume |
| `pflegekalender.html` | Alle Arbeiten als Übersicht zum Filtern und Drucken |
| `daten.js` | **Alle Pflanzen, Arbeiten, Spritzmittel und Gießregeln** – hier wird ergänzt oder geändert |
| `gartenjahr.ics` | Jährliche Erinnerungen für den Handy-Kalender |
| `wetter.json` | Wetter-Vorhersage, wird alle 3 Stunden automatisch erneuert |
| `tools/gartenwetter.py` | Die Wetter-Regeln (auch am Computer aufrufbar) |
| `tools/push.py` | Die tägliche Nachricht |
| `tools/kalender.js` | Erzeugt `gartenjahr.ics` aus `daten.js` neu |

## Einmal einrichten

1. **App im Internet (GitHub Pages):** Settings → Pages → „Deploy from a branch“, Branch `main`, Ordner `/ (root)`, Save.
   Nach 1–2 Minuten ist die App unter `https://harmthomas686.github.io/gartenjahr/` erreichbar.
   Hinweis: Mit einem kostenlosen GitHub-Konto geht Pages nur, wenn das Repository **öffentlich** ist.
2. **Am Handy:** die Adresse öffnen → Teilen/Menü → „Zum Startbildschirm“. Dann startet sie wie eine App.
3. **Tägliche Nachricht:** Die App **ntfy** (kostenlos, Android und iPhone) installieren und ein Thema abonnieren,
   z. B. einen langen, nicht erratbaren Namen wie `garten-poenning-7k3x9q`.
   Dann in GitHub: Settings → Secrets and variables → Actions → „New repository secret“,
   Name `NTFY_TOPIC`, Wert = derselbe Themenname.
   Optional unter „Variables“: `APP_URL` = Adresse der App, dann öffnet ein Tipp auf die Nachricht die App.
4. **Actions einschalten:** Reiter „Actions“ → Workflows erlauben. „Garten-Nachricht“ → „Run workflow“ zum Testen.

Die Nachricht kommt jeden Morgen um ca. 6:37 (Sommerzeit 7:37), aber nur wenn es etwas zu tun gibt,
und am Monatsersten als Erinnerung. Ans Gießen erinnert sie nur Montag, Mittwoch und Freitag,
weil sie den Knopf „Gegossen“ in der App nicht kennt.

## Datensicherung

Häkchen, Notizen, eigene Bäume, Spritztagebuch und „Gegossen“ liegen nur am Handy.
In der App unter „Bäume“ → „Jetzt sichern“ entsteht eine Datei, die sich dort auch wieder einlesen lässt,
zum Beispiel auf einem neuen Handy. Die Datei nicht in dieses Repository legen, sonst ist sie öffentlich.

## Kosten

Alles kostenlos: GeoSphere Austria (Daten CC BY 4.0), GitHub Pages und Actions, ntfy.
Die App braucht kein Claude-Abo.

Wetterdaten: GeoSphere Austria (CC BY 4.0). Für Spritzmittel gilt die Gebrauchsanleitung,
nur in Österreich zugelassene Mittel verwenden. Die App gibt nur Hinweise.
