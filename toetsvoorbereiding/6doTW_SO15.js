REM_REGISTREER({
  klas: '6doTW', id: 'SO15', titel: 'SO 7 Basisbegrippen statistiek',
  leerstof: 'Populatie en steekproef, soorten variabelen en data, representativiteit, misleidende voorstelling, samenhang of causaliteit, observationeel of experimenteel onderzoek.', sem: 2, minuten: 25,
  vragen: [
    { id: 'q1', onderwerp: 'Een onderzoek beschrijven', pt: 4,
      opgave: 'Een waterlabo meet het nitraatgehalte (in mg per liter) in 90 putten. In de streek zijn er 2100 putten.',
      velden: [
        { type: 'getal', label: '$n=$', ok: '90', hulp: 'Typ een getal.' },
        { type: 'getal', label: '$N=$', ok: '2100', hulp: 'Typ een getal.' },
        { type: 'kies', label: 'De variabele is', opties: ['kwantitatief', 'kwalitatief'], ok: 'kwantitatief' },
        { type: 'kies', label: 'De data zijn', opties: ['numeriek', 'categorisch geordend', 'categorisch niet-geordend'], ok: 'numeriek' },
        { type: 'mc', label: 'Volgend jaar meet men opnieuw 90 willekeurige putten en vindt men een iets ander gemiddelde. Dat heet', ok: 1, opties: ['een meetfout', 'steekproefvariabiliteit', 'vrijwillige respons', 'samenhang'], waarom: ['Verschillen tussen steekproeven zijn normaal.', '', 'Niemand meldt zichzelf hier aan.', 'Samenhang gaat over twee variabelen.'] }
      ],
      tip: 'De steekproef is wat je echt meet, de populatie is waarover je iets wil zeggen. Een getal dat je meet, geeft numerieke data.',
      uitwerking: 'Steekproef: de 90 onderzochte putten ($n=90$). Populatie: alle 2100 putten ($N=2100$).\nHet nitraatgehalte is een kwantitatieve variabele, de data zijn numeriek.\nAndere steekproef, ander resultaat: steekproefvariabiliteit.' },
    { id: 'q2', onderwerp: 'Representativiteit', pt: 3,
      opgave: 'Een radiozender wil het ochtendprogramma een uur vroeger starten en vraagt de luisteraars om te sms\'en wat ze daarvan vinden. 310 luisteraars sturen een bericht, 62 % is tegen. De zender besluit dat 62 % van al zijn luisteraars tegen is.',
      velden: [
        { type: 'kies', label: 'Het soort steekproef:', opties: ['vrijwillige respons', 'enkelvoudige aselecte steekproef', 'opportunistische steekproef'], ok: 'vrijwillige respons' },
        { type: 'mc', label: 'Waarom is het besluit niet betrouwbaar?', ok: 1, opties: ['310 is te weinig: met 3000 berichten was het besluit wel betrouwbaar.', 'Vooral mensen met een uitgesproken mening reageren, dus de samenstelling is niet zoals die van de populatie.', 'De zender heeft de vraag aan alle luisteraars gesteld.'], waarom: ['Grootte alleen maakt een vertekende steekproef niet goed.', '', 'Iedereen uitnodigen is niet het probleem: wie reageert, wel.'] },
        { type: 'mc', label: 'Een betere werkwijze:', ok: 0, opties: ['Uit een lijst van alle luisteraars kiest de computer willekeurig mensen, en die worden bevraagd.', 'De oproep een week lang herhalen.', 'Enkel de luisteraars bevragen die elke ochtend afstemmen.'], waarom: ['', 'Dan blijft het vrijwillige respons.', 'Dan laat je een deel van de populatie weg.'] }
      ],
      tip: 'Wie beslist of iemand in de steekproef zit: de onderzoeker of de luisteraar zelf?',
      uitwerking: 'Vrijwillige respons: de luisteraars kiezen zelf of ze reageren.\nVooral wie erg voor of erg tegen is, stuurt een bericht. Criterium 2 (samenstelling zoals de populatie) is geschonden.\nBeter: een enkelvoudige aselecte steekproef uit alle luisteraars.' },
    { id: 'q3', onderwerp: 'Misleidende voorstelling', pt: 2,
      opgave: 'Een installateur verkocht vorig jaar twee keer zoveel zonneboilers van merk B als van merk A. In zijn folder tekent hij de boiler van merk B twee keer zo breed én twee keer zo hoog als die van merk A.',
      velden: [
        { type: 'getal', label: 'Hoeveel keer zo groot is de oppervlakte van de tekening van B?', ok: '4', check: { waarde: '2*2' }, hulp: 'Typ een getal.' },
        { type: 'mc', label: 'Welk effect heeft dat?', ok: 2, opties: ['De tekening is eerlijk, want beide afmetingen zijn verdubbeld.', 'Het verschil lijkt kleiner dan het is.', 'Het verschil lijkt veel groter dan het is.'], waarom: ['De oppervlakte groeit sneller dan de verkoop.', 'De tekening van B valt juist meer op.', ''] }
      ],
      tip: 'Bij een beelddiagram kijkt het oog naar de oppervlakte, niet naar de hoogte alleen.',
      uitwerking: 'Oppervlakte: $2\\cdot 2=4$ keer zo groot, terwijl de verkoop maar verdubbeld is.\nHet verschil wordt dus uitvergroot.' },
    { id: 'q4', onderwerp: 'Samenhang of causaliteit', pt: 2,
      opgave: 'Is er sprake van samenhang of van causaliteit?',
      velden: [
        { type: 'kies', label: '• Bij kinderen in de lagere school: hoe groter de schoenmaat, hoe beter ze lezen.', opties: ['samenhang', 'causaliteit'], ok: 'samenhang' },
        { type: 'mc', label: 'De derde variabele is', ok: 0, opties: ['de leeftijd van het kind', 'het aantal paar schoenen', 'de grootte van de klas'], waarom: ['', 'Dat verklaart het lezen niet: zoek iets dat beide beïnvloedt.', 'De klasgrootte verandert de schoenmaat niet.'] },
        { type: 'kies', label: '• Hoe zwaarder de lading van een vrachtwagen, hoe hoger het brandstofverbruik.', opties: ['samenhang', 'causaliteit'], ok: 'causaliteit' }
      ],
      tip: 'Zou de ene grootheid de andere zelf veroorzaken als je enkel die verandert?',
      uitwerking: 'Schoenmaat en lezen: samenhang. Oudere kinderen hebben grotere voeten én lezen beter.\nLading en verbruik: causaliteit, een zwaardere lading vraagt zelf meer energie.' },
    { id: 'q5', onderwerp: 'Soort onderzoek', pt: 2,
      opgave: 'Een teler wil weten of een nieuwe meststof meer tomaten geeft. Van 40 planten krijgt een willekeurig gekozen helft de meststof, de andere helft niet. Na drie maanden telt hij de tomaten.',
      velden: [
        { type: 'kies', label: 'Het onderzoek is', opties: ['experimenteel', 'observationeel'], ok: 'experimenteel' },
        { type: 'mc', label: 'De planten zonder meststof vormen', ok: 1, opties: ['de experimentele groep', 'de controlegroep', 'de populatie'], waarom: ['De experimentele groep krijgt de meststof.', '', 'De populatie is de grotere groep waarover men iets wil zeggen.'] }
      ],
      tip: 'Grijpt de onderzoeker zelf in, of kijkt hij alleen?',
      uitwerking: 'De teler grijpt zelf in en verdeelt de planten willekeurig: experimenteel onderzoek. De planten zonder meststof zijn de controlegroep, zodat een verschil aan de meststof te wijten is.' }
  ]
});
