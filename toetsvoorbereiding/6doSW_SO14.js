REM_REGISTREER({
  klas: '6doSW', id: 'SO14', titel: 'SO 8 Basisbegrippen statistiek',
  leerstof: 'Populatie, steekproef, steekproefomvang, variabele en soort variabele, steekproefvariabiliteit, een vertekende steekproef herkennen, samenhang of causaliteit, en causaliteit aantonen met een experiment (zonder laptop).', sem: 2, minuten: 20,
  vragen: [
    { id: 'q1', onderwerp: 'Begrippen bij een onderzoek', pt: 4,
      opgave: 'Een onderzoeksbureau wil weten hoeveel uur Vlaamse gezinnen per week naar een streamingdienst kijken. Het bevraagt 600 gezinnen uit 15 willekeurig gekozen gemeenten. Gemiddeld kijken die gezinnen 9,5 uur per week. (fictief bericht)',
      velden: [
        { type: 'kies', label: 'De populatie is', opties: ['alle Vlaamse gezinnen', 'de 600 bevraagde gezinnen', 'de 15 gemeenten', 'het aantal uur per week'], ok: 'alle Vlaamse gezinnen' },
        { type: 'getal', label: 'De steekproefomvang: $n=$', ok: '600', hulp: 'Typ een getal.' },
        { type: 'mc', label: 'De variabele is', ok: 0, opties: ['het aantal uur per week dat een gezin naar een streamingdienst kijkt', 'de 600 gezinnen', 'de streamingdienst', 'het gemiddelde van 9,5 uur'], waarom: ['', 'Neen: dat is de steekproef.', 'Neen: de variabele is wat je bij elk gezin meet.', 'Neen: dat is een resultaat van de steekproef, geen variabele.'] },
        { type: 'kies', label: 'Soort variabele:', opties: ['kwantitatief (numerieke data)', 'kwalitatief (categorische data)'], ok: 'kwantitatief (numerieke data)' }
      ],
      tip: 'De populatie is de hele groep waarover je iets wil weten, de steekproef het deel dat je echt onderzoekt. De variabele is wat je bij elk gezin meet. Een aantal uur is een getal.',
      uitwerking: 'Populatie: alle Vlaamse gezinnen.\nSteekproef: de 600 bevraagde gezinnen, dus $n=600$.\nVariabele: het aantal uur per week dat een gezin naar een streamingdienst kijkt.\nSoort: kwantitatief (je meet een getal), numerieke data.',
      les: 'Het gemiddelde (9,5 uur) is een resultaat van de steekproef, niet de variabele zelf.' },
    { id: 'q2', onderwerp: 'Steekproefvariabiliteit', pt: 1,
      opgave: 'Een ander bureau doet hetzelfde onderzoek bij 600 andere gezinnen en vindt een gemiddelde van 9,8 uur. Hoe heet het feit dat twee steekproeven een (iets) ander resultaat geven?',
      velden: [
        { type: 'kies', label: 'Dat heet', opties: ['steekproefvariabiliteit', 'causaliteit', 'samenhang', 'een misleidende grafiek'], ok: 'steekproefvariabiliteit' }
      ],
      tip: 'Elke steekproef bevat andere gezinnen. Hoe noemen we het dat het resultaat daardoor van steekproef tot steekproef verschilt?',
      uitwerking: 'Steekproefvariabiliteit: een andere steekproef geeft (meestal) een iets ander resultaat. Dat is geen fout van de onderzoekers.' },
    { id: 'q3', onderwerp: 'Een vertekende steekproef', pt: 2,
      opgave: 'Een stad wil weten hoe tevreden haar inwoners zijn over het openbaar vervoer. Op een dinsdagochtend vraagt men het aan 200 mensen die aan een bushalte staan te wachten. 70 % is tevreden. Mag de stad besluiten dat 70 % van alle inwoners tevreden is?',
      velden: [
        { type: 'mc', label: 'Kies het beste antwoord.', ok: 2, opties: ['Ja, want 200 mensen is een grote steekproef.', 'Ja, want de mensen werden willekeurig aangesproken.', 'Neen, want de steekproef is niet representatief: enkel mensen die op dinsdagochtend de bus nemen, worden bevraagd.', 'Neen, want je moet altijd alle inwoners bevragen.'],
          waarom: ['Neen: een grote steekproef helpt niet als ze niet representatief is.', 'Neen: wie niet met de bus rijdt of op een ander moment reist, kon nooit gekozen worden.', '', 'Neen: daarvoor gebruik je net een steekproef. Ze moet wel representatief zijn.'] }
      ],
      tip: 'Kon elke inwoner even goed in de steekproef terechtkomen? Denk aan wie nooit met de bus rijdt, of enkel \'s avonds.',
      uitwerking: 'Nee. De steekproef is niet representatief (vertekend): enkel mensen die op dat moment de bus nemen, worden bevraagd. Wie nooit met de bus rijdt (en misschien net ontevreden is) of op een ander moment reist, kon niet gekozen worden.',
      les: 'Een steekproef moet aselect gekozen worden uit de hele populatie.' },
    { id: 'q4', onderwerp: 'Samenhang of causaliteit?', pt: 3,
      opgave: 'Samenhang (zonder oorzakelijk verband) of causaliteit?',
      velden: [
        { type: 'kies', label: 'Op dagen dat er meer paraplu\'s verkocht worden, staan er meer files.', opties: ['samenhang', 'causaliteit'], ok: 'samenhang' },
        { type: 'kies', label: 'Wie meer suikerrijke drankjes drinkt, heeft vaker gaatjes in de tanden.', opties: ['samenhang', 'causaliteit'], ok: 'causaliteit' },
        { type: 'kies', label: 'In gemeenten met meer frituren zijn er ook meer apotheken.', opties: ['samenhang', 'causaliteit'], ok: 'samenhang' }
      ],
      tip: 'Zoek telkens of er een derde variabele is die beide veroorzaakt. Is er een rechtstreeks mechanisme (het ene veroorzaakt het andere)?',
      uitwerking: 'Paraplu\'s en files: samenhang. Derde variabele: regen (meer paraplu\'s én meer files).\nSuikerrijke drankjes en gaatjes: causaliteit. Suiker voedt de bacteriën die het tandglazuur aantasten.\nFrituren en apotheken: samenhang. Derde variabele: het aantal inwoners van de gemeente.',
      les: 'Bij samenhang zeg je altijd welke derde variabele beide veroorzaakt.' },
    { id: 'q5', onderwerp: 'Causaliteit aantonen', pt: 2,
      opgave: 'Een school wil weten of een nieuwe oefenapp de punten voor wiskunde verbetert. Hoe kan ze dat het best onderzoeken?',
      velden: [
        { type: 'mc', label: 'Kies het beste onderzoek.', ok: 1, opties: ['Vragen welke leerlingen de app graag gebruiken en hun punten vergelijken met de anderen.', 'De leerlingen willekeurig in twee groepen verdelen: de ene groep oefent met de app, de andere (controlegroep) op de gewone manier; daarna de punten van beide groepen vergelijken.', 'Alle leerlingen de app laten gebruiken en kijken of hun punten stijgen.'],
          waarom: ['Neen: wie de app graag gebruikt, is misschien sowieso gemotiveerder (derde variabele).', '', 'Neen: zonder controlegroep weet je niet of de punten ook zonder de app gestegen zouden zijn.'] }
      ],
      tip: 'Causaliteit toon je aan met een experiment: twee groepen die enkel verschillen in wat je onderzoekt. Hoe zorg je dat de groepen voor de rest gelijk zijn?',
      uitwerking: 'Een experiment met een controlegroep: verdeel de leerlingen willekeurig (randomisatie) in twee groepen. De ene groep gebruikt de app, de controlegroep niet. Omdat de groepen willekeurig gevormd zijn, is een verschil in punten dan te danken aan de app.' }
  ]
});
