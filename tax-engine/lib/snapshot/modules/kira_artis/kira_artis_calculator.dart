import 'package:decimal/decimal.dart';
import 'package:intl/intl.dart';

import '../../core/core.dart';

/// TL cinsinden olağan yıllık yenileme. Yeni sözleşme veya rayiç tespiti yapmaz.
class KiraArtisCalculator implements TaxCalculator {
  const KiraArtisCalculator();

  @override
  String get taxType => 'KIRA_ARTIS';
  @override
  String get ruleType => 'kira_artis';

  static final _iso = DateFormat('yyyy-MM-dd');

  @override
  ValidationResult validate(Map<String, dynamic> input) {
    final ti = TaxInput(input);
    final errors = ValidationBuilder();
    final type = ti.text('tur');
    if (!{'konut', 'isyeri'}.contains(type)) {
      errors.add('tur', 'Konut veya çatılı iş yeri seçin.');
    }
    final raw = ti.text('yenileme_tarihi') ?? '';
    final date = _iso.tryParseStrict(raw, true);
    if (date == null || _iso.format(date) != raw) {
      errors.add('yenileme_tarihi', 'Geçerli bir yenileme tarihi girin.');
    } else if (type == 'isyeri' && date.isBefore(DateTime.utc(2020, 7))) {
      errors.add(
        'yenileme_tarihi',
        'Çatılı iş yerleri 1 Temmuz 2020’den itibaren destekleniyor.',
      );
    } else if (date.year < 2019) {
      errors.add(
        'yenileme_tarihi',
        'Konutlar 1 Ocak 2019’dan itibaren destekleniyor.',
      );
    }
    for (final field in ['kira', 'talep', 'sozlesme_orani']) {
      if (field != 'kira' && (ti.text(field) ?? '').trim().isEmpty) continue;
      final v = ti.decimal(field);
      if (field == 'sozlesme_orani') {
        if (v == null || v < Decimal.zero) {
          errors.add(field, 'Sıfır veya pozitif bir yüzde girin.');
        }
      } else if (v == null || v <= Decimal.zero || MoneyPolicy.round(v) != v) {
        errors.add(
          field,
          'En fazla iki ondalık basamaklı, pozitif tutar girin.',
        );
      }
    }
    if (ti.has('bes_yil') && input['bes_yil'] is! bool) {
      errors.add('bes_yil', 'Beş yılın dolup dolmadığını belirtin.');
    }
    return errors.build();
  }

  @override
  TaxResult calculate(Map<String, dynamic> input, RuleSet rules) {
    final validation = validate(input);
    if (!validation.isValid) throw TaxInputException(validation);
    if (rules.type != ruleType ||
        rules['tufe'] is! Map ||
        rules['konut_sinir_baslangic'] is! String ||
        rules['konut_sinir_bitis'] is! String) {
      throw const RuleFormatException('Kira artış kuralları eksik.');
    }
    final ti = TaxInput(input);
    final raw = ti.text('yenileme_tarihi')!;
    final date = _iso.parseStrict(raw, true);
    final month = _iso
        .format(DateTime.utc(date.year, date.month - 1))
        .substring(0, 7);
    final table = rules['tufe'] as Map;
    if (!table.containsKey(month)) {
      final errors = ValidationBuilder()
        ..add(
          'yenileme_tarihi',
          '$month için doğrulanmış TÜFE verisi yok. Tahmin yapılmaz.',
        );
      throw TaxInputException(errors.build());
    }
    final cpi = Decimal.tryParse(table[month].toString());
    final cap = rules.getDecimal('konut_sinir_yuzde');
    if (cpi == null || cpi < Decimal.zero || cap <= Decimal.zero) {
      throw const RuleFormatException('TÜFE veya sınır oranı geçersiz.');
    }
    final temporary =
        ti.text('tur') == 'konut' &&
        raw.compareTo(rules['konut_sinir_baslangic'] as String) >= 0 &&
        raw.compareTo(rules['konut_sinir_bitis'] as String) <= 0;
    final limit = temporary && cap < cpi ? cap : cpi;
    final agreed = ti.decimal('sozlesme_orani');
    final rate = agreed != null && agreed < limit ? agreed : limit;
    final rent = ti.decimal('kira')!;
    final requested = ti.decimal('talep');
    Decimal increase(Decimal percent) =>
        MoneyPolicy.fromRational((rent * percent) / Decimal.fromInt(100));
    final delta = increase(rate);
    final total = rent + delta;
    final ceiling = rent + increase(limit);
    final annual = total * Decimal.fromInt(12);
    final fifth = input['bes_yil'] == true;
    String percent(Decimal d) => '%${d.toString().replaceAll(".", ",")}';
    return TaxResult(
      taxType: taxType,
      year: date.year,
      taxBase: rent,
      total: total,
      ruleVersion: rules.version,
      lineItems: [
        LineItem(
          label: 'Mevcut aylık kira',
          amount: rent,
          kind: LineItemKind.base,
          note: '$month TÜFE · 12 aylık ortalamalara göre ${percent(cpi)}',
        ),
        LineItem(
          label: 'Olağan yenileme tavanı · ${percent(limit)}',
          amount: ceiling,
          note: temporary
              ? 'Konut için geçici ${percent(cap)} sınırı.'
              : 'TBK m.344',
        ),
        LineItem(
          label: 'Aylık artış · ${percent(rate)}',
          amount: delta,
          note: agreed == null
              ? 'Tavan senaryosudur. Kendiliğinden artış doğurmaz.'
              : 'Sözleşme oranı ${percent(agreed)}. Düşük oran esas alındı.',
        ),
        if (requested != null)
          LineItem(
            label: requested == total
                ? 'Talep hesapla aynı'
                : requested > total
                ? 'Talep hesaplanandan yüksek'
                : 'Talep hesaplanandan düşük',
            amount: (requested - total).abs(),
            note: 'Talep edilen aylık kira ${MoneyPolicy.format(requested)}',
          ),
        LineItem(label: '12 aylık kira toplamı', amount: annual),
        LineItem(
          label: 'Yeni aylık kira',
          amount: total,
          kind: LineItemKind.finalAmount,
          note: fifth
              ? 'Beş yıl dolduğunda mahkeme emsal kiraları da dikkate alabilir. Bu tutar rayiç tespiti değildir.'
              : null,
        ),
      ],
      meta: {
        'yenileme_tarihi': raw,
        'tur': ti.text('tur'),
        'bes_yil': fifth,
        'tufe': cpi.toString(),
        'tufe_ayi': month,
        'gecici_sinir': temporary,
        'tavan_orani': limit.toString(),
        'oran': rate.toString(),
        'tavan_kira': ceiling.toString(),
        'artis': delta.toString(),
        'yillik_kira': annual.toString(),
        if (agreed != null) 'sozlesme_orani': agreed.toString(),
        if (requested != null) 'talep_farki': (requested - total).toString(),
      },
    );
  }
}
