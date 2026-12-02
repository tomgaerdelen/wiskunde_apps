REM_REGISTREER({
  klas: '6doSW', id: 'SO3', titel: 'SO 3 Kettingregel',
  leerstof: '9.3 en 9.4.1: kettingregel ($D f^n=n\\cdot f^{n-1}\\cdot Df$), machten van breuken, wortels als machten, snelheid en versnelling.',
  scheiding: ';',   // decimalen in deze remediëring: overal ; (Tom, 2/12/2026)
  vragen: [
    { id: 'q1', onderwerp: 'Kettingregel met een macht', pt: 1, opgave: 'Bereken: $D(3x^2-5)^4$',
      velden: [
        { type: 'expr', label: '$f\'(x)=$', ok: '24x(3x^2-5)^3', check: { afgVan: '(3x^2-5)^4' } }
      ],
      tip: 'Vergeet de afgeleide van wat binnen de haakjes staat niet.',
      uitwerking: '$4(3x^2-5)^3\\cdot D(3x^2-5)=4(3x^2-5)^3\\cdot 6x=24x(3x^2-5)^3$',
      les: 'Zonder $\\cdot 6x$ is de kettingregel niet toegepast.' },
    { id: 'q3', onderwerp: 'Wortel', pt: 2, opgave: 'Bereken: $D\\sqrt{4x^2+1}$',
      velden: [
        { type: 'expr', label: '$f\'(x)=$', ok: '4x/sqrt(4x^2+1)', check: { afgVan: 'sqrt(4x^2+1)' } }
      ],
      tip: '$\\sqrt{f}=f^{\\frac{1}{2}}$, dus $D\\sqrt{f}=\\dfrac{Df}{2\\sqrt{f}}$.',
      uitwerking: '$\\dfrac{1}{2\\sqrt{4x^2+1}}\\cdot 8x=\\dfrac{4x}{\\sqrt{4x^2+1}}$' },
    { id: 'q6', onderwerp: 'Product en kettingregel', pt: 2, opgave: 'Bereken en zet zoveel mogelijk voorop: $D\\big[x\\cdot(2x-1)^3\\big]$',
      velden: [
        { type: 'expr', label: '$f\'(x)=$', ok: '(2x-1)^2(8x-1)', check: { afgVan: 'x(2x-1)^3' } }
      ],
      uitwerking: '$(2x-1)^3\\cdot 1+x\\cdot 3(2x-1)^2\\cdot 2$\n$=(2x-1)^2\\big[(2x-1)+6x\\big]=(2x-1)^2(8x-1)$' },
    { id: 'q2', onderwerp: 'Macht van een breuk', pt: 3, opgave: 'Bereken: $D\\left(\\dfrac{x+1}{x-1}\\right)^3$',
      velden: [
        { type: 'expr', label: '$f\'(x)=$', ok: '-6(x+1)^2/(x-1)^4', dom: [1.5, 5], check: { afgVan: '((x+1)/(x-1))^3' } }
      ],
      uitwerking: '$3\\left(\\dfrac{x+1}{x-1}\\right)^2\\cdot\\dfrac{(x-1)-(x+1)}{(x-1)^2}=3\\cdot\\dfrac{(x+1)^2}{(x-1)^2}\\cdot\\dfrac{-2}{(x-1)^2}=\\dfrac{-6(x+1)^2}{(x-1)^4}$' },
    { id: 'q8', onderwerp: 'Snelheid en versnelling', pt: 3, opgave: 'Een bal wordt omhoog geschoten. De hoogte (in m) na $t$ seconden is $h(t)=-5t^2+30t+2$.',
      velden: [
        { type: 'getal', label: 'Snelheid op $t=2$ (m/s):', ok: '10' },
        { type: 'getal', label: 'Diezelfde snelheid in km/h:', ok: '36' },
        { type: 'getal', label: 'Versnelling (m/s²):', ok: '-10' }
      ],
      tip: 'Snelheid $v(t)=h\'(t)$, versnelling $a(t)=v\'(t)=h\'\'(t)$. Van m/s naar km/h: maal 3,6.',
      uitwerking: '$v(t)=h\'(t)=-10t+30$, $v(2)=10$ m/s $=10\\cdot 3{,}6=36$ km/h\n$a(t)=v\'(t)=-10$ m/s²' }
  ]
});
