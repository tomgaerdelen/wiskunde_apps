REM_REGISTREER({
  klas: '6doSW', id: 'SO11', titel: 'SO 5 Partiële integratie',
  leerstof: 'Partiële integratie: de juiste keuze van u, een bepaalde integraal (eerst zonder grenzen, dan met grenzen), ln met een negatieve macht en een cyclische partiële integratie.', sem: 2, minuten: 30,
  vragen: [
    { id: 'q1', onderwerp: 'Keuze van u', pt: 2,
      opgave: 'Bereken met partiële integratie: $\\displaystyle\\int (x+2)\\,e^{-x}\\,\\mathrm{d}x$',
      velden: [
        { type: 'mc', label: 'Welke keuze is de goede?', ok: 0, opties: ['$u=x+2$ en $\\mathrm{d}v=e^{-x}\\,\\mathrm{d}x$', '$u=e^{-x}$ en $\\mathrm{d}v=(x+2)\\,\\mathrm{d}x$'],
          waarom: ['', 'Neen: dan wordt $v$ een tweedegraadsveelterm en krijg je een moeilijkere integraal. Bij veelterm × exponentiële functie is $u$ de veelterm.'] },
        { type: 'expr', label: '$\\displaystyle\\int (x+2)\\,e^{-x}\\,\\mathrm{d}x=$', ok: '-(x+3)e^(-x)', plusC: true, dom: [-2, 3], check: { primVan: '(x+2)*e^(-x)' }, toon: '$-(x+3)\\,e^{-x}+c$' }
      ],
      tip: 'Met $\\mathrm{d}v=e^{-x}\\,\\mathrm{d}x$ is $v=-e^{-x}$ (let op het minteken). Gebruik dan $\\displaystyle\\int u\\,\\mathrm{d}v=u\\cdot v-\\int v\\,\\mathrm{d}u$.',
      uitwerking: 'Stel $u=x+2$ en $\\mathrm{d}v=e^{-x}\\,\\mathrm{d}x$\n$\\mathrm{d}u=\\mathrm{d}x$ en $v=-e^{-x}$\n$\\displaystyle\\int (x+2)\\,e^{-x}\\,\\mathrm{d}x\\overset{\\text{P.I.}}{=}-(x+2)\\,e^{-x}-\\int\\left(-e^{-x}\\right)\\mathrm{d}x$\n$\\displaystyle=-(x+2)\\,e^{-x}+\\int e^{-x}\\,\\mathrm{d}x$\n$=-(x+2)\\,e^{-x}-e^{-x}+c$\n$=-(x+3)\\,e^{-x}+c,\\ c\\in\\text{IR}$',
      les: 'Controleer $v$ door af te leiden: $\\left(-e^{-x}\\right)\'=e^{-x}$.' },
    { id: 'q2', onderwerp: 'Bepaalde integraal met P.I.', pt: 3,
      opgave: 'Bereken exact: $\\displaystyle\\int_0^{\\pi} x\\cos\\dfrac{x}{2}\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: 'Eerst zonder grenzen: $\\displaystyle\\int x\\cos\\dfrac{x}{2}\\,\\mathrm{d}x=$', ok: '2x*sin(x/2)+4cos(x/2)', plusC: true, dom: [-3, 3], check: { primVan: 'x*cos(x/2)' }, toon: '$2x\\sin\\dfrac{x}{2}+4\\cos\\dfrac{x}{2}+c$' },
        { type: 'getal', label: 'De integraal is', ok: '2pi-4', check: { integraal: { f: 'x*cos(x/2)', a: 0, b: 'pi' } }, hulp: 'Exact: π met de knop π.' }
      ],
      tip: 'Stel $u=x$ en $\\mathrm{d}v=\\cos\\dfrac{x}{2}\\,\\mathrm{d}x$, dan is $v=2\\sin\\dfrac{x}{2}$. Vul daarna de grenzen in: $\\sin\\dfrac{\\pi}{2}=1$ en $\\cos\\dfrac{\\pi}{2}=0$.',
      uitwerking: '• Zonder grenzen. Stel $u=x$ en $\\mathrm{d}v=\\cos\\dfrac{x}{2}\\,\\mathrm{d}x$\n$\\mathrm{d}u=\\mathrm{d}x$ en $v=2\\sin\\dfrac{x}{2}$\n$\\displaystyle\\int x\\cos\\dfrac{x}{2}\\,\\mathrm{d}x\\overset{\\text{P.I.}}{=}2x\\sin\\dfrac{x}{2}-2\\int\\sin\\dfrac{x}{2}\\,\\mathrm{d}x$\n$=2x\\sin\\dfrac{x}{2}+4\\cos\\dfrac{x}{2}+c$\n• Met grenzen:\n$\\displaystyle\\int_0^{\\pi}x\\cos\\dfrac{x}{2}\\,\\mathrm{d}x=\\left[2x\\sin\\dfrac{x}{2}+4\\cos\\dfrac{x}{2}\\right]_0^{\\pi}$\n$=\\left(2\\pi\\sin\\dfrac{\\pi}{2}+4\\cos\\dfrac{\\pi}{2}\\right)-\\left(0+4\\cos 0\\right)$\n$=\\left(2\\pi+0\\right)-4$\n$=2\\pi-4$',
      les: 'Een primitieve van $\\cos\\dfrac{x}{2}$ is $2\\sin\\dfrac{x}{2}$ (delen door $\\tfrac{1}{2}$ = maal 2).' },
    { id: 'q3', onderwerp: 'ln x met een negatieve macht', pt: 2,
      opgave: 'Bereken met partiële integratie: $\\displaystyle\\int\\dfrac{\\ln x}{x^2}\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: '$\\displaystyle\\int\\dfrac{\\ln x}{x^2}\\,\\mathrm{d}x=$', ok: '-ln(x)/x-1/x', plusC: true, dom: [0.3, 3], check: { primVan: 'ln(x)/x^2' }, toon: '$-\\dfrac{\\ln x}{x}-\\dfrac{1}{x}+c$' }
      ],
      tip: 'Bij een logaritme is $u=\\ln x$. Neem $\\mathrm{d}v=x^{-2}\\,\\mathrm{d}x$, dan is $v=-x^{-1}=-\\dfrac{1}{x}$.',
      uitwerking: 'Stel $u=\\ln x$ en $\\mathrm{d}v=x^{-2}\\,\\mathrm{d}x$\n$\\mathrm{d}u=\\dfrac{1}{x}\\,\\mathrm{d}x$ en $v=-\\dfrac{1}{x}$\n$\\displaystyle\\int\\dfrac{\\ln x}{x^2}\\,\\mathrm{d}x\\overset{\\text{P.I.}}{=}-\\dfrac{\\ln x}{x}-\\int\\left(-\\dfrac{1}{x}\\right)\\cdot\\dfrac{1}{x}\\,\\mathrm{d}x$\n$\\displaystyle=-\\dfrac{\\ln x}{x}+\\int x^{-2}\\,\\mathrm{d}x$\n$=-\\dfrac{\\ln x}{x}-\\dfrac{1}{x}+c,\\ c\\in\\text{IR}$' },
    { id: 'q4', onderwerp: 'Cyclische partiële integratie', pt: 4,
      opgave: 'Bereken met twee keer partiële integratie: $I=\\displaystyle\\int e^{3x}\\sin 2x\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: '$I=$', ok: 'e^(3x)*(3sin(2x)-2cos(2x))/13', plusC: true, dom: [-1.5, 1], check: { primVan: 'e^(3x)*sin(2x)' }, toon: '$\\dfrac{e^{3x}(3\\sin 2x-2\\cos 2x)}{13}+c$' }
      ],
      tip: 'Kies twee keer dezelfde soort: $u=\\sin 2x$, daarna $u=\\cos 2x$ (telkens $\\mathrm{d}v=e^{3x}\\,\\mathrm{d}x$, dus $v=\\dfrac{e^{3x}}{3}$). Na de tweede keer staat $I$ weer rechts: breng het naar links.',
      uitwerking: 'Stel $u=\\sin 2x$ en $\\mathrm{d}v=e^{3x}\\,\\mathrm{d}x$, dus $\\mathrm{d}u=2\\cos 2x\\,\\mathrm{d}x$ en $v=\\dfrac{e^{3x}}{3}$\n$I\\overset{\\text{P.I.}}{=}\\dfrac{1}{3}e^{3x}\\sin 2x-\\dfrac{2}{3}\\displaystyle\\int e^{3x}\\cos 2x\\,\\mathrm{d}x$\nStel $u=\\cos 2x$ en $\\mathrm{d}v=e^{3x}\\,\\mathrm{d}x$, dus $\\mathrm{d}u=-2\\sin 2x\\,\\mathrm{d}x$ en $v=\\dfrac{e^{3x}}{3}$\n$I\\overset{\\text{P.I.}}{=}\\dfrac{1}{3}e^{3x}\\sin 2x-\\dfrac{2}{3}\\left(\\dfrac{1}{3}e^{3x}\\cos 2x+\\dfrac{2}{3}\\displaystyle\\int e^{3x}\\sin 2x\\,\\mathrm{d}x\\right)$\n$\\iff I=\\dfrac{1}{3}e^{3x}\\sin 2x-\\dfrac{2}{9}e^{3x}\\cos 2x-\\dfrac{4}{9}I$\n$\\iff \\dfrac{13}{9}I=\\dfrac{e^{3x}(3\\sin 2x-2\\cos 2x)}{9}$\n$\\iff I=\\dfrac{e^{3x}(3\\sin 2x-2\\cos 2x)}{13}+c,\\ c\\in\\text{IR}$',
      les: 'Wissel je bij de tweede P.I. van keuze ($u=e^{3x}$), dan krijg je $I=I$ en ben je niets verder.' }
  ]
});
