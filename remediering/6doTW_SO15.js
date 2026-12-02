REM_REGISTREER({
  klas: '6doTW', id: 'SO15', titel: 'SO 15 Basisbegrippen statistiek',
  leerstof: 'Steekproef en populatie, variabelen en data, steekproefvariabiliteit, betrouwbaarheid, misleiding, samenhang en causaliteit.', sem: 2,
  vragen: [
    { id: 'q1', onderwerp: 'Steekproef en populatie', pt: 1, opgave: 'Een energieleverancier heeft 80 000 klanten. Bij 1200 willekeurig gekozen klanten wordt het jaarverbruik (in kWh) opgevraagd.',
      velden: [
        { type: 'getal', label: '$n=$', ok: '1200', hulp: 'Typ een geheel getal.' },
        { type: 'kies', label: 'De steekproef is', opties: ['alle klanten', 'de 1200 gekozen klanten', 'het jaarverbruik', 'de leverancier'], ok: 'de 1200 gekozen klanten' }
      ],
      uitwerking: 'Steekproef: de 1200 klanten van wie het verbruik opgevraagd werd, $n=1200$. Populatie: alle 80 000 klanten.' },
    { id: 'q2', onderwerp: 'Variabele en data', pt: 2, opgave: 'Zelfde onderzoek: het jaarverbruik (in kWh) van de klanten.',
      velden: [
        { type: 'kies', label: 'Soort variabele:', opties: ['kwantitatief', 'kwalitatief'], ok: 'kwantitatief' },
        { type: 'kies', label: 'Soort data:', opties: ['numeriek', 'categorisch geordend', 'categorisch niet-geordend'], ok: 'numeriek' }
      ],
      uitwerking: 'Het jaarverbruik is een getal waarmee je kan rekenen: kwantitatieve variabele, numerieke data.' },
    { id: 'q5', onderwerp: 'Opnieuw uitvoeren', pt: 1, opgave: 'Een fabriek test 50 lampen tot ze stuk zijn. De test wordt herhaald met 50 andere lampen. De gemiddelde brandduur is nu een beetje anders. Wat is de verklaring?',
      velden: [
        { type: 'mc', ok: 1, opties: ['De eerste meting was fout.', 'Steekproefvariabiliteit: elke steekproef geeft een iets ander resultaat.', 'Er is een oorzakelijk verband.', 'De steekproef was te groot.'], waarom: ['Dat hoeft niet: verschillen zijn normaal.', '', 'Dat gaat over twee variabelen.', 'Een grotere steekproef geeft net minder variatie.'] }
      ],
      uitwerking: 'Elke steekproef bestaat uit andere lampen, dus nooit exact hetzelfde: steekproefvariabiliteit.' },
    { id: 'q6', onderwerp: 'Online bevraging', pt: 2, opgave: 'Een automerk plaatst op zijn eigen website de vraag: "Vind je onze auto\'s ook zo betrouwbaar?" Bezoekers kunnen vrijwillig antwoorden.',
      velden: [
        { type: 'kies', label: 'Soort variabele:', opties: ['kwantitatief', 'kwalitatief'], ok: 'kwalitatief' },
        { type: 'mc', ok: 3, opties: ['Ja: het merk kent zijn klanten het best.', 'Ja: er zijn veel bezoekers.', 'Nee: de antwoorden zijn numeriek.', 'Nee: vrijwillige deelname, enkel bezoekers van die website en een sturende vraag.'], label: 'Is deze bevraging betrouwbaar?', waarom: ['Het merk is belanghebbend, dat maakt het net minder betrouwbaar.', 'Veel antwoorden lossen een slechte steekproef niet op.', 'De antwoorden zijn categorisch, en dat is geen probleem op zich.', ''] }
      ],
      uitwerking: 'Kwalitatieve variabele (ja/nee). Niet betrouwbaar: vrijwillige deelname, een niet-representatieve groep en een sturende vraag ("ook zo").' },
    { id: 'q7', onderwerp: 'Misleidende grafiek', pt: 2, opgave: 'Een bedrijf pronkt met deze grafiek.',
      fig: { svg: '<svg viewBox="0 0 340 240" width="340" height="240" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif" font-size="12"><line x1="60" y1="200" x2="322" y2="200" stroke="#334155"/><line x1="60" y1="24" x2="60" y2="200" stroke="#334155"/><line x1="56" y1="200" x2="60" y2="200" stroke="#334155"/><text x="50" y="204" text-anchor="end">40</text><line x1="56" y1="167" x2="60" y2="167" stroke="#334155"/><text x="50" y="171" text-anchor="end">41</text><line x1="56" y1="134" x2="60" y2="134" stroke="#334155"/><text x="50" y="138" text-anchor="end">42</text><line x1="56" y1="101" x2="60" y2="101" stroke="#334155"/><text x="50" y="105" text-anchor="end">43</text><line x1="56" y1="68" x2="60" y2="68" stroke="#334155"/><text x="50" y="72" text-anchor="end">44</text><line x1="56" y1="35" x2="60" y2="35" stroke="#334155"/><text x="50" y="39" text-anchor="end">45</text><rect x="85" y="167" width="46" height="33" fill="#fdba74" stroke="#c2410c"/><text x="108" y="218" text-anchor="middle">2023</text><rect x="163" y="134" width="46" height="66" fill="#fdba74" stroke="#c2410c"/><text x="186" y="218" text-anchor="middle">2024</text><rect x="241" y="68" width="46" height="132" fill="#fdba74" stroke="#c2410c"/><text x="264" y="218" text-anchor="middle">2025</text><text x="64" y="15">verkoop (in duizend stuks)</text></svg>' },
      velden: [
        { type: 'mc', ok: 1, opties: ['Er staan geen eenheden bij.', 'De verticale as begint niet bij 0.', 'De jaren staan in de verkeerde volgorde.', 'De staven hebben een verschillende breedte.'], label: 'Wat is er misleidend?', waarom: ['De eenheid staat bovenaan.', '', 'De volgorde is juist.', 'De staven zijn even breed.'] },
        { type: 'kies', label: 'De stijging lijkt daardoor', opties: ['kleiner dan ze is', 'groter dan ze is'], ok: 'groter dan ze is' }
      ],
      uitwerking: 'De verticale as begint bij 40. De stijging van 41 naar 44 (ongeveer 7 %) lijkt daardoor enorm.' },
    { id: 'q8', onderwerp: 'Samenhang of causaliteit', pt: 2, opgave: 'Samenhang (zonder oorzakelijk verband) of causaliteit?',
      velden: [
        { type: 'kies', label: 'Hoe meer brandweerwagens uitrukken, hoe groter de schade.', opties: ['samenhang', 'causaliteit'], ok: 'samenhang' },
        { type: 'kies', label: 'Hoe hoger de spanning over een weerstand, hoe groter de stroom.', opties: ['samenhang', 'causaliteit'], ok: 'causaliteit' }
      ],
      tip: 'Zoek een derde variabele die beide grootheden beïnvloedt.',
      uitwerking: 'De grootte van de brand zorgt voor meer wagens én meer schade: samenhang (derde variabele).\nEen hogere spanning is de oorzaak van een grotere stroom: causaliteit.' }
  ]
});
