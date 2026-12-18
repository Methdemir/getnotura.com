import 'dart:convert';

import 'package:decimal/decimal.dart';

import 'snapshot/core/core.dart';
import 'snapshot/modules/gmsi/gmsi_calculator.dart';

import 'dispatch.dart';

const _calculator = GmsiCalculator();

/// Transport uses decimal strings end to end; the browser never calculates tax.
String handleRequest(String json) {
  try {
    final request = jsonDecode(json) as Map<String, dynamic>;
    if (request['operation'] == 'schema') {
      return jsonEncode({
        'years': GmsiCalculator.supportedYears.toList(),
        'expenses': GmsiCalculator.giderKalemleri,
        'deductions': GmsiCalculator.indirimKalemleri,
      });
    }
    final rules = RuleSet.fromJson(request['rules'] as Map<String, dynamic>);
    final input = request['input'] as Map<String, dynamic>;
    final tool = request['tool'] ?? 'gmsi';
    if (tool != 'gmsi') {
      return jsonEncode(dispatch(tool, input, rules, request['extras']));
    }
    verifyRule(rules, _calculator.ruleType, input['yil']);
    final properties = input['rental_details'] as List<dynamic>;
    if (properties.isEmpty || properties.length > 20) {
      throw const FormatException('1 ile 20 arasında taşınmaz girin.');
    }
    // Matches the annualization and share handling in the Flutter GMSİ form.
    var annual = Decimal.zero;
    for (var i = 0; i < properties.length; i++) {
      final property = TaxInput((properties[i] as Map).cast<String, dynamic>());
      final monthly = property.has('aylik_kira');
      final amount = property.decimal(monthly ? 'aylik_kira' : 'kira_geliri');
      final months = monthly ? property.integer('kira_ayi_sayisi') : 1;
      final ownPay = property.text('gelir_kapsami') == 'bana_ait';
      final share = ownPay
          ? Decimal.fromInt(100)
          : property.decimal('hisse_orani');
      if (amount == null ||
          amount <= Decimal.zero ||
          months == null ||
          months < 1 ||
          months > 12 ||
          share == null ||
          share <= Decimal.zero ||
          share > Decimal.fromInt(100)) {
        return jsonEncode({
          'errors': [
            {
              'field': 'property-$i',
              'message':
                  '${i + 1}. taşınmazın tutarını, ay sayısını ve hissesini kontrol edin.',
            },
          ],
        });
      }
      annual +=
          (amount * Decimal.fromInt(months) * share / Decimal.fromInt(100))
              .toDecimal(scaleOnInfinitePrecision: 12);
    }
    if (request['operation'] == 'annual') {
      return jsonEncode({'annual': annual.toString()});
    }
    input['kira_geliri'] = annual.toString();
    final validation = _calculator.validate(input);
    if (!validation.isValid) {
      return jsonEncode({
        'errors': [
          for (final error in validation.errors)
            {'field': error.field, 'message': error.message},
        ],
      });
    }
    final result = _calculator.calculate(input, rules);
    TaxResult? other;
    Decimal? saving;
    String? advantageous;
    if (request['compare'] == true && result.meta['beyan_gerekli'] == true) {
      final alternative = {
        ...input,
        'gider_yontemi': input['gider_yontemi'] == 'gercek'
            ? 'goturu'
            : 'gercek',
      };
      if (_calculator.validate(alternative).isValid) {
        other = _calculator.calculate(alternative, rules);
        // Assessed tax captures the advantage even if both methods lead to a refund.
        final difference =
            Decimal.parse(other.meta['hesaplanan_gv'] as String) -
            Decimal.parse(result.meta['hesaplanan_gv'] as String);
        advantageous = difference == Decimal.zero
            ? null
            : (difference > Decimal.zero ? input : alternative)['gider_yontemi']
                  as String;
        saving = difference.abs();
      }
    }
    return jsonEncode({
      'annual': annual.toString(),
      'result': serializeResult(result),
      if (other != null)
        'comparison': {
          'alternative': serializeResult(other),
          'advantageous': advantageous,
          'saving': saving.toString(),
        },
    });
  } on TaxInputException catch (error) {
    return jsonEncode({
      'errors': [
        for (final e in error.result.errors)
          {'field': e.field, 'message': e.message},
      ],
    });
  } on TaxException catch (error) {
    return jsonEncode({
      'errors': [
        {'message': error.message},
      ],
    });
  } catch (_) {
    return jsonEncode({
      'errors': [
        {'message': 'Girdileri, dönemi ve kural dosyalarını kontrol edin.'},
      ],
    });
  }
}
