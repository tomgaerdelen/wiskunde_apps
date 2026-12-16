REM_REGISTREER({
  klas: '6doTW', id: 'SO13', titel: 'SO 5 Rationale en irrationale functies integreren',
  leerstof: 'Euclidische deling en partieelbreuken, noemer zonder nulwaarden, wortelsubstitutie en goniometrische substitutie (GeoGebra enkel als controle).', sem: 2, minuten: 30,
  vragen: [
    { id: 'q1', onderwerp: 'Deling en partieelbreuken', pt: 3,
      opgave: 'Bereken: $\\displaystyle\\int\\dfrac{x^3-4x+6}{x^2-4}\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: 'Primitieve:', ok: 'x^2/2+3/2*ln(abs(x-2))-3/2*ln(abs(x+2))', plusC: true, dom: [-5, 6], check: { primVan: '(x^3-4x+6)/(x^2-4)' }, hulp: 'Typ absolute waarden met abs( ).' }
      ],
      tip: 'De graad van de teller is groter dan die van de noemer: eerst delen. Ontbind daarna de noemer en zoek de partieelbreuken.',
      uitwerking: '$x^3-4x+6=x\\,(x^2-4)+6$, dus $\\dfrac{x^3-4x+6}{x^2-4}=x+\\dfrac{6}{(x-2)(x+2)}$\n$\\dfrac{6}{(x-2)(x+2)}=\\dfrac{A}{x-2}+\\dfrac{B}{x+2}$ met $A=\\dfrac32$, $B=-\\dfrac32$\n$\\displaystyle=\\dfrac{x^2}{2}+\\dfrac32\\ln|x-2|-\\dfrac32\\ln|x+2|+c,\\ c\\in\\text{IR}$' },
    { id: 'q2', onderwerp: 'Noemer zonder nulwaarden', pt: 3,
      opgave: 'Bereken: $\\displaystyle\\int\\dfrac{2x+9}{x^2+8x+25}\\,\\mathrm{d}x$',
      velden: [
        { type: 'expr', label: 'Primitieve:', ok: 'ln(x^2+8x+25)+bgtan((x+4)/3)/3', plusC: true, dom: [-6, 2], check: { primVan: '(2x+9)/(x^2+8x+25)' } }
      ],
      tip: 'De discriminant is negatief. Schrijf de afgeleide van de noemer in de teller en splits; de rest los je op met een kwadraatafsplitsing.',
      uitwerking: '$D=64-100<0$\n$\\dfrac{2x+9}{x^2+8x+25}=\\dfrac{2x+8}{x^2+8x+25}+\\dfrac{1}{(x+4)^2+9}$\n$\\displaystyle=\\ln(x^2+8x+25)+\\dfrac13\\,\\text{Bgtan}\\dfrac{x+4}{3}+c,\\ c\\in\\text{IR}$' },
    { id: 'q3', onderwerp: 'Wortelsubstitutie', pt: 3,
      opgave: 'Bereken (voor $x>0$): $\\displaystyle\\int\\dfrac{\\mathrm{d}x}{\\sqrt[3]{x}+2}$',
      velden: [
        { type: 'expr', label: 'Primitieve:', ok: '3/2*root(3,x)^2-6root(3,x)+12ln(abs(root(3,x)+2))', plusC: true, dom: [0.5, 20], check: { primVan: '1/(root(3,x)+2)' }, hulp: 'De derdemachtswortel typ je met de knop ⁿ√ (index 3).' }
      ],
      tip: 'Stel $x=t^3$. Dan is $\\mathrm{d}x=3t^2\\,\\mathrm{d}t$. Deel daarna $3t^2$ door $t+2$.',
      uitwerking: 'Stel $t=\\sqrt[3]{x}$, $x=t^3$, $\\mathrm{d}x=3t^2\\,\\mathrm{d}t$.\n$\\dfrac{3t^2}{t+2}=3t-6+\\dfrac{12}{t+2}$\n$\\displaystyle\\int=\\dfrac32t^2-6t+12\\ln|t+2|+c$\n$=\\dfrac32\\sqrt[3]{x^2}-6\\sqrt[3]{x}+12\\ln\\left|\\sqrt[3]{x}+2\\right|+c,\\ c\\in\\text{IR}$' },
    { id: 'q4', onderwerp: 'Goniometrische substitutie', pt: 3,
      opgave: 'Bereken (voor $x>0$) met de substitutie $x=4\\tan t$: $\\displaystyle\\int\\dfrac{\\mathrm{d}x}{x^2\\sqrt{x^2+16}}$',
      velden: [
        { type: 'expr', label: 'Primitieve (terug in $x$):', ok: '-sqrt(x^2+16)/(16x)', plusC: true, dom: [0.5, 8], check: { primVan: '1/(x^2*sqrt(x^2+16))' } }
      ],
      tip: 'Na de substitutie krijg je een breuk met enkel $\\sin t$ en $\\cos t$. Keer terug naar $x$ met een rechthoekige driehoek met overstaande zijde $x$ en aanliggende zijde 4.',
      uitwerking: '$x=4\\tan t$ met $t\\in\\left]-\\dfrac\\pi2,\\,\\dfrac\\pi2\\right[$\n$\\mathrm{d}x=\\dfrac{4}{\\cos^2t}\\,\\mathrm{d}t$, $\\sqrt{x^2+16}=\\dfrac{4}{\\cos t}$\n$\\displaystyle I=\\dfrac1{16}\\int\\dfrac{\\cos t}{\\sin^2t}\\,\\mathrm{d}t=-\\dfrac{1}{16\\sin t}+c$\nUit de driehoek: $\\sin t=\\dfrac{x}{\\sqrt{x^2+16}}$\n$I=-\\dfrac{\\sqrt{x^2+16}}{16x}+c,\\ c\\in\\text{IR}$' }
  ]
});
