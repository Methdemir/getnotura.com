import 'package:decimal/decimal.dart';

import '../../core/core.dart';

/// Tapu harcı hesaplayıcısı (Faz 0 ilk modülü).
///
/// Ortak [TaxCalculator] kontratına uyar; tüm matematik `Decimal` ile, tüm
/// yuvarlama [MoneyPolicy] üzerinden yapılır. Oran koda gömülü değildir;
/// `assets/rules/rules_tapu_<yıl>.json` içinden okunur.
///
/// Kural: tapu harcı, matrah üzerinden alıcı ve satıcı için **ayrı ayrı**
/// binde 20 (her biri %2; toplam %4) olarak hesaplanır.
/// Matrah = `max(satış bedeli, emlak vergi değeri)`.
class TapuCalculator implements TaxCalculator {
  const TapuCalculator();

  /// Kural dosyası bulunan yıllar (`assets/rules/rules_tapu_<yıl>.json`).
  static const Set<int> supportedYears = {2026};

  // Şema alan adları — manuel form ve ileride AI aynı anahtarları kullanır.
  static const String fieldSatisBedeli = 'satis_bedeli';
  static const String fieldEmlakVergiDegeri = 'emlak_vergi_degeri';
  static const String fieldYil = 'yil';

  @override
  String get taxType => 'TAPU';

  @override
  String get ruleType => 'tapu';

  @override
  ValidationResult validate(Map<String, dynamic> input) {
    final ti = TaxInput(input);
    final b = ValidationBuilder();

    // satis_bedeli: zorunlu, > 0
    final satisText = ti.text(fieldSatisBedeli);
    if (satisText == null || satisText.trim().isEmpty) {
      b.add(fieldSatisBedeli, 'Satış bedelini girin.');
    } else {
      final satis = ti.decimal(fieldSatisBedeli);
      if (satis == null) {
        b.add(fieldSatisBedeli, 'Geçerli bir tutar girin.');
      } else if (satis <= Decimal.zero) {
        b.add(fieldSatisBedeli, '0’dan büyük bir tutar girin.');
      }
    }

    // emlak_vergi_degeri: opsiyonel; verilirse >= 0
    final emlakText = ti.text(fieldEmlakVergiDegeri);
    if (emlakText != null && emlakText.trim().isNotEmpty) {
      final emlak = ti.optionalDecimal(fieldEmlakVergiDegeri);
      if (emlak == null) {
        b.add(fieldEmlakVergiDegeri, 'Geçerli bir tutar girin.');
      } else if (emlak < Decimal.zero) {
        b.add(fieldEmlakVergiDegeri, 'Emlak vergi değeri negatif olamaz.');
      }
    }

    // yil: kural dosyası mevcut bir yıl olmalı
    final yil = ti.integer(fieldYil);
    if (yil == null) {
      b.add(fieldYil, 'Yıl bilgisi zorunludur.');
    } else if (!supportedYears.contains(yil)) {
      b.add(fieldYil, '$yil yılı için tapu harcı kuralları tanımlı değil.');
    }

    return b.build();
  }

  @override
  TaxResult calculate(Map<String, dynamic> input, RuleSet rules) {
    final validation = validate(input);
    if (!validation.isValid) throw TaxInputException(validation);

    final ti = TaxInput(input);
    final satis = ti.decimal(fieldSatisBedeli)!;
    final emlakText = ti.text(fieldEmlakVergiDegeri);
    final emlak = (emlakText != null && emlakText.trim().isNotEmpty)
        ? ti.optionalDecimal(fieldEmlakVergiDegeri)
        : null;
    final yil = ti.integer(fieldYil)!;

    // Matrah = max(satış bedeli, emlak vergi değeri).
    final useEmlak = emlak != null && emlak > satis;
    final matrah = MoneyPolicy.round(useEmlak ? emlak : satis);
    final matrahKaynagi = useEmlak ? fieldEmlakVergiDegeri : fieldSatisBedeli;

    // Oran JSON'dan: binde cinsinden (örn. 20 → %2). Koda gömülü değil.
    final binde = rules.getDecimal('harc_orani_binde');
    final thousand = Decimal.fromInt(1000);

    // Alıcı ve satıcı için ayrı ayrı: harç = matrah × (binde / 1000).
    // Bölme Rational döndürür; tek yuvarlama noktası MoneyPolicy.
    final harc = MoneyPolicy.fromRational((matrah * binde) / thousand);
    // `alici_satici_ayri` bayrağı kuraldan okunur (true: her taraf ayrı binde 20,
    // toplam %4; false: tek taraf). Mevzuat daima ayrı; bayrak koda gömülü değil.
    final ayri = rules.getBool('alici_satici_ayri', orElse: true);
    final toplam = ayri ? MoneyPolicy.round(harc + harc) : harc;

    // Etkin oran (bilgi amaçlı), örn. 0.02.
    final oran = (binde / thousand).toDecimal(scaleOnInfinitePrecision: 6);
    // Yüzde metni orandan türetilir (binde 20 -> %2); JSON oranı değişirse not
    // da doğru kalır.
    final yuzde = (binde / Decimal.fromInt(10)).toDecimal(
      scaleOnInfinitePrecision: 4,
    );
    final note = 'Binde $binde · matrahın %$yuzde\'si';

    return TaxResult(
      taxType: taxType,
      year: yil,
      taxBase: matrah,
      lineItems: ayri
          ? [
              LineItem(
                label: 'Alıcı Harcı',
                amount: harc,
                kind: LineItemKind.finalAmount,
                note: note,
              ),
              LineItem(
                label: 'Satıcı Harcı',
                amount: harc,
                kind: LineItemKind.finalAmount,
                note: note,
              ),
            ]
          : [
              LineItem(
                label: 'Tapu Harcı',
                amount: harc,
                kind: LineItemKind.finalAmount,
                note: note,
              ),
            ],
      total: toplam,
      ruleVersion: rules.version,
      meta: {
        'oran': oran.toString(),
        'matrah_kaynagi': matrahKaynagi,
        if (input['rol'] != null) 'rol': input['rol'],
      },
    );
  }
}
