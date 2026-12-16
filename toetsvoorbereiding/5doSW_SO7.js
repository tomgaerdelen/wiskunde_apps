REM_REGISTREER({
  klas: '5doSW', id: 'SO7', titel: 'SO 2 Rekenregels logaritmen en exponentiële vergelijkingen',
  leerstof: 'Rekenregels, uitwerken en samenvoegen, toon aan, een logaritmische functie uit een grafiek en exponentiële vergelijkingen (zonder GeoGebra).', sem: 2, minuten: 30,
  vragen: [
    { id: 'q1', onderwerp: 'Rekenregels', pt: 3, opgave: 'Bereken. Gebruik telkens minstens 1 rekenregel.',
      velden: [
        { type: 'getal', label: '$\\log_2\\left(16^5\\right)=$', ok: '20', check: { waarde: 'log_2(16^5)' } },
        { type: 'getal', label: '$\\log 8+\\log 125=$', ok: '3', check: { waarde: 'log(8)+log(125)' } },
        { type: 'getal', label: '$\\log_4 25\\cdot\\log_5 8=$', ok: '3', check: { waarde: 'log_4(25)*log_5(8)' } }
      ],
      tip: 'Exponent vooraan, een som van logaritmen is de logaritme van het product, en bij verschillende grondtallen de grondtalwissel: schrijf elk als breuk van Briggse logaritmen.',
      uitwerking: '• $\\log_2 16^5=5\\cdot\\log_2 16=5\\cdot 4=20$\n• $\\log 8+\\log 125=\\log(8\\cdot 125)=\\log 1000=3$\n• $\\log_4 25\\cdot\\log_5 8=\\dfrac{\\log 25}{\\log 4}\\cdot\\dfrac{\\log 8}{\\log 5}=\\dfrac{\\log 25}{\\log 5}\\cdot\\dfrac{\\log 8}{\\log 4}=\\log_5 25\\cdot\\log_4 8=2\\cdot\\dfrac{3}{2}=3$' },
    { id: 'q2', onderwerp: 'Uitwerken', pt: 2, opgave: 'Werk zo ver mogelijk uit in functie van $\\log x$, $\\log y$ en $\\log z$: $\\log\\dfrac{1000\\,y^2}{x\\cdot\\sqrt[3]{z}}$. Vul de getallen in.',
      velden: [ { type: 'matrix', label: '', kol: 4, ok: ['3', '-1', '2', '-1/3'], kop: ['\\text{los getal}', '\\cdot\\log x', '\\cdot\\log y', '\\cdot\\log z'], hulp: 'Vul in elk vakje het getal in (met teken). Een breuk typ je met /.' } ],
      tip: 'Een quotiënt wordt een verschil (haakjes rond de noemer), een product wordt een som, een wortel wordt een breuk als exponent.',
      uitwerking: '$\\log\\dfrac{1000y^2}{x\\sqrt[3]{z}}=\\log\\left(1000y^2\\right)-\\log\\left(x\\cdot z^{\\frac{1}{3}}\\right)$\n$=\\log 1000+2\\log y-\\left(\\log x+\\dfrac{1}{3}\\log z\\right)$\n$=3-\\log x+2\\log y-\\dfrac{1}{3}\\log z$' },
    { id: 'q3', onderwerp: 'Als één logaritme', pt: 2, opgave: 'Schrijf met behulp van 1 logaritme (zo kort mogelijk).',
      velden: [ { type: 'expr', label: '$2-3\\log x+\\dfrac{1}{2}\\log y=\\log(\\ldots)$. Wat staat er tussen de haakjes?', ok: '100*sqrt(y)/x^3', vars: ['x', 'y'], dom: [1, 4], hulp: 'Typ een uitdrukking in x en y. Wortel met de knop √( ).', symbolen: ['√( )', '^', '/', '( )'] } ],
      tip: 'Schrijf eerst elke term als logaritme van één macht: $2=\\log 100$ en een coëfficiënt wordt een exponent.',
      uitwerking: '$2-3\\log x+\\dfrac{1}{2}\\log y=\\log 100-\\log x^3+\\log\\sqrt{y}$\n$=\\log\\dfrac{100\\sqrt{y}}{x^3}$' },
    { id: 'q4', onderwerp: 'Toon aan', pt: 2, opgave: 'Toon aan: $\\log_a\\left(a^2 b\\right)-\\log_a\\dfrac{b}{a}=3$. Werk het eerst zelf uit op papier en kies dan de juiste uitwerking.',
      velden: [ { type: 'mc', ok: 2, label: 'Welke uitwerking van het linkerlid is juist?', opties: ['$\\log_a\\left(a^2b-\\dfrac{b}{a}\\right)=3$', '$2+\\log_a b-\\log_a b-1=1$', '$2+\\log_a b-\\left(\\log_a b-1\\right)=3$', '$\\dfrac{\\log_a\\left(a^2b\\right)}{\\log_a\\dfrac{b}{a}}=3$'], waarom: ['Een verschil van logaritmen is niet de logaritme van een verschil.', 'Zet haakjes rond het tweede stuk: het minteken geldt voor beide termen.', '', 'Een verschil van logaritmen is geen quotiënt van logaritmen.'] } ],
      tip: 'Splits beide logaritmen met de rekenregels. Denk aan de haakjes na het minteken en aan $\\log_a a=1$.',
      uitwerking: '$\\text{L.L.}=\\log_a a^2+\\log_a b-\\left(\\log_a b-\\log_a a\\right)$\n$=2+\\log_a b-\\log_a b+1$\n$=3=\\text{R.L.}$' },
    { id: 'q5', onderwerp: 'Voorschrift uit een grafiek', pt: 3, opgave: 'De grafiek hoort bij $f(x)=\\log_a(x-b)+c$. De stippellijn is de verticale asymptoot. Gebruik de punten $A(3\\,,\\,-1)$ en $B(11\\,,\\,1)$.',
      fig: { x: [-1, 13], y: [-4, 3], sx: 2, krommen: [{ f: 'ln(x-2)/ln(3)-1' }], stippel: [{ x: 2 }], punten: [{ x: 3, y: -1, t: 'A' }, { x: 11, y: 1, t: 'B' }] },
      velden: [
        { type: 'getal', label: '$b=$', ok: '2' },
        { type: 'getal', label: '$c=$', ok: '-1' },
        { type: 'getal', label: '$a=$', ok: '3' }
      ],
      tip: 'De asymptoot geeft $b$. Gebruik daarna eerst het punt waarvoor het argument 1 wordt.',
      uitwerking: 'V.A. $x=2$, dus $b=2$: $f(x)=\\log_a(x-2)+c$\n★ $A(3\\,,\\,-1)$: $\\log_a 1+c=-1\\iff c=-1$, dus $f(x)=\\log_a(x-2)-1$\n★ $B(11\\,,\\,1)$: $\\log_a 9-1=1\\iff\\log_a 9=2\\iff a=3$\nOpl: $f(x)=\\log_3(x-2)-1$' },
    { id: 'q6', onderwerp: 'Exponentiële vergelijkingen', pt: 4, opgave: 'Los op. Gebruik alleen een logaritme als het echt nodig is (en laat het antwoord dan exact staan).',
      velden: [
        { type: 'getal', label: '$25^{x-1}=125^{x+2}\\iff x=$', ok: '-8' },
        { type: 'getal', label: '$\\left(\\dfrac{1}{3}\\right)^{x}=9^{x-3}\\iff x=$', ok: '2' },
        { type: 'getal', label: '$6^{x+1}=2\\iff x=$', ok: 'log_6(2)-1', check: { waarde: 'ln(2)/ln(6)-1' }, hulp: 'Exact: een logaritme met grondtal 7 typ je als log_7( ).', symbolen: ['log_', '/', '( )'] }
      ],
      tip: 'Kan je beide leden als macht van hetzelfde grondtal schrijven? Dan zijn de exponenten gelijk. Zo niet, gebruik de definitie van de logaritme.',
      uitwerking: '• $5^{2x-2}=5^{3x+6}\\iff 2x-2=3x+6\\iff x=-8$\n• $3^{-x}=3^{2x-6}\\iff -x=2x-6\\iff x=2$\n• $6^{x+1}=2\\iff x+1=\\log_6 2\\iff x=\\log_6 2-1$' }
  ]
});
