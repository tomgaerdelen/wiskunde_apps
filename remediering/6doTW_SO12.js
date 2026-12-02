REM_REGISTREER({
  klas: '6doTW', id: 'SO12', titel: 'SO 12 Partiële integratie',
  leerstof: 'Partiële integratie: oppervlakte, een cyclometrische functie en een cyclische integraal.', sem: 2,
  vragen: [
    { id: 'q11', onderwerp: 'Oppervlakte', pt: 3, opgave: 'Bereken de oppervlakte van het gekleurde gebied onder $y=3x\\,e^{-3x}$ op $[0,\\,1]$ (exact).',
      fig: { x: [-0.5, 2], y: [-0.5, 1], krommen: [{ f: '3x*e^(-3x)' }], vlak: [{ f: '3x*e^(-3x)', van: 0, tot: 1 }], sx: 0.5, sy: 0.5 },
      velden: [
        { type: 'getal', label: '$A=$', ok: '1/3-4/3*e^(-3)', check: { integraal: { f: '3x*e^(-3x)', a: 0, b: 1 } }, hulp: 'Exact, met e.' }
      ],
      tip: 'Neem de veelterm als $u$ en bepaal eerst een primitieve.',
      uitwerking: 'Stel $u=3x$, $\\mathrm{d}v=e^{-3x}\\,\\mathrm{d}x$; $\\mathrm{d}u=3\\,\\mathrm{d}x$, $v=-\\dfrac{1}{3}e^{-3x}$\n$\\displaystyle\\int 3x\\,e^{-3x}\\,\\mathrm{d}x=-x\\,e^{-3x}+\\int e^{-3x}\\,\\mathrm{d}x=-x\\,e^{-3x}-\\dfrac{1}{3}e^{-3x}+c$\n$A=\\left[-x\\,e^{-3x}-\\dfrac{1}{3}e^{-3x}\\right]_0^1=\\left(-e^{-3}-\\dfrac{1}{3}e^{-3}\\right)-\\left(0-\\dfrac{1}{3}\\right)=\\dfrac{1}{3}-\\dfrac{4}{3e^3}$' },
    { id: 'q12', onderwerp: 'Cyclometrische functie', pt: 3, opgave: 'Bereken: $\\displaystyle\\int\\text{Bgtan}\\,3x\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: '', ok: 'x*bgtan(3x)-ln(1+9x^2)/6', plusC: true, dom: [-3, 3], check: { primVan: 'bgtan(3x)' }, toon: '$x\\,\\text{Bgtan}\\,3x-\\dfrac{1}{6}\\ln(1+9x^2)+c$' }
      ],
      tip: 'Neem $\\mathrm{d}v=\\mathrm{d}x$. De nieuwe integraal los je op met een substitutie.',
      uitwerking: 'Stel $u=\\text{Bgtan}\\,3x$, $\\mathrm{d}v=\\mathrm{d}x$; $\\mathrm{d}u=\\dfrac{3}{1+9x^2}\\,\\mathrm{d}x$, $v=x$\n$I=x\\,\\text{Bgtan}\\,3x-\\displaystyle\\int\\dfrac{3x}{1+9x^2}\\,\\mathrm{d}x$\nMet $w=1+9x^2$, $\\mathrm{d}w=18x\\,\\mathrm{d}x$: $\\displaystyle\\int\\dfrac{3x}{1+9x^2}\\,\\mathrm{d}x=\\dfrac{1}{6}\\ln(1+9x^2)$\n$I=x\\,\\text{Bgtan}\\,3x-\\dfrac{1}{6}\\ln(1+9x^2)+c,\\;c\\in\\text{IR}$' },
    { id: 'q13', onderwerp: 'Cyclische integraal', pt: 4, opgave: 'Bereken: $I=\\displaystyle\\int e^{-x}\\cos 3x\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: '$I=$', ok: 'e^(-x)(3sin(3x)-cos(3x))/10', plusC: true, dom: [-2, 2], check: { primVan: 'e^(-x)*cos(3x)' }, toon: '$\\dfrac{3}{10}e^{-x}\\sin 3x-\\dfrac{1}{10}e^{-x}\\cos 3x+c$' }
      ],
      tip: 'Neem twee keer dezelfde soort functie als $u$. Daarna los je op naar $I$.',
      uitwerking: 'Stel $u=e^{-x}$, $\\mathrm{d}v=\\cos 3x\\,\\mathrm{d}x$; $\\mathrm{d}u=-e^{-x}\\,\\mathrm{d}x$, $v=\\dfrac{1}{3}\\sin 3x$\n$I=\\dfrac{1}{3}e^{-x}\\sin 3x+\\displaystyle\\dfrac{1}{3}\\int e^{-x}\\sin 3x\\,\\mathrm{d}x$\nOpnieuw P.I. ($u=e^{-x}$, $\\mathrm{d}v=\\sin 3x\\,\\mathrm{d}x$): $\\displaystyle\\int e^{-x}\\sin 3x\\,\\mathrm{d}x=-\\dfrac{1}{3}e^{-x}\\cos 3x-\\dfrac{1}{3}I$\n$I=\\dfrac{1}{3}e^{-x}\\sin 3x-\\dfrac{1}{9}e^{-x}\\cos 3x-\\dfrac{1}{9}I\\iff\\dfrac{10}{9}I=\\dfrac{1}{3}e^{-x}\\sin 3x-\\dfrac{1}{9}e^{-x}\\cos 3x$\n$I=\\dfrac{3}{10}e^{-x}\\sin 3x-\\dfrac{1}{10}e^{-x}\\cos 3x+c,\\;c\\in\\text{IR}$' }
  ]
});
