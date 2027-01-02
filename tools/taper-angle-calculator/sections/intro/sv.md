## Vilken konvinkel behöver jag?

**Halva konvinkeln** är vinkeln mellan den lutande sidan och centrumlinjen i ett axialsnitt. Använd den för att rita ena sidan av en svarvad axel i CAD. Kontrollera var skalans nollpunkt ligger när du ställer in svarvens toppslid. Om skalan utgår från tvärslidens riktning använder du komplementvinkeln till vinkeln från spindelaxeln.

**Hela konvinkeln** är vinkeln mellan de båda sidorna när de förlängs tills de möts. Använd den när ritningen anger konens toppvinkel. Vid en toppvinkel på 60° bildar varje sida en vinkel på 30° med axeln.

## Mät en axel eller ett hål

Mät den stora diametern D och den lilla diametern d i två tvärsnitt. Mät avståndet L **längs axeln** mellan snitten. Räkna bort raka ansatser och faser. Längden längs den lutande ytan ger fel vinkel. Använd antingen millimeter eller tum för samtliga mått.

En axel går till exempel från 30 mm till 20 mm på en längd av 100 mm. Diametern minskar med 10 mm, så varje sida går 5 mm inåt. Den [rätvinkliga triangeln](/sv/tools/right-triangle-calculator/) på ena sidan ger halva konvinkeln `α = atan((D − d) / (2L))`. Här blir det `atan(5 / 100) ≈ 2,8624°`. Dubblera vinkeln före avrundning så får du hela konvinkeln **5,7248°**.

## Räkna om konicitet till grader

Koniciteten `1:10` betyder att diametern ändras med en enhet på tio längdenheter längs axeln. Välj **Konicitet** och ange 10. Vid koniciteten `1:N` är halva konvinkeln `atan(1 / (2N))`. Om ritningen bara anger lutningen på ena sidan dubblerar du lutningen för att få diameterändringen per längdenhet.

I tum ger samma konicitet en diameterändring på 0,1 tum per tum eller **1,2 tum per fot**. Dela antalet tum per fot med 12 för att få ändringen per tum. Jämför definitionerna i [LittleMachineShops tabeller över konor](https://www.littlemachineshop.com/reference/tapers.php). Avrundade diametrar och längder i en tabell kan ge en vinkel som avviker något från den nominella vinkeln.
