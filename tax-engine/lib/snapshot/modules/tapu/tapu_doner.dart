import 'package:decimal/decimal.dart';
import '../../core/core.dart';
import '../../ai/turkish_amounts.dart';

class TapuOffice {
  const TapuOffice(this.id, this.province, this.district, this.coefficient);
  final int id;
  final String province, district;
  final Decimal coefficient;
  String get label => '${displayPlace(province)} / ${displayPlace(district)}';
}

String displayPlace(String text) => text
    .split(' ')
    .map((word) {
      final lower = word
          .replaceAll('I', 'ı')
          .replaceAll('İ', 'i')
          .toLowerCase();
      return lower.isEmpty
          ? lower
          : lower[0].replaceAll('i', 'İ').replaceAll('ı', 'I').toUpperCase() +
                lower.substring(1);
    })
    .join(' ');

/// İl/ilçe seçicilerinde Ç, Ğ, I, İ, Ö, Ş ve Ü Türkçe alfabetik sırada kalır.
int comparePlaceNames(String a, String b) {
  const alphabet = 'abcçdefgğhıijklmnoöprsştuüvyz';
  String key(String value) => value
      .replaceAll('I', 'ı')
      .replaceAll('İ', 'i')
      .toLowerCase()
      .split('')
      .map((c) {
        final index = alphabet.indexOf(c);
        return index < 0 ? c : String.fromCharCode(97 + index);
      })
      .join();
  return key(a).compareTo(key(b));
}

class TapuDonerSelection {
  const TapuDonerSelection({
    this.enabled = false,
    this.officeId,
    this.standardConfirmed = false,
  });
  final bool enabled, standardConfirmed;
  final int? officeId;
  bool get complete => !enabled || officeId != null && standardConfirmed;
  Map<String, dynamic> get input => enabled
      ? {
          'doner_ekle': true,
          'doner_tapu_ilce_id': officeId,
          'doner_standart_onay': standardConfirmed,
        }
      : {};
  factory TapuDonerSelection.fromInput(Map<String, dynamic>? input) =>
      TapuDonerSelection(
        enabled: input?['doner_ekle'] == true,
        officeId: input?['doner_tapu_ilce_id'] as int?,
        standardConfirmed: input?['doner_standart_onay'] == true,
      );
}

class TapuDonerRules {
  TapuDonerRules(this.rules);
  final RuleSet rules;
  List<TapuOffice> get offices => [
    for (final row in (rules['ilceler'] as List).cast<Map<String, dynamic>>())
      TapuOffice(
        row['id'] as int,
        row['il'] as String,
        row['ilce'] as String,
        Decimal.parse(row['tapu_katsayisi'] as String),
      ),
  ];
  TapuOffice office(int id) => offices.firstWhere(
    (o) => o.id == id,
    orElse: () => throw ArgumentError('Tapu müdürlüğünü seçin.'),
  );
  Decimal estimate(int id) => MoneyPolicy.roundWholeLira(
    rules.getDecimal('gosterge') * office(id).coefficient,
  );
  TapuOffice? matchSuggestion(String province, String district) {
    String key(String s) => TurkishAmounts.ascii(
      s,
    ).replaceAll(RegExp(r'\s*\([^)]*\)|\bilcesi\b|\bili\b'), '').trim();
    final matches = offices
        .where(
          (o) =>
              key(o.province) == key(province) &&
              key(o.district) == key(district),
        )
        .toList();
    return matches.length == 1 ? matches.single : null;
  }

  TaxResult attach(TaxResult base, Map<String, dynamic> input) {
    if (input['doner_ekle'] != true) return base;
    if (input['doner_standart_onay'] != true ||
        input['doner_tapu_ilce_id'] is! int) {
      throw ArgumentError(
        'Döner sermaye için il/ilçe ve standart işlem onayını tamamlayın.',
      );
    }
    final selected = office(input['doner_tapu_ilce_id'] as int);
    final amount = estimate(selected.id);
    return TaxResult(
      taxType: base.taxType,
      year: base.year,
      taxBase: base.taxBase,
      lineItems: [
        ...base.lineItems,
        LineItem(
          label: 'Döner sermaye (işlem için)',
          amount: amount,
          kind: LineItemKind.info,
          note: '${selected.label} · KDV dahil',
        ),
      ],
      total: MoneyPolicy.round(base.total + amount),
      ruleVersion: '${base.ruleVersion}+${rules.version}',
      disclaimer: base.disclaimer,
      meta: {
        ...base.meta,
        'harc_toplam': base.total.toString(),
        'doner_sermaye': amount.toString(),
        'doner_tapu_mudurlugu': selected.label,
        'doner_tahmini': true,
        'doner_kdv_dahil': true,
      },
    );
  }
}
