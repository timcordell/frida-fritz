/* ============================================================
   FRIDA & FRITZ – DATEN
   Zuletzt geaendert: 15.12.2026 (Stand aus Tims Handy-Screenshots)
   Aendern am einfachsten im Browser: "#bearbeiten" an die Adresse haengen.
   stand: "Verfügbar" | "Reserviert" | "Verkauft"
   preis: Zahl in Euro, oder null fuer "Preis auf Anfrage"
   ============================================================ */

const KOPF = {
  "titel": "Frida & Fritz",
  "untertitel": "Betriebsauflösung – Gastronomie- und Ladeneinrichtung",
  "intro": "Wir lösen unseren Betrieb auf. Hier finden Sie alles, was abzugeben ist – vom Eismaschinen-Klassiker bis zum Geschirrposten. Alle Artikel stehen zur Besichtigung bereit, Abholung vor Ort. Verkauf läuft persönlich, nicht über diese Seite.",
  "kontakt": "Bei Interesse melden Sie sich gerne – am besten mit der Artikelnummer.",
  "kontaktzeile": "E-Mail: cordelltim@googlemail.com",
  "ort": "Abholung vor Ort · Besichtigung nach Absprache"
};

const ARTIKEL = [
 {
  "id": "13_Haengelampen_gruen",
  "nr": 13,
  "titel": "Hängelampen grün Rattan-Optik Pendelleuchten",
  "gruppe": "Lampen & Licht",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Pendelleuchten in grüner Rattan-/Flechtoptik aus Betriebsauflösung. Abholung.",
  "preis": 35,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "13_Haengelampen_gruen__IMG_6020.jpg",
   "13_Haengelampen_gruen__IMG_6021.jpg"
  ]
 },
 {
  "id": "14_Deckenstrahler_Stromschiene",
  "nr": 14,
  "titel": "Deckenstrahler mit Stromschiene Ladenbeleuchtung",
  "gruppe": "Lampen & Licht",
  "zustand": "Gebraucht",
  "beschreibung": "20 Deckenstrahler für Stromschiene aus Betriebsauflösung. 5€/Stück",
  "preis": 5,
  "vb": false,
  "stand": "Verfügbar",
  "fotos": [
   "14_Deckenstrahler_Stromschiene__IMG_6022.jpg"
  ]
 },
 {
  "id": "16_Barcodescanner_Zebra",
  "nr": 16,
  "titel": "Zebra Barcode-Scanner mit Ladestation Kassensystem",
  "gruppe": "Büro & Technik",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Zebra Barcode-Scanner mit Ladestation aus Betriebsauflösung. Funktionsfähig (Scan-LED leuchtet, siehe Foto). Abholung oder Versand.",
  "preis": 40,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "16_Barcodescanner_Zebra__IMG_6035.jpg",
   "16_Barcodescanner_Zebra__IMG_6036.jpg",
   "16_Barcodescanner_Zebra__IMG_6037.jpg",
   "16_Barcodescanner_Zebra__IMG_6038.jpg"
  ]
 },
 {
  "id": "27_Nitro_Coffee_Keg_64",
  "nr": 27,
  "titel": "Nitro Coffee Keg 64 Edelstahl Cold Brew Dispenser",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Nitro Coffee Keg 64 aus Edelstahl mit Zapfhahn, inklusive Originalkarton und Reinigungsbürste. Für Nitro Cold Brew. Aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 80,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "27_Nitro_Coffee_Keg_64__IMG_6062.jpg",
   "27_Nitro_Coffee_Keg_64__IMG_6115.jpg",
   "27_Nitro_Coffee_Keg_64__IMG_6116.jpg"
  ]
 },
 {
  "id": "29_Dosiertrichter_mit_Staender",
  "nr": 29,
  "titel": "Dosiertrichter Edelstahl mit Ständer Konditorei",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Dosiertrichter (Teigtrichter) aus Edelstahl inklusive Standfuß und Ersatzverschlüssen. Für Konditorei und Bäckerei. Aus Betriebsauflösung. Abholung.",
  "preis": 10,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "29_Dosiertrichter_mit_Staender__IMG_6066.jpg",
   "29_Dosiertrichter_mit_Staender__IMG_6067.jpg",
   "29_Dosiertrichter_mit_Staender__IMG_6068.jpg"
  ]
 },
 {
  "id": "30_Kastenform_lang_Aluminium",
  "nr": 30,
  "titel": "Kastenform lang Aluminium Bäckerei Backform",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Lange Kastenform aus Aluminium für Bäckerei/Konditorei. Aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 10,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "30_Kastenform_lang_Aluminium__IMG_6069.jpg",
   "30_Kastenform_lang_Aluminium__IMG_6070.jpg"
  ]
 },
 {
  "id": "40_Stabmixer_MP450_Combi",
  "nr": 40,
  "titel": "Stabmixer MP 450 Combi Profi Küchenmixer",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Profi-Stabmixer MP 450 Combi mit Schneidstab und Schneebesen-Aufsatz. Aus Betriebsauflösung, funktionsfähig. Abholung oder Versand.",
  "preis": 50,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "40_Stabmixer_MP450_Combi__IMG_6089.jpg",
   "40_Stabmixer_MP450_Combi__IMG_6090.jpg"
  ]
 },
 {
  "id": "46_Eiswannen_Edelstahl_5L_52Stk",
  "nr": 46,
  "titel": "Eiswannen Edelstahl 5 L Gastro Speiseeis",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Eiswannen aus Edelstahl mit 5 Liter Fassungsvermögen, aus Betriebsauflösung. Für Speiseeisvitrinen und Eistheken. Gebraucht, gereinigt, alle einsatzbereit. Passende Silikondeckel sind separat im Angebot. Abgabe im Posten. Abholung.",
  "preis": 5,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "46_Eiswannen_Edelstahl_5L_52Stk__IMG_6001.jpg",
   "46_Eiswannen_Edelstahl_5L_52Stk__IMG_6100.jpg",
   "46_Eiswannen_Edelstahl_5L_52Stk__IMG_6101.jpg",
   "46_Eiswannen_Edelstahl_5L_52Stk__IMG_6102.jpg"
  ]
 },
 {
  "id": "49_Glaeser_Boston_OVP",
  "nr": 49,
  "titel": "Bormioli Boston Glastassen 0,2 L 24 Stück neu OVP",
  "gruppe": "Gastronomie",
  "zustand": "Neu, OVP",
  "beschreibung": "Boston Gläser, Tempered, 24er Karton, neu und ungeöffnet. Aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 15,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "49_Glaeser_Boston_OVP__IMG_6106.jpg",
   "49_Glaeser_Boston_OVP__IMG_6107.jpg",
   "49_Glaeser_Boston_OVP__IMG_6108.jpg"
  ]
 },
 {
  "id": "50_Backbleche_Aluminium_60x40",
  "nr": 50,
  "titel": "Backbleche Aluminium 60x40x5 cm Gastro Bäckerei",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "7 Backbleche aus Aluminium im Normmaß 60 x 40 x 5 cm, aus Betriebsauflösung. Passend für alle gängigen Gastro- und Bäckereiöfen mit 60x40-Einschub. Gebraucht, mit Gebrauchsspuren, alle stabil und einsatzbereit. Abgabe im Posten, Abholung.",
  "preis": 2,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "50_Backbleche_Aluminium_60x40__IMG_6109.jpg",
   "50_Backbleche_Aluminium_60x40__IMG_6110.jpg",
   "50_Backbleche_Aluminium_60x40__IMG_6111.jpg"
  ]
 },
 {
  "id": "58_Longdrinkglaeser",
  "nr": 58,
  "titel": "Longdrinkgläser Gastro Posten",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Posten Longdrinkgläser, Gastroqualität. Aus Betriebsauflösung. Abholung.",
  "preis": 20,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "58_Longdrinkglaeser__IMG_6125.jpg",
   "58_Longdrinkglaeser__IMG_6126.jpg"
  ]
 },
 {
  "id": "59_WECK_Frischhaltedeckel",
  "nr": 59,
  "titel": "WECK Frischhalte-Deckel 80 & 100 mm neu OVP",
  "gruppe": "Haus & Deko",
  "zustand": "Neu, OVP",
  "beschreibung": "Zwei Packungen WECK Frischhalte-Deckel (je 5 Stück), Größen 80 mm und 100 mm, neu und originalverpackt. Aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 10,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "59_WECK_Frischhaltedeckel__IMG_6127.jpg",
   "59_WECK_Frischhaltedeckel__IMG_6128.jpg",
   "59_WECK_Frischhaltedeckel__IMG_6129.jpg",
   "59_WECK_Frischhaltedeckel__IMG_6130.jpg"
  ]
 },
 {
  "id": "62_Blechstaender_Aluminium",
  "nr": 62,
  "titel": "Blechständer Aluminium Regal für Backbleche",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Blechständer aus Aluminium zur Aufnahme von Backblechen. Aus Betriebsauflösung. Abholung.",
  "preis": 20,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "62_Blechstaender_Aluminium__IMG_6133.jpg",
   "62_Blechstaender_Aluminium__IMG_6134.jpg"
  ]
 },
 {
  "id": "63_Glastassen_mit_Henkel",
  "nr": 63,
  "titel": "Glastassen mit Henkel Gastro Posten",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Posten Glastassen mit Henkel, für Latte Macchiato oder Tee. Aus Betriebsauflösung. Abholung.",
  "preis": 18,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "63_Glastassen_mit_Henkel__IMG_6135.jpg",
   "63_Glastassen_mit_Henkel__IMG_6136.jpg",
   "63_Glastassen_mit_Henkel__IMG_6137.jpg"
  ]
 },
 {
  "id": "72_Serviettenspender_Edelstahl",
  "nr": 72,
  "titel": "Handtuchspender Edelstahl Wandmontage Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Handtuchspender aus Edelstahl für Wandmontage. Aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 10,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "72_Serviettenspender_Edelstahl__IMG_6165.jpg",
   "72_Serviettenspender_Edelstahl__IMG_6166.jpg",
   "72_Serviettenspender_Edelstahl__IMG_6167.jpg"
  ]
 },
 {
  "id": "74_Schneidebretter_weiss_neu",
  "nr": 74,
  "titel": "KeramiktellerGastroqualität ",
  "gruppe": "Gastronomie",
  "zustand": "Neu",
  "beschreibung": "Keramikteller in Gastroqualität aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 40,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "74_Schneidebretter_weiss_neu__IMG_6172.jpg",
   "74_Schneidebretter_weiss_neu__IMG_6173.jpg"
  ]
 },
 {
  "id": "78_Salamander_HENDI",
  "nr": 78,
  "titel": "HENDI Salamander Grill Gastro Überbackgerät",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "HENDI Salamander / Überbackgerät mit höhenverstellbarem Rost. Aus Betriebsauflösung, funktionsfähig. Abholung.",
  "preis": 100,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "78_Salamander_HENDI__IMG_6193.jpg",
   "78_Salamander_HENDI__IMG_6194.jpg",
   "78_Salamander_HENDI__IMG_6195.jpg"
  ]
 },
 {
  "id": "79_Regalboeden_weiss",
  "nr": 79,
  "titel": "Backbleche Alu",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Backbleche Alu 60x40x5 und 30x15x5",
  "preis": 5,
  "vb": false,
  "stand": "Verfügbar",
  "fotos": [
   "79_Regalboeden_weiss__IMG_6196.jpg",
   "79_Regalboeden_weiss__IMG_6197.jpg"
  ]
 },
 {
  "id": "88_Stapelstuehle_Siesta_Maya_72Stk",
  "nr": 88,
  "titel": "40 Stapelstühle Siesta Exclusive Maya Dark Grey",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "40 Stapelstühle Siesta Exclusive Maya in Dark Grey, aus Betriebsauflösung. Stapelbar, wetterfest, für Innen- und Außenbereich geeignet. Gepflegter Zustand. Abgabe bevorzugt im Posten, Teilmengen nach Absprache. Abholung. 15€/Stück",
  "preis": 10,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "88_Stapelstuehle_Siesta_Maya_72Stk__IMG_9005.jpg",
   "88_Stapelstuehle_Siesta_Maya_72Stk__IMG_9013.jpg"
  ]
 },
 {
  "id": "92_Gastronomietische_10Stk",
  "nr": 92,
  "titel": "10 Gastronomietische quadratisch Holzoptik",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "10 Gastronomietische, quadratisch, Tischplatte in Holzoptik auf schwarzem Gestell. Aus Betriebsauflösung, gepflegter Zustand. Abgabe im Posten oder einzeln. Abholung.",
  "preis": 50,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "92_Gastronomietische_10Stk__IMG_9009.jpg",
   "92_Gastronomietische_10Stk__IMG_6591.jpg",
   "92_Gastronomietische_10Stk__IMG_6592.jpg",
   "92_Gastronomietische_10Stk__IMG_6593.jpg"
  ]
 },
 {
  "id": "96_Sektglaeser_IKEA_SVALKA_57Stk",
  "nr": 96,
  "titel": "14 Sektgläser IKEA SVALKA Sektkelche",
  "gruppe": "Haus & Deko",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "14 Sektgläser der Serie IKEA SVALKA aus Betriebsauflösung. Gebraucht, gespült, ohne Sprünge. Abgabe im Posten. Abholung.",
  "preis": 8,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "96_Sektglaeser_IKEA_SVALKA_57Stk__IMG_7274.jpg"
  ]
 },
 {
  "id": "102_Spaghetti_Eispresse",
  "nr": 102,
  "titel": "Spaghetti-Eispresse Eisdiele neuwertig 2026",
  "gruppe": "Gastronomie",
  "zustand": "Neuwertig",
  "beschreibung": "Spaghetti-Eispresse aus Betriebsauflösung, gekauft 04/2026 und nur kurz im Einsatz. Neuwertiger Zustand. Für die Herstellung von Spaghettieis. Abholung oder Versand.",
  "preis": 400,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "102_Spaghetti_Eispresse__IMG_6533.jpg"
  ]
 },
 {
  "id": "110_Sitzkissen_Outdoor",
  "nr": 110,
  "titel": "Outdoor-Sitzkissen hellgrün großer Posten",
  "gruppe": "Haus & Deko",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Großer Posten Sitz-/Bankauflagen in Hellgrün, Stoffbezug mit Reißverschluss, abnehmbar und waschbar. Aus Betriebsauflösung. Abgabe im Posten. Abholung. 25€/Set",
  "preis": 15,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "110_Sitzkissen_Outdoor__IMG_6606.jpg"
  ]
 },
 {
  "id": "111_Amitek_Stendipizza_SD42",
  "nr": 111,
  "titel": "Amitek Stendipizza SD42 Pizzateig-Ausroller",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Elektrischer Pizzateig-Ausroller Amitek Stendipizza SD42, Edelstahl, Baujahr 2022, Walzenbreite 42 cm, verstellbare Teigdicke. Aus Betriebsauflösung, funktionsfähig. Abholung.",
  "preis": 500,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "111_Amitek_Stendipizza_SD42__IMG_6622.jpg",
   "111_Amitek_Stendipizza_SD42__IMG_6623.jpg",
   "111_Amitek_Stendipizza_SD42__IMG_6624.jpg"
  ]
 },
 {
  "id": "114_Gastrotheke_Altholz_Glasfront",
  "nr": 114,
  "titel": "Gastrotheke mit Altholzverkleidung und Glasfront",
  "gruppe": "Gastronomie",
  "zustand": "",
  "beschreibung": "",
  "preis": 400,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "114_Gastrotheke_Altholz_Glasfront__IMG_6620.jpg"
  ]
 },
 {
  "id": "115_Trinkglas_VEGA_0-4l",
  "nr": 115,
  "titel": "74 Trinkglas 0,4l VEGA",
  "gruppe": "Gastronomie",
  "zustand": "",
  "beschreibung": "74 Trinkgläser VEGA, 0,4 l, aus Betriebsauflösung. Abholung.",
  "preis": 1,
  "vb": false,
  "stand": "Verfügbar",
  "fotos": [
   "115_Trinkglas_VEGA_0-4l__IMG_7270.jpg"
  ]
 },
 {
  "id": "116_Sektglaeser_SVALKA",
  "nr": 116,
  "titel": "Sektgläser IKEA SVALKA Sektkelche",
  "gruppe": "Haus & Deko",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Sektgläser der Serie IKEA SVALKA aus Betriebsauflösung. Gebraucht, gespült. Abholung.",
  "preis": 3,
  "vb": false,
  "stand": "Verfügbar",
  "fotos": [
   "116_Sektglaeser_SVALKA__IMG_7272.jpg"
  ]
 },
 {
  "id": "117_Weinglaeser",
  "nr": 117,
  "titel": "Weingläser Gastro",
  "gruppe": "Haus & Deko",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Weingläser aus Betriebsauflösung. Gebraucht, gespült. Abholung.",
  "preis": 3,
  "vb": false,
  "stand": "Verfügbar",
  "fotos": [
   "117_Weinglaeser__IMG_7271.jpg"
  ]
 },
 {
  "id": "118_Wassergl_VEGA_0-2l",
  "nr": 118,
  "titel": "Wassergläser 0,2 L VEGA Pasabahce Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Wassergläser VEGA von Pasabahce, 0,2 Liter, aus Betriebsauflösung. Gebraucht, gespült. 1 € pro Stück. Abholung.",
  "preis": 1,
  "vb": false,
  "stand": "Verfügbar",
  "fotos": [
   "118_Wassergl_VEGA_0-2l__IMG_7273.jpg"
  ]
 },
 {
  "id": "119_Nitro_Keg_Edelstahl",
  "nr": 119,
  "titel": "Nitro Coffee Keg Edelstahl Cold Brew Dispenser",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Nitro-Keg aus Edelstahl mit Zapfhahn für Nitro Cold Brew. Aus Betriebsauflösung. Abholung.",
  "preis": 50,
  "vb": false,
  "stand": "Verfügbar",
  "fotos": [
   "119_Nitro_Keg_Edelstahl__IMG_7266.jpg"
  ]
 },
 {
  "id": "120_Stabmixer_Robot_Coupe",
  "nr": 120,
  "titel": "Robot Coupe Stabmixer mit Schneebesenaufsatz",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Profi-Stabmixer der Marke Robot Coupe aus Betriebsauflösung. Mit Schneebesenaufsatz (ohne Turbo-Mixer- bzw. Schredderaufsatz). Abholung.",
  "preis": 50,
  "vb": false,
  "stand": "Verfügbar",
  "fotos": [
   "120_Stabmixer_Robot_Coupe__IMG_7256.jpg",
   "120_Stabmixer_Robot_Coupe__IMG_7257.jpg"
  ]
 }
];
