## Qual ângulo do cone devo usar?

Em um corte axial, o **semiângulo** é o ângulo entre a superfície cônica e a linha de centro. Use esse valor para desenhar um dos lados de um eixo torneado em CAD. Ao ajustar o carro superior do torno, confira onde fica o zero da escala. Se a referência for o carro transversal, use o complemento do ângulo medido em relação ao eixo da árvore do torno.

O **ângulo total** é formado pelos dois lados prolongados até o ponto em que se encontram. Use esse valor quando o desenho indicar o ângulo de abertura do cone. Com um ângulo total de 60°, cada lado forma um ângulo de 30° com o eixo.

## Como medir um eixo ou um furo

Meça o diâmetro maior D e o menor d em duas seções transversais. Meça a distância L entre as seções **ao longo do eixo**. Deixe de fora os ressaltos retos e os chanfros. Medir pela superfície inclinada daria um ângulo incorreto. Use apenas milímetros ou apenas polegadas.

Por exemplo, o diâmetro de um eixo passa de 30 mm para 20 mm ao longo de 100 mm. O diâmetro diminui 10 mm, então cada lado se aproxima 5 mm da linha de centro. O [triângulo retângulo](/pt/tools/right-triangle-calculator/) de um dos lados fornece o semiângulo `α = atan((D − d) / (2L))`. Neste caso, `atan(5 / 100) ≈ 2,8624°`. Dobrando o ângulo antes de arredondar, obtemos **5,7248°** entre os dois lados.

## Como converter a conicidade em graus

Uma conicidade de `1:10` significa que o diâmetro varia uma unidade a cada dez unidades de comprimento axial. Selecione **Razão de conicidade** e informe 10. Para qualquer conicidade `1:N`, o semiângulo é `atan(1 / (2N))`. Se o desenho indicar a inclinação de apenas um lado, dobre esse valor para obter a variação do diâmetro por unidade de comprimento.

Em polegadas, a mesma conicidade dá uma variação de diâmetro de 0,1 polegada por polegada, ou **1,2 polegadas por pé**. Divida o valor em polegadas por pé por 12 para obter a variação por polegada. Compare as definições nas [tabelas de conicidade da LittleMachineShop](https://www.littlemachineshop.com/reference/tapers.php). Diâmetros e comprimentos arredondados em uma tabela podem resultar em um ângulo ligeiramente diferente do nominal.
