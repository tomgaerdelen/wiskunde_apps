REM_REGISTREER({
  klas: '6doSW', id: 'SO4', titel: 'SO 4 Verloop van functies',
  leerstof: 'H10: extrema, buigpunten, tweede-afgeleidetest, toepassing (kosten) en een extremumprobleem.',
  vragen: [
    { id: 'q11', onderwerp: 'Verloop', pt: 5, opgave: 'Gegeven: $f(x)=x^3+6x^2-15x+2$.',
      velden: [
        { type: 'teken', x: ['-5', '1'], ok: '+0-0+', label: 'Tekentabel van $f\'$:', rij: 'f\'(x)', check: { tekenVan: '3x^2+12x-15' } },
        { type: 'matrix', label: 'Relatief maximum:', kol: 2, ok: ['-5', '102'], kop: ['x', 'y'], hulp: 'Typ een geheel getal.' },
        { type: 'matrix', label: 'Relatief minimum:', kol: 2, ok: ['1', '-6'], kop: ['x', 'y'], hulp: 'Typ een geheel getal.' },
        { type: 'matrix', label: 'Buigpunt:', kol: 2, ok: ['-2', '48'], kop: ['x', 'y'], hulp: 'Typ een geheel getal.' }
      ],
      uitwerking: '$f\'(x)=3x^2+12x-15=3(x+5)(x-1)$\n$\\begin{array}{c|ccccc} x &  & -5 &  & 1 &  \\\\[2pt] \\hline f^{\\prime}(x) & + & 0 & - & 0 & + \\end{array}$\n$f(-5)=-125+150+75+2=102$: relatief maximum in $(-5\\,;\\,102)$\n$f(1)=1+6-15+2=-6$: relatief minimum in $(1\\,;\\,-6)$\n$f\'\'(x)=6x+12=0\\iff x=-2$ (met tekenwissel) en $f(-2)=-8+24+30+2=48$: buigpunt $(-2\\,;\\,48)$' },
    { id: 'q12', onderwerp: 'Tweede-afgeleidetest', pt: 3, opgave: 'Gegeven: $f(x)=x^2+\\dfrac{54}{x}$. Zoek het extremum met de tweede-afgeleidetest (zonder tekenverloop).',
      velden: [
        { type: 'getal', label: '$f\'(x)=0\\iff x=$', ok: '3', hulp: 'Typ een geheel getal.' },
        { type: 'getal', label: '$f\'\'$ in dat punt:', ok: '6', hulp: 'Typ een geheel getal.' },
        { type: 'kies', label: '$f$ heeft daar een', opties: ['relatief minimum', 'relatief maximum'], ok: 'relatief minimum' }
      ],
      tip: 'Schrijf $\\dfrac{54}{x}=54x^{-1}$ om af te leiden.',
      uitwerking: '$f\'(x)=2x-\\dfrac{54}{x^2}=0\\iff 2x^3=54\\iff x=3$\n$f\'\'(x)=2+\\dfrac{108}{x^3}$, dus $f\'\'(3)=2+4=6>0$\nRelatief minimum in $x=3$ (met $f(3)=9+18=27$).' },
    { id: 'q6', onderwerp: 'Betekenis van de afgeleide', pt: 2, opgave: 'De totale kost (in euro) om $x$ stuks te maken is $K(x)=x^3-12x^2+60x+100$.',
      velden: [
        { type: 'getal', label: '$K\'(5)=$', ok: '15', check: { waarde: '3*25-24*5+60' } },
        { type: 'mc', label: 'Wat betekent dat?', ok: 0, opties: ['Als je van 5 naar 6 stuks gaat, stijgt de totale kost met ongeveer 15 euro.', '5 stuks kosten samen 15 euro.', 'Elk stuk kost gemiddeld 15 euro.', 'Bij 5 stuks is de kost minimaal.'], waarom: ['', 'Dat zou $K(5)=15$ zijn; $K(5)=225$.', 'De gemiddelde kost is $\\frac{K(5)}{5}=45$ euro.', 'Dan zou $K\'(5)=0$ moeten zijn.'] }
      ],
      uitwerking: '$K\'(x)=3x^2-24x+60$, $K\'(5)=75-120+60=15$\nDe afgeleide is de ogenblikkelijke verandering: één stuk meer kost ongeveer 15 euro extra.' },
    { id: 'q13', onderwerp: 'Extremumprobleem', pt: 3, opgave: 'Een sportwinkel koopt drinkflessen aan voor 6 euro per stuk. Bij een verkoopprijs van $x$ euro verkoopt ze er $240-8x$ per maand. Bij welke prijs is de winst maximaal?',
      velden: [
        { type: 'expr', label: 'Winst: $W(x)=$', ok: '(x-6)(240-8x)', hulp: 'Typ een uitdrukking in x. Je mag haakjes laten staan.', dom: [1, 30] },
        { type: 'getal', label: 'Beste prijs (in euro): $x=$', ok: '18', hulp: 'Typ een geheel getal.' },
        { type: 'getal', label: 'Maximale winst (in euro):', ok: '1152', hulp: 'Typ een geheel getal.' }
      ],
      tip: 'Winst = (winst per stuk) maal (aantal verkochte stuks).',
      uitwerking: '$W(x)=(x-6)(240-8x)=-8x^2+288x-1440$\n$W\'(x)=-16x+288=0\\iff x=18$\n$W\'\'(x)=-16<0$: maximum\n$W(18)=12\\cdot 96=1152$ euro' }
  ]
});
