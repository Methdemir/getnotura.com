import 'package:decimal/decimal.dart';

import '../errors.dart';

/// Yüklenmiş bir kural dosyasının tipli sarmalayıcısı.
///
/// JSON kalıbı (`assets/rules/rules_<tür>_<yıl>.json`):
/// ```json
/// {
///   "version": "rules_tapu_2026",
///   "type": "tapu",
///   "year": 2026,
///   "data": { "harc_orani_binde": "20", "alici_satici_ayri": true }
/// }
/// ```
/// Oranlar `data` içinde **string** olarak tutulur ve [getDecimal] ile kayıpsız
/// okunur (`double`'a düşmeden).
class RuleSet {
  const RuleSet({
    required this.version,
    required this.type,
    required this.year,
    required this.data,
  });

  /// Kural sürümü; [TaxResult.ruleVersion]'a yazılır (örn. "rules_tapu_2026").
  final String version;

  /// Kural türü (örn. "tapu").
  final String type;

  /// Kuralların ait olduğu yıl.
  final int year;

  /// Türe özel oran/dilim/istisna/tablo verisi.
  final Map<String, dynamic> data;

  /// Çözümlenmiş JSON map'inden bir [RuleSet] üretir. Beklenen alanlar eksikse
  /// [RuleFormatException] fırlatır.
  factory RuleSet.fromJson(Map<String, dynamic> json) {
    final version = json['version'];
    final type = json['type'];
    final year = json['year'];
    final data = json['data'];
    if (version is! String || type is! String || year is! int) {
      throw const RuleFormatException(
        'Kural dosyası "version" (String), "type" (String) ve "year" (int) '
        'alanlarını içermelidir.',
      );
    }
    return RuleSet(
      version: version,
      type: type,
      year: year,
      data: data is Map<String, dynamic> ? data : const {},
    );
  }

  /// [data] içinden kayıpsız bir [Decimal] okur. Anahtar yoksa/biçimsizse
  /// [RuleFormatException] fırlatır.
  Decimal getDecimal(String key) {
    final v = data[key];
    final d = switch (v) {
      Decimal() => v,
      int() => Decimal.fromInt(v),
      String() => Decimal.tryParse(v),
      _ => null,
    };
    if (d == null) {
      throw RuleFormatException(
        '$version: "$key" sayısal kural değeri bulunamadı veya biçimsiz.',
      );
    }
    return d;
  }

  /// [data] içinden bir tamsayı okur.
  int getInt(String key) {
    final v = data[key];
    if (v is int) return v;
    if (v is num) return v.toInt();
    final parsed = int.tryParse(v?.toString() ?? '');
    if (parsed == null) {
      throw RuleFormatException('$version: "$key" tamsayı kuralı bulunamadı.');
    }
    return parsed;
  }

  /// [data] içinden bir boolean okur (yoksa [orElse]).
  bool getBool(String key, {bool orElse = false}) {
    final v = data[key];
    if (v is bool) return v;
    return orElse;
  }

  /// Ham bir kural değerini olduğu gibi okur (liste/iç içe map gibi karmaşık
  /// yapılar için).
  dynamic operator [](String key) => data[key];

  @override
  String toString() => 'RuleSet($version)';
}
