import 'package:decimal/decimal.dart';

import '../../core/core.dart';

/// GVK 103'teki tarifeyi kullanıcının verdiği yıllık matraha uygular.
class GelirVergisiCalculator implements TaxCalculator {
  const GelirVergisiCalculator();

  static const supportedYears = {2025, 2026};
  static const fieldYil = 'yil';
  static const fieldGelirTuru = 'gelir_turu';
  static const fieldMatrah = 'matrah';
  static const ucret = 'ucret';
  static const ucretDisi = 'ucret_disi';

  @override
  String get taxType => 'GELIR_VERGISI';

  @override
  String get ruleType => 'gelir_vergisi';

  @override
  ValidationResult validate(Map<String, dynamic> input) {
    final ti = TaxInput(input);
    final errors = ValidationBuilder();
    final yil = int.tryParse(ti.text(fieldYil) ?? '');
    if (yil == null || !supportedYears.contains(yil)) {
      errors.add(fieldYil, '2025 veya 2026 gelir yılını seçin.');
    }
    final tur = ti.text(fieldGelirTuru);
    if (tur != ucret && tur != ucretDisi) {
      errors.add(fieldGelirTuru, 'Ücret veya ücret dışı geliri seçin.');
    }
    final matrah = ti.decimal(fieldMatrah);
    if (matrah == null || matrah < Decimal.zero) {
      errors.add(fieldMatrah, 'Sıfır veya pozitif bir yıllık matrah girin.');
    }
    return errors.build();
  }

  @override
  TaxResult calculate(Map<String, dynamic> input, RuleSet rules) {
    final validation = validate(input);
    if (!validation.isValid) throw TaxInputException(validation);
    final ti = TaxInput(input);
    final yil = ti.integer(fieldYil)!;
    if (rules.type != ruleType || rules.year != yil) {
      throw RuleFormatException('$yil gelir vergisi tarifesi yüklenemedi.');
    }

    return calculateTariff(
      ti.decimal(fieldMatrah)!,
      ti.text(fieldGelirTuru)!,
      rules,
    );
  }

  /// Arşiv dönemleri dahil doğrulanmış matrahı verilen tarifeye uygular.
  static TaxResult calculateTariff(Decimal amount, String tur, RuleSet rules) {
    final yil = rules.year;
    final tarifeler = rules['tarifeler'];
    final tarife = tarifeler is Map<String, dynamic> ? tarifeler[tur] : null;
    if (tarife is! List<Object?> || tarife.isEmpty) {
      throw RuleFormatException('${rules.version}: Gelir tarifesi bulunamadı.');
    }

    final matrah = MoneyPolicy.round(amount);
    final lines = <LineItem>[
      LineItem(
        label: 'Yıllık vergi matrahı',
        amount: matrah,
        kind: LineItemKind.base,
      ),
    ];
    var toplam = Decimal.zero;
    var alt = Decimal.zero;
    for (var index = 0; index < tarife.length; index++) {
      final dilim = tarife[index];
      if (dilim is! Map<String, dynamic> || !dilim.containsKey('ust')) {
        throw RuleFormatException('${rules.version}: Gelir tarifesi biçimsiz.');
      }
      final ust = Decimal.tryParse('${dilim['ust']}');
      final oran = Decimal.tryParse('${dilim['oran']}');
      if (oran == null ||
          oran <= Decimal.zero ||
          oran > Decimal.one ||
          (index == tarife.length - 1
              ? dilim['ust'] != null
              : ust == null || ust <= alt)) {
        throw RuleFormatException('${rules.version}: Gelir tarifesi biçimsiz.');
      }
      if (matrah > alt) {
        final kismiMatrah = (ust == null || matrah < ust ? matrah : ust) - alt;
        final vergi = MoneyPolicy.round(kismiMatrah * oran);
        toplam += vergi;
        lines.add(
          LineItem(
            label: '%${oran * Decimal.fromInt(100)} vergi dilimi',
            amount: vergi,
            kind: LineItemKind.subtotal,
            note: 'Bu dilime düşen matrah ${MoneyPolicy.format(kismiMatrah)}',
          ),
        );
      }
      if (ust != null) alt = ust;
    }

    final kaynak = rules['kaynak'] as String;
    lines.add(
      LineItem(
        label: 'Tarifeye göre gelir vergisi',
        amount: toplam,
        kind: LineItemKind.finalAmount,
        note:
            '$kaynak. Girilen matrah esas alınır. İstisna, indirim ve mahsup uygulanmaz.',
      ),
    );
    return TaxResult(
      taxType: const GelirVergisiCalculator().taxType,
      year: yil,
      taxBase: matrah,
      lineItems: lines,
      total: toplam,
      ruleVersion: rules.version,
      meta: {fieldGelirTuru: tur, 'kaynak': kaynak},
    );
  }
}
