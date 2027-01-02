## Getiri değişimi tahvil fiyatını nasıl etkiler?

Yıllık kupon oranını ve yıllık nominal vadeye kadar getiriyi (YTM) yüzde olarak girin. Faizin bileşik hesaplanma sıklığı kupon ödeme sıklığıyla aynı olmalıdır. Piyasa fiyatını biliyorsanız önce [tahvil getirisi hesaplama aracıyla](/tr/tools/bond-yield-calculator/) YTM değerini bulun.

Bir baz puan 0,01 yüzde puana eşittir. **100 baz puanlık** artış getiriyi %5’ten %6’ya çıkarır. Getirinin %5’ten %4’e düşmesi için **−100** girin. Kuponu sabit tutup getiriyi değiştirerek fiyatın neden ters yönde hareket ettiğini görebilirsiniz.

## Düzeltilmiş durasyon ve Macaulay durasyonu

Macaulay durasyonu, tahvilin nakit akışlarını alana kadar geçen sürelerin yıl cinsinden ağırlıklı ortalamasıdır. Her ödemenin ağırlığı, bugünkü değerinin tahvil fiyatı içindeki payıdır. Kuponsuz tahvil yalnızca vade sonunda ödeme yaptığı için Macaulay durasyonu vadeye kalan süreye eşittir.

Düzeltilmiş durasyon fiyatın getiriye duyarlılığını ölçer. Hesaplamak için dönemlik getiriye bir ekleyip Macaulay durasyonunu bu toplama bölün. Getirideki küçük bir değişimi ondalık biçimde ifade ettiğinizde fiyat hareketinden kaynaklanan yaklaşık getiri `−Dmod × Δy` olur. [FINRA’nın açıkladığı gibi](https://www.finra.org/investors/insights/bonds-interest-rate-changes-duration) aynı getiri değişiminde durasyon yükseldikçe fiyat genellikle daha fazla değişir.

## Beş yıl vadeli tahvil örneği

Yıllık kupon oranı %5 olan ve altı ayda bir kupon ödeyen tahvil, her dönem 100 birim nominal değer başına 2,50 birim öder. YTM %5 olduğunda tahvilin değeri 100 olur. Macaulay durasyonu yaklaşık **4,4854 yıl** olur. Bu değeri `1 + 0,05 / 2` ifadesinin sonucuna böldüğümüzde düzeltilmiş durasyon **4,3760 yıl** çıkar.

Getiride bir yüzde puanlık artış olduğunda durasyona göre fiyatın yaklaşık **%4,3760** düşmesi beklenir. Vade sonundaki anapara dâhil on ödemenin tamamını altı aylık %3 oranla iskonto ettiğimizde yeni fiyat **95,7349** olur. Bu, **%4,2651** düşüş demektir. Aradaki fark, fiyat ile getiri arasındaki ilişkinin doğrusal olmamasından kaynaklanır.

## Bu model ne zaman kullanılır?

Gömülü opsiyon içermeyen sabit faizli tahviller için tam kupon dönemleri kullanın. Hesaplama kupon ödeme tarihinde, ödemenin hemen ardından başlar. Anaparanın nominal değer üzerinden tamamen geri ödeneceği varsayılır. Birikmiş faiz, vergiler, komisyonlar ve temerrüt hesaba katılmaz. Her iki fiyat da aynı tarihe aittir. Karşılaştırma anlık fiyat değişimini ölçer ve elde tutma döneminin toplam getirisini kapsamaz.
