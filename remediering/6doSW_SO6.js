REM_REGISTREER({
  klas: '6doSW', id: 'SO6', titel: 'SO 6 Verloop exp en log, goniometrische functies',
  leerstof: '11.1 en 11.2: verloop van exp- en log-functies (extremum, tweede-afgeleidetest, buigpunten), afgeleiden van goniometrische functies en een raaklijn.',
  vragen: [
    { id: 'q11', onderwerp: 'Extremum met de tweede-afgeleidetest', pt: 4, opgave: 'Gegeven: $f(x)=(x-7)\\,e^x$. Zoek het extremum met de tweede-afgeleidetest.',
      velden: [
        { type: 'getal', label: '$x=$', ok: '6', hulp: 'Typ een geheel getal.' },
        { type: 'getal', label: '$y=$', ok: '-e^6', hulp: 'Exact, met e.', check: { waarde: '(6-7)*e^6' } },
        { type: 'kies', label: 'Soort:', opties: ['relatief minimum', 'relatief maximum'], ok: 'relatief minimum' }
      ],
      tip: 'Zet de e-macht telkens voorop.',
      uitwerking: '$f\'(x)=e^x+(x-7)\\,e^x=(x-6)\\,e^x=0\\iff x=6$\n$f\'\'(x)=e^x+(x-6)\\,e^x=(x-5)\\,e^x$, dus $f\'\'(6)=e^6>0$: relatief minimum\n$f(6)=-e^6$' },
    { id: 'q12', onderwerp: 'Buigpunten', pt: 3, opgave: 'Gegeven: $f(x)=(x^2-2x)\\,e^x$. Bepaal de $x$-coördinaten van de buigpunten (exact).',
      velden: [
        { type: 'verz', label: 'B.P. bij $x=$', ok: ['-1-sqrt(3)', '-1+sqrt(3)'], hulp: 'Typ de waarden tussen accolades, gescheiden door een komma, met de knop √( ) voor een wortel.', check: { vgl: 'x^2+2x-2=0', bereik: [-10, 10] } }
      ],
      tip: 'Leid twee keer af met de productregel en zet $e^x$ voorop.',
      uitwerking: '$f\'(x)=(2x-2)\\,e^x+(x^2-2x)\\,e^x=(x^2-2)\\,e^x$\n$f\'\'(x)=2x\\,e^x+(x^2-2)\\,e^x=(x^2+2x-2)\\,e^x$\n$x^2+2x-2=0$: $D=4+8=12$, $x=\\dfrac{-2\\pm 2\\sqrt{3}}{2}=-1\\pm\\sqrt{3}$ (telkens een tekenwissel)' },
    { id: 'q9', onderwerp: 'Raaklijn (goniometrisch)', pt: 3, opgave: 'Stel de vergelijking op van de raaklijn aan de grafiek van $f(x)=\\sin x+\\cos 2x$ in $x=\\pi$.',
      velden: [
        { type: 'expr', label: '$t: y=$', ok: '-x+pi+1' }
      ],
      uitwerking: '$f(\\pi)=0+\\cos 2\\pi=1$\n$f\'(x)=\\cos x-2\\sin 2x$, $f\'(\\pi)=-1-0=-1$\n$y-1=-(x-\\pi) \\iff y=-x+\\pi+1$' },
    { id: 'q5', onderwerp: 'Afgeleide van cos', pt: 1, opgave: 'Bereken: $D\\cos(3x^2-x)$',
      velden: [
        { type: 'expr', label: '$f\'(x)=$', ok: '-(6x-1)sin(3x^2-x)', check: { afgVan: 'cos(3x^2-x)' } }
      ],
      uitwerking: '$-\\sin(3x^2-x)\\cdot(6x-1)$' },
    { id: 'q6', onderwerp: 'Macht van sin', pt: 1, opgave: 'Bereken: $D\\sin^2(2x)$',
      velden: [
        { type: 'expr', label: '$f\'(x)=$', ok: '4sin(2x)cos(2x)', check: { afgVan: 'sin(2x)^2' } }
      ],
      tip: 'Drie lagen: het kwadraat, de sinus en $2x$.',
      uitwerking: '$2\\sin(2x)\\cdot\\cos(2x)\\cdot 2=4\\sin(2x)\\cos(2x)$ $(=2\\sin 4x)$' }
  ]
});
