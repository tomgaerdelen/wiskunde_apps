REM_REGISTREER({
  klas: '6doSW', id: 'SO9', titel: 'SO 3 Ware oppervlakte en oppervlakte tussen krommen',
  leerstof: 'Ware oppervlakte met een tekentabel, oppervlakte tussen twee krommen en de verschilfunctie.', sem: 2,
  vragen: [
    { id: 'q2', onderwerp: 'Ware oppervlakte', pt: 3, opgave: 'Bereken de ware oppervlakte tussen de grafiek van $f(x)=x^2-x-2$ en de $x$-as op $[0,\\,3]$.',
      velden: [
        { type: 'getal', label: 'De nulwaarde van $f$ in $[0,\\,3]$ is $n=$', ok: '2', hulp: 'Typ een getal.' },
        { type: 'mc', ok: 1, opties: ['$A=\\displaystyle\\int_0^3f(x)\\,\\mathrm{d}x$', '$A=\\displaystyle-\\int_0^nf(x)\\,\\mathrm{d}x+\\int_n^3f(x)\\,\\mathrm{d}x$', '$A=\\displaystyle\\int_0^nf(x)\\,\\mathrm{d}x-\\int_n^3f(x)\\,\\mathrm{d}x$', '$A=\\displaystyle-\\int_0^3f(x)\\,\\mathrm{d}x$'], label: 'Juiste opstelling ($n$ is die nulwaarde):', waarom: ['De functie wisselt van teken in $x=2$: je moet splitsen.', '', 'Tussen 0 en 2 ligt de grafiek **onder** de $x$-as: daar komt het minteken.', 'De functie wisselt van teken in $x=2$: je moet splitsen.'] },
        { type: 'getal', label: '$A=$', ok: '31/6', hulp: 'Exact: breuken met /, wortels met de knop √( ), ln met ln( ).', check: { waarde: '10/3+11/6' } }
      ],
      tip: 'Zoek de nulwaarden en kijk welke in $[0,\\,3]$ liggen.',
      uitwerking: '$x^2-x-2=0\\iff x=-1$ of $x=2$. Op $[0,\\,2]$ is $f$ negatief, op $[2,\\,3]$ positief.\n$A=\\displaystyle-\\int_0^2(x^2-x-2)\\,\\mathrm{d}x+\\int_2^3(x^2-x-2)\\,\\mathrm{d}x$\n$=-\\left[\\dfrac{x^3}{3}-\\dfrac{x^2}{2}-2x\\right]_0^2+\\left[\\dfrac{x^3}{3}-\\dfrac{x^2}{2}-2x\\right]_2^3=\\dfrac{10}{3}+\\dfrac{11}{6}=\\dfrac{31}{6}$' },
    { id: 'q11', onderwerp: 'Goniometrische krommen', pt: 2, opgave: 'Op $\\left[0,\\,\\dfrac{\\pi}{2}\\right]$ ligt de grafiek van $f(x)=4+\\sin x$ boven die van $g(x)=2\\cos x$. Bereken de oppervlakte ertussen (exact).',
      velden: [
        { type: 'getal', label: '$A=$', ok: '2pi-1', check: { integraal: { f: '4+sin(x)-2cos(x)', a: 0, b: 'pi/2' } }, hulp: 'Exact: breuken met /, wortels met de knop √( ), ln met ln( ), π met de knop π.' }
      ],
      uitwerking: '$A=\\displaystyle\\int_0^{\\frac{\\pi}{2}}\\left(4+\\sin x-2\\cos x\\right)\\,\\mathrm{d}x=\\left[4x-\\cos x-2\\sin x\\right]_0^{\\frac{\\pi}{2}}$\n$=(2\\pi-0-2)-(0-1-0)=2\\pi-1$' },
    { id: 'q12', onderwerp: 'Oppervlakte met de verschilfunctie', pt: 4, opgave: 'Bereken de oppervlakte ingesloten door de grafieken van $f(x)=x^3-x^2$ en $g(x)=6x$. Gebruik het tekenverloop van de verschilfunctie.',
      velden: [
        { type: 'verz', label: 'De x-waarden van de snijpunten:', ok: ['-2', '0', '3'], hulp: 'Typ de waarden tussen accolades, gescheiden door een komma (bv. {1, 5}).', check: { vgl: 'x^3-x^2-6x=0', bereik: [-10.03, 10] } },
        { type: 'getal', label: '$A=$', ok: '253/12', hulp: 'Geef een breuk.', check: { waarde: '16/3+63/4' } }
      ],
      tip: 'Ontbind de verschilfunctie: zet eerst $x$ voorop.',
      uitwerking: '$f(x)-g(x)=x^3-x^2-6x=x(x+2)(x-3)$\n$\\begin{array}{c|ccccccc} x &  & -2 &  & 0 &  & 3 &  \\\\[2pt] \\hline f(x)-g(x) & - & 0 & + & 0 & - & 0 & + \\end{array}$\n$A=\\displaystyle\\int_{-2}^0\\left(x^3-x^2-6x\\right)\\,\\mathrm{d}x-\\int_0^3\\left(x^3-x^2-6x\\right)\\,\\mathrm{d}x$\nPrimitieve: $F(x)=\\dfrac{x^4}{4}-\\dfrac{x^3}{3}-3x^2$ met $F(-2)=-\\dfrac{16}{3}$, $F(0)=0$ en $F(3)=-\\dfrac{63}{4}$\n$A=\\dfrac{16}{3}+\\dfrac{63}{4}=\\dfrac{253}{12}$' },
    { id: 'q13', onderwerp: 'Samengesteld gebied', pt: 3, opgave: 'Bereken de oppervlakte van het gekleurde gebied tussen de $x$-as, $y=\\dfrac{x^2}{2}$ (blauw) en $y=4-x$ (oranje).',
      fig: { x: [-2, 5], y: [-1, 5], krommen: [{ f: 'x^2/2' }, { f: '4-x' }], vlak: [{ f: 'x^2/2', van: 0, tot: 2 }, { f: '4-x', van: 2, tot: 4 }] },
      velden: [
        { type: 'getal', label: '$A=$', ok: '10/3', hulp: 'Geef een breuk.', check: { waarde: '4/3+2' } }
      ],
      tip: 'Deel het gebied in twee stukken en nummer ze.',
      uitwerking: 'Snijpunt: $\\dfrac{x^2}{2}=4-x\\iff x^2+2x-8=0\\iff x=2$ (of $x=-4$, niet in het gebied)\n① op $[0,\\,2]$: $\\displaystyle\\int_0^2\\dfrac{x^2}{2}\\,\\mathrm{d}x=\\left[\\dfrac{x^3}{6}\\right]_0^2=\\dfrac{4}{3}$\n② op $[2,\\,4]$: $\\displaystyle\\int_2^4(4-x)\\,\\mathrm{d}x=\\dfrac{2\\cdot 2}{2}=2$\n$A=\\dfrac{4}{3}+2=\\dfrac{10}{3}$' }
  ]
});
