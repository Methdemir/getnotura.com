import 'package:decimal/decimal.dart';
import 'package:intl/intl.dart';

import '../../core/core.dart';

/// VUK 112/3 kapsamındaki ikmalen, re'sen veya idarece tarh edilen verginin faizi.
class GecikmeFaiziCalculator implements TaxCalculator {
  const GecikmeFaiziCalculator();

  static const fieldAnapara = 'anapara';
  static const fieldVade = 'vade_tarihi';
  static const fieldBitis = 'bitis_tarihi';
  static final firstSupportedDate = DateTime.utc(2022, 7, 21);

  static final _isoFormat = DateFormat('yyyy-MM-dd', 'en_US');
  static final _dayFormat = DateFormat('dd.MM.yyyy', 'en_US');

  @override
  String get taxType => 'GECIKME_FAIZI';

  @override
  String get ruleType => 'gecikme_zammi';

  @override
  ValidationResult validate(Map<String, dynamic> input) {
    final ti = TaxInput(input);
    final errors = ValidationBuilder();
    final principal = ti.decimal(fieldAnapara);
    if (principal == null || MoneyPolicy.round(principal) <= Decimal.zero) {
      errors.add(fieldAnapara, 'En az 0,01 TL tutarında vergi aslı girin.');
    }
    final due = _parseDate(ti.text(fieldVade));
    if (due == null) {
      errors.add(fieldVade, 'Verginin normal vade tarihini girin.');
    } else if (due.isBefore(firstSupportedDate)) {
      errors.add(fieldVade, 'Oran tablosu 21 Temmuz 2022’den başlar.');
    }
    final end = _parseDate(ti.text(fieldBitis));
    if (end == null) {
      errors.add(fieldBitis, 'Faizin sona erdiği tarihi girin.');
    } else if (due != null && end.isBefore(due)) {
      errors.add(fieldBitis, 'Bitiş tarihi normal vadeden önce olamaz.');
    }
    return errors.build();
  }

  @override
  TaxResult calculate(Map<String, dynamic> input, RuleSet rules) {
    final validation = validate(input);
    if (!validation.isValid) throw TaxInputException(validation);
    final raw = rules['donemler'];
    if (rules.type != ruleType || raw is! List<dynamic>) {
      throw const RuleFormatException('Gecikme faizi oranları yüklenemedi.');
    }
    final timeline = RateTimeline.fromJson(raw, name: 'gecikme faizi');
    final ti = TaxInput(input);
    final principal = MoneyPolicy.round(ti.decimal(fieldAnapara)!);
    final due = _parseDate(ti.text(fieldVade))!;
    final end = _parseDate(ti.text(fieldBitis))!;
    if (due.year > rules.year) {
      throw TaxInputException(
        ValidationResult.single(
          fieldVade,
          '${rules.year} sonrasına ait oranlar doğrulanmadı.',
        ),
      );
    }
    timeline.at(due);
    timeline.at(end);

    final periods = <RatePeriod, ({DateTime start, DateTime end, int count})>{};
    var start = due;
    var next = _monthAnniversary(due, 1);
    for (var month = 1; !next.isAfter(end); month++) {
      // GİB, tam ayı başlangıç günündeki oranla hesaplar. Kısa aylar
      // sonraki ayların asıl vade gününü değiştirmez.
      if (start.year > rules.year) {
        throw TaxInputException(
          ValidationResult.single(
            fieldBitis,
            '${rules.year} sonrasına ait oranlar doğrulanmadı.',
          ),
        );
      }
      final period = timeline.at(start);
      final previous = periods[period];
      periods[period] = (
        start: previous?.start ?? start,
        end: next,
        count: (previous?.count ?? 0) + 1,
      );
      start = next;
      next = _monthAnniversary(due, month + 1);
    }

    final lines = <LineItem>[];
    var unroundedTotal = Decimal.zero;
    var total = Decimal.zero;
    var totalMonths = 0;
    for (final entry in periods.entries) {
      final months = entry.value;
      final monthlyPercent = entry.key.decimal('aylik_oran');
      if (monthlyPercent <= Decimal.zero) {
        throw const RuleFormatException('Gecikme faizi oranı geçersiz.');
      }
      totalMonths += months.count;
      unroundedTotal +=
          principal * monthlyPercent.shift(-2) * Decimal.fromInt(months.count);
      final roundedTotal = MoneyPolicy.round(unroundedTotal);
      final percent = monthlyPercent.toString().replaceAll('.', ',');
      lines.add(
        LineItem(
          label:
              '${_dayFormat.format(months.start)}–'
              '${_dayFormat.format(months.end)}',
          amount: roundedTotal - total,
          kind: LineItemKind.subtotal,
          note: '${months.count} tam ay · aylık %$percent',
        ),
      );
      total = roundedTotal;
    }

    const source = 'VUK md. 112/3 ve 6183 sayılı Kanun md. 51';
    final leftoverDays = end.difference(start).inDays;
    lines.add(
      LineItem(
        label: 'Toplam gecikme faizi',
        amount: total,
        kind: LineItemKind.finalAmount,
        note: '$source. Ayı tamamlamayan $leftoverDays gün hesaba katılmadı.',
      ),
    );
    return TaxResult(
      taxType: taxType,
      year: end.year,
      taxBase: principal,
      lineItems: lines,
      total: principal + total,
      ruleVersion: rules.version,
      meta: {
        fieldVade: _isoFormat.format(due),
        fieldBitis: _isoFormat.format(end),
        'tam_ay': totalMonths,
        'artik_gun': leftoverDays,
        'toplam_faiz': total.toString(),
        'kaynak': source,
      },
    );
  }

  static DateTime _monthAnniversary(DateTime due, int months) {
    final month = DateTime.utc(due.year, due.month + months);
    final lastDay = DateTime.utc(month.year, month.month + 1, 0).day;
    final day = due.day < lastDay ? due.day : lastDay;
    return DateTime.utc(month.year, month.month, day);
  }

  static DateTime? _parseDate(String? value) {
    if (value == null) return null;
    final date = _isoFormat.tryParseStrict(value, true);
    return date != null && _isoFormat.format(date) == value ? date : null;
  }
}
