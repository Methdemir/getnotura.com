import 'package:decimal/decimal.dart';
import 'package:rational/rational.dart';

import '../../core/core.dart';

/// Damga vergisi hesaplayıcısı (488 sayılı Kanun).
///
/// İki tür:
/// - **Nispi**: kağıttaki tutar × binde oran; kağıt başına üst sınır (md. 14).
///   Kira sözleşmesinde matrah, sözleşme süresine ait toplam kiradır.
/// - **Maktu**: beyanname gibi sabit tutarlı kağıtlar; beyanname verme süresi
///   içinde verilen düzeltme beyannamesi vergiden hariçtir.
///
/// Oran, tutar ve üst sınır kural dosyasındadır; koda gömülü değildir.
class DamgaCalculator implements TaxCalculator {
  const DamgaCalculator();

  static const Set<int> supportedYears = {2026};

  static const String fieldYil = 'yil';
  static const String fieldTur = 'kagit_turu';
  static const String fieldTutar = 'tutar';
  static const String fieldAylikKira = 'aylik_kira';
  static const String fieldSureAy = 'sure_ay';
  static const String fieldSureIciDuzeltme = 'sure_ici_duzeltme';

  /// Seçilen istisna kodu veya `yok`. Kağıt türünün istisnası varsa
  /// zorunludur: istisna sorulmadan vergi gösterilmez (konut kirası gibi
  /// sık durumlarda uyarısız yanlış sonucu önler).
  static const String fieldIstisna = 'istisna';

  /// Kağıt türü için sorulacak istisnalar (soru + dayanak), kural dosyasından.
  static List<({String kod, String soru, String dayanak})> exemptionsFor(
    RuleSet rules,
    String tur,
  ) {
    final def = _find(rules['nispi'], tur);
    final common =
        (rules['ortak_istisnalar'] as Map?)?.cast<String, Object?>() ??
        const {};
    return [
      for (final e in (def?['istisnalar'] as List?) ?? const [])
        if (e is Map)
          () {
            final kod = e['kod']! as String;
            final shared = (common[kod] as Map?)?.cast<String, Object?>();
            return (
              kod: kod,
              soru: (e['soru'] ?? shared?['soru'])! as String,
              dayanak: (e['dayanak'] ?? shared?['dayanak'])! as String,
            );
          }(),
    ];
  }

  @override
  String get taxType => 'DAMGA';

  @override
  String get ruleType => 'damga';

  @override
  ValidationResult validate(Map<String, dynamic> input) {
    final ti = TaxInput(input);
    final b = ValidationBuilder();
    final yil = ti.integer(fieldYil);
    if (yil == null) {
      b.add(fieldYil, 'Yıl bilgisi zorunludur.');
    } else if (!supportedYears.contains(yil)) {
      b.add(fieldYil, '$yil yılı için damga vergisi tutarları tanımlı değil.');
    }
    final tur = ti.text(fieldTur);
    if (tur == null || tur.isEmpty) {
      b.add(fieldTur, 'Kağıt türünü seçin.');
      return b.build();
    }
    if (tur.startsWith('beyanname:')) return b.build();
    if (tur == 'kira') {
      final kira = ti.decimal(fieldAylikKira);
      if (kira == null || kira <= Decimal.zero) {
        b.add(fieldAylikKira, 'Aylık kira tutarını girin.');
      }
      final ay = ti.integer(fieldSureAy);
      if (ay == null || ay < 1 || ay > 1200) {
        b.add(fieldSureAy, 'Sözleşme süresini ay olarak girin.');
      }
    } else {
      final tutar = ti.decimal(fieldTutar);
      if (tutar == null || tutar <= Decimal.zero) {
        b.add(fieldTutar, 'Kağıttaki tutarı girin.');
      }
    }
    return b.build();
  }

  @override
  TaxResult calculate(Map<String, dynamic> input, RuleSet rules) {
    final validation = validate(input);
    if (!validation.isValid) throw TaxInputException(validation);
    final ti = TaxInput(input);
    final yil = ti.integer(fieldYil)!;
    final tur = ti.text(fieldTur)!;
    if (tur.startsWith('beyanname:')) {
      return _maktu(tur.substring('beyanname:'.length), ti, yil, rules);
    }
    return _nispi(tur, ti, yil, rules);
  }

