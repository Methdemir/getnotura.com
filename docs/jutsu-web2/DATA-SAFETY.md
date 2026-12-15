# Ninja Jutsu — Google Play Veri güvenliği formu cevapları

15 Aralık 2026 · `com.sarperstudios.ninjajutsu` · [Gizlilik politikası](https://sarperstudios.com/jutsu/privacy/) ile aynı içerik. Form Play Console'a **henüz girilmedi**.

Kaynak: uygulamanın 2.0 kodu ve birleşik release manifesti, Google'ın SDK beyanları ([Analytics](https://support.google.com/analytics/answer/11582702), [Firebase](https://firebase.google.com/docs/android/play-data-disclosure), [ML Kit](https://developers.google.com/ml-kit/android-data-disclosure), [AdMob](https://developers.google.com/admob/android/privacy/play-data-disclosure)) ve [Play form kuralları](https://support.google.com/googleplay/android-developer/answer/10787469).

## Genel sorular

| Soru | Cevap |
| --- | --- |
| Uygulama kullanıcı verisi topluyor veya paylaşıyor mu? | Evet |
| Toplanan verilerin tamamı aktarım sırasında şifreleniyor mu? | Evet |
| Hesap oluşturma yöntemi | Uygulamada hesap oluşturulamaz |
| Kullanıcıların veri silme isteği için bir yol sunuyor musunuz? | Hayır (kurulum kimliği kişiyle eşleştirilemiyor, uygulamada silme akışı yok) |

## Veri türleri

Form tek, bütün etkin sürümleri kapsar. "Paylaşılan" sütunu AdMob içindir: 1.0.0 reklamlıydı, 2.0'da `NJ_ADS_ENABLED=true` ile yeniden açılır. Reklamlı hiçbir sürüm etkin değilse ve 2.0 reklamsız çıkarsa aşağıdaki "reklamsız" notunu uygula.

| Veri türü | Toplanan | Paylaşılan | Geçici işleme | Zorunlu / isteğe bağlı | Toplama amacı | Paylaşma amacı | Kaynak |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Konum → Yaklaşık konum | Evet | Evet | Hayır | Zorunlu | Analiz; Reklam veya pazarlama | Reklam veya pazarlama; Analiz; Sahtekârlığı önleme | Analytics ve AdMob, IP adresinden |
| Finansal bilgiler → Satın alma geçmişi | Evet | Hayır | Hayır | Zorunlu | Analiz | yok | Analytics `in_app_purchase`, `pro_*` olayları |
| Uygulama etkinliği → Uygulama etkileşimleri | Evet | Evet | Hayır | Zorunlu | Analiz; Reklam veya pazarlama; Sahtekârlığı önleme | Reklam veya pazarlama; Analiz; Sahtekârlığı önleme | Analytics olayları, AdMob |
| Uygulama bilgileri ve performansı → Kilitlenme günlükleri | Evet | Evet | Hayır | Zorunlu | Analiz; Reklam veya pazarlama | Reklam veya pazarlama; Analiz; Sahtekârlığı önleme | yalnız AdMob |
| Uygulama bilgileri ve performansı → Tanılama | Evet | Evet | Hayır | Zorunlu | Analiz; Reklam veya pazarlama | Reklam veya pazarlama; Analiz; Sahtekârlığı önleme | ML Kit, AdMob |
| Cihaz kimliği veya diğer kimlikler | Evet | Evet | Hayır | Zorunlu | Analiz; Reklam veya pazarlama; Sahtekârlığı önleme | Reklam veya pazarlama; Analiz; Sahtekârlığı önleme | Firebase ve ML Kit kurulum kimliği, AdMob reklam kimliği |

**Reklamsız:** "Paylaşılan" hepsinde Hayır, Kilitlenme günlükleri satırı kalkar, amaç yalnız Analiz olur.

İşaretlenmeyecekler: fotoğraf ve video, ses, ad, e-posta, telefon, kesin konum, kişiler, sağlık, mesajlar, kullanıcı ödeme bilgileri. Kamera kareleri ve el, yüz, beden noktaları yalnız cihazda işlenir; kullanıcının kendi başlattığı klip paylaşımı toplama sayılmaz.

## Reklam kimliği beyanı (Uygulama içeriği → Reklam kimliği)

Release manifestinde `com.google.android.gms.permission.AD_ID` var → **Evet**. Amaç: reklamlı sürümde Reklam veya pazarlama, Analiz, Sahtekârlığı önleme. Analytics'te reklam depolaması kapalı.

## Yayından önce açık kalanlar

- 2.0'ın reklamlı mı reklamsız mı çıkacağı; "Uygulamada reklam var" beyanı da buna uymalı.
- AEA, Birleşik Krallık ve İsviçre için onay ekranı (UMP) bağlı değil. Release'te Analytics varsayılan açık başlıyor. Politika bu yüzden onay ekranından söz etmiyor.
- Google Analytics veri saklama süresi 14 ayı geçmemeli (politika "en fazla 14 ay" diyor). Google Signals veya Google Ads bağlantısı açılırsa politika ve bu form yeniden gözden geçirilmeli.
