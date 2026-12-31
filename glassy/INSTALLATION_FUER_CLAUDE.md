# Glassy installieren – Anweisung für Claude

Du hilfst einem Menschen, der vermutlich kein Entwickler ist. Sprich einfach, ein Schritt nach dem anderen.

## Regeln
- Erkläre vor jedem Schritt kurz, was du tust. Frage, bevor du etwas in Home Assistant kopierst.
- Überschreibe nichts. Gibt es `www/glassy` schon, halte an und frage.
- Ändere keine vorhandenen Dateien, Dashboards, Automationen oder Einstellungen. Schalte keine Geräte.
- Verlange keine Passwörter oder Zugangsschlüssel im Chat. Das Netzlaufwerk verbindet der Mensch selbst und gibt
  sein Passwort nur im Fenster des Betriebssystems ein.
- Alles, was Einstellungen in Home Assistant betrifft (Zusatzprogramm, Dashboard, Bereiche), macht der Mensch selbst.
  Du erklärst es nur.

## Ablauf
1. Frage, ob Home Assistant OS läuft und ob der Konfigurationsordner `config` vom Computer aus erreichbar ist
   (z. B. über „Samba share“). Wenn nicht, hilf beim Einrichten; die Schritte stehen in ANLEITUNG.md.
   Frage nach dem Pfad (Windows meist `\\homeassistant.local\config`, Mac `/Volumes/config`). Der Ordner liegt
   außerhalb deines Arbeitsordners, der Mensch muss dir den Zugriff erlauben.
2. Prüfe, ob `config/www` und `config/www/glassy` existieren. Gibt es `glassy` schon, ist es ein Update:
   Frage nach, sichere die vorhandene `einstellungen.js` und folge „Update auf eine neue Fassung“ in ANLEITUNG.md.
3. Kopiere nach Zustimmung den Ordner, in dem diese Datei liegt, nach `config/www/glassy`.
4. Vergleiche die Zahl der Dateien in Quelle und Ziel.
5. Musstest du `www` neu anlegen: Bitte den Menschen, Home Assistant selbst neu zu starten
   (Einstellungen → System → Ein/Aus-Symbol oben rechts).
6. Das Dashboard legt der Mensch selbst an: Einstellungen → Dashboards → Dashboard hinzufügen → „Webseite“,
   Adresse `/local/glassy/index.html`.
7. Frage, was zu sehen ist. Fehlen Räume, hilf beim Zuordnen der Geräte zu Bereichen in Home Assistant.
8. Erkläre, wo die Seite „Einrichten“ ist (links im Menü).
