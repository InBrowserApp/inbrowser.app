## Welchen Kegelwinkel brauche ich?

Der **halbe Kegelwinkel** liegt im Axialschnitt zwischen der Mantellinie und der Mittelachse. Damit zeichnest du im CAD eine Seite einer gedrehten Welle. Prüfe beim Einstellen des Oberschlittens der Drehmaschine die Nullstellung der Skala. Bezieht sie sich auf den Querschlitten, verwende den Ergänzungswinkel zum Winkel an der Spindelachse.

Der **volle Kegelwinkel** liegt zwischen den beiden Mantellinien, wenn du sie bis zum Schnittpunkt verlängerst. Verwende ihn, wenn die Zeichnung den Öffnungswinkel des Kegels angibt. Bei 60° Kegelwinkel liegt jede Seite bei 30° zur Achse.

## Welle oder Bohrung ausmessen

Miss den großen Durchmesser D und den kleinen Durchmesser d an zwei Querschnitten. Miss den Abstand L zwischen diesen Querschnitten **entlang der Achse**. Lass gerade Absätze und Fasen außer Betracht. Die Länge der schrägen Mantellinie würde einen falschen Winkel ergeben. Verwende durchgehend Millimeter oder durchgehend Zoll.

Eine Welle verjüngt sich zum Beispiel von 30 mm auf 20 mm über eine Länge von 100 mm. Der Durchmesser nimmt um 10 mm ab, also rückt jede Seite um 5 mm nach innen. Aus dem [rechtwinkligen Dreieck](/de/tools/right-triangle-calculator/) auf einer Seite ergibt sich der halbe Kegelwinkel `α = atan((D − d) / (2L))`. Hier gilt `atan(5 / 100) ≈ 2,8624°`. Verdopple den ungerundeten Winkel, um den vollen Kegelwinkel von **5,7248°** zu erhalten.

## Kegelverhältnis in Grad umrechnen

Ein Kegelverhältnis von `1:10` bedeutet, dass sich der Durchmesser auf zehn axialen Längeneinheiten um eine Einheit ändert. Wähle **Kegelverhältnis** und gib 10 ein. Bei einem Kegelverhältnis von `1:N` ist der halbe Kegelwinkel `atan(1 / (2N))`. Gibt die Zeichnung nur die Neigung einer Seite an, verdopple sie für die Durchmesseränderung je Längeneinheit.

In Zoll beträgt die Durchmesseränderung bei diesem Verhältnis 0,1 Zoll pro Zoll oder **1,2 Zoll pro Fuß**. Teile den Wert in Zoll pro Fuß durch 12, um die Änderung pro Zoll zu berechnen. Vergleiche die Definitionen in den [Kegeltabellen von LittleMachineShop](https://www.littlemachineshop.com/reference/tapers.php). Gerundete Durchmesser und Längen in Tabellen können einen leicht vom Nennwinkel abweichenden Wert ergeben.