  TaxResult _nispi(String tur, TaxInput ti, int yil, RuleSet rules) {
    final def = _find(rules['nispi'], tur);
    if (def == null) {
      throw TaxInputException(
        ValidationResult.single(fieldTur, 'Bu kağıt türü desteklenmiyor.'),
      );
    }
    final exemptions = exemptionsFor(rules, tur);
    final secilen = ti.text(fieldIstisna);
    if (exemptions.isNotEmpty &&
        secilen != 'yok' &&
        !exemptions.any((e) => e.kod == secilen)) {
      throw TaxInputException(
        ValidationResult.single(fieldIstisna, 'İstisna durumunu seçin.'),
      );
    }
    final istisna = exemptions.where((e) => e.kod == secilen).firstOrNull;
    final binde = Decimal.parse(def['oran_binde']! as String);
    final Decimal matrah;
    final lines = <LineItem>[];
    if (tur == 'kira') {
      final aylik = ti.decimal(fieldAylikKira)!;
      final ay = ti.integer(fieldSureAy)!;
      matrah = MoneyPolicy.round(aylik * Decimal.fromInt(ay));
      lines.add(
        LineItem(
          label: 'Sözleşme süresince toplam kira',
          amount: matrah,
          kind: LineItemKind.base,
          note: '${MoneyPolicy.format(MoneyPolicy.round(aylik))} × $ay ay',
        ),
      );
    } else {
      matrah = MoneyPolicy.round(ti.decimal(fieldTutar)!);
      lines.add(
        LineItem(
          label: 'Kağıttaki tutar',
          amount: matrah,
          kind: LineItemKind.base,
        ),
      );
    }
    final hesaplanan = MoneyPolicy.fromRational(
      matrah.toRational() * binde.toRational() / Rational.fromInt(1000),
    );
    final sinir = rules.getDecimal('ust_sinir');
    final sinirda = istisna == null && hesaplanan > sinir;
    final vergi = istisna != null
        ? Decimal.zero
        : sinirda
        ? sinir
        : hesaplanan;
    lines.add(
      LineItem(
        label: istisna != null
            ? 'Damga vergisi (istisna)'
            : 'Damga vergisi (binde ${_fmtBinde(binde)})',
        amount: vergi,
        kind: LineItemKind.finalAmount,
        note: istisna != null
            ? 'Vergiden istisna: ${istisna.dayanak}.'
            : sinirda
            ? 'Kağıt başına üst sınır uygulandı.'
            : null,
      ),
    );
    return TaxResult(
      taxType: taxType,
      year: yil,
      taxBase: matrah,
      lineItems: lines,
      total: vergi,
      ruleVersion: rules.version,
      meta: {
        'kagit_turu': tur,
        'kagit_adi': def['ad'],
        'oran_binde': binde.toString(),
        'ust_sinir_uygulandi': sinirda,
        'ust_sinir': sinir.toString(),
        'tablo': def['tablo'],
        'istisna': istisna?.kod,
        'istisna_dayanak': istisna?.dayanak,
      },
    );
  }

  TaxResult _maktu(String kod, TaxInput ti, int yil, RuleSet rules) {
    final def = _find(rules['maktu_beyanname'], kod);
    if (def == null) {
      throw TaxInputException(
        ValidationResult.single(fieldTur, 'Bu beyanname türü desteklenmiyor.'),
      );
    }
    final tutar = Decimal.parse(def['tutar']! as String);
    final muaf =
        ti.raw[fieldSureIciDuzeltme] == true &&
        rules.getBool('sure_ici_duzeltme_muaf');
    final vergi = muaf ? Decimal.zero : tutar;
    return TaxResult(
      taxType: taxType,
      year: yil,
      taxBase: Decimal.zero,
      lineItems: [
        LineItem(
          label: '${def['ad']} damga vergisi',
          amount: vergi,
          kind: LineItemKind.finalAmount,
          note: muaf
              ? 'Beyanname verme süresi içinde verilen düzeltme beyannamesinden damga vergisi alınmaz.'
              : null,
        ),
      ],
      total: vergi,
      ruleVersion: rules.version,
      meta: {
        'kagit_turu': 'beyanname:$kod',
        'kagit_adi': def['ad'],
        'muaf': muaf,
      },
    );
  }

  static Map<String, Object?>? _find(Object? list, String kod) {
    if (list is! List) return null;
    for (final e in list) {
      if (e is Map && e['kod'] == kod) return e.cast<String, Object?>();
    }
    return null;
  }

  static String _fmtBinde(Decimal d) => d.toString().replaceAll('.', ',');
}
