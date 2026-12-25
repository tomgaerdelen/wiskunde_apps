REM_REGISTREER({
  klas: '6doSW', id: 'SO7', titel: 'SO 1 Georiënteerde oppervlakte',
  leerstof: 'Bepaalde integraal als georiënteerde oppervlakte, ondersom, eigenschappen, gemiddelde waarde en een primitieve met een beginvoorwaarde (zonder laptop).', sem: 2,
  vragen: [
    { id: 'q1', onderwerp: 'Integraal grafisch berekenen', pt: 2, opgave: 'Bereken grafisch (met driehoeken): $\\displaystyle\\int_0^3 (x-1)\\,\\mathrm{d}x$',
      fig: { x: [-2, 4], y: [-2, 3], krommen: [{ f: 'x-1' }], vlak: [{ f: 'x-1', van: 0, tot: 3 }] },
      velden: [
        { type: 'getal', label: 'De integraal is', ok: '3/2', check: { integraal: { f: 'x-1', a: 0, b: 3 } }, hulp: 'Exact: breuken met /, wortels met de knop √( ), ln met ln( ).' },
        { type: 'mc', ok: 0, opties: ['Er ligt meer oppervlakte boven de $x$-as en de grenzen gaan van klein naar groot.', 'Er ligt meer oppervlakte boven de $x$-as en de grenzen gaan van groot naar klein.', 'Er ligt meer oppervlakte onder de $x$-as en de grenzen gaan van klein naar groot.', 'Er ligt meer oppervlakte onder de $x$-as en de grenzen gaan van groot naar klein.'], label: 'Verklaar het teken:' }
      ],
      tip: 'Een deel onder de $x$-as telt negatief (als de grenzen van klein naar groot gaan).',
      uitwerking: 'Onder de $x$-as: driehoek met basis 1 en hoogte 1. Boven de $x$-as: driehoek met basis 2 en hoogte 2.\n$\\displaystyle\\int_0^3(x-1)\\,\\mathrm{d}x=-\\left(\\dfrac{1\\cdot 1}{2}\\right)+\\left(\\dfrac{2\\cdot 2}{2}\\right)=-\\dfrac{1}{2}+2=\\dfrac{3}{2}$\nPositief: meer oppervlakte boven de $x$-as en grenzen van klein naar groot.' },
    { id: 'q3', onderwerp: 'Ondersom', pt: 3, opgave: 'Benader $\\displaystyle\\int_0^8 (x^2+1)\\,\\mathrm{d}x$ met een ondersom met 4 deelintervallen.',
      velden: [
        { type: 'matrix', label: 'Vul de tabel in (linkergrenzen):', kol: 4, ok: ['0', '2', '4', '6', '1', '5', '17', '37'], kop: ['1', '2', '3', '4'], zij: ['x', 'f(x)'] },
        { type: 'getal', label: '$A\\approx$', ok: '120', hulp: 'Typ een getal.' }
      ],
      tip: 'De functie stijgt op dit interval: voor de ondersom neem je de linkergrenzen.',
      uitwerking: '$\\Delta x=\\dfrac{8-0}{4}=2$\n$\\begin{array}{c|c|c|c|c}x&0&2&4&6\\\\ \\hline f(x)&1&5&17&37\\end{array}$\n$A\\approx 2\\cdot(1+5+17+37)=120$' },
    { id: 'q5', onderwerp: 'Herleiden tot één integraal', pt: 2, opgave: 'Schrijf met één integraal: $\\displaystyle 2\\int_0^2\\left(x^2-3\\right)\\,\\mathrm{d}x+\\int_2^0 5x\\,\\mathrm{d}x$',
      velden: [
        { type: 'integraal', label: 'Eén integraal:', ok: ['0', '2', '2x^2-5x-6'] }
      ],
      uitwerking: '$\\displaystyle 2\\int_0^2(x^2-3)\\,\\mathrm{d}x+\\int_2^0 5x\\,\\mathrm{d}x=\\int_0^2(2x^2-6)\\,\\mathrm{d}x-\\int_0^2 5x\\,\\mathrm{d}x=\\int_0^2(2x^2-5x-6)\\,\\mathrm{d}x$' },
    { id: 'q6', onderwerp: 'Gegeven oppervlakte gebruiken', pt: 1, opgave: 'De rechte is $y=2x$, de andere kromme is de grafiek van $f$. De gekleurde oppervlakte is $\\dfrac{4}{3}$. Bereken $\\displaystyle\\int_0^2 f(x)\\,\\mathrm{d}x$.',
      fig: { x: [-1, 3], y: [-1, 5], krommen: [{ f: '2x' }, { f: 'x^2', naam: 'f', naamX: -0.8 }], vlak: [{ f: '2x', g: 'x^2', van: 0, tot: 2 }] },
      velden: [
        { type: 'getal', label: 'De integraal is', ok: '8/3', hulp: 'Exact: breuken met /, wortels met de knop √( ), ln met ln( ).' }
      ],
      tip: 'De oppervlakte onder $f$ = de driehoek onder de rechte min het gekleurde deel.',
      uitwerking: 'Driehoek onder $y=2x$ op $[0,\\,2]$: $\\dfrac{2\\cdot 4}{2}=4$\n$\\displaystyle\\int_0^2f(x)\\,\\mathrm{d}x=4-\\dfrac{4}{3}=\\dfrac{8}{3}$' },
    { id: 'q11', onderwerp: 'Gemiddelde waarde', pt: 2, opgave: 'Bepaal de gemiddelde waarde van $f(x)=3x^2+2x$ op $[0,\\,2]$.',
      velden: [
        { type: 'getal', label: 'Gemiddelde waarde:', ok: '6', check: { waarde: '(8+4)/2' } }
      ],
      tip: 'Deel de integraal door de lengte van het interval.',
      uitwerking: '$\\dfrac{1}{2-0}\\displaystyle\\int_0^2\\left(3x^2+2x\\right)\\,\\mathrm{d}x=\\dfrac{1}{2}\\left[x^3+x^2\\right]_0^2=\\dfrac{1}{2}\\cdot[(8+4)-0]=6$' },
    { id: 'q10', onderwerp: 'Primitieve met beginvoorwaarde', pt: 2, opgave: 'Bepaal de primitieve $F$ van $f(x)=4x+\\sin x$ waarvoor $F(0)=3$.',
      velden: [
        { type: 'expr', label: '$F(x)=$', ok: '2x^2-cos(x)+4', check: { gelijk: '2x^2-cos(x)+4' } }
      ],
      tip: 'Zoek eerst alle primitieven (met $+\\,c$) en bepaal dan $c$ met de voorwaarde.',
      uitwerking: '$F(x)=2x^2-\\cos x+c$\n$F(0)=3\\iff 0-\\cos 0+c=3\\iff -1+c=3\\iff c=4$\nOpl: $F(x)=2x^2-\\cos x+4$',
      les: 'Let op: $\\cos 0=1$ en een primitieve van $\\sin x$ is $-\\cos x$.' }
  ]
});
