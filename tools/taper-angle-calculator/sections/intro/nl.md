## Welke conushoek heb ik nodig?

De **halve conushoek** is in een axiale doorsnede de hoek tussen de schuine zijde en de hartlijn. Gebruik die om één kant van een gedraaide as in CAD te tekenen. Controleer bij het instellen van de beitelslede van een draaibank waar het nulpunt van de schaal ligt. Is de dwarsslede het uitgangspunt, gebruik dan het complement van de hoek met de spilas.

De **volledige tophoek** is de hoek tussen de twee schuine zijden als je ze tot hun snijpunt verlengt. Gebruik deze hoek als de tekening de openingshoek van de kegel aangeeft. Bij een tophoek van 60° maakt elke zijde een hoek van 30° met de as.

## Een as of boring opmeten

Meet de grote diameter D en de kleine diameter d in twee dwarsdoorsneden. Meet de afstand L tussen die doorsneden **langs de as**. Laat rechte borstvlakken en afschuiningen buiten beschouwing. Met de lengte van de schuine zijde krijg je een verkeerde hoek. Gebruik overal millimeters of overal inches.

Een as verloopt bijvoorbeeld van 30 mm naar 20 mm over een lengte van 100 mm. De diameter neemt met 10 mm af, dus elke zijde komt 5 mm dichter bij de as. Uit de [rechthoekige driehoek](/nl/tools/right-triangle-calculator/) aan één kant volgt de halve hoek `α = atan((D − d) / (2L))`. Hier geldt `atan(5 / 100) ≈ 2,8624°`. Verdubbel de onafgeronde hoek voor de volledige tophoek van **5,7248°**.

## Coniciteit omrekenen naar graden

Een coniciteit van `1:10` betekent dat de diameter over tien axiale lengte-eenheden met één eenheid verandert. Kies **Coniciteit** en vul 10 in. Bij een coniciteit van `1:N` is de halve hoek `atan(1 / (2N))`. Geeft de tekening alleen de helling van één zijde, verdubbel die dan voor de diameterverandering per lengte-eenheid.

In inches verandert de diameter bij dezelfde coniciteit met 0,1 inch per inch of **1,2 inch per voet**. Deel het aantal inches per voet door 12 voor de verandering per inch. Vergelijk de definities in de [conustabellen van LittleMachineShop](https://www.littlemachineshop.com/reference/tapers.php). Afgeronde diameters en lengtes in een tabel kunnen een iets andere hoek opleveren dan de nominale waarde.
