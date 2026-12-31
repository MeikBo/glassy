/* Deine Einstellungen. Alles ist freiwillig: Ohne Änderung sucht sich Glassy alles selbst.
   Kennungen (z. B. "light.wohnzimmer") findest du in Home Assistant unter Entwicklerwerkzeuge → Zustände. */
window.GLASSY_EINSTELLUNGEN = {
  titel: 'Zuhause',          // Überschrift und Name oben im Menü
  wetter: '',                // z. B. "weather.forecast_home" – leer: das erste Wetter
  aussentemperatur: '',      // eigener Außenfühler – leer: Wert aus dem Wetter
  strom: '',                 // Leistungssensor des ganzen Hauses in Watt – leer: statt Strom erscheint die Einkaufsliste
  einkaufsliste: '',         // z. B. "todo.einkaufsliste" – leer: die erste Liste
  personen: [],              // leer: bis zu 4 Personen mit Handy, z. B. ["person.anna"]
  kalender: [],              // leer: alle Kalender
  szenen: [],                // bis zu 3, z. B. ["scene.abend"] – leer: die ersten 3 Szenen
  raeume_ausblenden: [],     // Raumnamen wie in Home Assistant
  lichter_ausblenden: [],    // z. B. ["light.tablet_bildschirm"]
  namen: {}                  // z. B. { "light.decke_1": "Decke" }
};
