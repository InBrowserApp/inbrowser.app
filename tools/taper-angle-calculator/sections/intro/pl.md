## Który kąt stożka wybrać?

**Półkąt stożka** to kąt między tworzącą a osią w przekroju osiowym. Użyj go do narysowania jednej strony toczonego wałka w programie CAD. Przy ustawianiu sanek narzędziowych tokarki sprawdź położenie zera na podziałce. Jeśli odpowiada ono kierunkowi ruchu sań poprzecznych, użyj kąta dopełniającego kąt mierzony od osi wrzeciona.

**Pełny kąt stożka** tworzą dwie tworzące przedłużone do punktu przecięcia. Użyj go, gdy na rysunku podano kąt wierzchołkowy stożka. Przy kącie wierzchołkowym 60° każda tworząca jest nachylona pod kątem 30° do osi.

## Jak zmierzyć wałek lub otwór?

Zmierz większą średnicę D i mniejszą średnicę d w dwóch przekrojach poprzecznych. Zmierz odległość L między przekrojami **wzdłuż osi**. Pomiń proste odsadzenia i fazy. Pomiar wzdłuż pochyłej powierzchni da błędny kąt. Wszystkie wymiary podaj w milimetrach albo wszystkie w calach.

Przykładowo średnica wałka maleje z 30 mm do 20 mm na długości 100 mm. Różnica średnic wynosi 10 mm, więc każda strona zbliża się do osi o 5 mm. Z [trójkąta prostokątnego](/pl/tools/right-triangle-calculator/) po jednej stronie osi otrzymujemy półkąt `α = atan((D − d) / (2L))`. W tym przypadku `atan(5 / 100) ≈ 2,8624°`. Podwojenie kąta przed zaokrągleniem daje pełny kąt **5,7248°**.

## Jak przeliczyć zbieżność stożka na stopnie?

Zbieżność `1:10` oznacza zmianę średnicy o jedną jednostkę na dziesięć jednostek długości osiowej. Wybierz **Zbieżność stożka** i wpisz 10. Dla zbieżności `1:N` półkąt wynosi `atan(1 / (2N))`. Jeśli rysunek podaje tylko pochylenie jednej strony, podwój tę wartość, aby uzyskać zmianę średnicy na jednostkę długości.

W jednostkach calowych ta sama zbieżność oznacza zmianę średnicy o 0,1 cala na cal lub **1,2 cala na stopę**. Podziel liczbę cali na stopę przez 12, aby uzyskać zmianę na cal. Porównaj definicje w [tabelach stożków LittleMachineShop](https://www.littlemachineshop.com/reference/tapers.php). Zaokrąglone średnice i długości z tabeli mogą dać kąt nieco inny od nominalnego.
