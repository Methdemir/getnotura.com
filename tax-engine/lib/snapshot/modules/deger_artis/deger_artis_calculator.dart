import 'package:decimal/decimal.dart';

import '../../core/core.dart';
import '../gelir_vergisi/gelir_vergisi_calculator.dart';

/// Tam mükellef gerçek kişinin tek bir satışının yıllık vergiye etkisi.
/// Tüm tutarlar aynı kişinin payına düşen tutarlardır.
class DegerArtisCalculator implements TaxCalculator {
  const DegerArtisCalculator();
  static const supportedYears = {2020, 2021, 2022, 2023, 2024, 2025, 2026};

  @override
  String get taxType => 'DEGER_ARTIS';
  @override
  String get ruleType => 'deger_artis';

  static RuleSet withTariff(RuleSet rules, RuleSet tariff) => RuleSet(
    type: rules.type,
    year: rules.year,
    version: '${rules.version}+${tariff.version}',
    data: {...rules.data, 'tarife': tariff},
  );

  static DateTime? _date(String? raw) {
    if (raw == null || !RegExp(r'^\d{4}-\d{2}-\d{2}$').hasMatch(raw)) {
      return null;
    }
    final date = DateTime.tryParse('${raw}T00:00:00Z');
    if (date == null || date.year < 1 || !_iso(date).startsWith(raw)) {
      return null;
    }
    return date;
  }

  static String _iso(DateTime d) => d.toIso8601String().substring(0, 10);
  static DateTime _limit(DateTime d) {
    final result = DateTime.utc(d.year + 5, d.month, d.day);
    return result.month == d.month ? result : DateTime.utc(d.year + 5, 2, 28);
  }

  @override
  ValidationResult validate(Map<String, dynamic> input) {
    final ti = TaxInput(input);
    final errors = ValidationBuilder();
    final start = _date(ti.text('alis_tarihi'));
    final end = _date(ti.text('satis_tarihi'));
    final mode = ti.text('edinim');
    if (mode != 'bedelli' && mode != 'ivazsiz') {
      errors.add(
        'edinim',
        mode == 'ticari'
            ? 'Ticari satışta kazanç farklı kurallara tabidir. Bu araç kullanılamaz.'
            : 'Edinim türünü seçin.',
      );
    }
    if (start == null) {
      errors.add('alis_tarihi', 'Geçerli bir iktisap tarihi girin.');
    }
    if (end == null || !supportedYears.contains(end.year)) {
      errors.add(
        'satis_tarihi',
        '2020–2026 döneminde geçerli bir satış tarihi girin.',
      );
    } else if (start != null) {
      if (end.isBefore(start)) {
        errors.add('satis_tarihi', 'Satış tarihi iktisaptan önce olamaz.');
      } else if (mode == 'bedelli' && end == _limit(start)) {
        errors.add(
          'satis_tarihi',
          'Tam beşinci yıl dönümünde süre sınırını vergi dairesinden teyit edin. Otomatik sonuç verilmez.',
        );
      } else if (mode == 'bedelli' && end.isBefore(_limit(start))) {
        for (final key in const [
          'alis',
          'satis',
          'gider',
          'diger_kazanc',
          'diger_matrah',
        ]) {
          final required = key == 'alis' || key == 'satis';
          if (!required && (ti.text(key) ?? '').isEmpty) continue;
          final value = ti.decimal(key);
          if (value == null ||
              value < Decimal.zero ||
              (required && value == Decimal.zero) ||
              MoneyPolicy.round(value) != value) {
            errors.add(
              key,
              required
                  ? 'Sıfırdan büyük bir tutar girin (en fazla iki ondalık).'
                  : 'Negatif olmayan bir tutar girin (en fazla iki ondalık).',
            );
          }
        }
      }
    }
    return errors.build();
  }

