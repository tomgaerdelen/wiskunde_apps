REM_REGISTREER({
  klas: '6doTW', id: 'SO19', titel: 'SO 11 Reeksen en convergentie',
  leerstof: 'Meetkundige reeks in een context, convergentiecriteria van Cauchy en d\'Alembert, Maclaurinreeksen en convergentiestraal (GeoGebra toegelaten).', sem: 2, minuten: 28,
  vragen: [
    { id: 'q1', onderwerp: 'Meetkundige reeks in een context', pt: 2,
      opgave: 'Een smelterij start met 500 kg aluminium. Telkens wordt 80 % van het gebruikte metaal gerecycleerd en opnieuw gebruikt. Hoeveel kg aluminium wordt er in totaal gebruikt als dit eindeloos doorgaat?',
      velden: [
        { type: 'getal', label: 'Totaal (kg):', ok: '2500', check: { waarde: '500/(1-0.8)' }, hulp: 'Typ een getal.' }
      ],
      tip: 'Schrijf de eerste drie hoeveelheden op: dat is een meetkundige reeks. Wat is $q$?',
      uitwerking: '$500+400+320+\\ldots$: M.R. $u_1=500$, $q=0{,}8$\n$S=\\dfrac{u_1}{1-q}=\\dfrac{500}{0{,}2}=2500$ kg' },
    { id: 'q2', onderwerp: 'Convergentiecriteria', pt: 3,
      opgave: 'Onderzoek de convergentie. Kies telkens eerst het gepaste criterium.',
      velden: [
        { type: 'kies', label: '• $\\displaystyle\\sum_{k=1}^{+\\infty}\\left(\\dfrac{2k^2+1}{k^2+3}\\right)^{k}$: criterium', opties: ['Cauchy', 'd\'Alembert'], ok: 'Cauchy' },
        { type: 'getal', label: 'De limiet is', ok: '2', hulp: 'Typ een getal.' },
        { type: 'kies', label: 'Besluit:', opties: ['convergent', 'divergent'], ok: 'divergent' },
        { type: 'kies', label: '• $\\displaystyle\\sum_{k=1}^{+\\infty}\\dfrac{k^2}{3^k}$: criterium', opties: ['d\'Alembert', 'geen van beide: de reeks divergeert meteen'], ok: 'd\'Alembert' },
        { type: 'getal', label: 'De limiet is', ok: '1/3', check: { waarde: '1/3' }, hulp: 'Exact: een breuk.' },
        { type: 'kies', label: 'Besluit:', opties: ['convergent', 'divergent'], ok: 'convergent' }
      ],
      tip: 'Staat de hele term tot de macht $k$, dan is Cauchy handig: $\\lim\\sqrt[k]{u_k}$. Anders $\\lim\\dfrac{u_{k+1}}{u_k}$. $L<1$: convergent, $L>1$: divergent.',
      uitwerking: '• Cauchy: $\\lim\\sqrt[k]{u_k}=\\lim\\dfrac{2k^2+1}{k^2+3}=2>1$: divergent\n• d\'Alembert: $\\lim\\dfrac{(k+1)^2}{3^{k+1}}\\cdot\\dfrac{3^k}{k^2}=\\dfrac13<1$: convergent' },
    { id: 'q3', onderwerp: 'Maclaurinreeks van cos 2x', pt: 3,
      opgave: 'Geef de eerste vier termen verschillend van 0 van de Maclaurinreeks van $f(x)=\\cos 2x$ en de convergentiestraal.',
      velden: [
        { type: 'matrix', label: 'De coëfficiënten:', kol: 4, ok: ['1', '-2', '2/3', '-4/45'], kop: ['1', 'x^2', 'x^4', 'x^6'], hulp: 'Typ in elk vakje de coëfficiënt (breuken met /).' },
        { type: 'kies', label: 'Convergentiestraal:', opties: ['r = +∞', 'r = 1', 'r = 1/2'], ok: 'r = +∞' }
      ],
      tip: 'Vervang in de reeks van $\\cos x$ de $x$ door $2x$.',
      uitwerking: '$\\cos x=1-\\dfrac{x^2}{2!}+\\dfrac{x^4}{4!}-\\dfrac{x^6}{6!}+\\ldots$\n$\\cos 2x=1-2x^2+\\dfrac23x^4-\\dfrac4{45}x^6+\\ldots$\nd\'Alembert geeft $\\lim\\dfrac{4x^2}{(2k+2)(2k+1)}=0$ voor alle $x$: $r=+\\infty$' },
    { id: 'q4', onderwerp: 'Maclaurinreeks en straal', pt: 3,
      opgave: 'Geef de eerste vier termen van de Maclaurinreeks van $f(x)=\\dfrac{1}{1-4x}$ en de convergentiestraal $r$.',
      velden: [
        { type: 'matrix', label: 'De coëfficiënten:', kol: 4, ok: ['1', '4', '16', '64'], kop: ['1', 'x', 'x^2', 'x^3'] },
        { type: 'getal', label: '$r=$', ok: '1/4', check: { waarde: '1/4' }, hulp: 'Exact: een breuk.' }
      ],
      tip: 'Dit is een meetkundige reeks. Wat is de reden, en wanneer convergeert ze?',
      uitwerking: '$\\dfrac{1}{1-4x}=1+4x+16x^2+64x^3+\\ldots$ (M.R. met $q=4x$)\nConvergent als $|4x|<1\\iff|x|<\\dfrac14$, dus $r=\\dfrac14$' }
  ]
});
