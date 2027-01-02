## ¿Qué ángulo del cono necesito?

El **semiángulo** es el ángulo entre la superficie cónica y el eje en una sección axial. Úsalo para dibujar un lado de un eje torneado en CAD. Si ajustas el carro superior del torno, comprueba dónde está el cero de la escala. Si toma como referencia el carro transversal, utiliza el complementario del ángulo medido desde el eje del husillo.

El **ángulo total** se forma al prolongar los dos lados hasta que se cortan. Usa este valor cuando el plano indique el ángulo de abertura del cono. Un ángulo total de 60° sitúa cada lado a 30° del eje.

## Cómo medir un eje o un agujero

Mide el diámetro mayor D y el diámetro menor d en dos secciones transversales. Mide la distancia L entre ellas **a lo largo del eje**. Excluye los tramos rectos de los escalones y los chaflanes. Si mides sobre la superficie inclinada, obtendrás un ángulo incorrecto. Usa milímetros para todo o pulgadas para todo.

Por ejemplo, un eje pasa de 30 mm a 20 mm en 100 mm de longitud. El diámetro disminuye 10 mm, así que cada lado se acerca 5 mm al eje. El [triángulo rectángulo](/es/tools/right-triangle-calculator/) de un lado da el semiángulo `α = atan((D − d) / (2L))`. En este caso, `atan(5 / 100) ≈ 2,8624°`. Al duplicar el ángulo sin redondearlo se obtienen **5,7248°** entre los dos lados.

## Cómo convertir la conicidad a grados

Una conicidad de `1:10` indica que el diámetro varía una unidad por cada diez unidades de longitud axial. Elige **Relación de conicidad** e introduce 10. Para cualquier conicidad `1:N`, el semiángulo es `atan(1 / (2N))`. Si el plano indica la pendiente de un solo lado, duplícala para obtener la variación del diámetro por unidad de longitud.

En pulgadas, el diámetro varía 0,1 pulgadas por pulgada, lo que equivale a **1,2 pulgadas por pie**. Divide el valor en pulgadas por pie entre 12 para obtener la variación por pulgada. Compara las definiciones en las [tablas de conicidad de LittleMachineShop](https://www.littlemachineshop.com/reference/tapers.php). Si los diámetros y las longitudes de una tabla están redondeados, el ángulo calculado puede diferir ligeramente del nominal.
