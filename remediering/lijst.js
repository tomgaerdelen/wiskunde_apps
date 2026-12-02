// Remediëringen die OPEN staan voor de leerlingen. Enkel de bestanden in deze lijst staan online.
// Openzetten: remediering/<klas>_<id>.js uploaden en hier een regel toevoegen (zie OVERDRACHT.md, sectie Remediëring).
// sem + open: datum → de pagina verbergt de remediëring vanzelf: semester 1 vanaf 1 januari, semester 2 vanaf 1 september
// (start nieuw schooljaar) na die datum. Elk schooljaar opnieuw openzetten op vraag van Tom.
window.REM_LIJST = {
  "5duHT": [
    { id: "SO1", titel: "SO 1 Begrippen i.v.m. functies", leerstof: "H1 Kenmerken van functies", v: "1.3", sem: 1, open: "2026-11-26", n: 7, pt: 19 },
    { id: "SO2", titel: "SO 2 Tweedegraads- en veeltermfuncties", leerstof: "H2 Tweedegraadsfuncties", v: "1.3", sem: 1, open: "2026-11-26", n: 7, pt: 16 },
    { id: "SO3", titel: "SO 3 Onvolledige tweedegraadsvergelijkingen", leerstof: "3.1.3 en 3.1.4", v: "1.3", sem: 1, open: "2026-11-26", n: 6, pt: 8 },
    { id: "SO4", titel: "SO 4 Tweedegraadsvergelijkingen oplossen", leerstof: "3.1.3 t.e.m. 3.1.5", v: "1.2", sem: 1, open: "2026-11-26", n: 6, pt: 11 }
  ],
  "5doSW": [
    { id: "SO1", titel: "SO 1 Begrippen i.v.m. functies", leerstof: "H1 t.e.m. symmetrie", v: "1.3", sem: 1, open: "2026-11-26", n: 8, pt: 21 },
    { id: "SO2", titel: "SO 2 Functies en transformaties", leerstof: "Rest van H1", v: "1.3", sem: 1, open: "2026-11-26", n: 6, pt: 12 },
    { id: "SO3", titel: "SO 3 Veeltermen", leerstof: "H2 Veeltermfuncties", v: "1.3", sem: 1, open: "2026-11-26", n: 6, pt: 15 },
    { id: "SO4", titel: "SO 4 Rationale functies", leerstof: "H3 Rationale functies", v: "1.4", sem: 1, open: "2026-11-26", n: 6, pt: 14 },
    { id: "SO5", titel: "SO 5 Machten en wortelfuncties", leerstof: "H4 n-demachtswortelfuncties", v: "1.2", sem: 1, open: "2026-11-26", n: 6, pt: 12 }
  ],
  "6doSW": [
    { id: "SO1", titel: "SO 1 Limieten en afgeleide", leerstof: "H8 limieten en 9.1 afgeleide", v: "1.4", sem: 1, open: "2026-11-26", n: 6, pt: 11 },
    { id: "SO2", titel: "SO 2 Afgeleide functie", leerstof: "9.2 rekenregels", v: "1.2", sem: 1, open: "2026-11-26", n: 5, pt: 12 },
    { id: "SO3", titel: "SO 3 Kettingregel", leerstof: "9.3 en 9.4.1", v: "1.2", sem: 1, open: "2026-11-26", n: 5, pt: 11 },
    { id: "SO4", titel: "SO 4 Verloop van functies", leerstof: "H10 extrema, hol/bol, extremumproblemen", v: "1.3", sem: 1, open: "2026-11-26", n: 4, pt: 13 },
    { id: "SO5", titel: "SO 5 Afgeleiden van exp en log", leerstof: "11.1", v: "1.1", sem: 1, open: "2026-11-26", n: 6, pt: 11 },
    { id: "SO6", titel: "SO 6 Verloop exp en log, goniometrische functies", leerstof: "11.1 en 11.2", v: "1.3", sem: 1, open: "2026-11-26", n: 5, pt: 12 }
  ],
  "6doTW": [
    { id: "SO1", titel: "SO 1 Afgeleiden van exp en log", leerstof: "Inverse functies, exp en log", v: "1.1", sem: 1, open: "2026-11-26", n: 5, pt: 11 },
    { id: "SO2", titel: "SO 2 Regel van de l'Hôpital", leerstof: "Onbepaalde vormen", v: "1.2", sem: 1, open: "2026-11-26", n: 3, pt: 9 },
    { id: "SO3", titel: "SO 3 Verloop van exp- en log-functies", leerstof: "Verloop, parameters, groei", v: "1.4", sem: 1, open: "2026-11-26", n: 4, pt: 10 },
    { id: "SO4", titel: "SO 4 Goniometrische functies", leerstof: "Limieten, afgeleiden, verloop", v: "1.3", sem: 1, open: "2026-11-26", n: 4, pt: 10 },
    { id: "SO5", titel: "SO 5 Cyclometrische functies", leerstof: "Domein, afgeleiden, limieten, verloop", v: "1.3", sem: 1, open: "2026-11-26", n: 5, pt: 14 },
    { id: "SO6", titel: "SO 6 Impliciet afleiden, parameterkrommen, DV", leerstof: "Impliciet, parameterkrommen, kettinglijn, DV", v: "1.3", sem: 1, open: "2026-11-26", n: 4, pt: 11 },
    { id: "SO7", titel: "SO 7 Ruimtemeetkunde", leerstof: "Vergelijkingen van rechten en vlakken", v: "1.3", sem: 1, open: "2026-11-26", n: 5, pt: 12 }
  ]
};

