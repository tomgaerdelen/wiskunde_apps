REM_REGISTREER({
  klas: '6doSW', id: 'SO9', titel: 'SO 3 Ware oppervlakte en oppervlakte tussen krommen',
  leerstof: 'Ware oppervlakte tussen een grafiek en de x-as met een tekentabel, oppervlakte tussen twee krommen (snijpunten, bovenste − onderste) en met het tekenverloop van een verschilfunctie (exact, zonder GeoGebra).', sem: 2, minuten: 30,
  vragen: [
    { id: 'q1', onderwerp: 'Ware oppervlakte met een tekentabel', pt: 3,
      opgave: 'Bereken de ware oppervlakte van het gebied tussen de grafiek van $f(x)=3x-x^2$ en de $x$-as op $[0,\\,4]$.',
      velden: [
        { type: 'teken', label: 'Tekentabel van $f(x)=3x-x^2$:', x: ['0', '3'], ok: '-0+0-', check: { tekenVan: '3x-x^2' } },
        { type: 'getal', label: '$A=$', ok: '19/3', check: { waarde: '9/2+11/6' }, hulp: 'Exact: breuken met /.' }
      ],
      tip: 'Op $[3,\\,4]$ ligt de grafiek onder de $x$-as: daar zet je een minteken vóór de integraal. Dus $A=\\displaystyle\\int_0^3 f(x)\\,\\mathrm{d}x-\\int_3^4 f(x)\\,\\mathrm{d}x$.',
      uitwerking: 'Nulwaarden: $3x-x^2=x(3-x)=0\\iff x=0$ of $x=3$.\n$\\begin{array}{c|ccccc}x&&0&&3&\\\\ \\hline f(x)&-&0&+&0&-\\end{array}$\nOp $[0,\\,3]$ ligt de grafiek boven de $x$-as, op $[3,\\,4]$ eronder.\n$A=\\displaystyle\\int_0^3\\left(3x-x^2\\right)\\mathrm{d}x-\\int_3^4\\left(3x-x^2\\right)\\mathrm{d}x$\n$=\\left[\\dfrac{3x^2}{2}-\\dfrac{x^3}{3}\\right]_0^3-\\left[\\dfrac{3x^2}{2}-\\dfrac{x^3}{3}\\right]_3^4$\n$=\\left(\\dfrac{27}{2}-9\\right)-0-\\left(\\left(24-\\dfrac{64}{3}\\right)-\\left(\\dfrac{27}{2}-9\\right)\\right)$\n$=\\dfrac{9}{2}-\\left(\\dfrac{8}{3}-\\dfrac{9}{2}\\right)$\n$=\\dfrac{9}{2}+\\dfrac{11}{6}$\n$=\\dfrac{19}{3}$',
      les: 'Eén integraal over $[0,\\,4]$ geeft de georiënteerde oppervlakte ($\\tfrac{8}{3}$), niet de ware.' },
    { id: 'q2', onderwerp: 'Parabool en rechte', pt: 3,
      opgave: 'Bereken de oppervlakte van het gebied ingesloten door de parabool $y=4-x^2$ en de rechte $y=x+2$.',
      fig: { x: [-3, 2], y: [-1, 5], krommen: [{ f: '4-x^2' }, { f: 'x+2' }], vlak: [{ f: '4-x^2', g: 'x+2', van: -2, tot: 1 }] },
      velden: [
        { type: 'verz', label: 'De $x$-waarden van de snijpunten:', ok: ['-2', '1'], hulp: 'Typ de waarden tussen accolades, gescheiden door een komma (bv. {1, 5}).', check: { vgl: '4-x^2=x+2', bereik: [-10.03, 10] } },
        { type: 'getal', label: '$A=$', ok: '9/2', check: { integraal: { f: '2-x-x^2', a: -2, b: 1 } }, hulp: 'Exact: breuken met /.' }
      ],
      tip: 'Snijpunten: stel $4-x^2=x+2$. Tussen de snijpunten ligt de parabool boven: $A=\\displaystyle\\int(\\text{bovenste}-\\text{onderste})\\,\\mathrm{d}x$.',
      uitwerking: 'Snijpunten: $4-x^2=x+2\\iff x^2+x-2=0\\iff(x+2)(x-1)=0\\iff x=-2$ of $x=1$ (S $=-1$, P $=-2$).\n$A=\\displaystyle\\int_{-2}^{1}\\left(4-x^2-(x+2)\\right)\\mathrm{d}x=\\int_{-2}^{1}\\left(2-x-x^2\\right)\\mathrm{d}x$\n$=\\left[2x-\\dfrac{x^2}{2}-\\dfrac{x^3}{3}\\right]_{-2}^{1}$\n$=\\left(2-\\dfrac{1}{2}-\\dfrac{1}{3}\\right)-\\left(-4-2+\\dfrac{8}{3}\\right)$\n$=\\dfrac{7}{6}+\\dfrac{10}{3}$\n$=\\dfrac{9}{2}$' },
    { id: 'q3', onderwerp: 'Goniometrische kromme en een rechte', pt: 3,
      opgave: 'Bereken exact de oppervlakte van het gekleurde gebied tussen $f(x)=2\\cos x$ en $g(x)=1$ op $\\left[0,\\,\\dfrac{\\pi}{2}\\right]$.',
      fig: { x: [-0.3, 1.9], y: [-0.5, 2.4], sx: 0.5, sy: 0.5, krommen: [{ f: '2cos(x)' }, { f: '1' }], vlak: [{ f: '2cos(x)', g: '1', van: 0, tot: 1.0471976 }, { f: '1', g: '2cos(x)', van: 1.0471976, tot: 1.5707963 }] },
      velden: [
        { type: 'getal', label: 'Het snijpunt in $\\left[0,\\,\\dfrac{\\pi}{2}\\right]$ ligt bij $x=$', ok: 'pi/3', check: { waarde: 'pi/3' }, hulp: 'Exact: π met de knop π, breuken met /.' },
        { type: 'getal', label: '$A=$', ok: '2sqrt(3)-2-pi/6', check: { integraal: { f: 'abs(2cos(x)-1)', a: 0, b: 'pi/2' } }, hulp: 'Exact: breuken met /, wortels met de knop √( ), π met de knop π.' }
      ],
      tip: 'Snijpunt: $2\\cos x=1\\iff\\cos x=\\dfrac{1}{2}$. Links van het snijpunt ligt $f$ boven, rechts ligt $g$ boven: twee integralen.',
      uitwerking: 'Snijpunt: $2\\cos x=1\\iff\\cos x=\\dfrac{1}{2}\\iff x=\\dfrac{\\pi}{3}$ (in $\\left[0,\\,\\tfrac{\\pi}{2}\\right]$).\n$A=\\displaystyle\\int_0^{\\frac{\\pi}{3}}(2\\cos x-1)\\,\\mathrm{d}x+\\int_{\\frac{\\pi}{3}}^{\\frac{\\pi}{2}}(1-2\\cos x)\\,\\mathrm{d}x$\n$=\\Big[2\\sin x-x\\Big]_0^{\\frac{\\pi}{3}}+\\Big[x-2\\sin x\\Big]_{\\frac{\\pi}{3}}^{\\frac{\\pi}{2}}$\n$=\\left(\\sqrt{3}-\\dfrac{\\pi}{3}\\right)-0+\\left(\\dfrac{\\pi}{2}-2\\right)-\\left(\\dfrac{\\pi}{3}-\\sqrt{3}\\right)$\n$=2\\sqrt{3}-2-\\dfrac{\\pi}{6}$',
      les: 'Bij elke integraal: bovenste min onderste. Het snijpunt splitst het gebied in twee stukken.' },
    { id: 'q4', onderwerp: 'Verschilfunctie', pt: 3,
      opgave: 'Bereken de oppervlakte ingesloten door de grafieken van $f(x)=x^3+8x$ en $g(x)=6x^2$. Gebruik het tekenverloop van de verschilfunctie.',
      velden: [
        { type: 'verz', label: 'De nulwaarden van $f(x)-g(x)$:', ok: ['0', '2', '4'], hulp: 'Typ de waarden tussen accolades, gescheiden door een komma (bv. {1, 5}).', check: { vgl: 'x^3-6x^2+8x=0', bereik: [-10.03, 10] } },
        { type: 'teken', label: 'Tekentabel van $f(x)-g(x)$:', rij: 'f(x)-g(x)', x: ['0', '2', '4'], ok: '-0+0-0+', check: { tekenVan: 'x^3-6x^2+8x' } },
        { type: 'getal', label: '$A=$', ok: '8', check: { waarde: '4+4' }, hulp: 'Typ een getal.' }
      ],
      tip: '$f(x)-g(x)=x^3-6x^2+8x=x(x^2-6x+8)$. Ontbind $x^2-6x+8$ met S en P. Waar het verschil negatief is, zet je een minteken vóór de integraal.',
      uitwerking: '$f(x)-g(x)=x^3-6x^2+8x=x(x^2-6x+8)=x(x-2)(x-4)$ (S $=6$, P $=8$)\n$\\begin{array}{c|ccccccc}x&&0&&2&&4&\\\\ \\hline f(x)-g(x)&-&0&+&0&-&0&+\\end{array}$\n$A=\\displaystyle\\int_{0}^{2}\\left(x^3-6x^2+8x\\right)\\mathrm{d}x-\\int_{2}^{4}\\left(x^3-6x^2+8x\\right)\\mathrm{d}x$\n$=\\left[\\dfrac{x^4}{4}-2x^3+4x^2\\right]_{0}^{2}-\\left[\\dfrac{x^4}{4}-2x^3+4x^2\\right]_{2}^{4}$\n$=\\left((4-16+16)-0\\right)-\\left((64-128+64)-(4-16+16)\\right)$\n$=4-(0-4)$\n$=8$',
      les: 'Snijpunten van twee grafieken = nulwaarden van de verschilfunctie.' }
  ]
});
