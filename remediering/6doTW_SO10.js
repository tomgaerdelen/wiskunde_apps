REM_REGISTREER({
  klas: '6doTW', id: 'SO10', titel: 'SO 2 Ware oppervlakte en differentialen',
  leerstof: 'Oppervlakte tussen krommen (verschilfunctie, volgens de x-as en de y-as), parameter bepalen en benaderen met differentialen.', sem: 2,
  vragen: [
    { id: 'q11', onderwerp: 'Oppervlakte zonder schets', pt: 4, opgave: 'Bereken de oppervlakte ingesloten door $f(x)=x^3-2x$ en $g(x)=2x^2+x$ (met het tekenverloop van de verschilfunctie).',
      velden: [
        { type: 'verz', label: 'De x-waarden van de snijpunten:', ok: ['-1', '0', '3'], hulp: 'Typ de waarden tussen accolades, gescheiden door een komma (bv. {1, 5}).', check: { vgl: 'x^3-2x^2-3x=0', bereik: [-10.03, 10] } },
        { type: 'getal', label: '$A=$', ok: '71/6', hulp: 'Geef een breuk.', check: { waarde: '7/12+45/4' } }
      ],
      uitwerking: '$f(x)-g(x)=x^3-2x^2-3x=x(x+1)(x-3)$\n$\\begin{array}{c|ccccccc} x &  & -1 &  & 0 &  & 3 &  \\\\[2pt] \\hline f(x)-g(x) & - & 0 & + & 0 & - & 0 & + \\end{array}$\n$A=\\displaystyle\\int_{-1}^0\\left(x^3-2x^2-3x\\right)\\,\\mathrm{d}x-\\int_0^3\\left(x^3-2x^2-3x\\right)\\,\\mathrm{d}x$\nPrimitieve: $F(x)=\\dfrac{x^4}{4}-\\dfrac{2x^3}{3}-\\dfrac{3x^2}{2}$ met $F(-1)=-\\dfrac{7}{12}$, $F(0)=0$ en $F(3)=-\\dfrac{45}{4}$\n$A=\\dfrac{7}{12}+\\dfrac{45}{4}=\\dfrac{71}{6}$' },
    { id: 'q12', onderwerp: 'Op twee manieren', pt: 3, opgave: 'Bereken de oppervlakte tussen $y=\\sqrt{x}$ en $y=\\dfrac{x}{3}$.',
      velden: [
        { type: 'getal', label: 'Volgens de $x$-as: $A=$', ok: '9/2', check: { integraal: { f: 'sqrt(x)-x/3', a: 0, b: 9 } }, hulp: 'Exact: breuken met /, wortels met de knop √( ), ln met ln( ), π met de knop π.' },
        { type: 'integraal', label: 'Volgens de $y$-as: $A=$', ok: ['0', '3', '3y-y^2'], var: 'y', hulp: 'Vul de ondergrens (onderaan), de bovengrens (bovenaan) en de functie in y in. Machten met ^, maal mag weg.' }
      ],
      tip: 'Beide manieren moeten hetzelfde geven: een goede controle.',
      uitwerking: '$\\sqrt{x}=\\dfrac{x}{3}\\iff x=0$ of $x=9$\nVolgens de $x$-as: $A=\\displaystyle\\int_0^9\\left(\\sqrt{x}-\\dfrac{x}{3}\\right)\\,\\mathrm{d}x=\\left[\\dfrac{2}{3}x^{\\frac{3}{2}}-\\dfrac{x^2}{6}\\right]_0^9=18-\\dfrac{27}{2}=\\dfrac{9}{2}$\nVolgens de $y$-as: $x=y^2$ en $x=3y$, $A=\\displaystyle\\int_0^3(3y-y^2)\\,\\mathrm{d}y=\\dfrac{27}{2}-9=\\dfrac{9}{2}$' },
    { id: 'q13', onderwerp: 'Differentiaal', pt: 2, opgave: 'Benader $\\sin 44^\\circ$ met een differentiaal (exact, met $\\pi$).',
      velden: [
        { type: 'getal', label: 'In radialen is $\\mathrm{d}x=$', ok: '-pi/180', hulp: 'Exact: breuken met /, wortels met de knop √( ), ln met ln( ), π met de knop π.' },
        { type: 'getal', label: '$\\sin 44^\\circ\\approx$', ok: 'sqrt(2)/2-sqrt(2)*pi/360', hulp: 'Exact: breuken met /, wortels met de knop √( ), ln met ln( ), π met de knop π.', check: { waarde: 'sqrt(2)/2-sqrt(2)/2*pi/180' } }
      ],
      tip: 'Vertrek van een bijzondere hoek en let op het teken van $\\mathrm{d}x$.',
      uitwerking: '$f(x)=\\sin x$, $x=\\dfrac{\\pi}{4}$, $\\mathrm{d}x=-\\dfrac{\\pi}{180}$\n$\\mathrm{d}f=\\cos\\dfrac{\\pi}{4}\\cdot\\left(-\\dfrac{\\pi}{180}\\right)=-\\dfrac{\\sqrt{2}\\,\\pi}{360}$\n$\\sin 44^\\circ\\approx\\dfrac{\\sqrt{2}}{2}-\\dfrac{\\sqrt{2}\\,\\pi}{360}$' },
    { id: 'q14', onderwerp: 'Parameter bepalen', pt: 2, opgave: 'De oppervlakte tussen $f(x)=k(9-x^2)$ ($k>0$) en de $x$-as is $54$. Bepaal $k$.',
      velden: [
        { type: 'getal', label: '$k=$', ok: '3/2', check: { waarde: '54/36' } }
      ],
      uitwerking: 'Nulwaarden: $x=\\pm 3$\n$A=k\\displaystyle\\int_{-3}^3\\left(9-x^2\\right)\\,\\mathrm{d}x=k\\left[9x-\\dfrac{x^3}{3}\\right]_{-3}^3=k\\cdot[(27-9)-(-27+9)]=36k$\n$36k=54\\iff k=\\dfrac{3}{2}$' }
  ]
});
