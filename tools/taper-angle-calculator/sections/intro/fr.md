## Quel angle du cône utiliser ?

En coupe axiale, le **demi-angle** est l’angle entre la surface conique et l’axe. Utilisez-le pour tracer un côté d’un arbre tourné en CAO. Pour orienter le petit chariot du tour, vérifiez où se trouve le zéro de la graduation. Si la référence est le chariot transversal, utilisez le complément de l’angle mesuré par rapport à l’axe de la broche.

L’**angle au sommet** est formé par les deux côtés prolongés jusqu’à leur intersection. Utilisez cet angle total si le plan indique l’angle d’ouverture du cône. Pour un angle au sommet de 60°, chaque côté fait un angle de 30° avec l’axe.

## Mesurer un arbre ou un alésage

Mesurez le grand diamètre D et le petit diamètre d dans deux sections transversales. Mesurez la distance L entre ces sections **le long de l’axe**. Excluez les épaulements droits et les chanfreins. Une mesure le long de la surface inclinée fausserait l’angle. Utilisez uniquement des millimètres ou uniquement des pouces.

Par exemple, le diamètre d’un arbre passe de 30 mm à 20 mm sur une longueur de 100 mm. Le diamètre diminue de 10 mm, donc chaque côté se rapproche de l’axe de 5 mm. Le [triangle rectangle](/fr/tools/right-triangle-calculator/) formé d’un côté donne le demi-angle `α = atan((D − d) / (2L))`. Ici, `atan(5 / 100) ≈ 2,8624°`. En doublant l’angle avant de l’arrondir, on obtient **5,7248°** entre les deux côtés.

## Convertir une conicité en degrés

Une conicité de `1:10` signifie que le diamètre varie d’une unité sur dix unités de longueur axiale. Choisissez **Rapport de conicité** et saisissez 10. Pour toute conicité `1:N`, le demi-angle vaut `atan(1 / (2N))`. Si le plan indique la pente d’un seul côté, doublez-la pour obtenir la variation du diamètre par unité de longueur.

En pouces, cette même conicité correspond à une variation du diamètre de 0,1 pouce par pouce, soit **1,2 pouce par pied**. Divisez la valeur en pouces par pied par 12 pour obtenir la variation par pouce. Comparez les définitions dans les [tables de conicité de LittleMachineShop](https://www.littlemachineshop.com/reference/tapers.php). Les diamètres et longueurs arrondis dans un tableau peuvent donner un angle légèrement différent de l’angle nominal.
