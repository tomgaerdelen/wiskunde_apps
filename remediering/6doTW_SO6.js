REM_REGISTREER({
  klas: '6doTW', id: 'SO6', titel: 'SO 6 Impliciet afleiden, parameterkrommen, DV',
  leerstof: 'Impliciet afleiden, parameterkrommen, kettinglijn en een differentiaalvergelijking.',
  scheiding: ';',   // decimalen in deze remediëring: overal ; (Tom, 2/12/2026)
  vragen: [
    { id: 'q11', onderwerp: 'Verval', pt: 3, gg: 'rekenwerk', opgave: 'De hoeveelheid $m$ (in mg) van een stof in het bloed voldoet aan $\\dfrac{\\mathrm{d}m}{\\mathrm{d}t}=-0{,}14\\,m$ ($t$ in uur). Rond af op 0,01.',
      velden: [
        { type: 'getal', label: 'Halveringstijd (in uur):', ok: '4.95', tol: 0.0111, hulp: 'Typ een getal met 2 decimalen.', check: { waarde: 'ln(2)/0.14' } },
        { type: 'getal', label: 'Na 10 uur is er nog 15 mg. Hoeveel mg was er bij het begin?', ok: '60.83', tol: 0.0111, hulp: 'Typ een getal met 2 decimalen.', check: { waarde: '15*e^1.4' } }
      ],
      tip: 'Uit $y\'=k\\cdot y$ volgt $y=y_0\\,e^{kt}$.',
      uitwerking: '$m(t)=m_0\\,e^{-0{,}14t}$\n$e^{-0{,}14t}=\\dfrac{1}{2}\\iff t=\\dfrac{\\ln 2}{0{,}14}\\approx 4{,}95$ uur\n$15=m_0\\,e^{-1{,}4}\\iff m_0=15\\,e^{1{,}4}\\approx 60{,}83$ mg' },
    { id: 'q12', onderwerp: 'Impliciet afleiden', pt: 3, opgave: 'De kromme $x^2y+y^3=10$ gaat door $P(3\\,;\\,1)$.',
      velden: [
        { type: 'getal', label: 'Rico van de raaklijn in $P$:', ok: '-1/2' },
        { type: 'expr', label: 'Raaklijn: $y=$', ok: '-x/2+5/2', hulp: 'Typ een uitdrukking in x, bv. 5x - 8.' }
      ],
      tip: 'Gebruik de productregel bij $x^2y$ en de kettingregel bij $y^3$.',
      uitwerking: '$2xy+x^2y\'+3y^2y\'=0$\nIn $P(3\\,;\\,1)$: $6+9y\'+3y\'=0\\iff y\'=-\\dfrac{1}{2}$\n$y-1=-\\dfrac{1}{2}(x-3)\\iff y=-\\dfrac{1}{2}x+\\dfrac{5}{2}$' },
    { id: 'q6', onderwerp: 'Kettinglijn', pt: 2, gg: 'rekenwerk', opgave: 'Een kabel hangt tussen twee palen die 12 m uit elkaar staan, volgens $y=8\\cosh\\frac{x}{8}$ (palen in $x=-6$ en $x=6$, $y$ in m). Rond af op 0,01.',
      velden: [
        { type: 'getal', label: 'Hoogte van de kabel aan de palen (m):', ok: '10.36', tol: 0.011, check: { waarde: '8cosh(0.75)' } },
        { type: 'getal', label: 'Doorhanging (m):', ok: '2.36', tol: 0.011 }
      ],
      uitwerking: '$y(6)=8\\cosh 0{,}75\\approx 10{,}36$ m\nLaagste punt: $y(0)=8$ m\nDoorhanging $\\approx 10{,}36-8=2{,}36$ m' },
    { id: 'q13', onderwerp: 'Parameterkromme: horizontale en verticale raaklijnen', pt: 3, opgave: 'Gegeven: de parameterkromme $x=t^2+2t$, $y=t^3-12t$.',
      velden: [
        { type: 'verz', label: '$y$-coördinaten van de punten met een horizontale raaklijn:', ok: ['-16', '16'], hulp: 'Typ de waarden tussen accolades, gescheiden door ; (bv. {1 ; 5}).' },
        { type: 'getal', label: '$x$-coördinaat van het punt met een verticale raaklijn:', ok: '-1' }
      ],
      uitwerking: 'Horizontaal: $y\'(t)=3t^2-12=0\\iff t=\\pm 2$ (en $x\'(t)\\neq 0$): $y(2)=8-24=-16$ en $y(-2)=-8+24=16$\nVerticaal: $x\'(t)=2t+2=0\\iff t=-1$ (en $y\'(-1)\\neq 0$): $x(-1)=1-2=-1$' }
  ]
});
