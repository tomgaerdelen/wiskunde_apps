REM_REGISTREER({
  klas: '6doTW', id: 'SO9', titel: 'SO 1 Georiënteerde oppervlakte en bepaalde integralen',
  leerstof: 'Bepaalde integraal grafisch berekenen, herleiden tot één integraal, ondersom en primitieve, gemiddelde waarde (zonder laptop).', sem: 2, minuten: 25,
  vragen: [
    { id: 'q1', onderwerp: 'Grafisch berekenen', pt: 2,
      opgave: 'Bereken grafisch (met driehoeken): $\\displaystyle\\int_{2}^{-3}(2x+2)\\,\\mathrm{d}x$',
      fig: { x: [-4, 3], y: [-5, 7], krommen: [{ f: '2x+2' }], vlak: [{ f: '2x+2', van: -3, tot: 2 }] },
      velden: [
        { type: 'getal', label: 'De integraal is', ok: '-5', check: { integraal: { f: '2x+2', a: 2, b: -3 } }, hulp: 'Exact: breuken met /.' },
        { type: 'mc', label: 'Waarom is de integraal negatief?', ok: 1, opties: ['meer oppervlakte onder de x-as, grenzen van klein naar groot', 'meer oppervlakte boven de x-as, grenzen van groot naar klein', 'meer oppervlakte onder de x-as, grenzen van groot naar klein'], waarom: ['Bekijk de volgorde van de grenzen en de twee driehoeken opnieuw.', '', 'Vergelijk de twee driehoeken: welke is het grootst?'] }
      ],
      tip: 'Zoek het nulpunt van $2x+2$, bereken de twee driehoeken met teken en let daarna op de volgorde van de grenzen.',
      uitwerking: 'Nulpunt: $x=-1$.\nOnder de $x$-as op $[-3,\\,-1]$: $\\dfrac{2\\cdot 4}{2}=4$. Boven de $x$-as op $[-1,\\,2]$: $\\dfrac{3\\cdot 6}{2}=9$.\n$\\displaystyle\\int_{2}^{-3}(2x+2)\\,\\mathrm{d}x=-\\int_{-3}^{2}(2x+2)\\,\\mathrm{d}x$\n$=-(9-4)=-5$' },
    { id: 'q2', onderwerp: 'Herleiden tot één integraal', pt: 2,
      opgave: 'Schrijf telkens met één integraal (niet uitrekenen).',
      velden: [
        { type: 'integraal', label: '• $-\\displaystyle\\int_{6}^{1}(x^3-x)\\,\\mathrm{d}x+\\int_{6}^{9}(x^3-x)\\,\\mathrm{d}x=$', ok: ['1', '9', 'x^3-x'] },
        { type: 'integraal', label: '• $\\displaystyle\\int_{0}^{4}5x^2\\,\\mathrm{d}x-\\int_{0}^{4}(2x^2-7)\\,\\mathrm{d}x=$', ok: ['0', '4', '3x^2+7'] }
      ],
      tip: 'Eerste: draai de grenzen om (minteken) en plak de intervallen aan elkaar. Tweede: zelfde grenzen, dus voeg de functies samen en let op het minteken voor de haakjes.',
      uitwerking: '$-\\displaystyle\\int_6^1=+\\int_1^6$, dus $\\displaystyle\\int_1^6(x^3-x)\\,\\mathrm{d}x+\\int_6^9(x^3-x)\\,\\mathrm{d}x=\\int_1^9(x^3-x)\\,\\mathrm{d}x$\n$\\displaystyle\\int_0^4\\left(5x^2-(2x^2-7)\\right)\\mathrm{d}x=\\int_0^4(3x^2+7)\\,\\mathrm{d}x$' },
    { id: 'q3', onderwerp: 'Ondersom en primitieve', pt: 2,
      opgave: 'Benader $\\displaystyle\\int_1^9 (x^2+2x)\\,\\mathrm{d}x$ met een ondersom met 4 deelintervallen en bereken daarna de exacte waarde.',
      velden: [
        { type: 'matrix', label: 'De tabel van de ondersom:', kol: 4, ok: ['1', '3', '5', '7', '3', '15', '35', '63'], kop: ['1', '2', '3', '4'], zij: ['x', 'f(x)'] },
        { type: 'getal', label: 'Ondersom $s_4=$', ok: '232', hulp: 'Typ een getal.' },
        { type: 'getal', label: 'Exacte waarde $=$', ok: '968/3', check: { integraal: { f: 'x^2+2x', a: 1, b: 9 } }, hulp: 'Exact: breuken met /.' }
      ],
      tip: '$\\Delta x=\\dfrac{9-1}{4}$. De functie stijgt op $[1,\\,9]$: neem bij een ondersom de linkergrenzen. De exacte waarde bereken je met een primitieve.',
      uitwerking: '$\\Delta x=2$, $f$ stijgt, dus de linkergrenzen $1,\\,3,\\,5,\\,7$.\n$s_4=2\\cdot(3+15+35+63)=232$\n$\\displaystyle\\int_1^9(x^2+2x)\\,\\mathrm{d}x=\\left[\\dfrac{x^3}{3}+x^2\\right]_1^9$\n$=(243+81)-\\left(\\dfrac13+1\\right)=\\dfrac{968}{3}$' },
    { id: 'q4', onderwerp: 'Gemiddelde waarde', pt: 2,
      opgave: 'Bepaal de gemiddelde waarde van $f(x)=\\dfrac{1}{\\sqrt{4-x^2}}$ op $[0,\\,\\sqrt{2}]$.',
      velden: [
        { type: 'getal', label: 'Gemiddelde waarde:', ok: 'pi*sqrt(2)/8', check: { integraal: { f: '1/sqrt(4-x^2)', a: 0, b: 'sqrt(2)', maal: '1/sqrt(2)' } }, hulp: 'Exact: π en √( ) met de knoppen.' }
      ],
      tip: '$f(c)=\\dfrac{1}{b-a}\\displaystyle\\int_a^b f(x)\\,\\mathrm{d}x$. Welke primitieve hoort bij $\\dfrac{1}{\\sqrt{a^2-x^2}}$?',
      uitwerking: '$f(c)=\\dfrac{1}{\\sqrt2-0}\\displaystyle\\int_0^{\\sqrt2}\\dfrac{\\mathrm{d}x}{\\sqrt{4-x^2}}$\n$=\\dfrac{1}{\\sqrt2}\\left[\\text{Bgsin}\\dfrac{x}{2}\\right]_0^{\\sqrt2}$\n$=\\dfrac{1}{\\sqrt2}\\left(\\text{Bgsin}\\dfrac{\\sqrt2}{2}-0\\right)=\\dfrac{1}{\\sqrt2}\\cdot\\dfrac{\\pi}{4}=\\dfrac{\\pi\\sqrt2}{8}$' }
  ]
});