// Enkel voor de testlogin (Test1234): voorbereid, nog NIET open voor leerlingen. Gemaakt met remediering_testlijst.py.
window.REM_TEST_LIJST = {
  "5doSW": [
    {
      "id": "SO6",
      "titel": "SO 6 Exponentiële functies en logaritmen",
      "leerstof": "Groeifactoren omvormen, vraagstukken met exponentiële groei, grafieken van  en l",
      "v": "1.0",
      "sem": 2,
      "n": 6,
      "pt": 15
    },
    {
      "id": "SO7",
      "titel": "SO 7 Rekenregels logaritmen en exponentiële vergelijkingen",
      "leerstof": "Rekenregels van logaritmen, logaritmische functies en exponentiële vergelijkinge",
      "v": "1.0",
      "sem": 2,
      "n": 6,
      "pt": 14
    },
    {
      "id": "SO8",
      "titel": "SO 8 Rijen",
      "leerstof": "Rekenkundige en meetkundige rijen",
      "v": "1.0",
      "sem": 2,
      "n": 6,
      "pt": 14
    },
    {
      "id": "SO9",
      "titel": "SO 9 Herhaling goniometrie en radialen",
      "leerstof": "Goniometrische formules, verwante hoeken, bijzondere hoeken, graden en radialen ",
      "v": "1.0",
      "sem": 2,
      "n": 6,
      "pt": 11
    },
    {
      "id": "SO10",
      "titel": "SO 10 Goniometrische functies en vergelijkingen",
      "leerstof": "Periode en amplitude, standaardvorm, voorschrift uit een grafiek, sinusmodel en ",
      "v": "1.0",
      "sem": 2,
      "n": 6,
      "pt": 15
    },
    {
      "id": "SO11",
      "titel": "SO 11 Bewerkingen met matrices",
      "leerstof": "Som, getal keer matrix, matrixproduct, machten, transponeren en de eigenschap  (",
      "v": "1.0",
      "sem": 2,
      "n": 4,
      "pt": 9
    },
    {
      "id": "SO12",
      "titel": "SO 12 Toepassingen op matrices",
      "leerstof": "Matrixproducten in een context, wegenmatrices, Lesliematrices en overgangsmatric",
      "v": "1.0",
      "sem": 2,
      "n": 6,
      "pt": 12
    },
    {
      "id": "SO13",
      "titel": "SO 13 Stelsels",
      "leerstof": "Stelsels oplossen met matrices (echelonvorm), stelsels met GeoGebra (geen of one",
      "v": "1.0",
      "sem": 2,
      "n": 6,
      "pt": 13
    },
    {
      "id": "SO14",
      "titel": "SO 14 Rekenen met complexe getallen",
      "leerstof": "Som, verschil, product, toegevoegde, macht en quotiënt van complexe getallen en ",
      "v": "1.0",
      "sem": 2,
      "n": 6,
      "pt": 11
    },
    {
      "id": "SO15",
      "titel": "SO 15 Goniometrische vorm van complexe getallen",
      "leerstof": "Modulus en argument, goniometrische vorm, en producten, quotiënten en machten vi",
      "v": "1.0",
      "sem": 2,
      "n": 5,
      "pt": 11
    }
  ],
  "6doSW": [
    {
      "id": "SO7",
      "titel": "SO 7 Georiënteerde oppervlakte",
      "leerstof": "Bepaalde integraal als georiënteerde oppervlakte, ondersom, eigenschappen, gemid",
      "v": "1.0",
      "sem": 2,
      "n": 6,
      "pt": 12
    },
    {
      "id": "SO8",
      "titel": "SO 8 Bepaalde integralen",
      "leerstof": "Bepaalde integralen berekenen met primitieven en een gemiddelde waarde met een o",
      "v": "1.0",
      "sem": 2,
      "n": 4,
      "pt": 8
    },
    {
      "id": "SO9",
      "titel": "SO 9 Ware oppervlakte en oppervlakte tussen krommen",
      "leerstof": "Ware oppervlakte met een tekentabel, oppervlakte tussen twee krommen en de versc",
      "v": "1.0",
      "sem": 2,
      "n": 4,
      "pt": 12
    },
    {
      "id": "SO10",
      "titel": "SO 10 Integratie door splitsing en substitutie",
      "leerstof": "Onbepaalde integralen door splitsing en substitutie, en bepaalde integralen met ",
      "v": "1.0",
      "sem": 2,
      "n": 5,
      "pt": 11
    },
    {
      "id": "SO11",
      "titel": "SO 11 Partiële integratie",
      "leerstof": "Partiële integratie",
      "v": "1.0",
      "sem": 2,
      "n": 4,
      "pt": 12
    },
    {
      "id": "SO12",
      "titel": "SO 12 Telproblemen",
      "leerstof": "Permutaties, variaties en combinaties (met en zonder herhaling) herkennen en ber",
      "v": "1.0",
      "sem": 2,
      "n": 5,
      "pt": 10
    },
    {
      "id": "SO13",
      "titel": "SO 13 Kansrekenen",
      "leerstof": "Kansboom, complement, kruistabel, voorwaardelijke kans, onafhankelijkheid en de ",
      "v": "1.0",
      "sem": 2,
      "n": 6,
      "pt": 15
    },
    {
      "id": "SO14",
      "titel": "SO 14 Basisbegrippen statistiek",
      "leerstof": "Steekproef, variabelen, soorten data, steekproefvariabiliteit, betrouwbaarheid, ",
      "v": "1.0",
      "sem": 2,
      "n": 6,
      "pt": 11
    },
    {
      "id": "SO15",
      "titel": "SO 15 De normale verdeling",
      "leerstof": "Normaliteit nagaan, kansen en grenzen met GeoGebra en met de tabel, symmetrisch ",
      "v": "1.0",
      "sem": 2,
      "n": 6,
      "pt": 12
    },
    {
      "id": "SO16",
      "titel": "SO 16 Hypothesetoetsen en betrouwbaarheidsintervallen",
      "leerstof": "Verdeling van het steekproefgemiddelde, voorwaarden voor een proportie, hypothes",
      "v": "1.0",
      "sem": 2,
      "n": 5,
      "pt": 8
    }
  ],
  "6doTW": [
    {
      "id": "SO9",
      "titel": "SO 9 Georiënteerde oppervlakte en bepaalde integralen",
      "leerstof": "Bepaalde integraal als georiënteerde oppervlakte, eigenschappen, ondersom en gem",
      "v": "1.0",
      "sem": 2,
      "n": 4,
      "pt": 8
    },
    {
      "id": "SO10",
      "titel": "SO 10 Ware oppervlakte en differentialen",
      "leerstof": "Oppervlakte tussen krommen (verschilfunctie, volgens de x-as en de y-as), parame",
      "v": "1.0",
      "sem": 2,
      "n": 4,
      "pt": 11
    },
    {
      "id": "SO11",
      "titel": "SO 11 Splitsen en substitutie",
      "leerstof": "Standaardintegralen, splitsen, substitutie en grenzen aanpassen.",
      "v": "1.0",
      "sem": 2,
      "n": 5,
      "pt": 11
    },
    {
      "id": "SO12",
      "titel": "SO 12 Partiële integratie",
      "leerstof": "Partiële integratie",
      "v": "1.0",
      "sem": 2,
      "n": 3,
      "pt": 10
    },
    {
      "id": "SO13",
      "titel": "SO 13 Rationale en irrationale functies integreren",
      "leerstof": "Partieelbreuken, een noemer met , een irrationale functie en een goniometrische ",
      "v": "1.0",
      "sem": 2,
      "n": 4,
      "pt": 12
    },
    {
      "id": "SO14",
      "titel": "SO 14 Inhoud, booglengte en manteloppervlakte",
      "leerstof": "Inhoud van omwentelingslichamen, booglengte en manteloppervlakte.",
      "v": "1.0",
      "sem": 2,
      "n": 4,
      "pt": 11
    },
    {
      "id": "SO15",
      "titel": "SO 15 Basisbegrippen statistiek",
      "leerstof": "Steekproef en populatie, variabelen en data, steekproefvariabiliteit, betrouwbaa",
      "v": "1.0",
      "sem": 2,
      "n": 6,
      "pt": 10
    },
    {
      "id": "SO16",
      "titel": "SO 16 De normale verdeling",
      "leerstof": "Normaliteit nagaan, kansen met de tabel en met GeoGebra, grenzen, symmetrisch in",
      "v": "1.0",
      "sem": 2,
      "n": 6,
      "pt": 11
    },
    {
      "id": "SO17",
      "titel": "SO 17 Binomiale verdeling, hypothesetoetsen en betrouwbaarheidsintervallen",
      "leerstof": "Binomiale verdeling, verwachtingswaarde en variantie, een hypothesetoets en een ",
      "v": "1.0",
      "sem": 2,
      "n": 5,
      "pt": 12
    },
    {
      "id": "SO18",
      "titel": "SO 18 Rijen en limieten van rijen",
      "leerstof": "Rekenkundige en meetkundige rijen, recursieve rij met limiet, inductie, Newton-R",
      "v": "1.0",
      "sem": 2,
      "n": 5,
      "pt": 9
    },
    {
      "id": "SO19",
      "titel": "SO 19 Reeksen en convergentie",
      "leerstof": "Meetkundige reeks in een context, convergentiecriteria (Cauchy en d'Alembert), M",
      "v": "1.0",
      "sem": 2,
      "n": 4,
      "pt": 9
    },
    {
      "id": "SO20",
      "titel": "SO 20 Parabool en ellips",
      "leerstof": "Parabool en ellips",
      "v": "1.0",
      "sem": 2,
      "n": 4,
      "pt": 11
    },
    {
      "id": "SO21",
      "titel": "SO 21 Differentiaalvergelijkingen",
      "leerstof": "Scheiden van veranderlijken, een lineaire DV, Bernoulli en een toepassing.",
      "v": "1.0",
      "sem": 2,
      "n": 5,
      "pt": 12
    }
  ]
};
