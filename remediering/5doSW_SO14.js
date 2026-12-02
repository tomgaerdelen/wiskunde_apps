REM_REGISTREER({
  klas: '5doSW', id: 'SO14', titel: 'SO 14 Rekenen met complexe getallen',
  leerstof: 'Som, verschil, product, toegevoegde, macht en quotiënt van complexe getallen en tweedegraadsvergelijkingen in C (zonder ICT).', sem: 2,
  vragen: [
    { id: 'q1', onderwerp: 'Som en product', pt: 2, opgave: 'Gegeven: $z_1=2+i$, $z_2=1-3i$ en $z_3=-4+2i$. Bereken in de vorm $a+bi$.',
      velden: [
        { type: 'expr', label: '$z_1-z_2+z_3=$', ok: '-3+6i', var: 'i', dom: [-3, 3], hulp: 'Typ je antwoord in de vorm a + bi, bv. 7 - 9i.', symbolen: ['i', '/', '√( )'] },
        { type: 'expr', label: '$z_1\\cdot z_2=$', ok: '5-5i', var: 'i', dom: [-3, 3], hulp: 'Typ je antwoord in de vorm a + bi, bv. 7 - 9i.', symbolen: ['i', '/', '√( )'] }
      ],
      tip: 'Vervang $i^2$ door $-1$. Dus $-3i^2=+3$.',
      uitwerking: '$z_1-z_2+z_3=2+i-(1-3i)+(-4+2i)=-3+6i$\n$z_1\\cdot z_2=(2+i)(1-3i)=2-6i+i-3i^2=5-5i$' },
    { id: 'q2', onderwerp: 'Toegevoegde en kwadraat', pt: 2, opgave: 'Gegeven: $z_1=2+i$, $z_2=1-3i$ en $z_3=-4+2i$. Bereken in de vorm $a+bi$.',
      velden: [
        { type: 'expr', label: '$\\overline{z_3}=$', ok: '-4-2i', var: 'i', dom: [-3, 3], hulp: 'Typ je antwoord in de vorm a + bi, bv. 7 - 9i.', symbolen: ['i', '/', '√( )'] },
        { type: 'expr', label: '$z_2^2=$', ok: '-8-6i', var: 'i', dom: [-3, 3], hulp: 'Typ je antwoord in de vorm a + bi, bv. 7 - 9i.', symbolen: ['i', '/', '√( )'] }
      ],
      tip: '$(A-B)^2=A^2-2AB+B^2$',
      uitwerking: '$\\overline{z_3}=-4-2i$ (enkel het teken van het imaginaire deel verandert)\n$z_2^2=(1-3i)^2=1-6i+9i^2=-8-6i$' },
    { id: 'q3', onderwerp: 'Combinatie', pt: 2, opgave: 'Gegeven: $z_1=2+i$, $z_2=1-3i$ en $z_3=-4+2i$. Bereken in de vorm $a+bi$.',
      velden: [
        { type: 'expr', label: '$z_1^2-2z_2+i\\cdot z_3=$', ok: '-1+6i', var: 'i', dom: [-3, 3], hulp: 'Typ je antwoord in de vorm a + bi, bv. 7 - 9i.', symbolen: ['i', '/', '√( )'] }
      ],
      uitwerking: '$z_1^2=(2+i)^2=4+4i+i^2=3+4i$\n$z_1^2-2z_2+i\\cdot z_3=3+4i-2(1-3i)+i(-4+2i)$\n$=3+4i-2+6i-4i+2i^2=-1+6i$',
      les: 'Zet haakjes rond het getal dat je invult en werk ze pas daarna weg.' },
    { id: 'q6', onderwerp: 'Quotiënt', pt: 2, opgave: 'Schrijf in de vorm $a+bi$.',
      velden: [
        { type: 'expr', label: '$\\dfrac{3+i}{1-i}=$', ok: '1+2i', var: 'i', dom: [-3, 3], hulp: 'Typ je antwoord in de vorm a + bi, bv. 7 - 9i.', symbolen: ['i', '/', '√( )'] }
      ],
      tip: 'Vermenigvuldig teller en noemer met de toegevoegde van de noemer.',
      uitwerking: '$\\dfrac{3+i}{1-i}\\cdot\\dfrac{1+i}{1+i}=\\dfrac{3+3i+i+i^2}{1-i^2}=\\dfrac{2+4i}{2}=1+2i$' },
    { id: 'q9', onderwerp: 'Vergelijking in C (1)', pt: 1, opgave: 'Los op in C: $2z^2+32=0$.',
      velden: [
        { type: 'expr', label: 'De oplossing met positief imaginair deel: $z_1=$', ok: '4i', var: 'i', dom: [-3, 3], hulp: 'Typ je antwoord in de vorm a + bi, bv. 7 - 9i.', symbolen: ['i', '/', '√( )'] },
        { type: 'expr', label: 'De andere oplossing: $z_2=$', ok: '-4i', var: 'i', dom: [-3, 3], hulp: 'Typ je antwoord in de vorm a + bi, bv. 7 - 9i.', symbolen: ['i', '/', '√( )'] }
      ],
      uitwerking: '$2z^2+32=0\\iff z^2=-16=16i^2$\n$z_1=4i$ en $z_2=-4i$' },
    { id: 'q11', onderwerp: 'Vergelijking in C (2)', pt: 2, opgave: 'Los op in C: $z^2+10z+34=0$.',
      velden: [
        { type: 'expr', label: 'De oplossing met positief imaginair deel: $z_1=$', ok: '-5+3i', var: 'i', dom: [-3, 3], hulp: 'Typ je antwoord in de vorm a + bi, bv. 7 - 9i.', symbolen: ['i', '/', '√( )'] },
        { type: 'expr', label: 'De andere oplossing: $z_2=$', ok: '-5-3i', var: 'i', dom: [-3, 3], hulp: 'Typ je antwoord in de vorm a + bi, bv. 7 - 9i.', symbolen: ['i', '/', '√( )'] }
      ],
      tip: '$D<0$: schrijf $D$ met $i^2=-1$.',
      uitwerking: '$D=10^2-4\\cdot 1\\cdot 34=100-136=-36=36i^2$\n$z=\\dfrac{-10\\pm 6i}{2}=-5\\pm 3i$\n$z_1=-5+3i$ en $z_2=-5-3i$' }
  ]
});
