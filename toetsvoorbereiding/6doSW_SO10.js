REM_REGISTREER({
  klas: '6doSW', id: 'SO10', titel: 'SO 4 Integratie door splitsing en substitutie',
  leerstof: 'Onbepaalde integralen door splitsing (eerst uitwerken of term per term delen) en door substitutie (Stel u = …), en een bepaalde integraal met substitutie waarbij je de grenzen aanpast.', sem: 2, minuten: 30,
  vragen: [
    { id: 'q1', onderwerp: 'Splitsen: term per term delen', pt: 2,
      opgave: 'Bereken: $\\displaystyle\\int\\dfrac{x^3-2x}{x^2}\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: '$\\displaystyle\\int\\dfrac{x^3-2x}{x^2}\\,\\mathrm{d}x=$', ok: 'x^2/2-2ln(abs(x))', plusC: true, dom: [-3, 3], check: { primVan: '(x^3-2x)/x^2' }, toon: '$\\dfrac{x^2}{2}-2\\ln|x|+c$' }
      ],
      tip: 'Deel elke term van de teller door $x^2$: $\\dfrac{x^3}{x^2}-\\dfrac{2x}{x^2}=x-\\dfrac{2}{x}$. Een primitieve van $\\dfrac{1}{x}$ is $\\ln|x|$.',
      uitwerking: '$\\displaystyle\\int\\dfrac{x^3-2x}{x^2}\\,\\mathrm{d}x=\\int\\left(x-\\dfrac{2}{x}\\right)\\mathrm{d}x$\n$=\\dfrac{x^2}{2}-2\\ln|x|+c,\\ c\\in\\text{IR}$',
      les: 'Vergeet de absolute waarde in $\\ln|x|$ en de $+\\,c$ niet.' },
    { id: 'q2', onderwerp: 'Splitsen: eerst uitwerken', pt: 2,
      opgave: 'Bereken: $\\displaystyle\\int\\sqrt{x}\\,(x+1)\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: '$\\displaystyle\\int\\sqrt{x}\\,(x+1)\\,\\mathrm{d}x=$', ok: '2/5*x^(5/2)+2/3*x^(3/2)', plusC: true, dom: [0.1, 4], check: { primVan: 'sqrt(x)*(x+1)' }, toon: '$\\dfrac{2}{5}x^{\\frac{5}{2}}+\\dfrac{2}{3}x^{\\frac{3}{2}}+c$' }
      ],
      tip: 'Schrijf $\\sqrt{x}=x^{\\frac{1}{2}}$ en werk de haakjes uit: $x^{\\frac{3}{2}}+x^{\\frac{1}{2}}$. Integreer dan elke macht apart.',
      uitwerking: '$\\displaystyle\\int\\sqrt{x}\\,(x+1)\\,\\mathrm{d}x=\\int\\left(x^{\\frac{3}{2}}+x^{\\frac{1}{2}}\\right)\\mathrm{d}x$\n$=\\dfrac{x^{\\frac{5}{2}}}{\\frac{5}{2}}+\\dfrac{x^{\\frac{3}{2}}}{\\frac{3}{2}}+c$\n$=\\dfrac{2}{5}x^{\\frac{5}{2}}+\\dfrac{2}{3}x^{\\frac{3}{2}}+c,\\ c\\in\\text{IR}$',
      les: 'Een product integreer je niet factor per factor: eerst uitwerken.' },
    { id: 'q3', onderwerp: 'Substitutie: u is de noemer', pt: 2,
      opgave: 'Bereken met een gepaste substitutie: $\\displaystyle\\int\\dfrac{6x^2}{x^3+1}\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: '$\\displaystyle\\int\\dfrac{6x^2}{x^3+1}\\,\\mathrm{d}x=$', ok: '2ln(abs(x^3+1))', plusC: true, dom: [-3, 2], check: { primVan: '6x^2/(x^3+1)' }, toon: '$2\\ln|x^3+1|+c$' }
      ],
      tip: 'Stel $u=x^3+1$, dan is $\\mathrm{d}u=3x^2\\,\\mathrm{d}x$. In de teller staat $6x^2=2\\cdot 3x^2$.',
      uitwerking: 'Stel $u=x^3+1$\n$\\mathrm{d}u=3x^2\\,\\mathrm{d}x$\n$\\mathrm{d}x=\\dfrac{\\mathrm{d}u}{3x^2}$\n$I=\\displaystyle\\int\\dfrac{6x^2}{u}\\cdot\\dfrac{\\mathrm{d}u}{3x^2}=2\\int\\dfrac{1}{u}\\,\\mathrm{d}u$\n$=2\\ln|u|+c$\n$=2\\ln|x^3+1|+c,\\ c\\in\\text{IR}$' },
    { id: 'q4', onderwerp: 'Substitutie met ln x', pt: 2,
      opgave: 'Bereken met een gepaste substitutie: $\\displaystyle\\int\\dfrac{(\\ln x)^3}{x}\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: '$\\displaystyle\\int\\dfrac{(\\ln x)^3}{x}\\,\\mathrm{d}x=$', ok: 'ln(x)^4/4', plusC: true, dom: [0.3, 3], check: { primVan: 'ln(x)^3/x' }, toon: '$\\dfrac{(\\ln x)^4}{4}+c$' }
      ],
      tip: 'Stel $u=\\ln x$. Dan is $\\mathrm{d}u=\\dfrac{1}{x}\\,\\mathrm{d}x$: de $\\dfrac{1}{x}$ staat er al.',
      uitwerking: 'Stel $u=\\ln x$\n$\\mathrm{d}u=\\dfrac{1}{x}\\,\\mathrm{d}x$\n$\\mathrm{d}x=x\\,\\mathrm{d}u$\n$I=\\displaystyle\\int\\dfrac{u^3}{x}\\cdot x\\,\\mathrm{d}u=\\int u^3\\,\\mathrm{d}u$\n$=\\dfrac{u^4}{4}+c$\n$=\\dfrac{(\\ln x)^4}{4}+c,\\ c\\in\\text{IR}$',
      les: 'Na de substitutie altijd terug naar $x$.' },
    { id: 'q5', onderwerp: 'Substitutie met een wortel in de exponent', pt: 2,
      opgave: 'Bereken met een gepaste substitutie: $\\displaystyle\\int\\dfrac{e^{\\sqrt{x}}}{\\sqrt{x}}\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: '$\\displaystyle\\int\\dfrac{e^{\\sqrt{x}}}{\\sqrt{x}}\\,\\mathrm{d}x=$', ok: '2e^(sqrt(x))', plusC: true, dom: [0.1, 4], check: { primVan: 'e^(sqrt(x))/sqrt(x)' }, toon: '$2e^{\\sqrt{x}}+c$' }
      ],
      tip: 'Stel $u=\\sqrt{x}$. Dan is $\\mathrm{d}u=\\dfrac{1}{2\\sqrt{x}}\\,\\mathrm{d}x$, dus $\\mathrm{d}x=2\\sqrt{x}\\,\\mathrm{d}u$.',
      uitwerking: 'Stel $u=\\sqrt{x}$\n$\\mathrm{d}u=\\dfrac{1}{2\\sqrt{x}}\\,\\mathrm{d}x$\n$\\mathrm{d}x=2\\sqrt{x}\\,\\mathrm{d}u$\n$I=\\displaystyle\\int\\dfrac{e^u}{\\sqrt{x}}\\cdot 2\\sqrt{x}\\,\\mathrm{d}u=2\\int e^u\\,\\mathrm{d}u$\n$=2e^u+c$\n$=2e^{\\sqrt{x}}+c,\\ c\\in\\text{IR}$' },
    { id: 'q6', onderwerp: 'Bepaalde integraal: grenzen aanpassen', pt: 4,
      opgave: 'Bereken met substitutie en pas de grenzen aan: $\\displaystyle\\int_0^{\\frac{\\pi}{2}}\\sin x\\cdot e^{\\cos x}\\,\\mathrm{d}x$',
      velden: [
        { type: 'matrix', label: 'Nieuwe grenzen:', kol: 2, ok: ['1', '0'], kop: ['x=0\\text{ wordt }u=', 'x=\\tfrac{\\pi}{2}\\text{ wordt }u='] },
        { type: 'getal', label: 'De integraal is', ok: 'e-1', check: { integraal: { f: 'sin(x)*e^(cos(x))', a: 0, b: 'pi/2' } }, hulp: 'Exact: e met de letter e.' }
      ],
      tip: 'Stel $u=\\cos x$, dan is $\\mathrm{d}u=-\\sin x\\,\\mathrm{d}x$. Reken de grenzen om met $u=\\cos x$ en ga daarna niet meer terug naar $x$.',
      uitwerking: 'Stel $u=\\cos x$\n$\\mathrm{d}u=-\\sin x\\,\\mathrm{d}x$\n$\\mathrm{d}x=\\dfrac{\\mathrm{d}u}{-\\sin x}$\n$x=0$ wordt $u=\\cos 0=1$; $x=\\dfrac{\\pi}{2}$ wordt $u=\\cos\\dfrac{\\pi}{2}=0$\n$I=\\displaystyle\\int_1^0\\sin x\\cdot e^u\\cdot\\dfrac{\\mathrm{d}u}{-\\sin x}=-\\int_1^0 e^u\\,\\mathrm{d}u$\n$\\displaystyle=\\int_0^1 e^u\\,\\mathrm{d}u$\n$=\\Big[e^u\\Big]_0^1$\n$=e^1-e^0$\n$=e-1$',
      les: 'De nieuwe ondergrens mag groter zijn dan de bovengrens. Het minteken van $\\mathrm{d}u$ draait de grenzen om.' }
  ]
});
