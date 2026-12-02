REM_REGISTREER({
  klas: '6doSW', id: 'SO14', titel: 'SO 14 Basisbegrippen statistiek',
  leerstof: 'Steekproef, variabelen, soorten data, steekproefvariabiliteit, betrouwbaarheid, misleidende grafieken, samenhang en causaliteit.', sem: 2,
  vragen: [
    { id: 'q1', onderwerp: 'Populatie en steekproef', pt: 2, opgave: 'Een sportfederatie heeft 12 000 leden. Ze vraagt aan 850 willekeurig gekozen leden hoeveel uur ze per week trainen.',
      velden: [
        { type: 'kies', label: 'De populatie is', opties: ['de 850 gekozen leden', 'alle 12 000 leden', 'het aantal uren training', 'alle sporters in België'], ok: 'alle 12 000 leden' },
        { type: 'getal', label: 'De steekproefomvang is $n=$', ok: '850', hulp: 'Typ een geheel getal.' }
      ],
      uitwerking: 'Populatie: alle 12 000 leden. Steekproef: de 850 leden die bevraagd werden, dus $n=850$.' },
    { id: 'q2', onderwerp: 'Variabele', pt: 2, opgave: 'Zelfde onderzoek: men vraagt hoeveel uur de leden per week trainen.',
      velden: [
        { type: 'kies', label: 'De variabele is', opties: ['het aantal leden', 'het aantal uren training per week', 'de federatie', 'de steekproef'], ok: 'het aantal uren training per week' },
        { type: 'kies', label: 'Soort variabele:', opties: ['kwantitatief', 'kwalitatief'], ok: 'kwantitatief' },
        { type: 'kies', label: 'Soort data:', opties: ['numeriek', 'categorisch'], ok: 'numeriek' }
      ],
      tip: 'Kan je met de antwoorden rekenen? Dan is de variabele kwantitatief.',
      uitwerking: 'Variabele: het aantal uren training per week. Dat is een getal, dus kwantitatief; de data zijn numeriek.' },
    { id: 'q4', onderwerp: 'Opnieuw uitvoeren', pt: 1, opgave: 'Het onderzoek wordt opnieuw uitgevoerd met 850 andere leden. Het gemiddelde is nu een beetje anders. Hoe heet dat?',
      velden: [
        { type: 'mc', ok: 1, opties: ['een fout in het onderzoek', 'steekproefvariabiliteit', 'causaliteit', 'een vertekende grafiek'], waarom: ['Er is geen fout gemaakt: dit is normaal.', '', 'Causaliteit gaat over oorzaak en gevolg.', 'Er is hier geen grafiek.'] }
      ],
      uitwerking: 'Elke steekproef bestaat uit andere personen, dus de resultaten verschillen een beetje. Dat heet steekproefvariabiliteit.' },
    { id: 'q5', onderwerp: 'Online enquête', pt: 2, opgave: 'Een website vraagt haar bezoekers: "Vind jij sporten op school belangrijk? Klik ja of nee." Wie wil, klikt.',
      velden: [
        { type: 'kies', label: 'Soort variabele:', opties: ['kwantitatief', 'kwalitatief'], ok: 'kwalitatief' },
        { type: 'mc', ok: 1, opties: ['Ja, want er zijn veel antwoorden.', 'Neen, want deelnemen is vrijwillig: enkel wie een mening heeft, antwoordt.', 'Ja, want iedereen op de website mag klikken.', 'Neen, want er is geen grafiek.'], label: 'Is het resultaat betrouwbaar?', waarom: ['Veel antwoorden maken een enquête niet betrouwbaar als de steekproef niet goed gekozen is.', '', 'Niet iedereen bezoekt de website en niet iedereen klikt.', 'Een grafiek is niet nodig voor een betrouwbaar onderzoek.'] }
      ],
      uitwerking: 'Ja/nee is een categorie: kwalitatief (categorische data).\nNiet betrouwbaar: vrijwillige deelname en beperkte respons.' },
    { id: 'q7', onderwerp: 'Misleidende grafiek', pt: 2, opgave: 'Een winkel toont deze grafiek over de tevredenheid van klanten.',
      fig: { svg: '<svg viewBox="0 0 340 240" width="340" height="240" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="12"><line x1="60" y1="200" x2="320" y2="200" stroke="#334155"/><line x1="60" y1="20" x2="60" y2="200" stroke="#334155"/><line x1="56" y1="200" x2="60" y2="200" stroke="#334155"/><text x="50" y="204" text-anchor="end">95</text><line x1="56" y1="168" x2="60" y2="168" stroke="#334155"/><text x="50" y="172" text-anchor="end">96</text><line x1="56" y1="136" x2="60" y2="136" stroke="#334155"/><text x="50" y="140" text-anchor="end">97</text><line x1="56" y1="104" x2="60" y2="104" stroke="#334155"/><text x="50" y="108" text-anchor="end">98</text><line x1="56" y1="72" x2="60" y2="72" stroke="#334155"/><text x="50" y="76" text-anchor="end">99</text><line x1="56" y1="40" x2="60" y2="40" stroke="#334155"/><text x="50" y="44" text-anchor="end">100</text><rect x="85" y="168" width="46" height="32" fill="#93c5fd" stroke="#1e3a8a"/><text x="108" y="218" text-anchor="middle">merk A</text><rect x="163" y="136" width="46" height="64" fill="#93c5fd" stroke="#1e3a8a"/><text x="186" y="218" text-anchor="middle">merk B</text><rect x="241" y="72" width="46" height="128" fill="#93c5fd" stroke="#1e3a8a"/><text x="264" y="218" text-anchor="middle">merk C</text><text x="64" y="14">% tevreden klanten</text></svg>' },
      velden: [
        { type: 'mc', ok: 1, opties: ['De staven zijn niet even breed.', 'De verticale as begint niet bij 0.', 'Er ontbreekt een merk.', 'De horizontale as heeft geen getallen.'], label: 'Wat is er misleidend?', waarom: ['De staven zijn even breed.', '', 'Dat kan je niet weten.', 'Bij categorieën zijn geen getallen nodig.'] },
        { type: 'kies', label: 'Daardoor lijkt het verschil tussen de merken', opties: ['kleiner dan het is', 'groter dan het is'], ok: 'groter dan het is' }
      ],
      uitwerking: 'De verticale as begint bij 95 in plaats van bij 0. Het verschil tussen 96 %, 97 % en 99 % is klein, maar lijkt heel groot.' },
    { id: 'q8', onderwerp: 'Samenhang of causaliteit', pt: 2, opgave: 'Samenhang (zonder oorzakelijk verband) of causaliteit?',
      velden: [
        { type: 'kies', label: 'Hoe meer je traint op vrije worpen, hoe meer je er scoort.', opties: ['samenhang', 'causaliteit'], ok: 'causaliteit' },
        { type: 'kies', label: 'Hoe groter de schoenmaat van kinderen, hoe beter ze kunnen lezen.', opties: ['samenhang', 'causaliteit'], ok: 'samenhang' }
      ],
      tip: 'Is er een derde variabele die beide verklaart?',
      uitwerking: 'Trainen is de oorzaak van beter scoren: causaliteit.\nOudere kinderen hebben grotere voeten én lezen beter: samenhang, de leeftijd is de derde variabele.' }
  ]
});
