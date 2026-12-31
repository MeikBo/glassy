# Glassy – der Glas-Look für Home Assistant (abgespeckte Fassung)

Übersicht, Licht, Heizung, Räume, Wetter, Kalender, Musik, Fenster und Türen, Einkauf –
mit dem Menü „Darstellung“ (Hintergrund, eigenes Bild, Glas, Uhr, Seitenleiste).

Gemacht für **Tablet und Computer** (quer). Auf dem Handy ist die Darstellung nicht brauchbar.

## Installieren

**Ehrlich vorweg:** Am einfachsten geht es mit einem Claude-Abo, mit dem du **Claude Code** nutzen kannst.
Wir selbst machen alles über unser Claude-Abo. Die anderen Wege können wir nicht testen.

### Weg 1: Claude installiert es (am einfachsten)

1. Richte am Computer den Zugriff auf deine Home-Assistant-Dateien ein (siehe „Zugriff auf die Dateien“).
2. ZIP entpacken und Claude Code im entpackten Ordner `glassy` starten.
3. Sag zu Claude: „Installiere mir Glassy nach der Datei INSTALLATION_FUER_CLAUDE.md.“

### Weg 2: Claude als Chat hilft dir

Lade diese Anleitung in den Chat und sag: „Führe mich Schritt für Schritt durch die Installation.“
Installieren musst du selbst.

### Weg 3: Selbst installieren

1. Zugriff auf die Dateien einrichten (siehe unten).
2. ZIP entpacken. Den ganzen Ordner `glassy` in den Ordner `www` im Konfigurationsordner (`config`) kopieren.
   Gibt es `www` noch nicht: anlegen und Home Assistant neu starten (Einstellungen → System → oben rechts Ein/Aus-Symbol).
3. In Home Assistant: Einstellungen → Dashboards → Dashboard hinzufügen → „Webseite“.
   Titel „Glassy“, Adresse `/local/glassy/index.html`, „In der Seitenleiste anzeigen“ einschalten.
   Dafür musst du in Home Assistant Administrator sein.
4. Glassy öffnen und links auf „Einrichten“ auswählen, was du sehen willst.

### Zugriff auf die Dateien

Das geht zum Beispiel mit dem Zusatzprogramm **„Samba share“** (in Home Assistant unter den Add-ons,
in neueren Versionen „Apps“). Es braucht Home Assistant OS.
Bei anderen Installationen (z. B. Docker) kopierst du direkt in den Konfigurationsordner auf dem Rechner, auf dem Home Assistant läuft.

1. „Samba share“ installieren, in seinen Einstellungen Benutzername und Passwort festlegen, starten.
2. Am Computer verbinden – Windows: `\\homeassistant.local\config`, Mac: Finder → Gehe zu → Mit Server verbinden →
   `smb://homeassistant.local/config`, Linux: im Dateimanager `smb://homeassistant.local/config`.

## Damit es gut aussieht

- Ordne Lampen, Heizungen und Fühler in Home Assistant **Bereichen** zu (Einstellungen → Bereiche) und lade Glassy danach neu.
  Daraus entstehen die Räume. Ein Raum erscheint nur, wenn er eine Lampe, einen Temperaturfühler oder eine Heizung hat.
- Lämpchen an Geräten (Name mit „Bildschirm“, „screen“, „Status-LED“, „Segment“ u. ä.) blendet Glassy aus.
- Die 3D-Raumbilder gibt es für Wohnzimmer, Küche, Schlafzimmer, Bad und Flur. Andere Räume bekommen ein Symbol.
- Anpassen: links im Menü **„Einrichten“** (Überschrift, Wetter, Strom, Einkaufsliste, Personen, Szenen, Räume und Lampen).
  Die Auswahl wird in Home Assistant bei deinem Benutzer gespeichert und gilt auf all deinen Geräten.
  Das Menü „Darstellung“ (Hintergrund, Bild, Glas) gilt dagegen nur für das jeweilige Gerät.
- Nur für eigene Namen und Kalender: Datei `einstellungen.js`. Was du auf „Einrichten“ gespeichert hast, geht der Datei vor.

## Gut zu wissen

- Glassy schaltet Lampen, stellt Heizungen, bedient Musik, Einkaufsliste und Szenen. Steckdosen schaltet es nicht direkt.
  Aber: Eine Steckdose, die du in Home Assistant als Licht angelegt hast, gilt als Lampe (auch bei „Alle Lichter aus“),
  und eine Szene tut alles, was du in ihr eingestellt hast.
- Es nutzt deine Anmeldung in Home Assistant und sendet nichts nach außen.
- Dateien unter `/local/` sind ohne Anmeldung abrufbar. Trag deshalb keine Geheimnisse in `einstellungen.js` ein.

## Update auf eine neue Fassung

1. Deine `einstellungen.js` vorher sichern, wenn du sie geändert hast.
2. Den Ordner ersetzen und deine `einstellungen.js` zurückkopieren.
3. Beim Dashboard die Adresse auf `/local/glassy/index.html?v=2` ändern (beim nächsten Mal `v=3`).
4. Die Home-Assistant-App ganz schließen und neu öffnen.

- Kostenlos, ohne Gewähr und ohne Support – siehe NUTZUNGSBEDINGUNGEN.md.
- Schrift: Figtree (SIL Open Font License), Symbole: Phosphor (MIT). Lizenzen im Ordner `fonts`.
