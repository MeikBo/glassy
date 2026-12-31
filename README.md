# Glassy – der Glas-Look für Home Assistant

Ein Dashboard für Tablet und Computer: Milchglas, große Kacheln, 3D-Raumbilder.
Glassy liest deine Räume aus Home Assistant und baut sich daraus auf.

![Übersicht von Glassy mit einem erfundenen Zuhause](bilder/uebersicht.png)

*Beispielbild mit einem erfundenen Zuhause. Bei dir erscheinen deine eigenen Räume und Geräte.*

**[Glassy herunterladen (glassy.zip)](../../releases/latest)** · **[Anleitung](glassy/ANLEITUNG.md)**

## Was drin ist

- Übersicht, Licht, Heizung, Räume, Wetter, Kalender, Musik, Fenster und Türen, Einkauf
- Menü „Darstellung“: Hintergrund, eigenes Bild, Glas, Uhr, Seitenleiste
- Seite „Einrichten“: per Schalter auswählen, was du sehen willst – ohne Programmieren

![Die Seite Einrichten](bilder/einrichten.png)

## Bevor du loslegst

- Gemacht für **Tablet und Computer im Querformat**. **Auf dem Handy ist es nicht brauchbar.**
- Deine Geräte sollten in Home Assistant **Bereichen** (Räumen) zugeordnet sein.
- Zum Anlegen des Dashboards musst du in Home Assistant Administrator sein.
- Glassy ist eine abgespeckte Fassung unseres eigenen Dashboards. Ausprobiert haben wir sie bisher nur
  in unserem eigenen Home Assistant.

## Installieren

**Ehrlich vorweg:** Am einfachsten geht es mit einem Claude-Abo, mit dem du **Claude Code** nutzen kannst.
Wir selbst machen alles über unser Claude-Abo. Die anderen Wege können wir nicht testen.

1. **Claude installiert es** (am einfachsten): Claude Code im entpackten Ordner `glassy` starten und sagen:
   „Installiere mir Glassy nach der Datei INSTALLATION_FUER_CLAUDE.md.“
2. **Claude als Chat hilft dir:** die Anleitung in den Chat laden und dich Schritt für Schritt führen lassen.
3. **Selbst installieren:** Ordner `glassy` nach `config/www` kopieren und ein Dashboard vom Typ „Webseite“
   mit der Adresse `/local/glassy/index.html` anlegen.

Alle Schritte stehen in der **[Anleitung](glassy/ANLEITUNG.md)**.

## Bedingungen

Kostenlos nutzen, verändern und weitergeben, auch die Bilder. **Ohne Gewähr und ohne Support.**
Einzelheiten: [Nutzungsbedingungen](glassy/NUTZUNGSBEDINGUNGEN.md).
Schrift Figtree (SIL Open Font License) und Symbole von Phosphor (MIT) haben ihre eigenen Lizenzen.
Die Raum- und Hintergrundbilder sind mit ChatGPT erstellt.

Glassy ist ein privates Projekt und kein Teil von Home Assistant.
