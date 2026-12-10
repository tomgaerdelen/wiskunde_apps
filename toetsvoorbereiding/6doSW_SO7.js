REM_REGISTREER({
  klas: '6doSW', id: 'SO7', titel: 'SO 1 Georiënteerde oppervlakte',
  leerstof: 'Bepaalde integraal als georiënteerde oppervlakte, onder- en bovensom, eigenschappen, gemiddelde waarde en een primitieve met een beginvoorwaarde (zonder laptop).', sem: 2, minuten: 25,
  vragen: [
    { id: 'q1', onderwerp: 'Integraal grafisch berekenen', pt: 2,
      opgave: 'Bereken grafisch (met driehoeken): $\\displaystyle\\int_0^5 (4-2x)\\,\\mathrm{d}x$',
      fig: { x: [-1, 6], y: [-7, 5], krommen: [{ f: '4-2x' }], vlak: [{ f: '4-2x', van: 0, tot: 5 }] },
      velden: [
        { type: 'getal', label: 'De integraal is', ok: '-5', check: { integraal: { f: '4-2x', a: 0, b: 5 } }, hulp: 'Exact: breuken met /.' },
        { type: 'mc', label: 'Het teken is positief/negatief omdat:', ok: 2, opties: ['meer oppervlakte boven de x-as, grenzen van klein naar groot', 'meer oppervlakte boven de x-as, grenzen van groot naar klein', 'meer oppervlakte onder de x-as, grenzen van klein naar groot', 'meer oppervlakte onder de x-as, grenzen van groot naar klein'], waarom: ['Kijk naar de figuur: ligt het grootste deel boven of onder de x-as?', 'Kijk naar de figuur en naar de volgorde van de grenzen.', '', 'Kijk naar de volgorde van de grenzen: de onderste grens is de kleinste.'] }
      ],
      tip: 'Zoek eerst het nulpunt van $4-2x$. Het stuk onder de $x$-as telt negatief (de grenzen gaan van klein naar groot).',
      uitwerking: 'Nulpunt: $4-2x=0\\iff x=2$.\nBoven de $x$-as op $[0,\\,2]$: driehoek met basis 2 en hoogte 4. Onder de $x$-as op $[2,\\,5]$: driehoek met basis 3 en hoogte 6.\n$\\displaystyle\\int_0^5(4-2x)\\,\\mathrm{d}x=\\left(\\dfrac{2\\cdot 4}{2}\\right)-\\left(\\dfrac{3\\cdot 6}{2}\\right)$\n$=4-9=-5$\nNegatief: meer oppervlakte onder de $x$-as en grenzen van klein naar groot.' },
    { id: 'q2', onderwerp: 'Bovensom', pt: 3,
      opgave: 'Benader $\\displaystyle\\int_0^4 \\left(20-x^2\\right)\\,\\mathrm{d}x$ met een bovensom met 4 deelintervallen. Let op: $f(x)=20-x^2$ daalt op $[0,\\,4]$.',
      velden: [
        { type: 'matrix', label: 'Vul de tabel in (de $x$-waarden die je gebruikt):', kol: 4, ok: ['0', '1', '2', '3', '20', '19', '16', '11'], kop: ['1', '2', '3', '4'], zij: ['x', 'f(x)'] },
        { type: 'getal', label: '$A\\approx$', ok: '66', hulp: 'Typ een getal.' }
      ],
      tip: 'Bij een bovensom neem je per deelinterval de grootste functiewaarde. Waar is die bij een dalende functie: links of rechts?',
      uitwerking: '$\\Delta x=\\dfrac{4-0}{4}=1$ ($f$ daalt op $[0,\\,4]$: bovensom = linkergrenzen)\n$\\begin{array}{c|c|c|c|c}x&0&1&2&3\\\\ \\hline f(x)&20&19&16&11\\end{array}$\n$A\\approx 1\\cdot(20+19+16+11)=66$',
      les: 'Stijgende functie: ondersom = linkergrenzen. Dalende functie: bovensom = linkergrenzen.' },
    { id: 'q3', onderwerp: 'Herleiden tot één integraal', pt: 2,
      opgave: 'Schrijf met één integraal: $\\displaystyle\\int_{-1}^{2}\\left(x^2+4\\right)\\,\\mathrm{d}x-\\int_{3}^{2}\\left(x^2+4\\right)\\,\\mathrm{d}x$. Je moet de integraal niet uitrekenen.',
      velden: [
        { type: 'getal', label: 'Ondergrens:', ok: '-1', hulp: 'Typ een getal.' },
        { type: 'getal', label: 'Bovengrens:', ok: '3', hulp: 'Typ een getal.' },
        { type: 'expr', label: 'De functie in de integraal:', ok: 'x^2+4' }
      ],
      tip: 'Draai eerst de grenzen van de tweede integraal om: $-\\displaystyle\\int_3^2=+\\displaystyle\\int_2^3$.',
      uitwerking: '$\\displaystyle\\int_{-1}^{2}(x^2+4)\\,\\mathrm{d}x-\\int_{3}^{2}(x^2+4)\\,\\mathrm{d}x$\n$\\displaystyle=\\int_{-1}^{2}(x^2+4)\\,\\mathrm{d}x+\\int_{2}^{3}(x^2+4)\\,\\mathrm{d}x$\n$\\displaystyle=\\int_{-1}^{3}(x^2+4)\\,\\mathrm{d}x$' },
    { id: 'q4', onderwerp: 'Gegeven oppervlakte gebruiken', pt: 1,
      opgave: 'De gekleurde oppervlakte onder de parabool $y=x^2$ op $[0,\\,3]$ is 9. Bereken $\\displaystyle\\int_0^3 \\left(x^2+6\\right)\\,\\mathrm{d}x$ zonder een primitieve te gebruiken.',
      fig: { x: [-1, 4], y: [-1, 17], krommen: [{ f: 'x^2' }, { f: 'x^2+6', naam: 'y = x² + 6', naamX: -0.6 }], vlak: [{ f: 'x^2', van: 0, tot: 3 }] },
      velden: [
        { type: 'getal', label: 'De integraal is', ok: '27', hulp: 'Typ een getal.' }
      ],
      tip: 'De grafiek van $x^2+6$ ligt 6 hoger: er komt een rechthoek bij.',
      uitwerking: 'Gebied onder $y=x^2$ op $[0,\\,3]$: 9. Daarboven komt een rechthoek met breedte 3 en hoogte 6: $3\\cdot 6=18$.\n$\\displaystyle\\int_0^3(x^2+6)\\,\\mathrm{d}x=9+18=27$' },
    { id: 'q5', onderwerp: 'Gemiddelde waarde', pt: 2,
      opgave: 'Bepaal de gemiddelde waarde van $f(x)=x^2+4x$ op $[0,\\,3]$.',
      velden: [
        { type: 'getal', label: 'Gemiddelde waarde:', ok: '9', check: { waarde: '27/3' } },
        { type: 'mc', label: 'Wat betekent de gemiddelde waarde grafisch?', ok: 0, opties: ['Een rechthoek op $[0,\\,3]$ met als hoogte de gemiddelde waarde heeft dezelfde oppervlakte als het gebied onder de grafiek op $[0,\\,3]$.', 'De gemiddelde waarde is de grootste functiewaarde op $[0,\\,3]$.', 'De gemiddelde waarde is de oppervlakte van het gebied onder de grafiek op $[0,\\,3]$.'],
          waarom: ['', 'Neen: de gemiddelde waarde ligt tussen de kleinste en de grootste functiewaarde. Ze is de hoogte van een rechthoek met dezelfde oppervlakte.', 'Neen: je moet de oppervlakte nog delen door de lengte van het interval.'] }
      ],
      tip: 'Deel de integraal door de lengte van het interval: $f(c)=\\dfrac{1}{b-a}\\displaystyle\\int_a^b f(x)\\,\\mathrm{d}x$.',
      uitwerking: '$f(c)=\\dfrac{1}{3-0}\\displaystyle\\int_0^3\\left(x^2+4x\\right)\\,\\mathrm{d}x$\n$=\\dfrac{1}{3}\\left[\\dfrac{x^3}{3}+2x^2\\right]_0^3$\n$=\\dfrac{1}{3}\\left(\\left(\\dfrac{27}{3}+18\\right)-\\left(0+0\\right)\\right)$\n$=\\dfrac{27}{3}=9$\nGrafisch: een rechthoek met hoogte $f(c)=9$ op $[0,\\,3]$ heeft dezelfde oppervlakte als het gebied onder de grafiek op $[0,\\,3]$.' },
    { id: 'q6', onderwerp: 'Primitieve met beginvoorwaarde', pt: 2,
      opgave: 'Bepaal de primitieve $F$ van $f(x)=e^x+2x$ waarvoor $F(0)=5$.',
      velden: [
        { type: 'expr', label: '$F(x)=$', ok: 'e^x+x^2+4', check: { gelijk: 'e^x+x^2+4' } }
      ],
      tip: 'Zoek eerst alle primitieven (met $+\\,c$) en bepaal dan $c$ met de voorwaarde. Let op: $e^0=1$.',
      uitwerking: '$F(x)=e^x+x^2+c,\\ c\\in\\text{IR}$\n$F(0)=5$\n$\\iff e^0+0+c=5$\n$\\iff 1+c=5$\n$\\iff c=4$\nOpl: $F(x)=e^x+x^2+4$',
      les: 'Een primitieve van $e^x$ is $e^x$ zelf, en $e^0=1$ (niet 0).' }
  ]
});
