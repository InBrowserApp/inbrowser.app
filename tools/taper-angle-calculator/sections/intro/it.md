## Quale angolo del cono usare?

In una sezione assiale il **semiangolo** è l’angolo tra la superficie conica e l’asse. Usalo per disegnare in CAD un lato di un albero tornito. Per orientare il carrino del tornio, controlla dove si trova lo zero della scala graduata. Se il riferimento è il carrello trasversale, usa il complementare dell’angolo misurato rispetto all’asse del mandrino.

L’**angolo al vertice** è formato dai due lati prolungati fino al loro punto di incontro. Usa questo angolo totale quando il disegno indica l’angolo di apertura del cono. Con un angolo al vertice di 60°, ciascun lato forma un angolo di 30° con l’asse.

## Come misurare un albero o un foro

Misura il diametro maggiore D e quello minore d in due sezioni trasversali. Misura la distanza L tra le sezioni **lungo l’asse**. Escludi gli spallamenti retti e gli smussi. Misurare lungo la superficie inclinata darebbe un angolo errato. Usa solo millimetri o solo pollici.

Per esempio, il diametro di un albero passa da 30 mm a 20 mm su una lunghezza di 100 mm. Il diametro diminuisce di 10 mm, quindi ciascun lato si avvicina all’asse di 5 mm. Dal [triangolo rettangolo](/it/tools/right-triangle-calculator/) su un lato si ricava il semiangolo `α = atan((D − d) / (2L))`. In questo caso `atan(5 / 100) ≈ 2,8624°`. Raddoppiando l’angolo prima di arrotondarlo si ottengono **5,7248°** tra i due lati.

## Come convertire la conicità in gradi

Una conicità `1:10` indica che il diametro varia di un’unità ogni dieci unità di lunghezza assiale. Scegli **Rapporto di conicità** e inserisci 10. Per qualsiasi conicità `1:N` il semiangolo è `atan(1 / (2N))`. Se il disegno indica la pendenza di un solo lato, raddoppiala per ottenere la variazione del diametro per unità di lunghezza.

Con la stessa conicità il diametro varia di 0,1 pollici per pollice, ossia **1,2 pollici per piede**. Per ottenere la variazione per pollice, dividi per 12 il valore espresso in pollici per piede. Confronta le definizioni nelle [tabelle di conicità di LittleMachineShop](https://www.littlemachineshop.com/reference/tapers.php). I diametri e le lunghezze arrotondati in tabella possono dare un angolo leggermente diverso da quello nominale.
