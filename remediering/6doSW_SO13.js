REM_REGISTREER({
  klas: '6doSW', id: 'SO13', titel: 'SO 13 Kansrekenen',
  leerstof: 'Kansboom, complement, kruistabel, voorwaardelijke kans, onafhankelijkheid en de regel van Bayes.', sem: 2,
  scheiding: ';',   // decimalen in deze remediëring: overal ; (Tom, 2/12/2026)
  vragen: [
    { id: 'q2', onderwerp: 'Kansboom zonder teruglegging', pt: 2, opgave: 'In een zak zitten 5 blauwe en 3 witte ballen. Je neemt er 2 na elkaar, zonder teruglegging.',
      velden: [
        { type: 'getal', label: 'P(2 blauwe)', ok: '5/14', hulp: 'Typ een breuk (bv. 5/9), een decimaal getal of een uitdrukking.', check: { waarde: '5/8*4/7' } },
        { type: 'getal', label: 'P(precies 1 witte)', ok: '15/28', hulp: 'Typ een breuk (bv. 5/9), een decimaal getal of een uitdrukking.', check: { waarde: '2*5/8*3/7' } }
      ],
      tip: 'Na de eerste bal zitten er nog maar 7 ballen in de zak. Er zijn twee takken met precies 1 witte.',
      uitwerking: '$P(BB)=\\dfrac{5}{8}\\cdot\\dfrac{4}{7}=\\dfrac{20}{56}=\\dfrac{5}{14}$\n$P(BW)+P(WB)=\\dfrac{5}{8}\\cdot\\dfrac{3}{7}+\\dfrac{3}{8}\\cdot\\dfrac{5}{7}=\\dfrac{30}{56}=\\dfrac{15}{28}$' },
    { id: 'q11', onderwerp: 'Minstens één', pt: 2, gg: 'rekenwerk', opgave: 'In een doos zitten 20 tennisballen, waarvan 4 versleten. Je neemt er 3 zonder teruglegging. Hoe groot is de kans op minstens 1 versleten bal? Geef het antwoord in %, op 2 decimalen.',
      velden: [
        { type: 'getal', label: 'P(minstens 1 versleten) in %:', ok: '50.88', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.', check: { waarde: '100*(1-16*15*14/(20*19*18))' } }
      ],
      tip: 'Werk met het complement.',
      uitwerking: '$P(\\text{geen versleten})=\\dfrac{16}{20}\\cdot\\dfrac{15}{19}\\cdot\\dfrac{14}{18}=\\dfrac{28}{57}$\n$P(\\text{minstens 1 versleten})=1-\\dfrac{28}{57}=\\dfrac{29}{57}\\approx 50{,}88\\,\\%$' },
    { id: 'q4', onderwerp: 'Kruistabel', pt: 3, opgave: 'Van 200 leerlingen weet men of ze met de fiets komen ($F$) en of ze in een sportclub zitten ($S$).\n$\\begin{array}{c|cc|c} & S & \\text{niet }S & \\text{totaal}\\\\ \\hline F & 54 & 66 & 120\\\\ \\text{niet }F & 36 & 44 & 80\\\\ \\hline \\text{totaal} & 90 & 110 & 200\\end{array}$',
      velden: [
        { type: 'getal', label: '$P(S)$ in %:', ok: '45.00', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' },
        { type: 'getal', label: '$P(F\\mid S)$ in %:', ok: '60.00', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' },
        { type: 'getal', label: '$P(S\\mid F)$ in %:', ok: '45.00', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.' }
      ],
      uitwerking: '$P(S)=\\dfrac{90}{200}=45\\,\\%$\n$P(F\\mid S)=\\dfrac{54}{90}=60\\,\\%$\n$P(S\\mid F)=\\dfrac{54}{120}=45\\,\\%$',
      les: '$P(F\\mid S)$: enkel kijken naar de leerlingen van $S$ (de kolom). $P(S\\mid F)$: enkel de rij van $F$.' },
    { id: 'q12', onderwerp: 'Biatlon', pt: 2, gg: 'rekenwerk', opgave: 'Een biatlete raakt 80 % van de schijven. Ze schiet 5 keer. Geef de kansen in %, op 2 decimalen.',
      velden: [
        { type: 'getal', label: 'P(5 keer raak):', ok: '32.77', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.', check: { waarde: '100*0.8^5' } },
        { type: 'getal', label: 'P(precies 4 keer raak):', ok: '40.96', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.', check: { waarde: '100*5*0.8^4*0.2' } }
      ],
      tip: 'Op hoeveel plaatsen kan het ene gemiste schot staan?',
      uitwerking: '$P(5\\text{ keer raak})=(0{,}8)^5\\approx 32{,}77\\,\\%$\n$P(\\text{precies 4 keer raak})=5\\cdot(0{,}8)^4\\cdot 0{,}2=40{,}96\\,\\%$ (het schot dat mist kan op 5 plaatsen staan)' },
    { id: 'q7', onderwerp: 'Twee dobbelstenen', pt: 3, opgave: 'Je gooit twee dobbelstenen. $A$: de som is 8. $B$: je gooit twee gelijke getallen.',
      velden: [
        { type: 'getal', label: '$P(A)=$', ok: '5/36', hulp: 'Typ een breuk (bv. 5/9), een decimaal getal of een uitdrukking.' },
        { type: 'getal', label: '$P(A\\cap B)=$', ok: '1/36', hulp: 'Typ een breuk (bv. 5/9), een decimaal getal of een uitdrukking.' },
        { type: 'kies', label: 'A en B zijn', opties: ['onafhankelijk', 'afhankelijk'], ok: 'afhankelijk' }
      ],
      tip: 'Maak een rooster van 6 op 6.',
      uitwerking: 'Som 8: $(2\\,;\\,6),(3\\,;\\,5),(4\\,;\\,4),(5\\,;\\,3),(6\\,;\\,2)$: $P(A)=\\dfrac{5}{36}$\n$P(B)=\\dfrac{6}{36}=\\dfrac{1}{6}$ en $P(A\\cap B)=\\dfrac{1}{36}$ (enkel $(4\\,;\\,4)$)\n$P(A)\\cdot P(B)=\\dfrac{5}{216}\\neq\\dfrac{1}{36}$: afhankelijk' },
    { id: 'q13', onderwerp: 'Bayes', pt: 3, gg: 'rekenwerk', opgave: 'Bij een wedstrijd is 3 % van de tickets vals. Een scanner geeft alarm bij 96 % van de valse tickets, maar ook bij 4 % van de echte. Geef de kansen in %, op 2 decimalen.',
      velden: [
        { type: 'getal', label: 'P(alarm):', ok: '6.76', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.', check: { waarde: '100*(0.03*0.96+0.97*0.04)' } },
        { type: 'getal', label: 'P(ticket vals | alarm):', ok: '42.60', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.', check: { waarde: '100*0.03*0.96/(0.03*0.96+0.97*0.04)' } }
      ],
      tip: 'Teken een kansboom. Welke twee takken geven alarm?',
      uitwerking: 'Kansboom: eerst vals (3 %) of echt (97 %), dan alarm of geen alarm.\n$P(\\text{alarm})=0{,}03\\cdot 0{,}96+0{,}97\\cdot 0{,}04=0{,}0288+0{,}0388=0{,}0676=6{,}76\\,\\%$\n$P(\\text{vals}\\mid\\text{alarm})=\\dfrac{0{,}0288}{0{,}0676}\\approx 42{,}60\\,\\%$' }
  ]
});
