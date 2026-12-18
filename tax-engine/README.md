# Vergi Hesabım hesaplama motoru

Web deposunun kökünden Node 22.12+ ve Dart 3.12.2 ile çalıştırın. Flutter'ın Dart SDK'sı da kullanılabilir. Gerekirse `VH_DART` değişkenini SDK'nın çalıştırılabilir dosyasına ayarlayın.

## Doğrulama

```sh
npm run vergi:verify -- <mobil-repo>
npm run validate
```

İlk komut kilitli paketleri çözer, Dart analizini ve geçici JS derlemesini çalıştırır, sabitlenmiş mobil Git nesnelerini karşılaştırır, Dart VM ve yeni JS sonuçlarını aynı örneklerde sınar. Üretilen JS ve dosya özetleri kayıtlı sürümle eşleşmelidir. `VH_MOBILE` kullanılırsa yol ilk komutta atlanabilir. Statik barındırma için standart doğrulama Dart kurmadan dosya özetlerini de denetler.

## Kural ve kaynak güncellemesi

```sh
npm run vergi:sync -- <mobil-repo> <onaylanmış-commit>
npm run vergi:build -- <mobil-repo>
npm run vergi:verify -- <mobil-repo>
npm run validate
```

Kaynak yalnız Git nesnelerinden alınır. Flutter asset yükleyicisi ve onun dışa aktarımı hariç çekirdek, hesaplayıcılar, VUK, tapu yardımcıları, Türkçe metin normalizasyonu ve kural JSON'ları aktarılır. Aktarım, yerel snapshot üzerindeki değişikliklerin yerine geçer. Önce Git durumunu inceleyin. Kaldırılan kaynaklar elle incelenmelidir.

`snapshot/revision.json` kaynak sürümünü sabitler. `lib/versions.g.dart` tür, yıl ve sürümü kural dosyalarından üretir. Yeni yıllarda önce resmî veriyi, mobil desteklenen yılları ve sınır testlerini güncelleyin. Ardından eşitleyip doğrulayın ve arayüzde ilgili yılı etkinleştirin. Önceki yılın değerlerini yeni yıla taşımayın. Dönemsel kuralların geçerlilik tarihleri ile yıllık tarife yılını ayırın. Örneğin B/21 başvuru son günü için 2027 testi 2026 dosyasına dayalıdır.

GMSİ dışındaki istekler `{tool, rules, input, extras}` biçimindedir. `extras` tapu döner sermaye hesabında ek kuralı dosya köküyle taşır. Parasal değerler ondalık metin olarak taşınır. VUK için sonuç bir cetveldir, sayısal toplam kullanılmaz. Tarayıcı girişleri kaydedilmez.
