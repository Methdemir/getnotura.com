/// Tüm modüllerin paylaştığı sabitler. Tek kaynak.
library;

/// Her [TaxResult] altında gösterilen, değişmez yasal uyarı metni.
///
/// Tüm modüller bu sabiti kullanır; modül içinde ayrı disclaimer yazılmaz.
const String kDisclaimer =
    'Bu uygulama yasal mali müşavirlik hizmeti sunmaz. Hesaplanan değerler '
    'bilgilendirme amaçlıdır; resmî beyanlarda vergi dairesi verileri esastır.';

/// Kural dosyalarının bulunduğu asset klasörü.
const String kRulesAssetDir = 'assets/rules';
