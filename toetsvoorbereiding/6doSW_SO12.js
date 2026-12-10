REM_REGISTREER({
  klas: '6doSW', id: 'SO12', titel: 'SO 6 Telproblemen',
  leerstof: 'Het soort telprobleem herkennen (variatie, herhalingsvariatie, permutatie, herhalingspermutatie, combinatie) en tellen met voorwaarden: naast elkaar, vaste plaatsen, identieke objecten, precies en minstens.', sem: 2, minuten: 25,
  vragen: [
    { id: 'q1', onderwerp: 'Welk soort telprobleem?', pt: 3,
      opgave: 'Welk soort telprobleem is het? Kies telkens één soort.',
      velden: [
        { type: 'kies', label: 'Een tuinier kiest 3 verschillende soorten bloembollen uit 9 soorten voor één bloembak.', opties: ['herhalingsvariatie', 'variatie', 'permutatie', 'herhalingspermutatie', 'combinatie'], ok: 'combinatie' },
        { type: 'kies', label: 'Een kok kiest voor elke dag van de week (7 dagen) één van zijn 4 soepen. Een soep mag op meerdere dagen terugkomen.', opties: ['herhalingsvariatie', 'variatie', 'permutatie', 'herhalingspermutatie', 'combinatie'], ok: 'herhalingsvariatie' },
        { type: 'kies', label: 'Een melodie bestaat uit 8 noten: 3 keer do, 3 keer mi en 2 keer sol. Je telt alle mogelijke melodieën.', opties: ['herhalingsvariatie', 'variatie', 'permutatie', 'herhalingspermutatie', 'combinatie'], ok: 'herhalingspermutatie' }
      ],
      tip: 'Stel jezelf twee vragen: speelt de volgorde een rol? Mag hetzelfde element meer dan één keer voorkomen? Gebruik je alle elementen (rangschikken) of kies je er een deel uit?',
      uitwerking: 'Bloembollen: kiezen zonder volgorde en zonder herhaling → combinatie $C_{9}^{3}=84$.\nSoepen: 7 keer kiezen uit 4, volgorde (de dagen) telt, herhaling mag → herhalingsvariatie $\\overline{V}_{4}^{7}=4^7=16\\,384$.\nMelodie: alle 8 noten rangschikken, sommige zijn gelijk → herhalingspermutatie $P_{8}^{3,3,2}=\\dfrac{8!}{3!\\,3!\\,2!}=560$.',
      les: 'Volgorde + herhaling: $\\overline{V}$. Volgorde zonder herhaling: $V$ (of $P$ als je alles rangschikt). Geen volgorde: $C$.' },
    { id: 'q2', onderwerp: 'Rangschikken met voorwaarden', pt: 3,
      opgave: 'Een bakker legt 7 verschillende taarten naast elkaar in de etalage.',
      velden: [
        { type: 'getal', label: 'Op hoeveel manieren kan dat?', ok: '5040', hulp: 'Typ een getal.' },
        { type: 'getal', label: 'Op hoeveel manieren als de chocoladetaart en de aardbeientaart naast elkaar moeten liggen?', ok: '1440', hulp: 'Typ een getal.' },
        { type: 'getal', label: 'Op hoeveel manieren als de chocoladetaart helemaal links en de aardbeientaart helemaal rechts moet liggen?', ok: '120', hulp: 'Typ een getal.' }
      ],
      tip: 'Twee taarten die samen moeten liggen, beschouw je als één blok: dan rangschik je 6 dingen, en binnen het blok zijn er nog 2 volgordes. Liggen twee taarten vast, dan rangschik je enkel de andere.',
      uitwerking: 'Geen voorwaarden: $P_7=7!=5040$\nSamen als één blok: $P_6\\cdot P_2=720\\cdot 2=1440$\nUiteinden vast: de 5 andere taarten in het midden: $P_5=120$' },
    { id: 'q3', onderwerp: 'Woorden met gelijke letters', pt: 2,
      opgave: 'Hoeveel verschillende woorden (ook zonder betekenis) kan je maken met alle letters van het woord PAPEGAAI?',
      velden: [
        { type: 'getal', label: 'Aantal woorden:', ok: '3360', hulp: 'Typ een getal.' }
      ],
      tip: 'Tel eerst hoe vaak elke letter voorkomt. Deel $8!$ door de faculteit van elk aantal gelijke letters.',
      uitwerking: 'PAPEGAAI: 8 letters, waarvan 2 keer P en 3 keer A (E, G en I één keer).\n$P_{8}^{2,3}=\\dfrac{8!}{2!\\,3!}=\\dfrac{40\\,320}{12}=3360$' },
    { id: 'q4', onderwerp: 'Groepjes: precies en minstens', pt: 3,
      opgave: 'Een jury van 5 personen wordt gekozen uit 5 leerkrachten en 9 leerlingen.',
      velden: [
        { type: 'getal', label: 'Hoeveel jury\'s zijn er zonder voorwaarden?', ok: '2002', hulp: 'Typ een getal.' },
        { type: 'getal', label: 'In hoeveel jury\'s zitten precies 2 leerkrachten?', ok: '840', hulp: 'Typ een getal.' },
        { type: 'getal', label: 'In hoeveel jury\'s zit minstens 1 leerkracht?', ok: '1876', hulp: 'Typ een getal.' }
      ],
      tip: 'Precies 2 leerkrachten: kies 2 leerkrachten EN 3 leerlingen (vermenigvuldigen). Minstens 1: tel alles en trek de jury\'s zonder leerkracht af.',
      uitwerking: 'Zonder voorwaarden: $C_{14}^{5}=2002$\nPrecies 2 leerkrachten: $C_{5}^{2}\\cdot C_{9}^{3}=10\\cdot 84=840$\nMinstens 1 leerkracht: $C_{14}^{5}-C_{9}^{5}=2002-126=1876$',
      les: '"Minstens 1" reken je het snelst met het complement: alles min "geen enkele".' },
    { id: 'q5', onderwerp: 'Kiezen met volgorde', pt: 2,
      opgave: 'Vier klanten komen een koffiebar met 10 lege tafels binnen. Elke klant gaat aan een andere tafel zitten. Op hoeveel manieren kan dat?',
      velden: [
        { type: 'getal', label: 'Aantal manieren:', ok: '5040', hulp: 'Typ een getal.' }
      ],
      tip: 'De klanten zijn verschillend: het maakt uit wie aan welke tafel zit. Een tafel kan maar één keer gekozen worden.',
      uitwerking: 'Volgorde telt (welke klant aan welke tafel), geen herhaling (elk een andere tafel) → variatie.\n$V_{10}^{4}=10\\cdot 9\\cdot 8\\cdot 7=5040$' }
  ]
});
