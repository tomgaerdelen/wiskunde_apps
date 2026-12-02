REM_REGISTREER({
  klas: '6doTW', id: 'SO13', titel: 'SO 13 Rationale en irrationale functies integreren',
  leerstof: 'Partieelbreuken, een noemer met $D<0$, een irrationale functie en een goniometrische substitutie.', sem: 2,
  vragen: [
    { id: 'q3', onderwerp: 'Partieelbreuken', pt: 3, opgave: 'Bereken: $\\displaystyle\\int\\dfrac{x+7}{x^2-x-6}\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: '', ok: '2ln(abs(x-3))-ln(abs(x+2))', plusC: true, dom: [-5, 6], check: { primVan: '(x+7)/(x^2-x-6)' }, toon: '$2\\ln|x-3|-\\ln|x+2|+c$' }
      ],
      uitwerking: '$x^2-x-6=(x-3)(x+2)$ en $\\dfrac{x+7}{(x-3)(x+2)}=\\dfrac{2}{x-3}-\\dfrac{1}{x+2}$\n$I=2\\ln|x-3|-\\ln|x+2|+c,\\;c\\in\\text{IR}$' },
    { id: 'q11', onderwerp: 'Noemer met D < 0', pt: 2, opgave: 'Bereken: $\\displaystyle\\int\\dfrac{1}{x^2+6x+34}\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: '', ok: 'bgtan((x+3)/5)/5', plusC: true, dom: [-3, 3], check: { primVan: '1/(x^2+6x+34)' }, toon: '$\\dfrac{1}{5}\\,\\text{Bgtan}\\,\\dfrac{x+3}{5}+c$' }
      ],
      tip: 'Schrijf de noemer als een kwadraat plus een getal.',
      uitwerking: '$D=36-136<0$: kwadraatafsplitsing $x^2+6x+34=(x+3)^2+25$\nStel $u=x+3$, $\\mathrm{d}u=\\mathrm{d}x$: $I=\\displaystyle\\int\\dfrac{\\mathrm{d}u}{u^2+25}=\\dfrac{1}{5}\\,\\text{Bgtan}\\,\\dfrac{u}{5}+c=\\dfrac{1}{5}\\,\\text{Bgtan}\\,\\dfrac{x+3}{5}+c,\\;c\\in\\text{IR}$' },
    { id: 'q12', onderwerp: 'Irrationale functie', pt: 3, opgave: 'Bereken: $\\displaystyle\\int\\dfrac{\\sqrt{x}}{x+9}\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: '', ok: '2sqrt(x)-6bgtan(sqrt(x)/3)', plusC: true, dom: [0.3, 6], check: { primVan: 'sqrt(x)/(x+9)' }, toon: '$2\\sqrt{x}-6\\,\\text{Bgtan}\\,\\dfrac{\\sqrt{x}}{3}+c$' }
      ],
      tip: 'Stel de wortel gelijk aan $t$.',
      uitwerking: 'Stel $x=t^2$ ($t\\geq 0$), $\\mathrm{d}x=2t\\,\\mathrm{d}t$\n$I=\\displaystyle\\int\\dfrac{t}{t^2+9}\\cdot 2t\\,\\mathrm{d}t=2\\int\\dfrac{t^2+9-9}{t^2+9}\\,\\mathrm{d}t=2\\int\\left(1-\\dfrac{9}{t^2+9}\\right)\\,\\mathrm{d}t$\n$=2t-18\\cdot\\dfrac{1}{3}\\,\\text{Bgtan}\\,\\dfrac{t}{3}+c=2\\sqrt{x}-6\\,\\text{Bgtan}\\,\\dfrac{\\sqrt{x}}{3}+c,\\;c\\in\\text{IR}$' },
    { id: 'q13', onderwerp: 'Goniometrische substitutie', pt: 4, opgave: 'Bereken voor $x>4$: $I=\\displaystyle\\int\\dfrac{\\sqrt{x^2-16}}{x}\\,\\mathrm{d}x$',
      velden: [
        { type: 'kies', label: 'Welke substitutie is geschikt?', opties: ['x = 4 sin t', 'x = 4 tan t', 'x = 4 / cos t', 'x = 16 / cos t'], ok: 'x = 4 / cos t' },
        { type: 'expr', label: '$I=$', ok: 'sqrt(x^2-16)-4bgcos(4/x)', plusC: true, dom: [4.3, 9], check: { primVan: 'sqrt(x^2-16)/x' }, toon: '$\\sqrt{x^2-16}-4\\,\\text{Bgcos}\\,\\dfrac{4}{x}+c$', pt: 3 }
      ],
      tip: '$\\tan^2t=\\dfrac{1}{\\cos^2t}-1$',
      uitwerking: 'Stel $x=\\dfrac{4}{\\cos t}$, $t\\in\\left[0,\\,\\dfrac{\\pi}{2}\\right[$; $\\mathrm{d}x=\\dfrac{4\\sin t}{\\cos^2t}\\,\\mathrm{d}t$ en $\\sqrt{x^2-16}=4\\tan t$\n$I=\\displaystyle\\int\\dfrac{4\\tan t\\cdot\\cos t}{4}\\cdot\\dfrac{4\\sin t}{\\cos^2t}\\,\\mathrm{d}t=4\\int\\tan^2t\\,\\mathrm{d}t=4\\int\\left(\\dfrac{1}{\\cos^2t}-1\\right)\\,\\mathrm{d}t=4\\tan t-4t+c$\n$\\cos t=\\dfrac{4}{x}$ (rechthoekige driehoek): $\\tan t=\\dfrac{\\sqrt{x^2-16}}{4}$, $t=\\text{Bgcos}\\,\\dfrac{4}{x}$\n$I=\\sqrt{x^2-16}-4\\,\\text{Bgcos}\\,\\dfrac{4}{x}+c,\\;c\\in\\text{IR}$' }
  ]
});
