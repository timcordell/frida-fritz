/* ============================================================
   FRIDA & FRITZ – DATEN
   Zuletzt geaendert: 1.10.2026 (zusammengefuehrt aus Live-Stand + Tims Bearbeiten-Modus-Edits)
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
  "id": "01_Eismaschine_Bravo_Trittico_610",
  "nr": 1,
  "titel": "Bravo Trittico 610 Eismaschine mit Pasteurisator",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Kombinierte Speiseeismaschine mit Pasteurisator aus Betriebsauflösung. Gepflegter Zustand, regelmäßig gewartet, voll funktionsfähig. Zylinder und Pasteurisierbehälter siehe Detailfotos. Abholung, Verladung nach Absprache. Besichtigung jederzeit möglich.",
  "preis": 18500,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "01_Eismaschine_Bravo_Trittico_610__IMG_5994.jpg",
   "01_Eismaschine_Bravo_Trittico_610__IMG_5995.jpg",
   "01_Eismaschine_Bravo_Trittico_610__IMG_5996.jpg",
   "01_Eismaschine_Bravo_Trittico_610__IMG_6183.jpg",
   "01_Eismaschine_Bravo_Trittico_610__IMG_6184.jpg",
   "01_Eismaschine_Bravo_Trittico_610__IMG_6185.jpg",
   "01_Eismaschine_Bravo_Trittico_610__IMG_6186.jpg",
   "01_Eismaschine_Bravo_Trittico_610__IMG_6187.jpg",
   "01_Eismaschine_Bravo_Trittico_610__IMG_6188.jpg",
   "01_Eismaschine_Bravo_Trittico_610__IMG_6189.jpg",
   "01_Eismaschine_Bravo_Trittico_610__IMG_6585.jpg"
  ]
 },
 {
  "id": "02_Schockfroster_Icematic_ST5_18",
  "nr": 2,
  "titel": "Schockfroster Icematic ST5/18 A Blastchiller Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Schockfroster Icematic ST5/18 A aus Betriebsauflösung. Funktionsfähig, gepflegt. Ideal für Eisdiele, Bäckerei oder Küche. Abholung.",
  "preis": 2100,
  "vb": true,
  "stand": "Verkauft",
  "fotos": [
   "02_Schockfroster_Icematic_ST5_18__IMG_5997.jpg",
   "02_Schockfroster_Icematic_ST5_18__IMG_5998.jpg"
  ]
 },
 {
  "id": "03_Turbomixer_Tafec_Turboplus_Piccolo",
  "nr": 3,
  "titel": "Tafec Turboplus Piccolo Turbomixer Homogenisierer",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht",
  "beschreibung": "Tafec Turboplus Piccolo aus Betriebsauflösung. Standmixer zum Mixen, Zerkleinern, Homogenisieren und Emulgieren von Eismasse. Elektronische Drehzahlregelung, Not-Aus, Edelstahlgehäuse. Aus laufendem Betrieb, funktionsfähig, Gebrauchsspuren. Abholung, Besichtigung nach Absprache.",
  "preis": 1900,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "03_Turbomixer_Tafec_Turboplus_Piccolo__IMG_5999.jpg",
   "03_Turbomixer_Tafec_Turboplus_Piccolo__IMG_6002.jpg",
   "03_Turbomixer_Tafec_Turboplus_Piccolo__IMG_6586.jpg",
   "03_Turbomixer_Tafec_Turboplus_Piccolo__IMG_6587.jpg"
  ]
 },
 {
  "id": "04_Planetenruehrmaschine_20L",
  "nr": 4,
  "titel": "Planetenrührmaschine 20 L GastroHero YPL20 ECO",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Planetenrührmaschine mit 20 Liter Kessel, Modell GastroHero YPL20 / ECO 20 l, aus Betriebsauflösung. Mit Kessel und Rührwerkzeug. Funktionsfähig, Gebrauchsspuren. Neupreis netto rund 490 EUR. Abholung oder Versand nach Absprache.",
  "preis": 300,
  "vb": true,
  "stand": "Verkauft",
  "fotos": [
   "04_Planetenruehrmaschine_20L__IMG_6003.jpg"
  ]
 },
 {
  "id": "05_Backofen_UNOX_BAKERLUX_SHOPPro",
  "nr": 5,
  "titel": "UNOX BAKERLUX SHOP.Pro XEFT-04EU-EGDN Backofen",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "UNOX BAKERLUX SHOP.Pro Rossella Heißluftofen, 6,9 kW, Modell XEFT-04EU-EGDN. Aus Betriebsauflösung, funktionsfähig und gepflegt. Untergestell siehe Fotos. Abholung.",
  "preis": 950,
  "vb": true,
  "stand": "Verkauft",
  "fotos": [
   "05_Backofen_UNOX_BAKERLUX_SHOPPro__IMG_6004.jpg",
   "05_Backofen_UNOX_BAKERLUX_SHOPPro__IMG_6005.jpg"
  ]
 },
 {
  "id": "06_Heissluftofen_Bartscher_AT90",
  "nr": 6,
  "titel": "Heißluftofen Bartscher AT90 A120786 Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Bartscher AT90 Heißluftofen (Art. A120786) aus Betriebsauflösung. Funktionsfähig. Abholung.",
  "preis": 210,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "06_Heissluftofen_Bartscher_AT90__IMG_6006.jpg",
   "06_Heissluftofen_Bartscher_AT90__IMG_6589.jpg"
  ]
 },
 {
  "id": "07_Espressomaschine_La_Cimbali_M100",
  "nr": 7,
  "titel": "Espressomaschine La Cimbali M100 mit TurboSteam",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "La Cimbali M100 Siebträgermaschine mit TurboSteam aus Betriebsauflösung. Gepflegt, regelmäßig gewartet, voll funktionsfähig. Abholung, Einweisung möglich.",
  "preis": 7500,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "07_Espressomaschine_La_Cimbali_M100__IMG_6007.jpg",
   "07_Espressomaschine_La_Cimbali_M100__IMG_6599.jpg",
   "07_Espressomaschine_La_Cimbali_M100__IMG_6600.jpg",
   "07_Espressomaschine_La_Cimbali_M100__IMG_6601.jpg"
  ]
 },
 {
  "id": "08_Eislagerschrank_ILSA_ANGEX2500",
  "nr": 8,
  "titel": "Eislagerschrank ILSA ANGEX2500 Bj. 2023 Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Eislagerschrank ILSA ANGEX2500, Baujahr 2023, aus Betriebsauflösung. Sehr gepflegt, voll funktionsfähig. Abholung.",
  "preis": 1800,
  "vb": true,
  "stand": "Verkauft",
  "fotos": [
   "08_Eislagerschrank_ILSA_ANGEX2500__IMG_6008.jpg",
   "08_Eislagerschrank_ILSA_ANGEX2500__IMG_6009.jpg"
  ]
 },
 {
  "id": "09_Spuelmaschine_Winterhalter_UC_L",
  "nr": 9,
  "titel": "Gewerbespülmaschine Winterhalter UC-L Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, funktionsfähig",
  "beschreibung": "Winterhalter UC-L Gewerbespülmaschine (ältere Generation) aus Betriebsauflösung. Funktionsfähig, altersbedingte Gebrauchsspuren. Abholung.",
  "preis": 1500,
  "vb": true,
  "stand": "Verkauft",
  "fotos": [
   "09_Spuelmaschine_Winterhalter_UC_L__IMG_6010.jpg"
  ]
 },
 {
  "id": "10_Speiseeisvitrine_ETC121S",
  "nr": 10,
  "titel": "Speiseeisvitrine ETC121S 12x5 L Eistheke",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Speiseeisvitrine ETC121S aus Betriebsauflösung, Kapazität 12 Behälter à 5 Liter (alternativ 8 à 7 Liter). Kältemittel R452a, Anschluss 380-400 V, 2,25 kW. Umluftkühlung, Holzverkleidung siehe Fotos. Funktionsfähig, bis zuletzt im Einsatz. Abholung, Verladung nach Absprache.",
  "preis": 2400,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "10_Speiseeisvitrine_ETC121S__IMG_6011.jpg",
   "10_Speiseeisvitrine_ETC121S__IMG_6012.jpg",
   "10_Speiseeisvitrine_ETC121S__IMG_6013.jpg"
  ]
 },
 {
  "id": "11_Sahnemaschine_Mussana",
  "nr": 11,
  "titel": "Mussana Sahnemaschine Sahneautomat Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Mussana Sahnemaschine (Sahneautomat) aus Betriebsauflösung. Elektronische Steuerung, Zapfhahn und Steigrohr vorhanden. Bis zuletzt im täglichen Einsatz und funktionsfähig, normale Gebrauchsspuren. Abholung, Besichtigung und Test vor Ort möglich.",
  "preis": 700,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "11_Sahnemaschine_Mussana__IMG_6014.jpg",
   "11_Sahnemaschine_Mussana__IMG_6015.jpg"
  ]
 },
 {
  "id": "12_Werbefigur_Eistuete",
  "nr": 12,
  "titel": "Werbefigur Eistüte XXL Aufsteller Eisdiele",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Große Werbefigur in Form einer Eistüte, Aufsteller für Eingangsbereich. Aus Betriebsauflösung. Abholung.",
  "preis": 200,
  "vb": true,
  "stand": "Verkauft",
  "fotos": [
   "12_Werbefigur_Eistuete__IMG_6016.jpg"
  ]
 },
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
  "id": "15_Geschirr_Olympia_Kiln_Serie",
  "nr": 15,
  "titel": "Geschirrposten Olympia Kiln 318 Teile Café Serie",
  "gruppe": "Gastronomie",
  "zustand": "Gut bis neuwertig",
  "beschreibung": "Großer Geschirrposten der Serie Olympia Kiln aus Betriebsauflösung, insgesamt 318 Teile:\n\n• 27 Frühstücks-/Kuchenteller, Ø ca. 18 cm\n• 65 Cappuccinotassen, ca. 230 ml\n• 67 Untertassen, Ø 140 mm\n• 64 Cappuccino-/Milchkaffeetassen groß, ca. 340 ml\n• 55 Untertassen groß, Ø ca. 160 mm\n• 22 Espressotassen, ca. 8,5 cl\n• 18 Espresso-Untertassen, Ø 11,5 cm\n\nZustand gut bis neuwertig, gespült, ohne Absplitterungen. Abgabe bevorzugt im kompletten Posten, Teilmengen nach Absprache. Abholung.",
  "preis": 1200,
  "vb": true,
  "stand": "Verkauft",
  "fotos": [
   "15_Geschirr_Olympia_Kiln_Serie__IMG_6023.jpg",
   "15_Geschirr_Olympia_Kiln_Serie__IMG_6024.jpg",
   "15_Geschirr_Olympia_Kiln_Serie__IMG_6025.jpg",
   "15_Geschirr_Olympia_Kiln_Serie__IMG_6026.jpg",
   "15_Geschirr_Olympia_Kiln_Serie__IMG_6027.jpg",
   "15_Geschirr_Olympia_Kiln_Serie__IMG_6028.jpg",
   "15_Geschirr_Olympia_Kiln_Serie__IMG_6029.jpg",
   "15_Geschirr_Olympia_Kiln_Serie__IMG_6030.jpg",
   "15_Geschirr_Olympia_Kiln_Serie__IMG_6031.jpg",
   "15_Geschirr_Olympia_Kiln_Serie__IMG_6032.jpg",
   "15_Geschirr_Olympia_Kiln_Serie__IMG_6033.jpg"
  ]
 },
 {
  "id": "16_Barcodescanner_Zebra",
  "nr": 16,
  "titel": "Zebra Barcode-Scanner mit Ladestation Kassensystem",
  "gruppe": "Büro & Technik",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Zebra Barcode-Scanner mit Ladestation aus Betriebsauflösung. Funktionsfähig (Scan-LED leuchtet, siehe Foto). Abholung oder Versand.",
  "preis": 110,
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
  "id": "17_Gefriertruhe_Beko",
  "nr": 17,
  "titel": "Gastro-Gefriertruhe Beko ca. 290 L",
  "gruppe": "Haushaltsgeräte",
  "zustand": "Gebraucht, funktionsfähig",
  "beschreibung": "Beko Gefriertruhe, ca. 290 Liter, aus Betriebsauflösung. Funktionsfähig, Gebrauchsspuren. Abholung.",
  "preis": 150,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "17_Gefriertruhe_Beko__IMG_6039.jpg",
   "17_Gefriertruhe_Beko__IMG_6040.jpg",
   "17_Gefriertruhe_Beko__IMG_6041.jpg"
  ]
 },
 {
  "id": "18_Gefrierschrank_Beko_HSA24540N",
  "nr": 18,
  "titel": "Beko Gefrierschrank HSA24540N A++ 186 kWh",
  "gruppe": "Haushaltsgeräte",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Beko Gefrierschrank HSA24540N, Energieeffizienz A++, 186 kWh/Jahr, 230 l Gefriervolumen, 39 dB. Aus Betriebsauflösung, funktionsfähig. Abholung.",
  "preis": 130,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "18_Gefrierschrank_Beko_HSA24540N__IMG_6042.jpg",
   "18_Gefrierschrank_Beko_HSA24540N__IMG_6043.jpg",
   "18_Gefrierschrank_Beko_HSA24540N__IMG_6044.jpg"
  ]
 },
 {
  "id": "19_Messer_Gastro_neu_OVP",
  "nr": 19,
  "titel": "Gastro-Messer neu OVP 3 Stück Küchenmesser",
  "gruppe": "Gastronomie",
  "zustand": "Neu, OVP",
  "beschreibung": "Drei Profi-Küchenmesser, neu und originalverpackt, aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 40,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "19_Messer_Gastro_neu_OVP__IMG_6045.jpg",
   "19_Messer_Gastro_neu_OVP__IMG_6046.jpg",
   "19_Messer_Gastro_neu_OVP__IMG_6047.jpg"
  ]
 },
 {
  "id": "20_Wetzstahl",
  "nr": 20,
  "titel": "Wetzstahl Profi Messerschärfer Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Wetzstahl für Profi-Küchenmesser aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 15,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "20_Wetzstahl__IMG_6048.jpg"
  ]
 },
 {
  "id": "21_Schneebesen_2er_Set",
  "nr": 21,
  "titel": "Schneebesen 2er Set Edelstahl neu verpackt",
  "gruppe": "Gastronomie",
  "zustand": "Neu",
  "beschreibung": "Zwei Profi-Schneebesen aus Edelstahl, neu und verpackt, aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 12,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "21_Schneebesen_2er_Set__IMG_6049.jpg"
  ]
 },
 {
  "id": "22_Kakaostreuer_Edelstahl",
  "nr": 22,
  "titel": "Kakaostreuer Edelstahl mit Siebeinsatz Barista",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Kakaostreuer / Puderzuckerstreuer aus Edelstahl mit feinem Siebeinsatz. Aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 12,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "22_Kakaostreuer_Edelstahl__IMG_6050.jpg"
  ]
 },
 {
  "id": "23_Messbecher_Kunststoff_Set",
  "nr": 23,
  "titel": "Messbecher Set Kunststoff Gastro 3 Stück",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Drei Messbecher aus Kunststoff mit Literskala, Gastroqualität, aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 20,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "23_Messbecher_Kunststoff_Set__IMG_6051.jpg",
   "23_Messbecher_Kunststoff_Set__IMG_6052.jpg",
   "23_Messbecher_Kunststoff_Set__IMG_6053.jpg"
  ]
 },
 {
  "id": "24_Stehtische_mit_Hussen",
  "nr": 24,
  "titel": "10 Stehtische mit 10 Hussen Gastro Event",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "10 Stehtische inklusive 10 passender Hussen, aus Betriebsauflösung. Klappbar, platzsparend zu lagern. Für Events, Feiern und Catering. Gepflegter Zustand. Abgabe im Posten. Abholung.",
  "preis": 480,
  "vb": true,
  "stand": "Verkauft",
  "fotos": [
   "24_Stehtische_mit_Hussen__IMG_6054.jpg",
   "24_Stehtische_mit_Hussen__IMG_6055.jpg"
  ]
 },
 {
  "id": "25_Servietten_Grossposten",
  "nr": 25,
  "titel": "9000 Servietten weiß neu Großposten Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Neu, originalverpackt",
  "beschreibung": "9.000 Servietten in Weiß, neu und originalverpackt, aus Betriebsauflösung. Format 25 x 30 cm, Packungen à 4 x 250 Stück (Papstar). Abgabe im Posten. Abholung.",
  "preis": 180,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "25_Servietten_Grossposten__IMG_6056.jpg",
   "25_Servietten_Grossposten__IMG_6057.jpg"
  ]
 },
 {
  "id": "26_Glaeser_klein_Posten",
  "nr": 26,
  "titel": "Blumenvasen Posten klein Gastro ca. 40 Stück",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Posten kleiner Blumenvasen aus Betriebsauflösung, in Transportkiste. Abholung.",
  "preis": 40,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "26_Glaeser_klein_Posten__IMG_6058.jpg",
   "26_Glaeser_klein_Posten__IMG_6059.jpg",
   "26_Glaeser_klein_Posten__IMG_6060.jpg"
  ]
 },
 {
  "id": "27_Nitro_Coffee_Keg_64",
  "nr": 27,
  "titel": "Nitro Coffee Keg 64 Edelstahl Cold Brew Dispenser",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Nitro Coffee Keg 64 aus Edelstahl mit Zapfhahn, inklusive Originalkarton und Reinigungsbürste. Für Nitro Cold Brew. Aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 140,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "27_Nitro_Coffee_Keg_64__IMG_6062.jpg",
   "27_Nitro_Coffee_Keg_64__IMG_6115.jpg",
   "27_Nitro_Coffee_Keg_64__IMG_6116.jpg"
  ]
 },
 {
  "id": "28_Sahnesiphon_und_N2O_Kapseln",
  "nr": 28,
  "titel": "Sahnesiphon Gastro 2 Stück plus iSi N2O Kapseln",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Zwei Sahnesiphons (Edelstahl und verchromt) plus zwei Packungen iSi N2O Kapseln, teils neu. Aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 95,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "28_Sahnesiphon_und_N2O_Kapseln__IMG_6061.jpg",
   "28_Sahnesiphon_und_N2O_Kapseln__IMG_6063.jpg",
   "28_Sahnesiphon_und_N2O_Kapseln__IMG_6064.jpg",
   "28_Sahnesiphon_und_N2O_Kapseln__IMG_6065.jpg"
  ]
 },
 {
  "id": "29_Dosiertrichter_mit_Staender",
  "nr": 29,
  "titel": "Dosiertrichter Edelstahl mit Ständer Konditorei",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Dosiertrichter (Teigtrichter) aus Edelstahl inklusive Standfuß und Ersatzverschlüssen. Für Konditorei und Bäckerei. Aus Betriebsauflösung. Abholung.",
  "preis": 65,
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
  "preis": 25,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "30_Kastenform_lang_Aluminium__IMG_6069.jpg",
   "30_Kastenform_lang_Aluminium__IMG_6070.jpg"
  ]
 },
 {
  "id": "31_Tabletts_rutschhemmend_48Stk",
  "nr": 31,
  "titel": "48 rutschhemmende Tabletts 30x41 cm Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "48 rutschhemmende Serviertabletts im Format 30 x 41 cm, aus Betriebsauflösung. Gebraucht, gereinigt, alle einsatzbereit. Abgabe im Posten. Abholung.",
  "preis": 240,
  "vb": true,
  "stand": "Verkauft",
  "fotos": [
   "31_Tabletts_rutschhemmend_48Stk__IMG_6071.jpg"
  ]
 },
 {
  "id": "32_Zuckerstreuer_Glas",
  "nr": 32,
  "titel": "Zuckerstreuer Glas mit Edelstahldeckel Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Zuckerstreuer aus Glas mit Edelstahldeckel, Gastroausführung. Aus Betriebsauflösung.",
  "preis": 7,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "32_Zuckerstreuer_Glas__IMG_6072.jpg"
  ]
 },
 {
  "id": "33_Milchshake_Spindelmixer",
  "nr": 33,
  "titel": "Milchshake-Mixer Spindelmixer Edelstahl Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Spindelmixer / Milchshake-Mixer in Edelstahl, Gastroausführung. Aus Betriebsauflösung, funktionsfähig. Abholung.",
  "preis": 110,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "33_Milchshake_Spindelmixer__IMG_6074.jpg"
  ]
 },
 {
  "id": "34_Kuchenformen_rund_9Stk",
  "nr": 34,
  "titel": "9 Kuchenformen rund Ø 34 cm Aluminium",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "9 runde Kuchenformen aus Aluminium, Ø ca. 34 cm bei 4,5 cm Höhe, aus Betriebsauflösung. Gebraucht, gut erhalten. Abgabe im Posten. Abholung oder Versand.",
  "preis": 40,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "34_Kuchenformen_rund_9Stk__IMG_6075.jpg",
   "34_Kuchenformen_rund_9Stk__IMG_6076.jpg"
  ]
 },
 {
  "id": "35_Portionierschaufeln_Kunststoff",
  "nr": 35,
  "titel": "Portionierschaufeln Kunststoff Set Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Set Portionier-/Mehlschaufeln aus weißem Kunststoff, Gastroqualität. Aus Betriebsauflösung.",
  "preis": 8,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "35_Portionierschaufeln_Kunststoff__IMG_6077.jpg"
  ]
 },
 {
  "id": "36_Backrahmen_Tortenringe_Posten",
  "nr": 36,
  "titel": "Backrahmen und Winkelbleche Edelstahl Posten",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Großer Posten Backrahmen, Tortenringe und Formen aus Edelstahl in verschiedenen Größen. Aus Betriebsauflösung. Abgabe komplett. Abholung.",
  "preis": 150,
  "vb": true,
  "stand": "Verkauft",
  "fotos": [
   "36_Backrahmen_Tortenringe_Posten__IMG_6078.jpg",
   "36_Backrahmen_Tortenringe_Posten__IMG_6079.jpg",
   "36_Backrahmen_Tortenringe_Posten__IMG_6080.jpg",
   "36_Backrahmen_Tortenringe_Posten__IMG_6081.jpg"
  ]
 },
 {
  "id": "37_Muenzzaehler",
  "nr": 37,
  "titel": "Münzzähler Münzsortierer elektrisch Kasse",
  "gruppe": "Büro & Technik",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Elektrischer Münzzähler und -sortierer mit Display und Sortierschalen, inklusive Anleitung. Aus Betriebsauflösung, funktionsfähig. Abholung oder Versand.",
  "preis": 100,
  "vb": true,
  "stand": "Verkauft",
  "fotos": [
   "37_Muenzzaehler__IMG_6082.jpg",
   "37_Muenzzaehler__IMG_6083.jpg",
   "37_Muenzzaehler__IMG_6084.jpg"
  ]
 },
 {
  "id": "38_Geldscheinzaehler",
  "nr": 38,
  "titel": "Geldscheinzähler mit Echtheitsprüfung Kasse",
  "gruppe": "Büro & Technik",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Geldscheinzählmaschine mit Display und Echtheitsprüfung. Aus Betriebsauflösung, funktionsfähig. Abholung oder Versand.",
  "preis": 85,
  "vb": true,
  "stand": "Verkauft",
  "fotos": [
   "38_Geldscheinzaehler__IMG_6085.jpg",
   "38_Geldscheinzaehler__IMG_6086.jpg"
  ]
 },
 {
  "id": "39_Suppenkocher_Alaska",
  "nr": 39,
  "titel": "Alaska Suppenkocher Soup Maker Edelstahl",
  "gruppe": "Haushaltsgeräte",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Alaska Suppenkocher / Soup Maker mit Edelstahlbehälter. Aus Betriebsauflösung, funktionsfähig. Abholung oder Versand.",
  "preis": 40,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "39_Suppenkocher_Alaska__IMG_6087.jpg",
   "39_Suppenkocher_Alaska__IMG_6088.jpg"
  ]
 },
 {
  "id": "40_Stabmixer_MP450_Combi",
  "nr": 40,
  "titel": "Stabmixer MP 450 Combi Profi Küchenmixer",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Profi-Stabmixer MP 450 Combi mit Schneidstab und Schneebesen-Aufsatz. Aus Betriebsauflösung, funktionsfähig. Abholung oder Versand.",
  "preis": 320,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "40_Stabmixer_MP450_Combi__IMG_6089.jpg",
   "40_Stabmixer_MP450_Combi__IMG_6090.jpg"
  ]
 },
 {
  "id": "41_Gitterroste_Edelstahl",
  "nr": 41,
  "titel": "Gitterroste Edelstahl 2 Stück Ofenzubehör",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Zwei Gitterroste aus Edelstahl, Ofen-/Kühlzubehör. Aus Betriebsauflösung. Abholung.",
  "preis": 18,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "41_Gitterroste_Edelstahl__IMG_6091.jpg",
   "41_Gitterroste_Edelstahl__IMG_6092.jpg"
  ]
 },
 {
  "id": "42_Kupferkessel_Konditorei",
  "nr": 42,
  "titel": "Kupferkessel Konditorei Zuckerkessel antik",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, Gebrauchsspuren",
  "beschreibung": "Kupferkessel für Konditorei/Zuckerarbeiten mit zwei Griffen. Patina und Gebrauchsspuren, siehe Foto. Aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 110,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "42_Kupferkessel_Konditorei__IMG_6093.jpg"
  ]
 },
 {
  "id": "43_Ofenhandschuhe_Topflappen",
  "nr": 43,
  "titel": "Ofenhandschuhe & Topflappen Set Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Set aus Ofenhandschuhen und Topflappen, hitzebeständig, Gastroqualität. Aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 15,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "43_Ofenhandschuhe_Topflappen__IMG_6094.jpg",
   "43_Ofenhandschuhe_Topflappen__IMG_6095.jpg",
   "43_Ofenhandschuhe_Topflappen__IMG_6096.jpg"
  ]
 },
 {
  "id": "44_Waffeleisen_doppelt",
  "nr": 44,
  "titel": "Waffeleisen Gastro belgische Waffeln",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Waffeleisen für belgische Waffeln, Gastroausführung mit zwei Thermostaten. Aus Betriebsauflösung, funktionsfähig. Abholung.",
  "preis": 200,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "44_Waffeleisen_doppelt__IMG_6097.jpg",
   "44_Waffeleisen_doppelt__IMG_6098.jpg"
  ]
 },
 {
  "id": "45_Edelstahlbecher_Set",
  "nr": 45,
  "titel": "Edelstahlbecher Messbecher Set Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Set Edelstahlbecher / Messbecher mit Henkel, Gastroqualität. Aus Betriebsauflösung.",
  "preis": 15,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "45_Edelstahlbecher_Set__IMG_6099.jpg"
  ]
 },
 {
  "id": "46_Eiswannen_Edelstahl_5L_52Stk",
  "nr": 46,
  "titel": "52 Eiswannen Edelstahl 5 L Gastro Speiseeis",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "52 Eiswannen aus Edelstahl mit 5 Liter Fassungsvermögen, aus Betriebsauflösung. Für Speiseeisvitrinen und Eistheken. Gebraucht, gereinigt, alle einsatzbereit. Passende Silikondeckel sind separat im Angebot. Abgabe im Posten. Abholung.",
  "preis": 400,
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
  "id": "47_Halterung_Kunststoff_weiss",
  "nr": 47,
  "titel": "Halterung Kunststoff weiß mit Gummifixierungen",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht",
  "beschreibung": "Halterung bzw. Schiene aus weißem Kunststoff mit zwei Gummifixierungen, aus Betriebsauflösung. Vermutlich Wand- oder Regalhalterung. Bei Interesse gerne nachfragen, wir schauen vor Ort nach Maßen. Abholung oder Versand.",
  "preis": 25,
  "vb": false,
  "stand": "Verfügbar",
  "fotos": [
   "47_Halterung_Kunststoff_weiss__IMG_6103.jpg"
  ]
 },
 {
  "id": "48_Absperrpfosten_mit_Gurtband",
  "nr": 48,
  "titel": "Absperrpfosten Edelstahl Personenleitsystem",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Absperrpfosten in Edelstahloptik mit ausziehbarem Gurtband (rot), schwerer Standfuß. Aus Betriebsauflösung. Abholung.",
  "preis": 55,
  "vb": true,
  "stand": "Verkauft",
  "fotos": [
   "48_Absperrpfosten_mit_Gurtband__IMG_6104.jpg",
   "48_Absperrpfosten_mit_Gurtband__IMG_6105.jpg"
  ]
 },
 {
  "id": "49_Glaeser_Boston_OVP",
  "nr": 49,
  "titel": "Bormioli Boston Glastassen 0,2 L 24 Stück neu OVP",
  "gruppe": "Gastronomie",
  "zustand": "Neu, OVP",
  "beschreibung": "Boston Gläser, Tempered, 24er Karton, neu und ungeöffnet. Aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 32,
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
  "titel": "18 Backbleche Aluminium 60x40x5 cm Gastro Bäckerei",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "18 Backbleche aus Aluminium im Normmaß 60 x 40 x 5 cm, aus Betriebsauflösung. Passend für alle gängigen Gastro- und Bäckereiöfen mit 60x40-Einschub. Gebraucht, mit Gebrauchsspuren, alle stabil und einsatzbereit. Abgabe im Posten, Abholung.",
  "preis": 250,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "50_Backbleche_Aluminium_60x40__IMG_6109.jpg",
   "50_Backbleche_Aluminium_60x40__IMG_6110.jpg",
   "50_Backbleche_Aluminium_60x40__IMG_6111.jpg"
  ]
 },
 {
  "id": "51_Teelichtglaeser_rosa",
  "nr": 51,
  "titel": "Teelichtgläser rosa mit Goldrand 2 Stück Deko",
  "gruppe": "Haus & Deko",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Zwei Teelichtgläser in Rosa mit Goldrand, Gastro-/Tischdeko. Aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 8,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "51_Teelichtglaeser_rosa__IMG_6112.jpg"
  ]
 },
 {
  "id": "52_VEGA_Base_Scudo_Karton",
  "nr": 52,
  "titel": "VEGA Base Scudo Argento - Karton ungeöffnet",
  "gruppe": "Gastronomie",
  "zustand": "Neu, OVP",
  "beschreibung": "Originalkarton VEGA Base Scudo Argento/Silver, Art. 5405400000VEG.",
  "preis": null,
  "vb": false,
  "stand": "Verfügbar",
  "fotos": [
   "52_VEGA_Base_Scudo_Karton__IMG_6113.jpg"
  ]
 },
 {
  "id": "53_Apero_Sets_Bambus",
  "nr": 53,
  "titel": "20 Apero-Sets Bambusbrett mit 4 Schälchen",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "20 Apero-Sets aus Betriebsauflösung, je Set ein Bambusbrett mit Schiefereinlage und 4 Porzellanschälchen mit Bambuslöffeln. Für Tapas, Fingerfood und Dessertvariationen. Gepflegter Zustand. Abgabe im Posten. Abholung.",
  "preis": 180,
  "vb": true,
  "stand": "Verkauft",
  "fotos": [
   "53_Apero_Sets_Bambus__IMG_6117.jpg",
   "53_Apero_Sets_Bambus__IMG_6118.jpg",
   "53_Apero_Sets_Bambus__IMG_6119.jpg"
  ]
 },
 {
  "id": "54_Schieferplatten_3_Mulden",
  "nr": 54,
  "titel": "Schieferplatte mit 3 Mulden Servierplatte Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Servierplatte aus Schiefer mit drei runden Mulden, z. B. für Dips oder Amuse-Gueule. Aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 10,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "54_Schieferplatten_3_Mulden__IMG_6120.jpg",
   "54_Schieferplatten_3_Mulden__IMG_6121.jpg"
  ]
 },
 {
  "id": "55_Gluehweinautomat_OVP",
  "nr": 55,
  "titel": "Glühweinautomat Heißgetränkespender neu OVP",
  "gruppe": "Gastronomie",
  "zustand": "Neu, OVP",
  "beschreibung": "Glühweinautomat / Heißgetränkespender, neu im Originalkarton. Aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 40,
  "vb": true,
  "stand": "Verkauft",
  "fotos": [
   "55_Gluehweinautomat_OVP__IMG_6122.jpg"
  ]
 },
 {
  "id": "56_Wasserkocher_Russell_Hobbs_OVP",
  "nr": 56,
  "titel": "Russell Hobbs Wasserkocher Precision Control OVP",
  "gruppe": "Haushaltsgeräte",
  "zustand": "Neu, OVP",
  "beschreibung": "Russell Hobbs Wasserkocher mit Precision Control und Temperaturwahl, neu im Originalkarton. Aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 38,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "56_Wasserkocher_Russell_Hobbs_OVP__IMG_6123.jpg"
  ]
 },
 {
  "id": "57_Getraenkespender_Ernesto_OVP",
  "nr": 57,
  "titel": "Ernesto Getränkespender mit Zapfhahn neu OVP",
  "gruppe": "Haushaltsgeräte",
  "zustand": "Neu, OVP",
  "beschreibung": "Ernesto Getränkespender aus Glas mit Zapfhahn, neu im Originalkarton. Aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 18,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "57_Getraenkespender_Ernesto_OVP__IMG_6124.jpg"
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
  "id": "61_Eierbecher_Butlers_OVP",
  "nr": 61,
  "titel": "Butlers Eierbecher Sphere neu OVP 2 Kartons",
  "gruppe": "Haus & Deko",
  "zustand": "Neu, OVP",
  "beschreibung": "Zwei Kartons Butlers Eierbecher 'Sphere' (dunkelgrün und hellrosa), je 6 Stück im Innenkarton, neu und ungeöffnet. Aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 25,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "61_Eierbecher_Butlers_OVP__IMG_6131.jpg",
   "61_Eierbecher_Butlers_OVP__IMG_6132.jpg"
  ]
 },
 {
  "id": "62_Blechstaender_Aluminium",
  "nr": 62,
  "titel": "Blechständer Aluminium Regal für Backbleche",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Blechständer aus Aluminium zur Aufnahme von Backblechen. Aus Betriebsauflösung. Abholung.",
  "preis": 70,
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
  "id": "64_Stielkasserolle_neu",
  "nr": 64,
  "titel": "Stielkasserolle Edelstahl neu Gastro Topf",
  "gruppe": "Gastronomie",
  "zustand": "Neu",
  "beschreibung": "Stielkasserolle aus Edelstahl, neu mit Schutzfolie am Griff. Aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 20,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "64_Stielkasserolle_neu__IMG_6140.jpg"
  ]
 },
 {
  "id": "65_Stalgast_Topfdeckel",
  "nr": 65,
  "titel": "Stalgast Topfdeckel Edelstahl 2 Stück",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Zwei Topfdeckel aus Edelstahl, Marke Stalgast. Aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 14,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "65_Stalgast_Topfdeckel__IMG_6141.jpg",
   "65_Stalgast_Topfdeckel__IMG_6142.jpg"
  ]
 },
 {
  "id": "66_Teller_weiss_flach",
  "nr": 66,
  "titel": "Teller weiß flach Gastro Posten",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Posten flache Teller weiß, Gastroqualität. Aus Betriebsauflösung.",
  "preis": null,
  "vb": false,
  "stand": "Verkauft",
  "fotos": [
   "66_Teller_weiss_flach__IMG_6143.jpg"
  ]
 },
 {
  "id": "67_Pastateller_tief_weiss",
  "nr": 67,
  "titel": "42 Suppenteller weiß tief Gastro Posten",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "42 tiefe Suppenteller in Weiß, aus Betriebsauflösung. Gebraucht, gespült, ohne Absplitterungen. Abgabe im Posten. Abholung.",
  "preis": 35,
  "vb": true,
  "stand": "Verkauft",
  "fotos": [
   "67_Pastateller_tief_weiss__IMG_6145.jpg",
   "67_Pastateller_tief_weiss__IMG_6146.jpg"
  ]
 },
 {
  "id": "68_Geschirr_Pulsiva_Tassen",
  "nr": 68,
  "titel": "Pulsiva Tassen mit Untertassen weiß Gastro Posten",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Posten Pulsiva Gastro-Geschirr: Tassen in verschiedenen Größen mit passenden Untertassen, weiß. Bodenstempel siehe Detailfotos. Aus Betriebsauflösung. Abholung.",
  "preis": 55,
  "vb": true,
  "stand": "Verkauft",
  "fotos": [
   "68_Geschirr_Pulsiva_Tassen__IMG_6147.jpg",
   "68_Geschirr_Pulsiva_Tassen__IMG_6148.jpg",
   "68_Geschirr_Pulsiva_Tassen__IMG_6149.jpg",
   "68_Geschirr_Pulsiva_Tassen__IMG_6150.jpg",
   "68_Geschirr_Pulsiva_Tassen__IMG_6151.jpg",
   "68_Geschirr_Pulsiva_Tassen__IMG_6152.jpg",
   "68_Geschirr_Pulsiva_Tassen__IMG_6153.jpg"
  ]
 },
 {
  "id": "69_VEGA_Teller_weiss",
  "nr": 69,
  "titel": "21 VEGA Teller weiß 13x29 cm Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "21 VEGA Teller in Weiß, Format 13 x 29 cm (schmale, längliche Form), aus Betriebsauflösung. Gebraucht, gespült, ohne Absplitterungen. Abgabe im Posten. Abholung.",
  "preis": 63,
  "vb": true,
  "stand": "Verkauft",
  "fotos": [
   "69_VEGA_Teller_weiss__IMG_6154.jpg",
   "69_VEGA_Teller_weiss__IMG_6155.jpg",
   "69_VEGA_Teller_weiss__IMG_6156.jpg"
  ]
 },
 {
  "id": "70_Milchkaennchen_Edelstahl",
  "nr": 70,
  "titel": "Milchkännchen Edelstahl Barista Posten ca. 8 Stk",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Posten Milchkännchen aus Edelstahl in verschiedenen Größen, teils mit Thermometeraufnahme. Aus Betriebsauflösung. Abholung.",
  "preis": 48,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "70_Milchkaennchen_Edelstahl__IMG_6157.jpg",
   "70_Milchkaennchen_Edelstahl__IMG_6158.jpg",
   "70_Milchkaennchen_Edelstahl__IMG_6159.jpg",
   "70_Milchkaennchen_Edelstahl__IMG_6160.jpg",
   "70_Milchkaennchen_Edelstahl__IMG_6161.jpg"
  ]
 },
 {
  "id": "71_Kellnerboersen_Leder",
  "nr": 71,
  "titel": "Kellnerbörsen Leder 3 Stück Gastro Service",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Drei Kellnerbörsen aus Leder mit Münzfach und Scheinfach. Aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 35,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "71_Kellnerboersen_Leder__IMG_6162.jpg",
   "71_Kellnerboersen_Leder__IMG_6163.jpg",
   "71_Kellnerboersen_Leder__IMG_6164.jpg"
  ]
 },
 {
  "id": "72_Serviettenspender_Edelstahl",
  "nr": 72,
  "titel": "Handtuchspender Edelstahl Wandmontage Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Handtuchspender aus Edelstahl für Wandmontage. Aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 25,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "72_Serviettenspender_Edelstahl__IMG_6165.jpg",
   "72_Serviettenspender_Edelstahl__IMG_6166.jpg",
   "72_Serviettenspender_Edelstahl__IMG_6167.jpg"
  ]
 },
 {
  "id": "73_Servierbretter_Bambus",
  "nr": 73,
  "titel": "Servierbretter Bambus Posten Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Posten Servier-/Schneidebretter aus Bambus in verschiedenen Formen. Aus Betriebsauflösung. Abholung.",
  "preis": 50,
  "vb": true,
  "stand": "Verkauft",
  "fotos": [
   "73_Servierbretter_Bambus__IMG_6168.jpg",
   "73_Servierbretter_Bambus__IMG_6169.jpg",
   "73_Servierbretter_Bambus__IMG_6170.jpg",
   "73_Servierbretter_Bambus__IMG_6171.jpg"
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
  "id": "75_Acrylaufsteller_Spuckschutz",
  "nr": 75,
  "titel": "Acrylglas Aufsteller Spuckschutz Theke",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Aufsteller aus Acrylglas, nutzbar als Spuckschutz oder Prospekthalter an der Theke. Aus Betriebsauflösung. Abholung.",
  "preis": 28,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "75_Acrylaufsteller_Spuckschutz__IMG_6174.jpg"
  ]
 },
 {
  "id": "76_Sonnenschirmstaender_Florabest_OVP",
  "nr": 76,
  "titel": "Florabest Granit-Sonnenschirmständer neu OVP",
  "gruppe": "Haus & Deko",
  "zustand": "Neu, OVP",
  "beschreibung": "Florabest Granit-Sonnenschirmständer, neu im Originalkarton. Aus Betriebsauflösung. Abholung.",
  "preis": 20,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "76_Sonnenschirmstaender_Florabest_OVP__IMG_6191.jpg"
  ]
 },
 {
  "id": "77_Lampenschirm_Draht_schwarz",
  "nr": 77,
  "titel": "Lampenschirm Drahtgeflecht schwarz Industrial",
  "gruppe": "Lampen & Licht",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Lampenschirm aus schwarzem Drahtgeflecht im Industrial-Stil. Aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 14,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "77_Lampenschirm_Draht_schwarz__IMG_6192.jpg"
  ]
 },
 {
  "id": "78_Salamander_HENDI",
  "nr": 78,
  "titel": "HENDI Salamander Grill Gastro Überbackgerät",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "HENDI Salamander / Überbackgerät mit höhenverstellbarem Rost. Aus Betriebsauflösung, funktionsfähig. Abholung.",
  "preis": 320,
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
  "preis": null,
  "vb": false,
  "stand": "Verfügbar",
  "fotos": [
   "79_Regalboeden_weiss__IMG_6196.jpg",
   "79_Regalboeden_weiss__IMG_6197.jpg"
  ]
 },
 {
  "id": "80_Kuehlschrank_Beko",
  "nr": 80,
  "titel": "Beko Kühlschrank weiß freistehend",
  "gruppe": "Haushaltsgeräte",
  "zustand": "Gebraucht, funktionsfähig",
  "beschreibung": "2x Beko Kühlschrank in Weiß, freistehend, mit Gemüsefach. Aus Betriebsauflösung, funktionsfähig. Abholung.",
  "preis": 120,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "80_Kuehlschrank_Beko__IMG_6198.jpg",
   "80_Kuehlschrank_Beko__IMG_6199.jpg",
   "80_Kuehlschrank_Beko__IMG_6200.jpg"
  ]
 },
 {
  "id": "81_Backofen_UNOX_SHOPPro_TOUCH_Untergestell",
  "nr": 81,
  "titel": "UNOX BAKERLUX SHOP.Pro TOUCH Backofen mit Untergestell",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "UNOX BAKERLUX SHOP.Pro Heißluftofen mit TOUCH-Bedienpanel, auf passendem Edelstahl-Untergestell mit Blechauszügen. Aus Betriebsauflösung, bis zuletzt im Einsatz. Mit Bedampfung. Abholung, Besichtigung nach Absprache.",
  "preis": null,
  "vb": false,
  "stand": "Verkauft",
  "fotos": [
   "81_Backofen_UNOX_SHOPPro_TOUCH_Untergestell__IMG_6017.jpg",
   "81_Backofen_UNOX_SHOPPro_TOUCH_Untergestell__IMG_6018.jpg"
  ]
 },
 {
  "id": "82_Kaffeemuehlen_Markibar_2Stk",
  "nr": 82,
  "titel": "2 Kaffeemühlen Markibar Espressomühle Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Zwei Espressomühlen Markibar mit automatischer 1- und 2-Shot-Dosierung, aus Betriebsauflösung. Bis zuletzt im täglichen Café-Betrieb, gepflegt und funktionsfähig. Neupreis lag bei rund 1.780 EUR je Mühle. Abgabe einzeln oder zusammen. Abholung, Test vor Ort möglich.",
  "preis": 1200,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "82_Kaffeemuehlen_Markibar_2Stk__IMG_9012.jpg"
  ]
 },
 {
  "id": "83_Orangensaftpresse_Maxima",
  "nr": 83,
  "titel": "Automatische Orangensaftpresse Maxima 09360000",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Automatische Orangensaftpresse Maxima 09360000 aus Betriebsauflösung. Vollautomatischer Einzug, Edelstahlgehäuse. Funktionsfähig. Neupreis netto rund 958 EUR. Abholung, Besichtigung nach Absprache.",
  "preis": 500,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "83_Orangensaftpresse_Maxima__IMG_9007.jpg"
  ]
 },
 {
  "id": "84_Kuehltisch_METRO_Professional",
  "nr": 84,
  "titel": "METRO Professional Kühltisch Umluftkühlung 2026",
  "gruppe": "Gastronomie",
  "zustand": "Neuwertig",
  "beschreibung": "METRO Professional Kühltisch mit Umluftkühlung, gekauft 05/2026, also nur wenige Monate im Einsatz. Neuwertiger Zustand. Neupreis 1.100 EUR. Aus Betriebsauflösung. Abholung, Verladung nach Absprache.",
  "preis": 800,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "84_Kuehltisch_METRO_Professional__IMG_9008.jpg"
  ]
 },
 {
  "id": "85_Speiseeiswagen_GGM_SPEWHA3",
  "nr": 85,
  "titel": "GGM Speiseeiswagen SPEWHA3 7x5 L mit Waschbecken",
  "gruppe": "Gastronomie",
  "zustand": "Nahezu neuwertig",
  "beschreibung": "GGM Gastro Speiseeiswagen SPEWHA3, 1570 mm breit, für 7 Eisbehälter à 5 Liter, mit integriertem Waschbecken. Nahezu neuwertiger Zustand. Ideal für Events, Märkte oder als mobile Eistheke. Aus Betriebsauflösung. Abholung, Verladung nach Absprache.",
  "preis": 2100,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": []
 },
 {
  "id": "86_Silikondeckel_Eiswannen_50Stk",
  "nr": 86,
  "titel": "50 Silikondeckel für Eiswannen 5 L Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "50 Silikondeckel passend für Eiswannen mit 5 Liter Inhalt, aus Betriebsauflösung. Gebraucht, gereinigt, alle verwendbar. Passend zu den ebenfalls angebotenen Edelstahl-Eiswannen. Abgabe im Posten. Abholung oder Versand.",
  "preis": 200,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "86_Silikondeckel_Eiswannen_50Stk__IMG_6532.jpg"
  ]
 },
 {
  "id": "87_Eiswuerfelbereiter_SK60FF",
  "nr": 87,
  "titel": "Eiswürfelbereiter SK-60FF 60 kg/24 h Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht",
  "beschreibung": "Eiswürfelbereiter SK-60FF mit einer Leistung von 60 kg in 24 Stunden, aus Betriebsauflösung. Abholung, Besichtigung nach Absprache.",
  "preis": 250,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": []
 },
 {
  "id": "88_Stapelstuehle_Siesta_Maya_72Stk",
  "nr": 88,
  "titel": "72 Stapelstühle Siesta Exclusive Maya Dark Grey",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "72 Stapelstühle Siesta Exclusive Maya in Dark Grey, aus Betriebsauflösung. Stapelbar, wetterfest, für Innen- und Außenbereich geeignet. Gepflegter Zustand. Abgabe bevorzugt im Posten, Teilmengen nach Absprache. Abholung. 15€/Stück",
  "preis": 15,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "88_Stapelstuehle_Siesta_Maya_72Stk__IMG_9005.jpg",
   "88_Stapelstuehle_Siesta_Maya_72Stk__IMG_9013.jpg"
  ]
 },
 {
  "id": "89_Stapelstuehle_Siesta_Cross_28Stk",
  "nr": 89,
  "titel": "28 Stapelstühle Siesta Exclusive Cross 254 schwarz",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "28 Stapelstühle Siesta Exclusive Cross 254 in Schwarz, aus Betriebsauflösung. Stapelbar, wetterfest, für Innen- und Außenbereich. Gepflegter Zustand. Abgabe bevorzugt im Posten. Abholung.",
  "preis": 700,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "89_Stapelstuehle_Siesta_Cross_28Stk__IMG_9006.jpg",
   "89_Stapelstuehle_Siesta_Cross_28Stk__IMG_6607.jpg",
   "89_Stapelstuehle_Siesta_Cross_28Stk__IMG_6608.jpg"
  ]
 },
 {
  "id": "90_Stapelstuehle_Kunststoff_12Stk",
  "nr": 90,
  "titel": "12 Stapelstühle Kunststoff dunkelgrün Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "12 Stapelstühle aus Kunststoff in Dunkelgrün/Oliv, aus Betriebsauflösung. Stapelbar, für Innen- und Außenbereich. Abgabe im Posten. Abholung.",
  "preis": 330,
  "vb": true,
  "stand": "Reserviert",
  "fotos": [
   "90_Stapelstuehle_Kunststoff_12Stk__IMG_9002.jpg",
   "90_Stapelstuehle_Kunststoff_12Stk__IMG_9010.jpg"
  ]
 },
 {
  "id": "91_Klappstuehle_Holz_6Stk",
  "nr": 91,
  "titel": "6 Klappstühle Holz mit Stoffbespannung neuwertig",
  "gruppe": "Haus & Deko",
  "zustand": "Neuwertig",
  "beschreibung": "6 Klapp- bzw. Liegestühle aus Holz mit Stoffbespannung, neuwertiger Zustand. Aus Betriebsauflösung. Abholung. 25€/Stück",
  "preis": 25,
  "vb": false,
  "stand": "Verfügbar",
  "fotos": [
   "91_Klappstuehle_Holz_6Stk__IMG_6616.jpg",
   "91_Klappstuehle_Holz_6Stk__IMG_6617.jpg",
   "91_Klappstuehle_Holz_6Stk__IMG_6618.jpg",
   "91_Klappstuehle_Holz_6Stk__IMG_6619.jpg"
  ]
 },
 {
  "id": "92_Gastronomietische_10Stk",
  "nr": 92,
  "titel": "10 Gastronomietische quadratisch Holzoptik",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "10 Gastronomietische, quadratisch, Tischplatte in Holzoptik auf schwarzem Gestell. Aus Betriebsauflösung, gepflegter Zustand. Abgabe im Posten oder einzeln. Abholung.",
  "preis": 800,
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
  "id": "93_Tische_Aussenbereich_5Stk",
  "nr": 93,
  "titel": "5 Tische für den Außenbereich Gastronomie",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "5 Tische für den Außenbereich aus Betriebsauflösung. Wetterfest. Abholung.",
  "preis": null,
  "vb": false,
  "stand": "Verfügbar",
  "fotos": []
 },
 {
  "id": "94_Filterkaffeemaschine_METRO",
  "nr": 94,
  "titel": "METRO Filterkaffeemaschine Edelstahl mit Glaskanne",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "METRO Filterkaffeemaschine aus Edelstahl mit Glaskanne, aus Betriebsauflösung. Funktionsfähig. Abholung oder Versand.",
  "preis": 70,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "94_Filterkaffeemaschine_METRO__IMG_9001.jpg"
  ]
 },
 {
  "id": "95_Chafing_Dishes_4Stk",
  "nr": 95,
  "titel": "4 Chafing Dishes Speisenwärmer 2x OVP neuwertig",
  "gruppe": "Gastronomie",
  "zustand": "Neuwertig",
  "beschreibung": "4 Chafing Dishes (Speisenwärmer) aus Betriebsauflösung. Zwei davon original verpackt und ungeöffnet, eines unbenutzt, eines einmal benutzt. Für Buffets und Catering. Abgabe im Posten oder einzeln. Abholung oder Versand.",
  "preis": 140,
  "vb": true,
  "stand": "Verkauft",
  "fotos": []
 },
 {
  "id": "96_Sektglaeser_IKEA_SVALKA_57Stk",
  "nr": 96,
  "titel": "57 Sektgläser IKEA SVALKA Sektkelche",
  "gruppe": "Haus & Deko",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "57 Sektgläser der Serie IKEA SVALKA aus Betriebsauflösung. Gebraucht, gespült, ohne Sprünge. Abgabe im Posten. Abholung.",
  "preis": 45,
  "vb": true,
  "stand": "Verkauft",
  "fotos": []
 },
 {
  "id": "97_Doppelkammer_Pizzaofen",
  "nr": 97,
  "titel": "Doppelkammer-Pizzaofen Gastro zwei Backkammern",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht",
  "beschreibung": "Doppelkammer-Pizzaofen aus Betriebsauflösung, zwei getrennt beheizbare Backkammern. Abholung, Verladung nach Absprache.",
  "preis": null,
  "vb": false,
  "stand": "Verfügbar",
  "fotos": []
 },
 {
  "id": "98_Bartscher_Grill",
  "nr": 98,
  "titel": "Bartscher Grill Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht",
  "beschreibung": "Hendi Salamander aus Betriebsauflösung. Abholung.",
  "preis": 180,
  "vb": false,
  "stand": "Verfügbar",
  "fotos": []
 },
 {
  "id": "99_Induktionskochfelder_METRO_GIC3140",
  "nr": 99,
  "titel": "2 Induktionskochfelder METRO GIC3140 3500 W",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Zwei Induktionskochfelder METRO Professional GIC3140 mit je 3.500 Watt, aus Betriebsauflösung. Funktionsfähig. Abgabe einzeln oder zusammen. Abholung oder Versand.",
  "preis": 180,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": []
 },
 {
  "id": "100_Bonrollen_58mm_68Stk",
  "nr": 100,
  "titel": "68 Bonrollen 58 mm Thermopapier neu",
  "gruppe": "Büro & Technik",
  "zustand": "Neu",
  "beschreibung": "68 Bonrollen aus Thermopapier, 58 mm Breite, neu und ungeöffnet. Aus Betriebsauflösung. Passend für die gängigen Bondrucker im Kassenbereich. Abgabe im Posten. Abholung oder Versand.",
  "preis": 40,
  "vb": true,
  "stand": "Verkauft",
  "fotos": []
 },
 {
  "id": "101_Eiswuerfelbehaelter_4L",
  "nr": 101,
  "titel": "Eiswürfelbehälter 4 L Gastro isoliert",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Eiswürfelbehälter mit 4 Liter Fassungsvermögen aus Betriebsauflösung. Abholung oder Versand.",
  "preis": 20,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": []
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
  "fotos": []
 },
 {
  "id": "103_Teller_brauner_Rand_68Stk",
  "nr": 103,
  "titel": "68 Teller mit braunem Rand 2 Größen Gastro",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "68 Teller mit braunem Rand aus Betriebsauflösung, in zwei Größen: 57 Stück im Format 20 x 17 cm und 11 Stück im Format 30 x 22 cm. Gebraucht, gespült, ohne Absplitterungen. Abgabe im Posten. Abholung.",
  "preis": 260,
  "vb": true,
  "stand": "Verkauft",
  "fotos": [
   "103_Teller_brauner_Rand_68Stk__IMG_9004.jpg",
   "103_Teller_brauner_Rand_68Stk__IMG_9011.jpg"
  ]
 },
 {
  "id": "104_Liegestuhl_Holz_gelb",
  "nr": 104,
  "titel": "Liegestuhl Holz mit gelbem Bezug klappbar",
  "gruppe": "Haus & Deko",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Liegestuhl mit Holzgestell und gelbem Stoffbezug, klappbar. Aus Betriebsauflösung. Abholung.",
  "preis": 20,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "104_Liegestuhl_Holz_gelb__IMG_9003.jpg"
  ]
 },
 {
  "id": "105_Blechwagen_Baeckerwagen_fahrbar",
  "nr": 105,
  "titel": "Blechwagen Edelstahl fahrbar Bäckerwagen",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Fahrbarer Blech-/Bäckerwagen aus Edelstahl mit zahlreichen Einschubebenen, auf Rollen. Für Backbleche und Tabletts. Aus Betriebsauflösung. Anzahl Einschübe und genaue Maße bitte vor Kauf erfragen. Abholung.",
  "preis": 220,
  "vb": true,
  "stand": "Verkauft",
  "fotos": [
   "105_Blechwagen_Baeckerwagen_fahrbar__IMG_9014.jpg"
  ]
 },
 {
  "id": "106_GN_Behaelter_Set",
  "nr": 106,
  "titel": "GN-Behälter-Set Edelstahl diverse Tiefen",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, funktionsfähig",
  "beschreibung": "Ca. 10–13 Gastronorm-Behälter aus Edelstahl, schmales Format, unterschiedliche Tiefen, aus Betriebsauflösung. Gebrauchsspuren vorhanden, funktionell einwandfrei. Abholung.",
  "preis": 70,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "106_GN_Behaelter_Set__IMG_6530.jpg",
   "106_GN_Behaelter_Set__IMG_6531.jpg"
  ]
 },
 {
  "id": "107_Arbeitstisch_Spuelbecken",
  "nr": 107,
  "titel": "Edelstahl-Arbeitstisch mit Spülbecken",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Edelstahl-Arbeitstisch mit integriertem Spülbecken, Mischbatterie und Ablagefläche, Unterboden für GN-Behälter. Aus Betriebsauflösung. Abholung, Maße auf Anfrage.",
  "preis": 220,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "107_Arbeitstisch_Spuelbecken__IMG_6588.jpg"
  ]
 },
 {
  "id": "108_Silexa_Multitap",
  "nr": 108,
  "titel": "Silexa Multitap Barista-Milchzapfgerät",
  "gruppe": "Gastronomie",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Silexa Multitap, portioniert zwei Flüssigkeiten (z. B. Kuh-/Hafermilch) exakt auf Knopfdruck, Touchscreen-Bedienung, automatische Spülfunktion. Aus Betriebsauflösung. Abholung.",
  "preis": 2350,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "108_Silexa_Multitap__IMG_6602.jpg",
   "108_Silexa_Multitap__IMG_6603.jpg",
   "108_Silexa_Multitap__IMG_6604.jpg"
  ]
 },
 {
  "id": "109_Kinderhochstuehle_IKEA",
  "nr": 109,
  "titel": "IKEA Kinderhochstühle stapelbar 3 Stück",
  "gruppe": "Haushaltsgeräte",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "3 stapelbare Kinderhochstühle, weißer Kunststoffsitz, graue Metallbeine. Aus Betriebsauflösung. Abholung oder Versand. 10€/Stück",
  "preis": 10,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "109_Kinderhochstuehle_IKEA__IMG_6605.jpg"
  ]
 },
 {
  "id": "110_Sitzkissen_Outdoor",
  "nr": 110,
  "titel": "Outdoor-Sitzkissen hellgrün großer Posten",
  "gruppe": "Haus & Deko",
  "zustand": "Gebraucht, guter Zustand",
  "beschreibung": "Großer Posten Sitz-/Bankauflagen in Hellgrün, Stoffbezug mit Reißverschluss, abnehmbar und waschbar. Aus Betriebsauflösung. Abgabe im Posten. Abholung. 25€/Set",
  "preis": 25,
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
  "preis": 900,
  "vb": true,
  "stand": "Verfügbar",
  "fotos": [
   "111_Amitek_Stendipizza_SD42__IMG_6622.jpg",
   "111_Amitek_Stendipizza_SD42__IMG_6623.jpg",
   "111_Amitek_Stendipizza_SD42__IMG_6624.jpg"
  ]
 },
 {
  "id": "112_Schwarze_Unterbauteile",
  "nr": 112,
  "titel": "Barkühlschrank",
  "gruppe": "Haus & Deko",
  "zustand": "",
  "beschreibung": "Barkühlschrank mit 4 Schubladen und 1 Tür",
  "preis": 800,
  "vb": false,
  "stand": "Verfügbar",
  "fotos": [
   "112_Schwarze_Unterbauteile__IMG_6612.jpg",
   "112_Schwarze_Unterbauteile__IMG_6615.jpg"
  ]
 },
 {
  "id": "113_Altholz_Wandverkleidung",
  "nr": 113,
  "titel": "Altholz-Wandverkleidung",
  "gruppe": "Haus & Deko",
  "zustand": "",
  "beschreibung": "",
  "preis": null,
  "vb": false,
  "stand": "Verfügbar",
  "fotos": [
   "113_Altholz_Wandverkleidung__IMG_6621.jpg"
  ]
 },
 {
  "id": "114_Gastrotheke_Altholz_Glasfront",
  "nr": 114,
  "titel": "Gastrotheke mit Altholzverkleidung und Glasfront",
  "gruppe": "Gastronomie",
  "zustand": "",
  "beschreibung": "",
  "preis": null,
  "vb": false,
  "stand": "Verfügbar",
  "fotos": [
   "114_Gastrotheke_Altholz_Glasfront__IMG_6620.jpg"
  ]
 },
 {
  "id": "115_Pergola_Markise",
  "nr": 115,
  "titel": "Pergola-Markise",
  "gruppe": "Haus & Deko",
  "zustand": "",
  "beschreibung": "Pergola-Markise (neuwertig) 6mx3,5m",
  "preis": 800,
  "vb": false,
  "stand": "Verfügbar",
  "fotos": [
   "113_Pergola_Altholz__IMG_6581.jpg",
   "113_Pergola_Altholz__IMG_6582.jpg",
   "113_Pergola_Altholz__IMG_6583.jpg"
  ]
 }
];
