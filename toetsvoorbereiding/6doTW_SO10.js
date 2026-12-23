REM_REGISTREER({
  klas: '6doTW', id: 'SO10', titel: 'SO 2 Ware oppervlakte en differentialen',
  leerstof: 'Oppervlakte tussen krommen met een verschilfunctie, volgens de y-as, een parameter en een differentiaal. GeoGebra mag je enkel als controle gebruiken.', sem: 2, minuten: 28,
  vragen: [
    { id: 'q1', onderwerp: 'Oppervlakte met een verschilfunctie', pt: 4,
      opgave: 'Gegeven $f(x)=x^3-3x^2-x+2$ en $g(x)=3x+2$. Bereken de oppervlakte van het gebied ingesloten door de grafieken van $f$ en $g$. Gebruik een verschilfunctie, geen grafiek.',
      velden: [
        { type: 'verz', label: 'Nulwaarden van $f(x)-g(x)$:', ok: ['-1', '0', '4'], check: { vgl: 'x^3-3x^2-4x=0', bereik: [-10, 10] } },
        { type: 'teken', label: 'Tekentabel van $f(x)-g(x)$:', rij: 'f(x)-g(x)', x: ['-1', '0', '4'], ok: '-0+0-0+', check: { tekenVan: 'x^3-3x^2-4x' } },
        { type: 'getal', label: 'Oppervlakte:', ok: '131/4', check: { waarde: '3/4+32' }, hulp: 'Exact: breuken met /.' }
      ],
      tip: 'Zet $f(x)-g(x)$ en ontbind: eerst $x$ buiten haakjes. Daarna: op elk deelinterval $A=+\\int$ of $-\\int$ volgens het teken.',
      uitwerking: '$f(x)-g(x)=x^3-3x^2-4x=x(x-4)(x+1)$\n$\\begin{array}{c|ccccccc}x&&-1&&0&&4&\\\\ \\hline f(x)-g(x)&-&0&+&0&-&0&+\\end{array}$\n$\\displaystyle A=\\int_{-1}^{0}(x^3-3x^2-4x)\\,\\mathrm{d}x-\\int_0^4(x^3-3x^2-4x)\\,\\mathrm{d}x$\nMet $F(x)=\\dfrac{x^4}{4}-x^3-2x^2$: $F(-1)=-\\dfrac34$, $F(0)=0$, $F(4)=-32$.\n$A=\\left(0+\\dfrac34\\right)-(-32-0)=\\dfrac{131}{4}$' },
    { id: 'q2', onderwerp: 'Volgens de y-as', pt: 3,
      opgave: 'Een gebied wordt begrensd door de parabool $x=y^2-1$ en de rechte $x=2y+7$. Bereken de oppervlakte met $y$ als onafhankelijke veranderlijke.',
      velden: [
        { type: 'getal', label: 'Ondergrens $y=$', ok: '-2', hulp: 'Typ een getal.' },
        { type: 'getal', label: 'Bovengrens $y=$', ok: '4', hulp: 'Typ een getal.' },
        { type: 'expr', label: 'Integrand (rechts min links):', ok: '8+2y-y^2', var: 'y', hulp: 'Typ een uitdrukking in y.' },
        { type: 'getal', label: 'Oppervlakte:', ok: '36', check: { integraal: { f: '8+2x-x^2', a: -2, b: 4 } }, hulp: 'Typ een getal.' }
      ],
      tip: 'Los $y^2-1=2y+7$ op voor de grenzen. Welke kromme ligt rechts tussen die grenzen? Test met $y=0$.',
      uitwerking: '$y^2-1=2y+7\\iff y^2-2y-8=0\\iff y=-2\\ \\text{of}\\ y=4$\nVoor $y=0$: rechte $x=7$, parabool $x=-1$, dus de rechte ligt rechts.\n$\\displaystyle A=\\int_{-2}^{4}\\left(2y+7-(y^2-1)\\right)\\mathrm{d}y$\n$\\displaystyle=\\int_{-2}^{4}(8+2y-y^2)\\,\\mathrm{d}y$\n$=\\left[8y+y^2-\\dfrac{y^3}{3}\\right]_{-2}^{4}=\\dfrac{80}{3}-\\left(-\\dfrac{28}{3}\\right)=36$' },
    { id: 'q3', onderwerp: 'Parameter uit een oppervlakte', pt: 2,
      opgave: 'Gegeven $f_k(x)=k\\,(4x-x^2)$ met $k>0$. Bepaal $k$ zodat de oppervlakte van het gebied tussen de grafiek van $f_k$ en de $x$-as gelijk is aan 48.',
      velden: [
        { type: 'getal', label: '$k=$', ok: '9/2', check: { waarde: '48*3/32' }, hulp: 'Exact: breuken met /.' }
      ],
      tip: 'Zoek de nulwaarden: dat zijn de grenzen. Reken de integraal uit in functie van $k$ en stel die gelijk aan 48.',
      uitwerking: 'Nulwaarden: $x=0$ en $x=4$; op $[0,\\,4]$ is $f_k(x)\\geq 0$.\n$\\displaystyle A=k\\int_0^4(4x-x^2)\\,\\mathrm{d}x=k\\left[2x^2-\\dfrac{x^3}{3}\\right]_0^4=\\dfrac{32k}{3}$\n$\\dfrac{32k}{3}=48\\iff k=\\dfrac{9}{2}$' },
    { id: 'q4', onderwerp: 'Benaderen met een differentiaal', pt: 2,
      opgave: 'Benader $\\sqrt[4]{83}$ met een differentiaal.',
      velden: [
        { type: 'getal', label: '$\\mathrm{d}x=$', ok: '2', hulp: 'Typ een getal.' },
        { type: 'getal', label: '$\\mathrm{d}f=f\'(a)\\cdot \\mathrm{d}x=$', ok: '1/54', check: { waarde: '2/108' }, hulp: 'Exact: een breuk met /.' },
        { type: 'getal', label: 'Benadering $\\sqrt[4]{83}\\approx$', ok: '163/54', check: { waarde: '3+1/54' }, hulp: 'Exact: een breuk met /.' }
      ],
      tip: 'Kies $a$ als een vierde macht dicht bij 83. Dan is $f(x)=\\sqrt[4]{x}=x^{\\frac14}$ en $f(a+\\mathrm{d}x)\\approx f(a)+f\'(a)\\cdot \\mathrm{d}x$.',
      uitwerking: '$f(x)=x^{\\frac14}$, $a=81$, $\\mathrm{d}x=2$\n$f\'(x)=\\dfrac14x^{-\\frac34}$, $f\'(81)=\\dfrac{1}{4\\cdot 27}=\\dfrac{1}{108}$\n$\\mathrm{d}f=\\dfrac{2}{108}=\\dfrac{1}{54}$\n$\\sqrt[4]{83}\\approx 3+\\dfrac1{54}=\\dfrac{163}{54}$' }
  ]
});
