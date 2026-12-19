import 'package:decimal/decimal.dart';
import 'snapshot/core/core.dart';
import 'versions.g.dart';
import 'snapshot/modules/deger_artis/deger_artis_calculator.dart';
import 'snapshot/modules/kira_artis/kira_artis_calculator.dart';
import 'snapshot/modules/damga/damga_calculator.dart';
import 'snapshot/modules/gecikme_faizi/gecikme_faizi_calculator.dart';
import 'snapshot/modules/gecikme_zammi/gecikme_zammi_calculator.dart';
import 'snapshot/modules/gelir_vergisi/gelir_vergisi_calculator.dart';
import 'snapshot/modules/kdv/kdv_calculator.dart';
import 'snapshot/modules/kira_stopaj/kira_stopaj_calculator.dart';
import 'snapshot/modules/mtv/mtv_calculator.dart';
import 'snapshot/modules/smm/smm_calculator.dart';
import 'snapshot/modules/tapu/tapu_calculator.dart';
import 'snapshot/modules/tapu/tapu_doner.dart';
import 'snapshot/modules/tecil_faizi/tecil_faizi_calculator.dart';
import 'snapshot/modules/ucret/ucret_calculator.dart';
import 'snapshot/modules/vuk_ceza_had/vuk_ceza_had_table.dart';

typedef Json = Map<String, dynamic>;

// Accept only annual tables and timelines present in the synchronized revision.
void verifyRule(RuleSet rules, String type, Object? year) {
  if (rules.type != type ||
      versions['$type:${rules.year}'] != rules.version ||
      (year != null && year.toString() != rules.year.toString())) {
    throw const RuleFormatException(
      'Bu dönem için doğrulanmış kural bulunamadı.',
    );
  }
}

Json dispatch(String tool, Json input, RuleSet rules, Json? extras) {
  if (tool == 'vuk') {
    verifyRule(rules, vukCezaHadCode, input['yil']);
    return _table(input, rules);
  }
  final TaxCalculator calculator = switch (tool) {
    'gains' => const DegerArtisCalculator(),
    'rent-rise' => const KiraArtisCalculator(),
    'deed' => const TapuCalculator(),
    'salary' => const UcretCalculator(),
    'kdv' => const KdvCalculator(),
    'mtv' => const MtvCalculator(),
    'withholding' => const KiraStopajCalculator(),
    'brackets' => const GelirVergisiCalculator(),
    'smm' => const SmmCalculator(),
    'stamp' => const DamgaCalculator(),
    'delay-interest' => const GecikmeFaiziCalculator(),
    'delay-fee' => GecikmeZammiCalculator(
      coverageStart: GecikmeZammiCalculator().parsePeriods(rules).first.start,
    ),
    'deferment' => const TecilFaiziCalculator(),
    _ => throw const FormatException(),
  };
  verifyRule(rules, calculator.ruleType, input['yil']);
  final validation = calculator.validate(input);
  if (!validation.isValid) throw TaxInputException(validation);
  if (tool == 'gains') {
    final year = DateTime.parse(input['satis_tarihi']).year;
    if (year >= 2025) {
      final tariff = RuleSet.fromJson(extras!['rules_gelir_vergisi_$year']);
      verifyRule(tariff, 'gelir_vergisi', year);
      rules = DegerArtisCalculator.withTariff(rules, tariff);
    }
  }
  final base = calculator.calculate(input, rules);
  if (tool != 'deed' || input['doner_ekle'] != true) {
    return {'result': serializeResult(base)};
  }
  final extra = RuleSet.fromJson(extras!['rules_tapu_doner_${rules.year}']);
  verifyRule(extra, 'tapu_doner', rules.year);
  final attached = TapuDonerRules(extra).attach(base, input);
  final result = serializeResult(attached);
  if (const {'alici', 'satici'}.contains(input['rol'])) {
    result['meta'] = {
      ...attached.meta,
      'ownWithDoner': MoneyPolicy.round(
        base.lineItems.first.amount +
            Decimal.parse(attached.meta['doner_sermaye']),
      ).toString(),
    };
  }
  return {'result': result};
}

String _iso(DateTime date) => date.toIso8601String().substring(0, 10);

Json _table(Json input, RuleSet rules) {
  final table = VukHadTable.fromRules(rules);
  final date = DateTime.parse(input['date']);
  final period = table.forDate(date);
  if (_iso(date) != input['date'] || period == null) {
    throw const RuleFormatException('Bu tarih için geçerli cetvel bulunamadı.');
  }
  final String article = input['article'] ?? '';
  final rows = period.search(
    input['search'] ?? '',
    article: article.isEmpty ? null : article,
  );
  return {
    'result': {
      'year': rules.year,
      'ruleVersion': rules.version,
      'lines': [],
      'total': '0',
      'taxBase': '0',
      'meta': {
        'period': {
          'from': _iso(period.from),
          'through': _iso(period.through),
          'source': period.source,
          'gazette': table.gazette,
          'issue': table.issue,
          'publishedDate': _iso(table.publishedDate),
        },
        'articles': period.articleGroups.toList(),
        'rows': [
          for (final row in rows)
            {
              'id': row.id,
              'article': row.article,
              'label': row.label,
              'amount': row.amount.toString(),
              'upperAmount': row.upperAmount?.toString(),
              'condition': row.condition?.name,
              'amountLabel': row.amountLabel,
            },
        ],
      },
    },
  };
}

Map<String, dynamic> serializeResult(TaxResult result) => {
  'year': result.year,
  'taxBase': result.taxBase.toString(),
  'total': result.total.toString(),
  'ruleVersion': result.ruleVersion,
  'lines': [
    for (final line in result.lineItems)
      {
        'label': line.label,
        'amount': line.amount.toString(),
        'kind': line.kind.name,
        'note': line.note,
      },
  ],
  'meta': result.meta,
};
