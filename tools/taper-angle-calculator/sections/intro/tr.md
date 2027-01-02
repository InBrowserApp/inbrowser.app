## Hangi koniklik açısını kullanmalıyım?

**Yarım açı**, eksenel kesitte konik yüzey ile merkez çizgisi arasındaki açıdır. Tornalanmış bir milin bir kenarını CAD ortamında çizerken bu açıyı kullanın. Tornanın siperini ayarlarken açı skalasının sıfır noktasını kontrol edin. Skala enine kızağı referans alıyorsa iş mili ekseninden ölçülen açının tümlerini kullanın.

**Tepe açısı**, iki kenarın uzantılarının kesiştiği noktada oluşan tam açıdır. Teknik resimde koninin açıklık açısı verilmişse bu değeri kullanın. Tepe açısı 60° ise her kenar eksenle 30° açı yapar.

## Mil veya delik nasıl ölçülür?

İki ayrı enine kesitte büyük çapı (D) ve küçük çapı (d) ölçün. Kesitler arasındaki L mesafesini **eksen boyunca** ölçün. Düz omuzları ve pahları ölçüye katmayın. Eğik yüzey boyunca ölçüm yaparsanız açıyı yanlış hesaplarsınız. Tüm ölçülerde yalnızca milimetre veya yalnızca inç kullanın.

Örneğin bir milin çapı 100 mm boyunca 30 mm’den 20 mm’ye düşsün. Çap 10 mm azaldığı için her kenar eksene 5 mm yaklaşır. Bir kenarda oluşan [dik üçgenden](/tr/tools/right-triangle-calculator/) yarım açı `α = atan((D − d) / (2L))` olarak bulunur. Bu örnekte `atan(5 / 100) ≈ 2,8624°` olur. Açıyı yuvarlamadan önce ikiyle çarptığınızda iki kenar arasındaki açı **5,7248°** çıkar.

## Koniklik oranı dereceye nasıl çevrilir?

`1:10` koniklik, eksen boyunca on birimlik mesafede çapın bir birim değiştiği anlamına gelir. **Koniklik oranı** seçeneğini seçip 10 girin. Herhangi bir `1:N` koniklik oranı için yarım açı `atan(1 / (2N))` olur. Teknik resimde yalnızca bir kenarın eğimi verilmişse birim uzunluktaki çap değişimini bulmak için eğimi ikiyle çarpın.

Aynı koniklikte çap her inçte 0,1 inç, yani **her fitte 1,2 inç** değişir. İnç başına değişimi bulmak için fit başına inç cinsinden verilen değeri 12’ye bölün. Tanımları [LittleMachineShop koniklik tablolarında](https://www.littlemachineshop.com/reference/tapers.php) karşılaştırın. Tablodaki çap ve uzunluk değerleri yuvarlanmışsa hesaplanan açı nominal açıdan biraz farklı olabilir.
