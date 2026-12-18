import 'package:decimal/decimal.dart';
import 'package:rational/rational.dart';

import '../../core/core.dart';

/// Kullanıcının belirlediği oranlarla e-SMM tutarlarını ayrıştırır.
class SmmCalculator implements TaxCalculator {
  const SmmCalculator();

  static const profModes = <String, String>{
    'brut': 'Brüt ücret',
    'net_ucret': 'Net ücret (KDV hariç)',
    'tahsilat': 'Net tahsilat',
  };
  static const stopajRates = [0, 17, 20];
  static const vatRates = [0, 1, 10, 20];

  @override
  String get taxType => 'SMM';
  @override
  String get ruleType => 'smm';

  @override
  ValidationResult validate(Map<String, dynamic> input) {
    final values = TaxInput(input);
    final errors = ValidationBuilder();
    final amount = values.decimal('tutar');
    errors.check(
      amount == null || amount < Decimal.zero,
      'tutar',
      'Sıfır veya pozitif bir tutar girin.',
    );
    errors.check(
      !profModes.containsKey(values.text('islem')),
      'islem',
      'Bildiğiniz tutarın türünü seçin.',
    );
    errors.check(
      !stopajRates.contains(values.integer('stopaj_orani')),
      'stopaj_orani',
      'Gelir vergisi stopaj oranını seçin.',
    );
    errors.check(
      !vatRates.contains(values.integer('kdv_orani')),
      'kdv_orani',
      'KDV oranını seçin.',
    );
    final withheld = values.integer('kdv_tevkifat_payi');
    errors.check(
      withheld == null ||
          withheld < 0 ||
          withheld > 10 ||
          (values.integer('kdv_orani') == 0 && withheld != 0),
      'kdv_tevkifat_payi',
      'KDV tevkifat payını seçin. KDV yoksa pay sıfır olmalı.',
    );
    return errors.build();
  }

  @override
  TaxResult calculate(Map<String, dynamic> input, RuleSet rules) {
    final validation = validate(input);
    if (!validation.isValid) throw TaxInputException(validation);
    final values = TaxInput(input);
    final stopajRate = values.integer('stopaj_orani')!;
    final vatRate = values.integer('kdv_orani')!;
    if (rules.type != ruleType ||
        rules.year != 2026 ||
        !(rules['gelir_stopaj_oranlari'] as List).contains(stopajRate) ||
        !(rules['kdv_oranlari'] as List).contains(vatRate)) {
      throw const RuleFormatException(
        'Serbest meslek makbuzu oranları yüklenemedi.',
      );
    }
    final stopaj = Rational.fromInt(stopajRate) / Rational.fromInt(100);
    final vat = Rational.fromInt(vatRate) / Rational.fromInt(100);
    final share =
        Rational.fromInt(values.integer('kdv_tevkifat_payi')!) /
        Rational.fromInt(10);
    final mode = values.text('islem')!;
    final amount = MoneyPolicy.round(values.decimal('tutar')!);

    ({Decimal gv, Decimal kdv, Decimal kesilenKdv, Decimal net, Decimal paid})
    split(Decimal gross) {
      final gv = MoneyPolicy.fromRational(gross.toRational() * stopaj);
      final kdv = MoneyPolicy.fromRational(gross.toRational() * vat);
      final kesilenKdv = MoneyPolicy.fromRational(kdv.toRational() * share);
      return (
        gv: gv,
        kdv: kdv,
        kesilenKdv: kesilenKdv,
        net: gross - gv,
        paid: gross - gv + kdv - kesilenKdv,
      );
    }

    var gross = amount;
    if (mode != 'brut') {
      final multiplier =
          Rational.one -
          stopaj +
          (mode == 'tahsilat' ? vat * (Rational.one - share) : Rational.zero);
      final estimate = MoneyPolicy.fromRational(
        amount.toRational() / multiplier,
      );
      final cent = Decimal.parse('0.01');
      final match =
          [
            estimate,
            estimate + cent,
            estimate - cent,
            estimate + cent + cent,
            estimate - cent - cent,
          ].where((candidate) {
            if (candidate < Decimal.zero) return false;
            final parts = split(candidate);
            return (mode == 'net_ucret' ? parts.net : parts.paid) == amount;
          }).firstOrNull;
      if (match == null) {
        throw TaxInputException(
          ValidationResult.single(
            'tutar',
            'Bu tutar seçilen oranlarla kuruşu kuruşuna oluşmuyor. Brüt ücretle hesaplayın.',
          ),
        );
      }
      gross = match;
    }

    final parts = split(gross);
    return TaxResult(
      taxType: taxType,
      year: rules.year,
      taxBase: gross,
      lineItems: [
        LineItem(label: 'Brüt ücret', amount: gross, kind: LineItemKind.base),
        LineItem(
          label: 'Gelir vergisi stopajı',
          amount: parts.gv,
          kind: LineItemKind.deduction,
          note: '%$stopajRate',
        ),
        LineItem(
          label: 'Net ücret (KDV hariç)',
          amount: parts.net,
          kind: LineItemKind.subtotal,
        ),
        LineItem(
          label: 'Hesaplanan KDV',
          amount: parts.kdv,
          kind: LineItemKind.subtotal,
          note: '%$vatRate',
        ),
        LineItem(
          label: 'Alıcının tevkif ettiği KDV',
          amount: parts.kesilenKdv,
          kind: LineItemKind.deduction,
        ),
        LineItem(
          label: 'Net tahsilat',
          amount: parts.paid,
          kind: LineItemKind.finalAmount,
        ),
      ],
      total: parts.paid,
      ruleVersion: rules.version,
      meta: {'kaynak': rules['kaynak']},
    );
  }
}
