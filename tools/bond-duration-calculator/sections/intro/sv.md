## Hur påverkar avkastningskravet obligationskursen?

Ange den årliga kupongräntan och den nominella årsavkastningen till förfall (YTM) i procent. Använd samma intervall för ränteberäkning med ränta på ränta som för kupongbetalningarna. Om du bara känner till marknadspriset kan du först räkna ut YTM med [kalkylatorn för obligationsavkastning](/sv/tools/bond-yield-calculator/).

En baspunkt är 0,01 procentenheter. En höjning med **100 baspunkter** får avkastningskravet att stiga från 5 % till 6 %. För en sänkning från 5 % till 4 % anger du **−100**. Ändra avkastningskravet med oförändrad kupongränta och se hur kursen rör sig åt motsatt håll.

## Modifierad duration och Macaulay-duration

Macaulay-duration är den vägda genomsnittliga tiden i år tills du får obligationens betalningar. Varje betalning viktas med sitt nuvärde som andel av kursen. En nollkupongobligation ger bara en betalning vid förfall. Dess Macaulay-duration är därför lika med återstående löptid.

Modifierad duration mäter kursens känslighet. Dividera Macaulay-durationen med ett plus avkastningen per period. Vid en liten ändring av avkastningskravet uttryckt i decimalform är den relativa kursändringen ungefär `−Dmod × Δy`. Som [FINRA förklarar](https://www.finra.org/investors/insights/bonds-interest-rate-changes-duration) ger högre duration normalt en större kursrörelse vid samma ändring av avkastningskravet.

## Exempel med en femårig obligation

En årlig kupongränta på 5 % med halvårsvisa betalningar ger 2,50 per 100 i nominellt belopp varje period. Vid 5 % YTM är kursen 100. Macaulay-durationen är cirka **4,4854 år**. Division med `1 + 0,05 / 2` ger en modifierad duration på **4,3760 år**.

Om avkastningskravet stiger med en procentenhet ger durationen en uppskattad kursnedgång på **4,3760 %**. Diskonterar du samtliga tio betalningar med 3 % per halvår, inklusive återbetalningen av kapitalbeloppet vid förfall, blir den nya kursen **95,7349**. Det är en nedgång med **4,2651 %**. Skillnaden beror på att sambandet mellan kurs och avkastningskrav är icke-linjärt.

## När passar modellen?

Använd hela perioder för en obligation med fast ränta utan inbyggda optioner. Beräkningen börjar på en kupongdag direkt efter utbetalningen och förutsätter att hela det nominella beloppet återbetalas. Upplupen ränta, skatter, avgifter och uteblivna betalningar ingår inte. Båda kurserna gäller samma datum. Jämförelsen visar den omedelbara kursändringen och beräknar inte totalavkastningen under innehavstiden.
