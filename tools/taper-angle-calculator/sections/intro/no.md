## Hvilken konusvinkel trenger jeg?

**Halvvinkelen** er vinkelen mellom den skrå siden og senterlinjen i et aksialsnitt. Bruk den til å tegne én side av en dreid aksel i CAD. Sjekk nullpunktet på skalaen når du stiller inn toppsleiden på dreiebenken. Har skalaen nullpunkt i tverrsleidens retning, bruker du komplementvinkelen til vinkelen fra spindelaksen.

**Den fulle konusvinkelen** er vinkelen mellom de to sidene når de forlenges til de møtes. Bruk denne vinkelen når tegningen angir kjeglens åpningsvinkel. Er den fulle vinkelen 60°, danner hver side en vinkel på 30° med aksen.

## Mål en aksel eller en boring

Mål den store diameteren D og den lille diameteren d i to tverrsnitt. Mål avstanden L **langs aksen** mellom snittene. Hold rette avsatser og faser utenfor. Lengden langs den skrå flaten gir feil vinkel. Bruk enten millimeter eller tommer gjennomgående.

En aksel går for eksempel fra 30 mm til 20 mm over en lengde på 100 mm. Diameteren avtar med 10 mm, så hver side går 5 mm innover. Den [rettvinklede trekanten](/no/tools/right-triangle-calculator/) på én side gir halvvinkelen `α = atan((D − d) / (2L))`. Her får vi `atan(5 / 100) ≈ 2,8624°`. Dobler du vinkelen før avrunding, får du en full konusvinkel på **5,7248°**.

## Regn om konusforhold til grader

Et konusforhold på `1:10` betyr at diameteren endres med én enhet over ti lengdeenheter langs aksen. Velg **Konusforhold** og skriv 10. For et konusforhold på `1:N` er halvvinkelen `atan(1 / (2N))`. Hvis tegningen bare viser stigningen på én side, dobler du stigningen for å finne diameterendringen per lengdeenhet.

Målt i tommer gir samme konus en diameterendring på 0,1 tomme per tomme eller **1,2 tommer per fot**. Del antall tommer per fot på 12 for å finne endringen per tomme. Sammenlign definisjonene i [konustabellene fra LittleMachineShop](https://www.littlemachineshop.com/reference/tapers.php). Avrundede diametre og lengder i en tabell kan gi en vinkel som avviker litt fra den nominelle verdien.
