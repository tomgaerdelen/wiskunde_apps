REM_REGISTREER({
  klas: '6doTW', id: 'SO1', titel: 'SO 1 Afgeleiden van exp en log',
  leerstof: 'Inverse functie en de afgeleide van $f^{-1}$, afgeleiden van $\\log_a f$ en van een functie tot een functiemacht, en een raaklijn.',
  vragen: [
    { id: 'q1', onderwerp: 'Inverse functie', pt: 1, opgave: 'Bepaal het voorschrift van de inverse functie van $f(x)=e^{2x}-1$.',
      velden: [
        { type: 'expr', label: '$f^{-1}(x)=$', ok: 'ln(x+1)/2', dom: [0, 4] }
      ],
      tip: 'Schrijf $y=e^{2x}-1$, los op naar $x$ en wissel dan $x$ en $y$.',
      uitwerking: '$y=e^{2x}-1 \\iff e^{2x}=y+1 \\iff 2x=\\ln(y+1) \\iff x=\\frac{1}{2}\\ln(y+1)$\n$f^{-1}(x)=\\frac{1}{2}\\ln(x+1)$' },
    { id: 'q11', onderwerp: 'Afgeleide van de inverse', pt: 2, opgave: 'Gegeven: $f(x)=x^3+4x$. Dan is $f(1)=5$. Bereken $(f^{-1})\'(5)$ met de formule.',
      velden: [
        { type: 'getal', label: '$(f^{-1})\'(5)=$', ok: '1/7' }
      ],
      uitwerking: '$(f^{-1})\'(5)=\\dfrac{1}{f\'(f^{-1}(5))}=\\dfrac{1}{f\'(1)}$\n$f\'(x)=3x^2+4$, dus $f\'(1)=7$ en $(f^{-1})\'(5)=\\dfrac{1}{7}$' },
    { id: 'q4', onderwerp: 'Logaritme van een wortel', pt: 2, opgave: 'Bereken: $D\\log_5\\sqrt{x^2+1}$',
      velden: [
        { type: 'expr', label: '$f\'(x)=$', ok: 'x/((x^2+1)ln(5))', check: { afgVan: 'log_5(sqrt(x^2+1))' } }
      ],
      tip: 'Handig: $\\log_5\\sqrt{x^2+1}=\\frac{1}{2}\\log_5(x^2+1)$.',
      uitwerking: '$\\frac{1}{2}\\cdot\\dfrac{2x}{(x^2+1)\\ln 5}=\\dfrac{x}{(x^2+1)\\ln 5}$' },
    { id: 'q6', onderwerp: 'Functie tot een functiemacht', pt: 3, opgave: 'Bereken: $D\\,(x^2+1)^x$',
      velden: [
        { type: 'expr', label: '$f\'(x)=$', ok: '(x^2+1)^x*(ln(x^2+1)+2x^2/(x^2+1))', dom: [-2, 2], check: { afgVan: '(x^2+1)^x' } }
      ],
      tip: '$u^v=e^{v\\ln u}$',
      uitwerking: '$(x^2+1)^x=e^{x\\ln(x^2+1)}$\n$D=(x^2+1)^x\\left(\\ln(x^2+1)+x\\cdot\\dfrac{2x}{x^2+1}\\right)$' },
    { id: 'q12', onderwerp: 'Raaklijn', pt: 3, opgave: 'Stel de vergelijking op van de raaklijn aan de grafiek van $f(x)=\\dfrac{1+\\ln x}{x^2}$ in $x=1$.',
      velden: [
        { type: 'expr', label: '$t: y=$', ok: '-x+2', hulp: 'Typ een uitdrukking in x, bv. 5x - 8.' }
      ],
      uitwerking: '$f(1)=1$\n$f\'(x)=\\dfrac{\\frac{1}{x}\\cdot x^2-(1+\\ln x)\\cdot 2x}{x^4}=\\dfrac{x-2x-2x\\ln x}{x^4}=\\dfrac{-1-2\\ln x}{x^3}$, dus $f\'(1)=-1$\n$y-1=-1(x-1)\\iff y=-x+2$' }
  ]
});