  RuleSet _tariff(RuleSet rules, int year) {
    final attached = rules['tarife'];
    if (attached is RuleSet &&
        attached.year == year &&
        attached.type == 'gelir_vergisi') {
      return attached;
    }
    final limits = (rules['arsiv_ust'] as Map<String, dynamic>?)?['$year'];
    final rates = rules['arsiv_oran'];
    if (limits is! List<Object?> ||
        rates is! List<Object?> ||
        limits.length + 1 != rates.length) {
      throw RuleFormatException(
        '$year için ücret dışı gelir tarifesi bulunamadı.',
      );
    }
    return RuleSet(
      type: 'gelir_vergisi',
      year: year,
      version: rules.version,
      data: {
        'kaynak': rules['kaynak'],
        'tarifeler': <String, dynamic>{
          'ucret_disi': [
            for (final (i, rate) in rates.indexed)
              <String, dynamic>{
                'oran': rate,
                'ust': i == limits.length ? null : limits[i],
              },
          ],
        },
      },
    );
  }

  Decimal _index(RuleSet rules, DateTime date) {
    final months = (rules['yi_ufe'] as Map<String, dynamic>?)?['${date.year}'];
    if (months is List<Object?> && months.length >= date.month) {
      final n = Decimal.tryParse('${months[date.month - 1]}');
      if (n != null && n > Decimal.zero) return n;
    }
    throw RuleFormatException(
      '${_iso(date).substring(0, 7)} Yİ-ÜFE endeksi bulunamadı.',
    );
  }

