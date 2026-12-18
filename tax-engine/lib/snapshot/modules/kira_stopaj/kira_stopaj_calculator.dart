import 'package:decimal/decimal.dart';
import 'package:intl/intl.dart';

import '../../core/core.dart';

/// GVK 94/5-a kapsamına giren iş yeri kira ödemesindeki tevkifatı hesaplar.
class KiraStopajCalculator implements TaxCalculator {
  const KiraStopajCalculator();

  static const rulesYear = 2026;
  static const fieldOdemeTarihi = 'odeme_tarihi';
  static const fieldIslem = 'islem';
  static const fieldTutar = 'tutar';
  static const brut = 'brut';
  static const net = 'net';
  static const stopaj = 'stopaj';

  static final firstSupportedDate = DateTime.utc(2009, 2, 3);
  static final lastSupportedDate = DateTime.utc(rulesYear, 12, 31);

  static final _dateFormat = DateFormat('yyyy-MM-dd');

  @override
  String get taxType => 'KIRA_STOPAJ';

  @override
  String get ruleType => 'kira_stopaj';

  @override
  ValidationResult validate(Map<String, dynamic> input) {
    final ti = TaxInput(input);
    final errors = ValidationBuilder();
    final date = _date(ti);
    if (date == null) {
      errors.add(fieldOdemeTarihi, 'Ödeme tarihini girin.');
    } else if (date.isBefore(firstSupportedDate) ||
        date.isAfter(lastSupportedDate)) {
      errors.add(
        fieldOdemeTarihi,
        'Ödeme tarihi 3 Şubat 2009 ile 31 Aralık $rulesYear arasında olmalı.',
      );
    }
    if (!{brut, net, stopaj}.contains(ti.text(fieldIslem))) {
      errors.add(fieldIslem, 'Brüt kira, net kira veya stopaj tutarını seçin.');
    }
    final tutar = ti.decimal(fieldTutar);
    if (tutar == null || tutar < Decimal.zero) {
      errors.add(fieldTutar, 'Sıfır veya pozitif bir tutar girin.');
    }
    return errors.build();
  }

  @override
  TaxResult calculate(Map<String, dynamic> input, RuleSet rules) {
    final validation = validate(input);
    if (!validation.isValid) throw TaxInputException(validation);
    if (rules.type != ruleType || rules.year != rulesYear) {
      throw const RuleFormatException('Kira stopajı oranları yüklenemedi.');
    }
    final raw = rules['donemler'];
    if (raw is! List) {
      throw const RuleFormatException('Kira stopajı oran dönemleri eksik.');
    }
    final ti = TaxInput(input);
    final date = _date(ti)!;
    final period = RateTimeline.fromJson(raw, name: 'kira stopajı').at(date);
    final oran = period.decimal('oran');
    if (oran <= Decimal.zero || oran >= Decimal.one) {
      throw const RuleFormatException('Kira stopajı oranı geçersiz.');
    }
    final tutar = MoneyPolicy.round(ti.decimal(fieldTutar)!);
    final islem = ti.text(fieldIslem)!;
    final brutKira = switch (islem) {
      net => MoneyPolicy.fromRational(tutar / (Decimal.one - oran)),
      stopaj => MoneyPolicy.fromRational(tutar / oran),
      _ => tutar,
    };
    final kesinti = switch (islem) {
      net => brutKira - tutar,
      stopaj => tutar,
      _ => MoneyPolicy.round(brutKira * oran),
    };
    final netKira = brutKira - kesinti;
    final yuzde = oran * Decimal.fromInt(100);
    return TaxResult(
      taxType: taxType,
      year: date.year,
      taxBase: brutKira,
      lineItems: [
        LineItem(label: 'Brüt kira', amount: brutKira, kind: LineItemKind.base),
        LineItem(
          label: 'Net kira',
          amount: netKira,
          kind: LineItemKind.subtotal,
        ),
        LineItem(
          label: 'Kira stopajı',
          amount: kesinti,
          kind: LineItemKind.finalAmount,
          note: '%$yuzde · ${period.source}',
        ),
      ],
      total: kesinti,
      ruleVersion: rules.version,
      meta: {
        fieldOdemeTarihi: ti.text(fieldOdemeTarihi),
        fieldIslem: islem,
        'oran': oran.toString(),
        'net_kira': netKira.toString(),
        'kaynak': period.source,
      },
    );
  }

  static DateTime? _date(TaxInput input) {
    final value = input.text(fieldOdemeTarihi);
    if (value == null) return null;
    final date = _dateFormat.tryParseStrict(value, true);
    return date != null && _dateFormat.format(date) == value ? date : null;
  }
}
