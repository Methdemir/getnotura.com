import 'package:decimal/decimal.dart';
import 'package:intl/intl.dart';
import 'package:rational/rational.dart';

import '../../core/core.dart';

/// 6183 m.48 kapsamında onaylı taksitlere uygulanacak basit faiz.
class TecilFaiziCalculator implements TaxCalculator {
  const TecilFaiziCalculator();

  static const modes = {
    'genel': 'Genel tecil (6183/48)',
    'b21_yeni': 'Seri B/21 kapsamında kabul edilen başvuru',
    'b21_gecis': '3 Aralık 2026’da yürürlükte olan uygun plan',
  };
  static final firstApplication = DateTime.utc(2025, 11, 13);
  static const maxPaymentRows = 72;
  static final _b21Start = DateTime.utc(2026, 12, 3);
  static final _b21ApplicationLimit = DateTime.utc(2027, 2, 5);
  static final _b21MaturityLimit = DateTime.utc(2026, 11, 30);
  static final _iso = DateFormat('yyyy-MM-dd', 'en_US');
  static final _displayDate = DateFormat('dd.MM.yyyy', 'en_US');
  static const _day = Duration(days: 1);

  @override
  String get taxType => 'TECIL_FAIZI';
  @override
  String get ruleType => 'tecil_faizi';

  @override
  ValidationResult validate(Map<String, dynamic> input) {
    final values = TaxInput(input);
    final errors = ValidationBuilder();
    final mode = values.text('tecil_turu');
    final due = _date(values, 'vade_tarihi');
    final applied = _date(values, 'basvuru_tarihi');
    errors.check(
      !modes.containsKey(mode),
      'tecil_turu',
      'Tecil kapsamını seçin.',
    );
    errors.check(due == null, 'vade_tarihi', 'Borcun normal vadesini girin.');
    if (applied == null || applied.isBefore(firstApplication)) {
      errors.add(
        'basvuru_tarihi',
        '13.11.2025 veya sonrasındaki başvuru tarihini girin.',
      );
    } else if (mode == 'b21_yeni' &&
        (applied.isBefore(_b21Start) ||
            applied.isAfter(_b21ApplicationLimit))) {
      errors.add(
        'basvuru_tarihi',
        'B/21 başvuru dönemi 03.12.2026–05.02.2027.',
      );
    } else if (mode == 'b21_gecis' && !applied.isBefore(_b21Start)) {
      errors.add(
        'basvuru_tarihi',
        'Mevcut plan için ilk başvuru 03.12.2026’dan önce olmalı.',
      );
    }
    if (mode == 'b21_yeni' && due != null && due.isAfter(_b21MaturityLimit)) {
      errors.add(
        'vade_tarihi',
        'Yeni B/21 kapsamındaki borcun vadesi en geç 30.11.2026 olmalı.',
      );
    }
    final rows = values.raw['taksitler'];
    if (!values.raw.containsKey('taksitler')) {
      _validatePayment(values, applied, errors);
    } else if (rows is! List<dynamic> ||
        rows.isEmpty ||
        rows.length > maxPaymentRows) {
      errors.add('taksitler', '1 ile $maxPaymentRows arasında taksit girin.');
    } else {
      for (final (index, row) in rows.indexed) {
        if (row is! Map<String, dynamic>) {
          errors.add(
            'taksitler',
            '${index + 1}. taksidin veri biçimi geçersiz.',
          );
          continue;
        }
        _validatePayment(
          TaxInput(row),
          applied,
          errors,
          prefix: 'taksitler.$index.',
        );
      }
    }
    return errors.build();
  }

  static void _validatePayment(
    TaxInput values,
    DateTime? applied,
    ValidationBuilder errors, {
    String prefix = '',
  }) {
    final amount = values.decimal('taksit_tutari');
    errors.check(
      amount == null || MoneyPolicy.round(amount) <= Decimal.zero,
      '${prefix}taksit_tutari',
      'En az 0,01 TL anapara tutarı girin.',
    );
    final paid = _date(values, 'odeme_tarihi');
    errors.check(
      paid == null || (applied != null && paid.isBefore(applied)),
      '${prefix}odeme_tarihi',
      'Başvuru günü veya sonrasındaki ödeme tarihini girin.',
    );
  }

