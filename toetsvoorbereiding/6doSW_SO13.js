REM_REGISTREER({
  klas: '6doSW', id: 'SO13', titel: 'SO 7 Kansrekenen',
  leerstof: 'Uitkomstenverzameling en Laplace, kansboom zonder teruglegging, "minstens één" en hoe vaak je iets moet herhalen (met logaritmen), kruistabel met voorwaardelijke kansen en onafhankelijkheid, en de regel van Bayes met een kansboom.', sem: 2, minuten: 30,
  vragen: [
    { id: 'q1', onderwerp: 'Uitkomstenverzameling en Laplace', pt: 2,
      opgave: 'Twee personen stappen samen in een lift. Elk van hen stapt willekeurig uit op verdieping 1, 2 of 3. Noteer een uitkomst als een koppel, bv. $(1,\\,3)$: de eerste persoon stapt uit op verdieping 1, de tweede op verdieping 3.',
      velden: [
        { type: 'getal', label: 'Hoeveel uitkomsten heeft de uitkomstenverzameling $U$?', ok: '9', hulp: 'Typ een getal.' },
        { type: 'getal', label: 'Kans dat ze op dezelfde verdieping uitstappen, in %:', ok: '33.33', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.', check: { waarde: '100*3/9' } }
      ],
      tip: 'Schrijf alle koppels op: voor de eerste persoon zijn er 3 verdiepingen, voor de tweede ook. Alle uitkomsten zijn even waarschijnlijk: gebruik $P(A)=\\dfrac{\\#A}{\\#U}$.',
      uitwerking: '$U=\\{(1,1),(1,2),(1,3),(2,1),(2,2),(2,3),(3,1),(3,2),(3,3)\\}$, dus $\\#U=9$\n$A$: dezelfde verdieping $=\\{(1,1),(2,2),(3,3)\\}$, dus $\\#A=3$\n$P(A)=\\dfrac{\\#A}{\\#U}=\\dfrac{3}{9}=\\dfrac{1}{3}=33{,}33\\ \\%$' },
    { id: 'q2', onderwerp: 'Kansboom zonder teruglegging', pt: 3,
      opgave: 'In een koelbox liggen 7 flesjes plat water en 3 flesjes bruiswater, die er van buiten hetzelfde uitzien. Je neemt er na elkaar 3 uit, zonder teruglegging. Geef de kansen in %, op 2 decimalen.',
      velden: [
        { type: 'getal', label: 'P(alle drie dezelfde soort):', ok: '30.00', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.', check: { waarde: '100*(7/10*6/9*5/8+3/10*2/9*1/8)' } },
        { type: 'getal', label: 'P(pas het derde flesje is bruiswater):', ok: '17.50', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.', check: { waarde: '100*7/10*6/9*3/8' } }
      ],
      tip: 'Teken een kansboom met drie trekkingen; na elke trekking is er één flesje minder. "Pas het derde is bruiswater" is één pad: plat, plat, bruis.',
      uitwerking: 'P = plat water, B = bruiswater; na elke trekking daalt het totaal: 10, 9, 8.\n$P(PPP)+P(BBB)=\\dfrac{7}{10}\\cdot\\dfrac{6}{9}\\cdot\\dfrac{5}{8}+\\dfrac{3}{10}\\cdot\\dfrac{2}{9}\\cdot\\dfrac{1}{8}$\n$=\\dfrac{210}{720}+\\dfrac{6}{720}=\\dfrac{216}{720}=30{,}00\\ \\%$\n$P(PPB)=\\dfrac{7}{10}\\cdot\\dfrac{6}{9}\\cdot\\dfrac{3}{8}=\\dfrac{126}{720}=17{,}50\\ \\%$',
      les: 'Langs een pad vermenigvuldig je, verschillende paden tel je op.' },
    { id: 'q3', onderwerp: 'Minstens één en hoe vaak', pt: 3, gg: 'rekenwerk',
      opgave: 'Bij een kraslot win je met een kans van 10 %. De loten zijn onafhankelijk van elkaar.',
      velden: [
        { type: 'getal', label: 'Kans op minstens 1 winnend lot als je 5 loten koopt, in %:', ok: '40.95', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.', check: { waarde: '100*(1-0.9^5)' } },
        { type: 'getal', label: 'Hoeveel loten moet je minstens kopen om meer dan 90 % kans te hebben op minstens 1 winnend lot?', ok: '22', hulp: 'Typ een geheel getal.' }
      ],
      tip: 'P(minstens 1 winnend) $=1-P(\\text{geen enkel winnend})=1-0{,}9^n$. Los $1-0{,}9^n>0{,}90$ op met logaritmen. Let op: $\\log 0{,}9$ is negatief.',
      uitwerking: '$P(\\text{minstens 1 bij 5 loten})=1-0{,}9^5=0{,}4095=40{,}95\\ \\%$\n$1-0{,}9^n>0{,}90$\n$\\iff 0{,}9^n<0{,}10$\n$\\iff n\\cdot\\log 0{,}9<\\log 0{,}10$\n$\\iff n>\\dfrac{\\log 0{,}10}{\\log 0{,}9}$ (teken omdraaien: $\\log 0{,}9<0$)\n$\\iff n>21{,}85$\nJe moet minstens 22 loten kopen.',
      les: 'Delen door een negatief getal ($\\log 0{,}9$) draait het ongelijkheidsteken om.' },
    { id: 'q4', onderwerp: 'Kruistabel en onafhankelijkheid', pt: 3,
      opgave: 'Van 300 bezoekers van een bibliotheek weet men of ze lid zijn ($L$) en of ze jonger zijn dan 25 jaar ($J$).\n$\\begin{array}{c|cc|c} & J & \\text{niet }J & \\text{totaal}\\\\ \\hline L & 60 & 90 & 150\\\\ \\text{niet }L & 40 & 110 & 150\\\\ \\hline \\text{totaal} & 100 & 200 & 300\\end{array}$',
      velden: [
        { type: 'getal', label: '$P(J\\mid L)$ in %:', ok: '40.00', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.', check: { waarde: '100*60/150' } },
        { type: 'getal', label: '$P(L\\mid J)$ in %:', ok: '60.00', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.', check: { waarde: '100*60/100' } },
        { type: 'kies', label: 'De gebeurtenissen $L$ en $J$ zijn', opties: ['onafhankelijk', 'afhankelijk'], ok: 'afhankelijk' }
      ],
      tip: 'Bij $P(J\\mid L)$ kijk je enkel naar de rij $L$: deel door 150. Bij $P(L\\mid J)$ kijk je enkel naar de kolom $J$. Onafhankelijk als $P(L\\cap J)=P(L)\\cdot P(J)$.',
      uitwerking: '$P(J\\mid L)=\\dfrac{P(J\\cap L)}{P(L)}=\\dfrac{60}{150}=40{,}00\\ \\%$\n$P(L\\mid J)=\\dfrac{P(L\\cap J)}{P(J)}=\\dfrac{60}{100}=60{,}00\\ \\%$\nIs $P(L\\cap J)\\overset{?}{=}P(L)\\cdot P(J)$\n$\\dfrac{60}{300}=0{,}20$ en $\\dfrac{150}{300}\\cdot\\dfrac{100}{300}=0{,}5\\cdot\\dfrac{1}{3}\\approx 0{,}17$\n$0{,}20\\neq 0{,}17$, dus $L$ en $J$ zijn afhankelijk.',
      les: '$P(J\\mid L)\\neq P(L\\mid J)$: de voorwaarde bepaalt door welk totaal je deelt.' },
    { id: 'q5', onderwerp: 'Onafhankelijke gebeurtenissen', pt: 2,
      opgave: 'Een trein is op tijd met een kans van 90 %. De bus waarop je daarna overstapt, is op tijd met een kans van 80 %. Beide zijn onafhankelijk van elkaar. Geef de kansen in %, op 2 decimalen.',
      velden: [
        { type: 'getal', label: 'P(beide op tijd):', ok: '72.00', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.', check: { waarde: '100*0.9*0.8' } },
        { type: 'getal', label: 'P(precies één van de twee op tijd):', ok: '26.00', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.', check: { waarde: '100*(0.9*0.2+0.1*0.8)' } }
      ],
      tip: 'Onafhankelijk: vermenigvuldig de kansen. "Precies één" kan op twee manieren: trein wel en bus niet, of trein niet en bus wel. Tel die twee op.',
      uitwerking: '$P(T\\cap B)=P(T)\\cdot P(B)=0{,}9\\cdot 0{,}8=0{,}72=72{,}00\\ \\%$\n$P(\\text{precies één})=0{,}9\\cdot 0{,}2+0{,}1\\cdot 0{,}8$\n$=0{,}18+0{,}08=0{,}26=26{,}00\\ \\%$' },
    { id: 'q6', onderwerp: 'Regel van Bayes', pt: 3, gg: 'rekenwerk',
      opgave: 'Van alle e-mails die binnenkomen, is 40 % spam. Een filter markeert 90 % van de spam, maar ook 5 % van de gewone mails. Een mail wordt gemarkeerd. Geef de kansen in %, op 2 decimalen.',
      velden: [
        { type: 'getal', label: 'P(een mail wordt gemarkeerd):', ok: '39.00', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.', check: { waarde: '100*(0.4*0.9+0.6*0.05)' } },
        { type: 'getal', label: 'P(spam | gemarkeerd):', ok: '92.31', tol: 0.0111, hulp: 'Typ een kans in %, afgerond op 2 decimalen, zonder het teken %.', check: { waarde: '100*0.36/0.39' } }
      ],
      tip: 'Kansboom: eerst spam ($0{,}4$) of geen spam ($0{,}6$), dan gemarkeerd of niet. Tel de twee paden naar "gemarkeerd" op. Dan $P(S\\mid G)=\\dfrac{P(S\\cap G)}{P(G)}$.',
      uitwerking: 'Kansboom: $S$ (0,4) → $G$ (0,9); niet $S$ (0,6) → $G$ (0,05)\n$P(G)=0{,}4\\cdot 0{,}9+0{,}6\\cdot 0{,}05=0{,}36+0{,}03=0{,}39=39{,}00\\ \\%$\n$P(S\\mid G)=\\dfrac{P(S\\cap G)}{P(G)}=\\dfrac{0{,}36}{0{,}39}=0{,}9231=92{,}31\\ \\%$',
      les: 'Gebruik niet $0{,}9$ als antwoord: dat is $P(G\\mid S)$, niet $P(S\\mid G)$.' }
  ]
});