  @override
  TaxResult calculate(Map<String, dynamic> input, RuleSet rules) {
    final validation = validate(input);
    if (!validation.isValid) throw TaxInputException(validation);
    final ti = TaxInput(input);
    final start = _date(ti.text('alis_tarihi'))!;
    final end = _date(ti.text('satis_tarihi'))!;
    final year = end.year;
    if (rules.type != ruleType || year > rules.year) {
      throw RuleFormatException('$year değer artışı kuralları yüklenemedi.');
    }
    final limit = _limit(start);
    final free = ti.text('edinim') == 'ivazsiz';
    final zero = Decimal.zero;
    final meta = <String, dynamic>{
      'sinir_tarihi': _iso(limit),
      'kaynak': rules['kaynak'],
      'endekslendi': false,
    };
    if (free || end.isAfter(limit)) {
      final note = free
          ? 'Miras veya bağış yoluyla karşılıksız edinilen taşınmaz bu kazancın kapsamı dışındadır.'
          : 'Beş yıllık süre geçmiştir. Beşinci yıl dönümü ${_iso(limit)}.';
      return TaxResult(
        taxType: taxType,
        year: year,
        taxBase: zero,
        total: zero,
        ruleVersion: rules.version,
        meta: {...meta, 'durum': free ? 'ivazsiz' : 'sure'},
        lineItems: [
          LineItem(
            label: free ? 'İvazsız edinim' : 'Süre dışında satış',
            amount: zero,
            note: note,
          ),
          LineItem(
            label: 'Bu satışın gelir vergisi',
            amount: zero,
            kind: LineItemKind.finalAmount,
            note: note,
          ),
        ],
      );
    }

    final buy = ti.decimal('alis')!;
    final sell = ti.decimal('satis')!;
    final expenses = ti.decimal('gider') ?? zero;
    final other = ti.decimal('diger_kazanc') ?? zero;
    final base = ti.decimal('diger_matrah') ?? zero;
    final prevBuy = DateTime.utc(start.year, start.month - 1);
    final prevSale = DateTime.utc(end.year, end.month - 1);
    final a = _index(rules, prevBuy);
    final b = _index(rules, prevSale);
    final threshold = rules.getDecimal('endeks_esik');
    final indexed = b >= a * (Decimal.one + threshold);
    final cost = indexed ? MoneyPolicy.fromRational(buy * b / a) : buy;
    final growth = MoneyPolicy.fromRational((b - a) * Decimal.fromInt(100) / a);
    final gain = sell - cost - expenses;
    final exemption = Decimal.tryParse(
      '${(rules['istisna'] as Map<String, dynamic>?)?['$year']}',
    );
    if (exemption == null || exemption <= zero) {
      throw RuleFormatException('$year istisnası bulunamadı.');
    }
    Decimal positive(Decimal n) => n > zero ? n : zero;
    final available = positive(exemption - other);
    final taxable = positive(gain - available);
    final applied = positive(gain) - taxable;
    final prior = base + positive(other - exemption);
    final tariff = _tariff(rules, year);
    Decimal tax(Decimal n) => GelirVergisiCalculator.calculateTariff(
      n,
      GelirVergisiCalculator.ucretDisi,
      tariff,
    ).total;
    final before = tax(prior);
    final after = tax(prior + taxable);
    final total = after - before;
    String fmt(Decimal d) => MoneyPolicy.format(d, withSymbol: false);
    final reason = gain <= zero
        ? 'Satıştan pozitif kazanç doğmadı. Zarar diğer gelirlerden düşülmedi.'
        : taxable == zero
        ? 'Kalan yıllık istisna kazancın tamamını karşılıyor.'
        : 'Ücret dışı tarife uygulandı. Damga vergisi ve mahsuplar hariç.';
    return TaxResult(
      taxType: taxType,
      year: year,
      taxBase: taxable,
      total: total,
      ruleVersion: rules.version,
      meta: {
        ...meta,
        'durum': gain <= zero
            ? 'zarar'
            : taxable == zero
            ? 'istisna'
            : 'vergi',
        'endekslendi': indexed,
        'maliyet': '$cost',
        'safi_kazanc': '$gain',
        'istisna': '$applied',
        'endeks_alis': '$a',
        'endeks_satis': '$b',
        'artis_yuzde': '$growth',
      },
      lineItems: [
        LineItem(label: 'Satış bedeli', amount: sell, kind: LineItemKind.base),
        LineItem(
          label: 'Alış bedeli',
          amount: buy,
          note:
              'Yİ-ÜFE ${_iso(prevBuy).substring(0, 7)} → ${_iso(prevSale).substring(0, 7)} • ${fmt(a)} → ${fmt(b)}',
        ),
        LineItem(
          label: indexed ? 'Endekslenmiş maliyet' : 'Endekslenmeyen maliyet',
          amount: cost,
          kind: LineItemKind.deduction,
          note:
              'Değişim %${fmt(growth)}. %${threshold * Decimal.fromInt(100)} eşiği yuvarlamadan sınanır.',
        ),
        LineItem(
          label: 'Satıcı gider, vergi ve harçları',
          amount: expenses,
          kind: LineItemKind.deduction,
        ),
        LineItem(
          label: gain < zero ? 'Satış zararı' : 'Safi kazanç',
          amount: gain,
          kind: LineItemKind.subtotal,
        ),
        if (other > zero)
          LineItem(label: 'Aynı yıl diğer safi kazanç', amount: other),
        LineItem(
          label: 'Kullanılan istisna',
          amount: applied,
          kind: LineItemKind.deduction,
          note:
              '$year sınırı ${MoneyPolicy.format(exemption)}. Satış öncesi kalan ${MoneyPolicy.format(available)}.',
        ),
        LineItem(
          label: 'Bu satışın ek matrahı',
          amount: taxable,
          kind: LineItemKind.subtotal,
        ),
        if (prior > zero) ...[
          LineItem(label: 'Satış öncesi toplam matrah', amount: prior),
          LineItem(label: 'Satış dahil yıllık vergi', amount: after),
          LineItem(
            label: 'Satış öncesi yıllık vergi',
            amount: before,
            kind: LineItemKind.deduction,
          ),
        ],
        LineItem(
          label: 'Bu satışın gelir vergisi',
          amount: total,
          kind: LineItemKind.finalAmount,
          note: reason,
        ),
      ],
    );
  }
}
