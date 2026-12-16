REM_REGISTREER({
  klas: '5doSW', id: 'SO14', titel: 'SO 9 Rekenen met complexe getallen',
  leerstof: 'Som, product, toegevoegde, kwadraat, quotiënt en tweedegraadsvergelijkingen in C (zonder ICT).', sem: 2, minuten: 20,
  vragen: [
    { id: 'q1', onderwerp: 'Bewerkingen', pt: 4, opgave: 'Gegeven: $z_1=4-i$, $z_2=-2+3i$ en $z_3=1+2i$. Bereken in de vorm $a+bi$.',
      velden: [
        { type: 'expr', label: '$z_1-z_2+z_3=$', ok: '7-2i', var: 'i', dom: [-3, 3], hulp: 'Typ je antwoord in de vorm a + bi, bv. 7 - 9i.', symbolen: ['i', '/', '√( )'] },
        { type: 'expr', label: '$z_1\\cdot z_2=$', ok: '-5+14i', var: 'i', dom: [-3, 3], hulp: 'Typ je antwoord in de vorm a + bi.', symbolen: ['i', '/', '√( )'] },
        { type: 'expr', label: '$\\overline{z_2}=$', ok: '-2-3i', var: 'i', dom: [-3, 3], hulp: 'Typ je antwoord in de vorm a + bi.', symbolen: ['i', '/', '√( )'] },
        { type: 'expr', label: '$z_3^2=$', ok: '-3+4i', var: 'i', dom: [-3, 3], hulp: 'Typ je antwoord in de vorm a + bi.', symbolen: ['i', '/', '√( )'] }
      ],
      tip: 'Zet haakjes rond elk getal dat je invult en vervang $i^2$ door $-1$.',
      uitwerking: '$z_1-z_2+z_3=(4-i)-(-2+3i)+(1+2i)=7-2i$\n$z_1\\cdot z_2=(4-i)(-2+3i)=-8+12i+2i-3i^2=-5+14i$\n$\\overline{z_2}=-2-3i$\n$z_3^2=(1+2i)^2=1+4i+4i^2=-3+4i$' },
    { id: 'q2', onderwerp: 'Quotiënten', pt: 3, opgave: 'Schrijf in de vorm $a+bi$.',
      velden: [
        { type: 'expr', label: '$\\dfrac{7-i}{3+i}=$', ok: '2-i', var: 'i', dom: [-3, 3], hulp: 'Typ je antwoord in de vorm a + bi.', symbolen: ['i', '/', '√( )'] },
        { type: 'expr', label: '$\\dfrac{4+2i}{2i}=$', ok: '1-2i', var: 'i', dom: [-3, 3], hulp: 'Typ je antwoord in de vorm a + bi.', symbolen: ['i', '/', '√( )'] }
      ],
      tip: 'Vermenigvuldig teller en noemer met de toegevoegde van de noemer.',
      uitwerking: '$\\dfrac{7-i}{3+i}\\cdot\\dfrac{3-i}{3-i}=\\dfrac{21-7i-3i+i^2}{9-i^2}=\\dfrac{20-10i}{10}=2-i$\n$\\dfrac{4+2i}{2i}\\cdot\\dfrac{-2i}{-2i}=\\dfrac{-8i-4i^2}{-4i^2}=\\dfrac{4-8i}{4}=1-2i$' },
    { id: 'q3', onderwerp: 'Vergelijkingen in C', pt: 3, opgave: 'Los op in C.',
      velden: [
        { type: 'expr', label: '$2z^2+72=0$. De oplossing met positief imaginair deel: $z_1=$', ok: '6i', var: 'i', dom: [-3, 3], hulp: 'Typ bv. 9i.', symbolen: ['i'] },
        { type: 'expr', label: '$z^2-8z+25=0$. De oplossing met positief imaginair deel: $z_1=$', ok: '4+3i', var: 'i', dom: [-3, 3], hulp: 'Typ je antwoord in de vorm a + bi.', symbolen: ['i', '/'] },
        { type: 'expr', label: 'De andere oplossing van $z^2-8z+25=0$: $z_2=$', ok: '4-3i', var: 'i', dom: [-3, 3], hulp: 'Typ je antwoord in de vorm a + bi.', symbolen: ['i', '/'] }
      ],
      tip: 'Bij $D<0$: schrijf $D$ met $i^2=-1$.',
      uitwerking: '$2z^2+72=0\\iff z^2=-36=36i^2$, dus $z_1=6i$ en $z_2=-6i$\n$D=(-8)^2-4\\cdot 1\\cdot 25=-36=36i^2$\n$z=\\dfrac{8\\pm 6i}{2}$, dus $z_1=4+3i$ en $z_2=4-3i$' }
  ]
});
