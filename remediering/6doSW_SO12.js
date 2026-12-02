REM_REGISTREER({
  klas: '6doSW', id: 'SO12', titel: 'SO 12 Telproblemen',
  leerstof: 'Permutaties, variaties en combinaties (met en zonder herhaling) herkennen en berekenen.', sem: 2,
  vragen: [
    { id: 'q1', onderwerp: 'Soort telprobleem', pt: 2, opgave: 'Welk soort telprobleem is het?',
      velden: [
        { type: 'kies', label: 'Uit 15 spelers kies je er 3 voor een dopingtest.', opties: ['permutatie', 'herhalingspermutatie', 'variatie', 'herhalingsvariatie', 'combinatie'], ok: 'combinatie' },
        { type: 'kies', label: 'Uit 15 spelers kies je een kapitein, een reservekapitein en een penningmeester.', opties: ['permutatie', 'herhalingspermutatie', 'variatie', 'herhalingsvariatie', 'combinatie'], ok: 'variatie' },
        { type: 'kies', label: 'Je zet 7 spelers op een rij voor een foto.', opties: ['permutatie', 'herhalingspermutatie', 'variatie', 'herhalingsvariatie', 'combinatie'], ok: 'permutatie' }
      ],
      tip: 'Vraag je af: is de volgorde van belang? Mag er herhaling zijn? Gebruik je alle elementen?',
      uitwerking: 'Dopingtest: de volgorde is niet van belang, geen herhaling: combinatie.\nDrie verschillende functies: de volgorde is van belang, geen herhaling: variatie.\nAlle 7 spelers op een rij: permutatie.' },
    { id: 'q11', onderwerp: 'Codes', pt: 2, gg: 'rekenwerk', opgave: 'Een kluis heeft een code van 4 letters, gekozen uit A, B, C, D, E, F en G.',
      velden: [
        { type: 'getal', label: 'Hoeveel codes zijn er als letters mogen terugkomen?', ok: '2401', hulp: 'Typ een geheel getal.', check: { waarde: '7^4' } },
        { type: 'getal', label: 'Hoeveel codes zijn er als de letters verschillend zijn?', ok: '840', hulp: 'Typ een geheel getal.', check: { waarde: '7*6*5*4' } }
      ],
      tip: 'De volgorde is belangrijk. Mogen letters terugkomen of niet?',
      uitwerking: 'Met herhaling: $7^4=2401$ (herhalingsvariatie)\nZonder herhaling: $V_7^4=7\\cdot 6\\cdot 5\\cdot 4=840$ (variatie)' },
    { id: 'q5', onderwerp: 'Boeken op een plank', pt: 2, gg: 'rekenwerk', opgave: 'Op een plank komen 5 wiskundeboeken, 3 romans en 2 strips, allemaal verschillend.',
      velden: [
        { type: 'getal', label: 'Op hoeveel manieren kan dat?', ok: '3628800', hulp: 'Typ een geheel getal.', check: { waarde: '10*9*8*7*6*5*4*3*2' } },
        { type: 'getal', label: 'Op hoeveel manieren kan dat als dezelfde soorten bij elkaar moeten staan?', ok: '8640', hulp: 'Typ een geheel getal.', check: { waarde: '120*6*2*6' } }
      ],
      tip: 'Vergeet niet dat ook de groepjes onderling van plaats kunnen wisselen.',
      uitwerking: '$P_{10}=10!=3\\,628\\,800$\nElke groep intern: $P_5\\cdot P_3\\cdot P_2$, en de 3 groepen onderling: $P_3$\n$(5!\\cdot 3!\\cdot 2!)\\cdot 3!=8640$' },
    { id: 'q6', onderwerp: 'Woorden met gelijke letters', pt: 2, opgave: 'Hoeveel verschillende woorden (ook zonder betekenis) kan je maken met alle letters van …',
      velden: [
        { type: 'getal', label: '… BANAAN?', ok: '60', hulp: 'Typ een geheel getal.', check: { waarde: '720/(6*2)' } },
        { type: 'getal', label: '… TENNIS?', ok: '360', hulp: 'Typ een geheel getal.', check: { waarde: '720/2' } }
      ],
      tip: 'Deel door de faculteit van het aantal gelijke letters.',
      uitwerking: 'BANAAN: 6 letters, 3 keer A en 2 keer N: $P^{3,2}_6=\\dfrac{6!}{3!\\cdot 2!}=60$\nTENNIS: 6 letters, 2 keer N: $P^2_6=\\dfrac{6!}{2!}=360$' },
    { id: 'q7', onderwerp: 'Comité', pt: 2, opgave: 'In een leerlingenraad zitten 4 jongens en 7 meisjes. Je kiest een groepje van 4.',
      velden: [
        { type: 'getal', label: 'In hoeveel groepjes zitten 2 jongens en 2 meisjes?', ok: '126', hulp: 'Typ een geheel getal.', check: { waarde: '6*21' } },
        { type: 'getal', label: 'In hoeveel groepjes zit precies 1 jongen?', ok: '140', hulp: 'Typ een geheel getal.', check: { waarde: '4*35' } }
      ],
      tip: '"En" betekent vermenigvuldigen.',
      uitwerking: '$C^2_4\\cdot C^2_7=6\\cdot 21=126$\n$C^1_4\\cdot C^3_7=4\\cdot 35=140$' }
  ]
});
