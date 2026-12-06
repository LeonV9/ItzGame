# ItzGames

Statische Browsergame-Seite (nur HTML/CSS/JS, kein Build nötig). Alle Spiele sind selbst entwickelt.

## Veröffentlichen (nur mit Smartphone)
1. Auf github.com ein neues Repository anlegen (Branch `main`).
2. Den Inhalt der ZIP-Datei hochladen (Upload-Funktion; Ordner `.github` muss mit hochgeladen werden).
3. Repository → Settings → Pages → Source: **GitHub Actions**.
4. Tab Actions: Workflow „Deploy to GitHub Pages“ abwarten. Die Seite ist dann unter `https://<name>.github.io/<repo>/` erreichbar.

## Neues Spiel hinzufügen
In `games.js` eine Funktion `meinSpiel(box)` schreiben (gibt eine Aufräum-Funktion zurück) und einen Eintrag in `GAMES` ergänzen.

## Spielestatus
- **Eingebettet (eigene Spiele):** Snake, Flappy Hüpfer, Pong für Zwei, Tier-Memory, 2048
- **Extern (Link zu poki.com):** alle Spiele mit „🔗 Extern“. Die Seiten wurden per Abruf gefunden; Einbettung (iframe) wurde nicht geprüft und ist bei Poki nicht vorgesehen.
- Ein externes Spiel ergänzt du in `games.js` mit `X(id,name,icon,[kategorien],beschreibung,poki-slug)`.