  @override
  TaxResult calculate(Map<String, dynamic> input, RuleSet rules) {
    final validation = validate(input);
    if (!validation.isValid) throw TaxInputException(validation);
    final raw = rules['donemler'];
    if (rules.type != ruleType || raw is! List<dynamic>) {
      throw const RuleFormatException('Tecil oranları okunamadı.');
    }
    final general = RateTimeline.fromJson(raw, name: 'tecil faizi');
    final observedThrough = _iso.parseStrict(
      rules['oran_kontrol_tarihi'] as String,
      true,
    );
    final values = TaxInput(input);
    final mode = values.text('tecil_turu')!;
    final due = _date(values, 'vade_tarihi')!;
    final applied = _date(values, 'basvuru_tarihi')!;
    final start = applied.isAfter(due) ? applied : due.add(_day);
    final isPlan = input.containsKey('taksitler');
    final rows = isPlan
        ? (input['taksitler'] as List<dynamic>).cast<Map<String, dynamic>>()
        : [input];
    var totalPrincipal = Decimal.zero;
    var totalInterest = Decimal.zero;
    DateTime? lastPayment;
    final lines = <LineItem>[];
    final breakdown = <Map<String, Object>>[];
    for (final (index, row) in rows.indexed) {
      final payment = TaxInput(row);
      final date = _date(payment, 'odeme_tarihi')!;
      // B/21 için doğrulanmış özel oran korunur. Genel tecilde
      // son oranı yeni yıla kendiliğinden taşımayız.
      if (mode == 'genel' && date.year > rules.year) {
        throw TaxInputException(
          ValidationResult.single(
            isPlan ? 'taksitler.$index.odeme_tarihi' : 'odeme_tarihi',
            '${rules.year} sonrası genel tecil oranı doğrulanmadı.',
          ),
        );
      }
      final principal = MoneyPolicy.round(payment.decimal('taksit_tutari')!);
      final segments = _interestSegments(
        rules,
        general,
        mode,
        start,
        date,
        principal,
      );
      final interest = segments.fold(
        Decimal.zero,
        (sum, item) => sum + item.amount,
      );
      totalPrincipal += principal;
      totalInterest += interest;
      if (lastPayment == null || date.isAfter(lastPayment)) lastPayment = date;
      if (isPlan) {
        lines.add(
          LineItem(
            label: '${index + 1}. taksit · ${_displayDate.format(date)}',
            amount: principal + interest,
            kind: LineItemKind.subtotal,
            note:
                'Anapara ${MoneyPolicy.format(principal)} · Faiz ${MoneyPolicy.format(interest)}',
          ),
        );
        breakdown.add({
          'odeme_tarihi': _iso.format(date),
          'anapara': principal.toString(),
          'faiz': interest.toString(),
          'toplam': (principal + interest).toString(),
        });
      } else {
        lines.addAll(segments);
      }
    }
    lines.insert(
      0,
      LineItem(
        label: isPlan ? 'Plan anaparası' : 'Taksit anaparası',
        amount: totalPrincipal,
        kind: LineItemKind.base,
      ),
    );
    lines.add(
      LineItem(
        label: isPlan ? 'Toplam tecil faizi' : 'Tecil faizi',
        amount: totalInterest,
        kind: LineItemKind.finalAmount,
      ),
    );
    return TaxResult(
      taxType: taxType,
      year: lastPayment!.year,
      taxBase: totalPrincipal,
      lineItems: lines,
      total: totalPrincipal + totalInterest,
      ruleVersion: rules.version,
      meta: {
        'estimated': true,
        if (isPlan) 'taksitler': breakdown,
        'assumptions': [
          if (isPlan)
            'Aynı borca ait, kurumca onaylanan taksit anaparaları kullanıldı. '
                'Faiz her taksit için kendi ödeme tarihine kadar hesaplandı. '
                'Hesap plan uygunluğunu veya ihlal durumunu değerlendirmez.'
          else
            'Onaylı planın şartlarına uygun tek taksit. Kurumun belirlediği taksit anaparası kullanıldı.',
          if (mode == 'genel' && lastPayment.isAfter(observedThrough))
            'İleri tarih için son yayımlanan oran geçerli kabul edildi.',
          'Hesap dayanağı 6183/48, Seri A/1 ve ${mode == 'genel' ? 'Seri C/10' : 'Seri B/21'}.',
        ],
      },
    );
  }

  List<LineItem> _interestSegments(
    RuleSet rules,
    RateTimeline general,
    String mode,
    DateTime start,
    DateTime paid,
    Decimal principal,
  ) {
    final periods = <({DateTime start, DateTime end, Decimal rate})>[];
    final end = paid.add(_day);
    var date = start;
    while (date.isBefore(end)) {
      final period = general.at(date);
      var next = period.end?.add(_day) ?? end;
      var rate = period.decimal('yillik_oran');
      if (mode == 'b21_yeni' ||
          (mode == 'b21_gecis' && !date.isBefore(_b21Start))) {
        final rateValue = rules['b21_yillik_oran'];
        if (rateValue is! String) {
          throw const RuleFormatException('B/21 tecil oranı okunamadı.');
        }
        rate = Decimal.parse(rateValue);
        next = end;
      } else if (mode == 'b21_gecis' && next.isAfter(_b21Start)) {
        next = _b21Start;
      }
      if (next.isAfter(end)) next = end;
      periods.add((start: date, end: next, rate: rate));
      date = next;
    }
    var numerator = Decimal.zero;
    var interest = Decimal.zero;
    final lines = <LineItem>[];
    for (final period in periods) {
      final days = period.end.difference(period.start).inDays;
      numerator += principal * period.rate * Decimal.fromInt(days);
      final rounded = MoneyPolicy.fromRational(
        numerator.toRational() / Rational.fromInt(36000),
      );
      lines.add(
        LineItem(
          label:
              '${_displayDate.format(period.start)}–${_displayDate.format(period.end.subtract(_day))}',
          amount: rounded - interest,
          kind: LineItemKind.subtotal,
          note: '$days gün · yıllık %${period.rate}',
        ),
      );
      interest = rounded;
    }
    return lines;
  }

  static DateTime? _date(TaxInput values, String key) {
    final text = values.text(key);
    if (text == null) return null;
    final date = _iso.tryParseStrict(text, true);
    return date != null && _iso.format(date) == text ? date : null;
  }
}
