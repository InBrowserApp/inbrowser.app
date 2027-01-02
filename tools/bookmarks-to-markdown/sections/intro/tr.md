## Chrome, Edge veya Firefox’tan yer imlerini dışa aktarma

Chrome’da Yer İmi Yöneticisi’ni açıp menüden **Yer imlerini dışa aktar** seçeneğini belirleyin. Edge’de Sık Kullanılanlar’ı açıp **Sık kullanılanları dışa aktar** seçeneğini belirleyin. Firefox’ta yer imleri kütüphanesini açın ve **İçe aktarma ve yedekleme** menüsünden yer imlerini HTML olarak dışa aktarın. Firefox’un JSON yedekleri farklı bir biçim kullanır.

HTML dosyasını buraya bırakın. Markdown kaynak metnini kontrol edip bir nota kopyalayın veya `bookmarks.md` dosyasını indirin. Dosyayı Obsidian’da açabilir veya listeyi bir README dosyasına ekleyebilirsiniz. Nasıl göründüğünü kontrol etmek için metni [Markdown önizleme aracına](/tr/tools/markdown-previewer/) yapıştırın.

## Klasörler Markdown listesine nasıl dönüşür?

Adı olan her klasör listede kalın yazılmış bir öğeye dönüşür. Bağlantılar klasörün altında girintili olarak, dışa aktarılan dosyadaki sırayla gösterilir. Örneğin Okuma klasöründeki MDN adlı yer imi şöyle görünür.

```text
- **Okuma**
  - [MDN](<https://developer.mozilla.org/>)
```

Yinelenen bağlantılar yerlerini korur. Başlığı olmayan bağlantılarda adres, bağlantı metni olarak kullanılır. Adresi çevreleyen açılı ayraçlar, normal parantezlerin bağlantıyı kesmesini önler. Klasör yollarını ve tarihleri içeren bir elektronik tablo için [yer imlerini CSV’ye dönüştürme aracını](/tr/tools/bookmarks-to-csv-converter/) kullanın.

## Hangi bağlantılar listeye alınır?

Tarayıcıdan UTF-8 kodlamasıyla dışa aktardığınız, en fazla 20 MiB boyutunda bir HTML yer imleri dosyası kullanın. Çok büyük veya çok katmanlı listeler dönüştürme sınırını aşabilir. Yalnızca oturum açma bilgileri içermeyen HTTP ve HTTPS adresleri listeye alınır. Kod çalıştıran yer imleri (bookmarklet), yerel dosyalar ve tarayıcı ayar sayfaları atlanır. Simgeler, açıklamalar ve tarihler eklenmez.

Dönüştürücü, kayıtlı sayfaları ziyaret etmeden ve simgeleri indirmeden dosyayı tarayıcınızda okur. Markdown metnini paylaşmadan önce özel bağlantılar veya erişim belirteçleri içerip içermediğini kontrol edin.
