REM_REGISTREER({
  klas: '6doTW', id: 'SO9', titel: 'SO 1 Georiënteerde oppervlakte en bepaalde integralen',
  leerstof: 'Bepaalde integraal als georiënteerde oppervlakte, eigenschappen, ondersom en gemiddelde waarde (zonder laptop).', sem: 2,
  vragen: [
    { id: 'q1', onderwerp: 'Integraal grafisch berekenen', pt: 2, opgave: 'Bereken grafisch (met driehoeken): $\\displaystyle\\int_6^0\\left(\\dfrac{x}{2}-1\\right)\\,\\mathrm{d}x$',
      fig: { x: [-1, 7], y: [-2, 3], krommen: [{ f: 'x/2-1' }], vlak: [{ f: 'x/2-1', van: 0, tot: 6 }] },
      velden: [
        { type: 'getal', label: 'De integraal is', ok: '-3', check: { integraal: { f: 'x/2-1', a: 6, b: 0 } }, hulp: 'Exact: breuken met /, wortels met de knop √( ), ln met ln( ), π met de knop π.' },
        { type: 'mc', ok: 1, opties: ['Er ligt meer oppervlakte boven de $x$-as en de grenzen gaan van klein naar groot.', 'Er ligt meer oppervlakte boven de $x$-as en de grenzen gaan van groot naar klein.', 'Er ligt meer oppervlakte onder de $x$-as en de grenzen gaan van klein naar groot.', 'Er ligt meer oppervlakte onder de $x$-as en de grenzen gaan van groot naar klein.'], label: 'Verklaar het teken:' }
      ],
      tip: 'Bepaal eerst de integraal van 0 tot 6 en keer dan het teken om.',
      uitwerking: 'Onder de $x$-as: driehoek met basis 2 en hoogte 1. Boven de $x$-as: driehoek met basis 4 en hoogte 2.\n$\\displaystyle\\int_6^0\\left(\\dfrac{x}{2}-1\\right)\\,\\mathrm{d}x=-\\left[\\dfrac{4\\cdot 2}{2}-\\dfrac{2\\cdot 1}{2}\\right]=-[4-1]=-3$\nNegatief: meer oppervlakte boven de $x$-as, maar grenzen van groot naar klein.' },
    { id: 'q3', onderwerp: 'Herleiden tot één integraal', pt: 2, opgave: 'Schrijf met één integraal: $\\displaystyle 3\\int_1^4\\left(x^2+2x\\right)\\,\\mathrm{d}x+\\int_4^1\\left(x^2-5\\right)\\,\\mathrm{d}x$',
      velden: [
        { type: 'integraal', label: 'Eén integraal:', ok: ['1', '4', '2x^2+6x+5'] }
      ],
      uitwerking: '$\\displaystyle\\int_1^4(3x^2+6x)\\,\\mathrm{d}x-\\int_1^4(x^2-5)\\,\\mathrm{d}x=\\int_1^4(2x^2+6x+5)\\,\\mathrm{d}x$',
      les: 'Let op het minteken voor de haakjes: $-(x^2-5)=-x^2+5$.' },
    { id: 'q4', onderwerp: 'Ondersom', pt: 2, opgave: 'Benader $\\displaystyle\\int_0^5\\left(2x^2+1\\right)\\,\\mathrm{d}x$ met een ondersom met 5 deelintervallen.',
      velden: [
        { type: 'matrix', label: 'Vul de tabel in (linkergrenzen):', kol: 5, ok: ['0', '1', '2', '3', '4', '1', '3', '9', '19', '33'], kop: ['1', '2', '3', '4', '5'], zij: ['x', 'f(x)'] },
        { type: 'getal', label: '$s_5=$', ok: '65', hulp: 'Typ een geheel getal.' }
      ],
      tip: 'De functie stijgt op dit interval, dus neem de linkergrenzen.',
      uitwerking: '$\\Delta x=\\dfrac{5-0}{5}=1$\n$\\begin{array}{c|c|c|c|c|c}x&0&1&2&3&4\\\\ \\hline f(x)&1&3&9&19&33\\end{array}$\n$s_5=1\\cdot(1+3+9+19+33)=65$' },
    { id: 'q7', onderwerp: 'Gemiddelde waarde', pt: 2, opgave: 'Bepaal de gemiddelde waarde van $f(x)=\\cos x$ op $\\left[0,\\,\\dfrac{\\pi}{2}\\right]$.',
      velden: [
        { type: 'getal', label: 'Gemiddelde waarde (exact):', ok: '2/pi', check: { integraal: { f: 'cos(x)', a: 0, b: 'pi/2', maal: '2/pi' } }, hulp: 'Exact: breuken met /, wortels met de knop √( ), ln met ln( ), π met de knop π.' }
      ],
      uitwerking: '$f(c)=\\dfrac{1}{\\frac{\\pi}{2}}\\displaystyle\\int_0^{\\frac{\\pi}{2}}\\cos x\\,\\mathrm{d}x=\\dfrac{2}{\\pi}\\left[\\sin x\\right]_0^{\\frac{\\pi}{2}}=\\dfrac{2}{\\pi}(1-0)=\\dfrac{2}{\\pi}$' }
  ]
});
