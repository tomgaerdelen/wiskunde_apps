REM_REGISTREER({
  klas: '6doTW', id: 'SO14', titel: 'SO 6 Inhoud, booglengte en manteloppervlakte',
  leerstof: 'Omwentelingslichamen om de x-as, om een andere rechte en om de y-as, booglengte van een parameterkromme, manteloppervlakte en inhoud met doorsneden (GeoGebra toegelaten).', sem: 2, minuten: 30, scheiding: ';',
  vragen: [
    { id: 'q1', onderwerp: 'Wentelen om twee assen', pt: 3,
      opgave: 'Het gebied tussen de grafiek van $f(x)=e^x$ en de $x$-as, met $x\\in[0,\\,1]$, wentelt om de gegeven as. Bereken telkens de exacte inhoud.',
      velden: [
        { type: 'getal', label: '• om de $x$-as: $V=$', ok: 'pi*(e^2-1)/2', check: { integraal: { f: 'pi*e^(2x)', a: 0, b: 1 } }, hulp: 'Exact: gebruik de knoppen π en e.' },
        { type: 'getal', label: '• om de rechte $y=-2$: $V=$', ok: 'pi*(e^2+8e-9)/2', check: { integraal: { f: 'pi*((e^x+2)^2-4)', a: 0, b: 1 } }, hulp: 'Exact: gebruik de knoppen π en e.' }
      ],
      tip: 'Om $y=-2$ krijg je een schijf met een gat: de buitenstraal is $e^x+2$, de binnenstraal is 2.',
      uitwerking: 'Om de $x$-as: $V=\\pi\\displaystyle\\int_0^1 e^{2x}\\,\\mathrm{d}x=\\dfrac{\\pi}{2}(e^2-1)$\nOm $y=-2$: $V=\\pi\\displaystyle\\int_0^1\\left((e^x+2)^2-2^2\\right)\\mathrm{d}x$\n$=\\pi\\displaystyle\\int_0^1(e^{2x}+4e^x)\\,\\mathrm{d}x$\n$=\\pi\\left(\\dfrac{e^2-1}{2}+4e-4\\right)=\\dfrac{\\pi}{2}(e^2+8e-9)$' },
    { id: 'q2', onderwerp: 'Wentelen om de y-as', pt: 2,
      opgave: 'Het gebied tussen de grafiek van $y=2x^3$, de rechte $y=16$ en de $y$-as wentelt om de $y$-as. Bereken de exacte inhoud.',
      velden: [
        { type: 'getal', label: '$V=$', ok: '192pi/5', check: { integraal: { f: 'pi*root(3,(x/2))^2', a: 0, b: 16 } }, hulp: 'Exact: breuk met π.' }
      ],
      tip: 'Om de $y$-as: $V=\\pi\\displaystyle\\int x^2\\,\\mathrm{d}y$. Schrijf eerst $x$ in functie van $y$ en let op de grenzen voor $y$.',
      uitwerking: '$y=2x^3\\iff x=\\sqrt[3]{\\dfrac y2}$; $y$ loopt van 0 tot 16.\n$V=\\pi\\displaystyle\\int_0^{16}\\left(\\dfrac y2\\right)^{\\frac23}\\mathrm{d}y=\\pi\\cdot\\dfrac{3}{5\\cdot 2^{\\frac23}}\\left[y^{\\frac53}\\right]_0^{16}=\\dfrac{192\\pi}{5}$' },
    { id: 'q3', onderwerp: 'Booglengte van een parameterkromme', pt: 3,
      opgave: 'Bereken de lengte van de kromme $\\begin{cases}x(t)=t^3\\\\ y(t)=\\dfrac32t^2\\end{cases}$ voor $t\\in[0,\\,\\sqrt3]$.',
      velden: [
        { type: 'expr', label: '$(x\')^2+(y\')^2=$ (in functie van $t$)', ok: '9t^2(t^2+1)', var: 't', dom: [-2, 2], hulp: 'Typ een uitdrukking in t.' },
        { type: 'getal', label: 'Lengte:', ok: '7', check: { integraal: { f: 'sqrt((3x^2)^2+(3x)^2)', a: 0, b: 'sqrt(3)' } }, hulp: 'Typ een getal.' }
      ],
      tip: 'Zet in $(x\'(t))^2+(y\'(t))^2$ een factor voorop. Onder de wortel blijft een integraal die je met een substitutie oplost.',
      uitwerking: '$x\'(t)=3t^2$, $y\'(t)=3t$\n$(x\')^2+(y\')^2=9t^4+9t^2=9t^2(t^2+1)$\n$\\ell=\\displaystyle\\int_0^{\\sqrt3}3t\\sqrt{t^2+1}\\,\\mathrm{d}t$\n$=\\left[\\sqrt{(t^2+1)^3}\\right]_0^{\\sqrt3}=8-1=7$' },
    { id: 'q4', onderwerp: 'Manteloppervlakte', pt: 2, gg: 'rekenwerk',
      opgave: 'De grafiek van $f(x)=\\dfrac{x^2}{2}$, $x\\in[0,\\,2]$, wentelt om de $x$-as. Schrijf de integraal op en bereken de manteloppervlakte op 2 decimalen.',
      velden: [
        { type: 'integraal', label: 'De integraal zonder de factor $2\\pi$:', ok: ['0', '2', 'x^2/2*sqrt(1+x^2)'] },
        { type: 'getal', label: 'Manteloppervlakte $\\approx$', ok: '15.24', tol: 0.0111, check: { integraal: { f: '2pi*x^2/2*sqrt(1+x^2)', a: 0, b: 2 } }, hulp: 'Typ een getal met 2 decimalen.' }
      ],
      tip: '$S=2\\pi\\displaystyle\\int_a^b|f(x)|\\sqrt{1+(f\'(x))^2}\\,\\mathrm{d}x$.',
      uitwerking: '$f\'(x)=x$\n$S=2\\pi\\displaystyle\\int_0^2\\dfrac{x^2}{2}\\sqrt{1+x^2}\\,\\mathrm{d}x\\approx 15{,}24$' },
    { id: 'q5', onderwerp: 'Inhoud met doorsneden', pt: 2,
      opgave: 'De grondfiguur van een lichaam is het gebied tussen de parabool $y=4-x^2$ en de $x$-as. Elke doorsnede loodrecht op de $x$-as is een halve cirkelschijf waarvan de middellijn in het grondvlak ligt. Bereken de inhoud.',
      velden: [
        { type: 'expr', label: 'Oppervlakte van een doorsnede $S(x)=$', ok: 'pi/8*(4-x^2)^2', hulp: 'Typ een uitdrukking in x, met π.' },
        { type: 'getal', label: 'Inhoud:', ok: '64pi/15', check: { integraal: { f: 'pi/8*(4-x^2)^2', a: -2, b: 2 } }, hulp: 'Exact: breuk met π.' }
      ],
      tip: 'De middellijn is $4-x^2$, dus de straal is de helft. Halve cirkel: $\\dfrac12\\pi r^2$.',
      uitwerking: 'Straal $r=\\dfrac{4-x^2}{2}$, dus $S(x)=\\dfrac12\\pi r^2=\\dfrac{\\pi}{8}(4-x^2)^2$\n$V=\\displaystyle\\int_{-2}^{2}S(x)\\,\\mathrm{d}x=\\dfrac{\\pi}{8}\\int_{-2}^{2}(16-8x^2+x^4)\\,\\mathrm{d}x=\\dfrac{64\\pi}{15}$' }
  ]
});
