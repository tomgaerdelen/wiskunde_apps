REM_REGISTREER({
  klas: '5doSW', id: 'SO8', titel: 'SO 3 Rijen',
  leerstof: 'Rijen herkennen, rekenkundige en meetkundige rijen in contexten, somteken en sparen (GeoGebra mag).', sem: 2, minuten: 30,
  vragen: [
    { id: 'q1', onderwerp: 'Soort rij en voorschrift', pt: 4, opgave: 'Gegeven zijn de rijen\n• rij 1: $5,\\;15,\\;45,\\;135,\\;\\ldots$\n• rij 2: $2,\\;9,\\;28,\\;65,\\;\\ldots$',
      velden: [
        { type: 'kies', label: 'Rij 1 is een', opties: ['R.R.', 'M.R.', 'geen van beide'], ok: 'M.R.' },
        { type: 'expr', label: 'Expliciet voorschrift van rij 1: $u_n=$', ok: '5*3^(n-1)', var: 'n', dom: [1, 6], hulp: 'Typ een uitdrukking in n. Je hoeft niet te vereenvoudigen.' },
        { type: 'kies', label: 'Rij 2 is een', opties: ['R.R.', 'M.R.', 'geen van beide'], ok: 'geen van beide' },
        { type: 'expr', label: 'Expliciet voorschrift van rij 2: $u_n=$', ok: 'n^3+1', var: 'n', dom: [1, 6], hulp: 'Typ een uitdrukking in n.' }
      ],
      tip: 'Kijk naar de verschillen en de quotiënten. Lukt geen van beide, vergelijk de termen dan met $1^3$, $2^3$, $3^3$, …',
      uitwerking: 'Rij 1: telkens $\\cdot 3$, dus M.R. met $u_1=5$ en $q=3$: $u_n=5\\cdot 3^{n-1}$, recursief $\\{u_1=5\\,;\\;u_n=3\\cdot u_{n-1}\\}$\nRij 2: geen vast verschil en geen vast quotiënt. $2=1^3+1$, $9=2^3+1$, $28=3^3+1$, dus $u_n=n^3+1$' },
    { id: 'q2', onderwerp: 'Klopt de bewering?', pt: 2, opgave: 'Een zwemster zwemt in week 1 in totaal 400 m. Elke week zwemt ze 150 m meer dan de week ervoor. Ze beweert dat ze na 12 weken in totaal meer dan 14 km gezwommen heeft.',
      velden: [
        { type: 'getal', label: 'Totale afstand na 12 weken (in meter):', ok: '14700', hulp: 'Typ een geheel getal.' },
        { type: 'kies', label: 'Klopt de bewering?', opties: ['ja', 'nee'], ok: 'ja' }
      ],
      tip: 'De weekafstanden vormen een R.R. Je zoekt $S_{12}$.',
      uitwerking: 'R.R. met $u_1=400$, $v=150$\n$u_{12}=400+11\\cdot 150=2050$\n$S_{12}=12\\cdot\\dfrac{400+2050}{2}=14\\,700$ m $=14{,}7$ km\nDe bewering klopt.' },
    { id: 'q3', onderwerp: 'Trainingsschema', pt: 4, gg: 'rekenwerk', opgave: 'Een wielrenner rijdt in week 1 een trainingsafstand van 60 km. Elke week rijdt hij 8 km meer dan de week ervoor.',
      velden: [
        { type: 'expr', label: 'Expliciet voorschrift: $u_n=$', ok: '8n+52', var: 'n', dom: [1, 12], hulp: 'Typ een uitdrukking in n.' },
        { type: 'getal', label: 'Afstand in week 12 (km):', ok: '148' },
        { type: 'getal', label: 'Totale afstand van de eerste 12 weken (km):', ok: '1248' },
        { type: 'getal', label: 'In welke week komt zijn totaal voor het eerst boven 1 000 km?', ok: '11', hulp: 'Typ het weeknummer.' }
      ],
      tip: 'Voor de laatste vraag: los $S_n=1000$ op (tweedegraadsvergelijking) en rond naar boven af.',
      uitwerking: '$u_n=60+(n-1)\\cdot 8=8n+52$\n$u_{12}=148$ km\n$S_{12}=12\\cdot\\dfrac{60+148}{2}=1248$ km\n$n\\cdot\\dfrac{60+(8n+52)}{2}=1000\\iff 4n^2+56n-1000=0$\n$\\iff n^2+14n-250=0$\n$D=1196$, dus $n\\approx 10{,}29$ (de negatieve oplossing schrappen we)\nIn week 11 komt het totaal boven 1 000 km.' },
    { id: 'q4', onderwerp: 'Sponsoractie', pt: 3, gg: 'rekenwerk', opgave: 'Een sportclub houdt een sponsoractie. De eerste week brengt die 250 euro op, en elke week 20 % minder dan de week ervoor. Rond af op 2 decimalen.',
      velden: [
        { type: 'getal', label: 'Opbrengst van week 8 (euro):', ok: '52.43', tol: 0.006, hulp: 'Typ een bedrag met 2 decimalen.', check: { waarde: '250*0.8^7' } },
        { type: 'getal', label: 'Totale opbrengst van de eerste 8 weken (euro):', ok: '1040.28', tol: 0.011, hulp: 'Typ een bedrag met 2 decimalen.', check: { waarde: '250*(1-0.8^8)/0.2' } },
        { type: 'getal', label: 'Stel dat de actie eeuwig blijft lopen. Totale opbrengst: $\\displaystyle\\lim_{n\\to+\\infty}S_n=$', ok: '1250', check: { waarde: '250/(1-0.8)' } }
      ],
      tip: 'Wat is $q$ bij "20 % minder"? Bij de limiet gaat $q^n$ naar 0.',
      uitwerking: 'M.R. met $u_1=250$, $q=0{,}8$\n$u_8=250\\cdot 0{,}8^7\\approx 52{,}43$ euro\n$S_8=250\\cdot\\dfrac{1-0{,}8^8}{1-0{,}8}\\approx 1040{,}28$ euro\n$\\displaystyle\\lim_{n\\to+\\infty}S_n=250\\cdot\\dfrac{1}{1-0{,}8}=1250$ euro' },
    { id: 'q5', onderwerp: 'Somteken', pt: 2, opgave: 'Bereken. Schrijf eerst enkele termen uit.',
      velden: [
        { type: 'getal', label: '$\\displaystyle\\sum_{k=1}^{30}(4k-1)=$', ok: '1830' },
        { type: 'getal', label: '$\\displaystyle\\sum_{n=1}^{6}2\\cdot 3^{n-1}=$', ok: '728' }
      ],
      tip: 'Is de rij rekenkundig of meetkundig? Zoek $u_1$, $v$ of $q$ en het aantal termen.',
      uitwerking: '• $3+7+11+\\ldots+119$: R.R. met $u_1=3$, $v=4$, $n=30$: $S_{30}=30\\cdot\\dfrac{3+119}{2}=1830$\n• $2+6+18+\\ldots+486$: M.R. met $u_1=2$, $q=3$, $n=6$: $S_6=2\\cdot\\dfrac{1-3^6}{1-3}=728$' },
    { id: 'q6', onderwerp: 'Sparen', pt: 3, gg: 'rekenwerk', opgave: 'Je spaart voor een sportkamp. Aan het einde van elke maand zet je 80 euro opzij, 3 jaar lang. De jaarlijkse rentevoet is 2 %.\nGegeven: $A_n=a\\cdot\\dfrac{(1+i)^n-1}{i}$. Rond tussenuitkomsten niet af.',
      velden: [
        { type: 'getal', label: 'Maandelijkse rentevoet (op 6 decimalen): $i\\approx$', ok: '0.001652', tol: 1.1e-06, hulp: 'Typ een getal met 6 decimalen.', check: { waarde: '1.02^(1/12)-1' } },
        { type: 'getal', label: 'Bedrag na 3 jaar (op 0,01 euro):', ok: '2964.82', tol: 0.06, hulp: 'Typ een bedrag met 2 decimalen.' },
        { type: 'getal', label: 'Hoeveel rente kreeg je (op 0,01 euro)?', ok: '84.82', tol: 0.06, hulp: 'Typ een bedrag met 2 decimalen.' }
      ],
      tip: '$1+i=1{,}02^{\\frac{1}{12}}$ en $n$ is het aantal maanden.',
      uitwerking: 'Geg: $a=80$, $i_{1j}=0{,}02$, $n=36$\n$i_{1m}=1{,}02^{\\frac{1}{12}}-1\\approx 0{,}001652$\n$A_{36}=80\\cdot\\dfrac{(1+i)^{36}-1}{i}\\approx 2964{,}82$ euro\nZelf gestort: $36\\cdot 80=2880$ euro\nRente: $2964{,}82-2880=84{,}82$ euro' }
  ]
});
