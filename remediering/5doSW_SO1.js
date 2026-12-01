REM_REGISTREER({
  klas: '5doSW', id: 'SO1', titel: 'SO 1 Begrippen i.v.m. functies',
  leerstof: 'H1 t.e.m. 1.2.4: functie of niet, voorschrift uit een context, functiewaarden, aflezen uit een grafiek, tekentabel, domein en bereik, verloopschema, symmetrie (even en oneven).',
  vragen: [
    { id: 'q1', onderwerp: 'Functie of niet', pt: 2, opgave: 'Welk verband is **geen** functie van $x$ naar $y$?',
      velden: [
        { type: 'mc', opties: ['$y=\\sqrt{x}$', '$x=y^2$', '$y=|x|$', '$y=3$'], ok: 1, waarom: ['$y=\\sqrt{x}$ geeft voor elke $x \\geq 0$ precies één $y$: wel een functie.', '', '$y=|x|$ geeft voor elke $x$ precies één $y$: wel een functie.', '$y=3$ is een horizontale rechte: elke $x$ heeft precies één $y$, dus wel een functie.'] }
      ],
      tip: 'Kies een $x$-waarde en kijk hoeveel $y$-waarden erbij horen. Bij een functie is dat er hoogstens één (verticale-lijntest).',
      uitwerking: '$x=y^2$: neem $x=4$, dan is $y=2$ of $y=-2$.\nNee, voor 1 $x$-waarde bestaan er meerdere $y$-waarden. Dus geen functie.\nDe andere drie geven voor elke $x$ hoogstens één $y$.' },
    { id: 'q11', onderwerp: 'Voorschrift uit een context', pt: 3, opgave: 'Een dj vraagt een vast bedrag van € 90 en daarbovenop € 35 per uur.\nStel $x$ = het aantal uren en $p(x)$ = de prijs in euro.',
      velden: [
        { type: 'expr', label: 'Voorschrift: $p(x)=$', ok: '35x+90' },
        { type: 'getal', label: 'Hoeveel uur kan je de dj boeken voor € 265?', ok: '5', check: { waarde: '(265-90)/35' } }
      ],
      uitwerking: '$p(x)=35x+90$\n$35x+90=265 \\iff 35x=175 \\iff x=5$\nOpl: 5 uur.' },
    { id: 'q12', onderwerp: 'Functiewaarden berekenen', pt: 3, opgave: 'Gegeven: $f(x)=4x^2-7x$.',
      velden: [
        { type: 'getal', label: '$f(-2)=$', ok: '30', check: { waarde: '4*4+14' } },
        { type: 'verz', label: 'Voor welke $x$ is $f(x)=0$?', ok: ['0', '7/4'], check: { vgl: '4x^2-7x=0', bereik: [-10, 10] } }
      ],
      tip: 'Vul een negatief getal altijd in **tussen haakjes**.',
      uitwerking: '$f(-2)=4\\cdot(-2)^2-7\\cdot(-2)=16+14=30$\n$4x^2-7x=0 \\iff x(4x-7)=0 \\iff x=0$ of $x=\\dfrac{7}{4}$\n$V=\\left\\{0\\,;\\,\\dfrac{7}{4}\\right\\}$' },
    { id: 'q4', onderwerp: 'Aflezen uit een grafiek', pt: 2, opgave: 'Hieronder zie je de grafiek van een functie $f$.',
      fig: { x: [-3, 5], y: [-4, 5], krommen: [{ f: '-(x-1)^2+4' }] },
      velden: [
        { type: 'getal', label: '$f(2)=$', ok: '3' },
        { type: 'verz', label: 'Voor welke $x$ is $f(x)=0$? (de nulwaarden)', ok: ['-1', '3'], check: { vgl: '-(x-1)^2+4=0', bereik: [-10, 10] } }
      ],
      uitwerking: 'Bij $x=2$ lees je op de grafiek $y=3$, dus $f(2)=3$.\nDe grafiek snijdt de $x$-as in $x=-1$ en $x=3$.\n$V=\\{-1\\,;\\,3\\}$' },
    { id: 'q5', onderwerp: 'Tekentabel uit een grafiek', pt: 3, opgave: 'Stel de tekentabel op van de functie $f$ waarvan je de grafiek ziet.',
      fig: { x: [-4, 3], y: [-4, 4], krommen: [{ f: '(x+2)*(x-1)^2/2' }] },
      velden: [
        { type: 'teken', x: ['-2', '1'], ok: '-0+0+', check: { tekenVan: '(x+2)*(x-1)^2/2' } }
      ],
      tip: 'Zet in de $x$-rij enkel de nulwaarden. Let op: in $x=1$ raakt de grafiek de $x$-as maar gaat ze er niet door.',
      uitwerking: 'Nulwaarden: $x=-2$ en $x=1$.\nLinks van $-2$ ligt de grafiek onder de $x$-as: $-$. Tussen $-2$ en $1$ erboven: $+$. In $x=1$ raakt ze de $x$-as en blijft erboven: $+$.\n$\\begin{array}{c|ccccc} x &  & -2 &  & 1 &  \\\\[2pt] \\hline f(x) & - & 0 & + & 0 & + \\end{array}$',
      les: 'Een raakpunt met de $x$-as is een nulwaarde zonder tekenwissel.' },
    { id: 'q6', onderwerp: 'Domein en bereik aflezen', pt: 2, opgave: 'Lees het domein en het bereik af van de functie $f$ (de grafiek begint in het punt $(-3, -1)$ en loopt verder naar rechts).',
      fig: { x: [-4, 6], y: [-2, 3], krommen: [{ f: 'sqrt(x+3)-1', van: -3 }], punten: [{ x: -3, y: -1 }] },
      velden: [
        { type: 'interval', label: '$\\text{dom } f=$', ok: '[-3;+inf[' },
        { type: 'interval', label: '$\\text{ber } f=$', ok: '[-1;+inf[' }
      ],
      uitwerking: 'Domein: alle $x$-waarden waar de grafiek boven of onder ligt: vanaf $-3$ (inbegrepen) tot oneindig.\n$\\text{dom } f=[-3\\,;\\,+\\infty\\mathclose{[}$\nBereik: alle $y$-waarden: vanaf $-1$ (inbegrepen).\n$\\text{ber } f=[-1\\,;\\,+\\infty\\mathclose{[}$' },
    { id: 'q7', onderwerp: 'Verloopschema', pt: 3, opgave: 'Bekijk de grafiek van $f$ en vul aan.',
      fig: { x: [-3, 3], y: [-4, 4], krommen: [{ f: 'x^3-3x' }] },
      velden: [
        { type: 'getal', label: 'Het relatief maximum ligt bij $x=$', ok: '-1' },
        { type: 'getal', label: 'Het relatief maximum is $y=$', ok: '2', check: { waarde: '(-1)^3-3*(-1)' } },
        { type: 'kies', label: 'Op het interval $\\mathopen{]}-1\\,;\\,1\\mathclose{[}$ is $f$', opties: ['stijgend', 'dalend', 'constant'], ok: 'dalend' }
      ],
      uitwerking: 'Verloopschema:\n$\\begin{array}{c|ccccc} x &  & -1 &  & 1 &  \\\\[2pt] \\hline f(x) & \\nearrow & 2 & \\searrow & -2 & \\nearrow \\\\[2pt]  &  & \\text{MAX} &  & \\text{MIN} &  \\end{array}$\nTussen $-1$ en $1$ daalt de grafiek.' },
    { id: 'q8', onderwerp: 'Even of oneven (algebraïsch)', pt: 3, opgave: 'Onderzoek algebraïsch of de functie even, oneven of geen van beide is. Bereken telkens eerst $f(-x)$ op papier.',
      velden: [
        { type: 'kies', label: '$f(x)=x^4-2x^2+3$ is', opties: ['even', 'oneven', 'geen van beide'], ok: 'even' },
        { type: 'kies', label: '$g(x)=x^3-x+1$ is', opties: ['even', 'oneven', 'geen van beide'], ok: 'geen van beide' }
      ],
      tip: 'Even: $f(-x)=f(x)$ (symmetrisch t.o.v. de $y$-as). Oneven: $f(-x)=-f(x)$ (symmetrisch t.o.v. de oorsprong).',
      uitwerking: '$f(-x)=(-x)^4-2(-x)^2+3=x^4-2x^2+3=f(x)$ dus $f$ is even (symmetrisch t.o.v. de $y$-as).\n$g(-x)=(-x)^3-(-x)+1=-x^3+x+1$\n$g(-x)\\neq g(x)$, dus niet even.\n$-g(x)=-x^3+x-1$ en $g(-x)\\neq -g(x)$, dus niet oneven.\nBesluit: geen van beide.',
      les: 'Let op met de constante term: $+1$ verandert niet van teken in $g(-x)$, maar wel in $-g(x)$.' }
  ]
});
