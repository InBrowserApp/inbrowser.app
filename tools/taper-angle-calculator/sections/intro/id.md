## Sudut tirus mana yang perlu saya gunakan?

**Setengah sudut** diukur antara permukaan tirus dan garis sumbu pada penampang aksial. Gunakan sudut ini untuk menggambar satu sisi poros hasil pembubutan di CAD. Saat menyetel eretan atas mesin bubut, periksa letak nol pada skalanya. Jika skala mengacu pada eretan melintang, gunakan sudut komplemen dari sudut yang diukur terhadap sumbu spindel.

**Sudut apit penuh** terbentuk oleh kedua sisi yang diperpanjang hingga bertemu. Gunakan sudut penuh ini jika gambar teknik mencantumkan sudut bukaan kerucut. Jika sudut penuhnya 60°, setiap sisi membentuk sudut 30° terhadap sumbu.

## Mengukur poros atau lubang

Ukur diameter besar D dan diameter kecil d pada dua penampang melintang. Ukur jarak L di antara keduanya **sepanjang sumbu**. Jangan sertakan bahu lurus atau bagian tepi yang diserongkan. Panjang permukaan miring akan menghasilkan sudut yang salah. Gunakan milimeter untuk semua ukuran atau inci untuk semuanya.

Misalnya, diameter poros mengecil dari 30 mm menjadi 20 mm sepanjang 100 mm. Diameter berubah 10 mm sehingga setiap sisi bergeser 5 mm ke dalam. Dari [segitiga siku-siku](/id/tools/right-triangle-calculator/) di satu sisi, diperoleh setengah sudut `α = atan((D − d) / (2L))`. Dalam contoh ini, `atan(5 / 100) ≈ 2,8624°`. Mengalikan sudut dengan dua sebelum pembulatan menghasilkan sudut penuh **5,7248°**.

## Mengubah rasio ketirusan menjadi derajat

Rasio ketirusan diameter `1:10` berarti diameter berubah satu satuan setiap sepuluh satuan panjang aksial. Pilih **Rasio ketirusan** dan masukkan 10. Untuk setiap rasio ketirusan diameter `1:N`, setengah sudutnya adalah `atan(1 / (2N))`. Jika gambar hanya mencantumkan kemiringan satu sisi, kalikan kemiringan itu dengan dua untuk mendapatkan perubahan diameter per satuan panjang.

Dalam satuan inci, ketirusan yang sama menghasilkan perubahan diameter 0,1 inci per inci atau **1,2 inci per kaki**. Bagi nilai inci per kaki dengan 12 untuk mendapatkan perubahan per inci. Bandingkan definisinya di [tabel ketirusan LittleMachineShop](https://www.littlemachineshop.com/reference/tapers.php). Diameter dan panjang yang dibulatkan dalam tabel dapat menghasilkan sudut yang sedikit berbeda dari spesifikasi nominal.
