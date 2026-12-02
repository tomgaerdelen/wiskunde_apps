REM_REGISTREER({
  klas: '6doSW', id: 'SO8', titel: 'SO 8 Bepaalde integralen',
  leerstof: 'Bepaalde integralen berekenen met primitieven en een gemiddelde waarde met een onbekende (zonder GeoGebra).', sem: 2,
  vragen: [
    { id: 'q2', onderwerp: 'Wortel', pt: 2, opgave: 'Bereken: $\\displaystyle\\int_1^4\\left(\\sqrt{x}+1\\right)\\,\\mathrm{d}x$',
      velden: [
        { type: 'getal', label: '', ok: '23/3', check: { integraal: { f: 'sqrt(x)+1', a: 1, b: 4 } }, hulp: 'Exact: breuken met /, wortels met de knop √( ), ln met ln( ).' }
      ],
      tip: 'Schrijf $\\sqrt{x}$ als macht. En $4^{\\frac{3}{2}}=\\left(\\sqrt{4}\\right)^3=8$.',
      uitwerking: '$\\displaystyle\\int_1^4\\left(x^{\\frac{1}{2}}+1\\right)\\,\\mathrm{d}x=\\left[\\dfrac{2}{3}x^{\\frac{3}{2}}+x\\right]_1^4=\\left(\\dfrac{16}{3}+4\\right)-\\left(\\dfrac{2}{3}+1\\right)=\\dfrac{14}{3}+3=\\dfrac{23}{3}$' },
    { id: 'q4', onderwerp: 'Goniometrische functies', pt: 2, opgave: 'Bereken exact: $\\displaystyle\\int_0^{\\frac{\\pi}{3}}\\left(\\sin x+\\dfrac{1}{\\cos^2x}\\right)\\,\\mathrm{d}x$',
      velden: [
        { type: 'getal', label: '', ok: '1/2+sqrt(3)', check: { integraal: { f: 'sin(x)+1/cos(x)^2', a: 0, b: 'pi/3' } }, hulp: 'Exact: breuken met /, wortels met de knop √( ), ln met ln( ).' }
      ],
      tip: 'Vul beide grenzen in alle termen in, ook de ondergrens 0: $\\cos 0$ is niet 0.',
      uitwerking: '$\\left[-\\cos x+\\tan x\\right]_0^{\\frac{\\pi}{3}}=\\left(-\\dfrac{1}{2}+\\sqrt{3}\\right)-(-1+0)=\\dfrac{1}{2}+\\sqrt{3}$' },
    { id: 'q6', onderwerp: 'Eerst samenvoegen', pt: 2, opgave: 'Voeg eerst samen en bereken: $\\displaystyle\\int_1^3\\left(x^2+\\dfrac{1}{x}\\right)\\,\\mathrm{d}x+\\int_3^1 x^2\\,\\mathrm{d}x$',
      velden: [
        { type: 'getal', label: '', ok: 'ln(3)', hulp: 'Exact: breuken met /, wortels met de knop √( ), ln met ln( ).', check: { waarde: 'ln(3)' } }
      ],
      tip: 'Wissel de grenzen van de tweede integraal om.',
      uitwerking: '$\\displaystyle\\int_1^3\\left(x^2+\\dfrac{1}{x}\\right)\\,\\mathrm{d}x-\\int_1^3x^2\\,\\mathrm{d}x=\\int_1^3\\dfrac{1}{x}\\,\\mathrm{d}x=\\left[\\ln|x|\\right]_1^3=\\ln 3-\\ln 1=\\ln 3$' },
    { id: 'q7', onderwerp: 'Gemiddelde waarde met parameter', pt: 2, opgave: 'De gemiddelde waarde van $f(x)=a\\,x^2$ op $[0,\\,3]$ is 6. Bepaal $a$.',
      velden: [
        { type: 'getal', label: '$a=$', ok: '2' }
      ],
      tip: 'De constante $a$ mag je vóór de integraal zetten.',
      uitwerking: '$\\dfrac{1}{3}\\displaystyle\\int_0^3ax^2\\,\\mathrm{d}x=6\\iff\\dfrac{a}{3}\\left[\\dfrac{x^3}{3}\\right]_0^3=6\\iff\\dfrac{a}{3}\\cdot 9=6\\iff 3a=6\\iff a=2$\nAntwoord: $a=2$' }
  ]
});
