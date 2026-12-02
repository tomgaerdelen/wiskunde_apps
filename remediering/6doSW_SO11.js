REM_REGISTREER({
  klas: '6doSW', id: 'SO11', titel: 'SO 11 Partiële integratie',
  leerstof: 'Partiële integratie: veelterm maal ln, herhaalde partiële integratie, oppervlakte en een cyclische integraal (laatste stap).', sem: 2,
  vragen: [
    { id: 'q11', onderwerp: 'Veelterm maal ln', pt: 3, opgave: 'Bereken: $\\displaystyle\\int(3x^2+1)\\ln x\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: '', ok: '(x^3+x)ln(x)-x^3/3-x', plusC: true, dom: [0.3, 3], check: { primVan: '(3x^2+1)*ln(x)' }, toon: '$(x^3+x)\\ln x-\\dfrac{x^3}{3}-x+c$' }
      ],
      tip: '$\\displaystyle\\int u\\,\\mathrm{d}v=u\\cdot v-\\int v\\,\\mathrm{d}u$. Een logaritme neem je altijd als $u$.',
      uitwerking: 'Stel $u=\\ln x$, $\\mathrm{d}v=(3x^2+1)\\,\\mathrm{d}x$; $\\mathrm{d}u=\\dfrac{1}{x}\\,\\mathrm{d}x$, $v=x^3+x$\n$I=(x^3+x)\\ln x-\\displaystyle\\int\\left(x^3+x\\right)\\cdot\\dfrac{1}{x}\\,\\mathrm{d}x=(x^3+x)\\ln x-\\int\\left(x^2+1\\right)\\,\\mathrm{d}x$\n$I=(x^3+x)\\ln x-\\dfrac{x^3}{3}-x+c,\\;c\\in\\text{IR}$' },
    { id: 'q12', onderwerp: 'Oppervlakte', pt: 4, opgave: 'Bereken de oppervlakte van het gekleurde gebied onder $y=x\\,e^{\\frac{x}{2}}$ op $[0,\\,2]$ (exact).',
      fig: { x: [-1, 3], y: [-1, 6], krommen: [{ f: 'x*e^(x/2)' }], vlak: [{ f: 'x*e^(x/2)', van: 0, tot: 2 }] },
      velden: [
        { type: 'expr', label: 'Eerst zonder grenzen: $\\displaystyle\\int x\\,e^{\\frac{x}{2}}\\,\\mathrm{d}x=$', ok: '2x*e^(x/2)-4e^(x/2)', plusC: true, dom: [-3, 3], check: { primVan: 'x*e^(x/2)' }, toon: '$2x\\,e^{\\frac{x}{2}}-4e^{\\frac{x}{2}}+c$' },
        { type: 'getal', label: '$A=$', ok: '4', check: { integraal: { f: 'x*e^(x/2)', a: 0, b: 2 } }, hulp: 'Exact.' }
      ],
      tip: 'Een primitieve van $e^{\\frac{x}{2}}$ is $2e^{\\frac{x}{2}}$.',
      uitwerking: 'Stel $u=x$, $\\mathrm{d}v=e^{\\frac{x}{2}}\\,\\mathrm{d}x$; $\\mathrm{d}u=\\mathrm{d}x$, $v=2e^{\\frac{x}{2}}$\n$\\displaystyle\\int x\\,e^{\\frac{x}{2}}\\,\\mathrm{d}x=2x\\,e^{\\frac{x}{2}}-2\\int e^{\\frac{x}{2}}\\,\\mathrm{d}x=2x\\,e^{\\frac{x}{2}}-4e^{\\frac{x}{2}}+c$\n$A=\\left[2x\\,e^{\\frac{x}{2}}-4e^{\\frac{x}{2}}\\right]_0^2=(4e-4e)-(0-4)=4$' },
    { id: 'q13', onderwerp: 'Herhaalde partiële integratie', pt: 3, opgave: 'Bereken: $\\displaystyle\\int(x^2+3)\\sin x\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: '', ok: '-(x^2+1)cos(x)+2x*sin(x)', plusC: true, dom: [-3, 3], check: { primVan: '(x^2+3)*sin(x)' }, toon: '$-(x^2+1)\\cos x+2x\\sin x+c$' }
      ],
      tip: 'Je hebt twee keer partiële integratie nodig, telkens met de veelterm als $u$.',
      uitwerking: 'Stel $u=x^2+3$, $\\mathrm{d}v=\\sin x\\,\\mathrm{d}x$; $\\mathrm{d}u=2x\\,\\mathrm{d}x$, $v=-\\cos x$\n$I=-(x^2+3)\\cos x+\\displaystyle 2\\int x\\cos x\\,\\mathrm{d}x$\nOpnieuw P.I. ($u=x$, $\\mathrm{d}v=\\cos x\\,\\mathrm{d}x$): $\\displaystyle\\int x\\cos x\\,\\mathrm{d}x=x\\sin x-\\int\\sin x\\,\\mathrm{d}x=x\\sin x+\\cos x$\n$I=-(x^2+3)\\cos x+2x\\sin x+2\\cos x+c=-(x^2+1)\\cos x+2x\\sin x+c,\\;c\\in\\text{IR}$' },
    { id: 'q9', onderwerp: 'Cyclische integraal: laatste stap', pt: 2, opgave: 'Noem $I=\\displaystyle\\int e^{2x}\\sin x\\,\\mathrm{d}x$. Na twee keer P.I. vind je $I=\\dfrac{1}{2}e^{2x}\\sin x-\\dfrac{1}{4}e^{2x}\\cos x-\\dfrac{1}{4}I$. Bepaal $I$.',
      velden: [
        { type: 'expr', label: '$I=$', ok: '(2e^(2x)*sin(x)-e^(2x)*cos(x))/5', plusC: true, dom: [-2, 1.5], check: { primVan: 'e^(2x)*sin(x)' } }
      ],
      tip: 'Breng de integraal van het rechterlid naar links.',
      uitwerking: '$I+\\dfrac{1}{4}I=\\dfrac{1}{2}e^{2x}\\sin x-\\dfrac{1}{4}e^{2x}\\cos x$\n$\\iff\\dfrac{5}{4}I=\\dfrac{1}{2}e^{2x}\\sin x-\\dfrac{1}{4}e^{2x}\\cos x$\n$\\iff I=\\dfrac{2}{5}e^{2x}\\sin x-\\dfrac{1}{5}e^{2x}\\cos x+c,\\;c\\in\\text{IR}$' }
  ]
});
