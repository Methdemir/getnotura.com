import 'package:decimal/decimal.dart';

/// Tür-bağımsız girdi map'i (`Map<String, dynamic>`) üzerinde güvenli okuma için
/// ince bir sarmalayıcı.
///
/// Manuel form ve ileride AI katmanı **aynı** JSON şemasını üretir; modüller bu
/// yardımcıyla alanları tipli ve hata-toleranslı şekilde okur. Parasal alanlar
/// daima [Decimal] olarak çözülür (`double`'a düşmeden); String, int veya num
/// gelen değerler de doğru biçimde parse edilir.
class TaxInput {
  const TaxInput(this.raw);

  /// Ham girdi map'i.
  final Map<String, dynamic> raw;

  /// Anahtar mevcut ve null değil mi?
  bool has(String key) => raw[key] != null;

  /// Zorunlu [Decimal] alanı okur; yoksa/biçimsizse `null` döner
  /// (doğrulama `validate` içinde yapılır, burada fırlatılmaz).
  Decimal? decimal(String key) => _toDecimal(raw[key]);

  /// Opsiyonel [Decimal] alanı okur (yoksa null).
  Decimal? optionalDecimal(String key) => _toDecimal(raw[key]);

  /// Tamsayı alanı okur (örn. "yil").
  int? integer(String key) {
    final v = raw[key];
    if (v == null) return null;
    if (v is int) return v;
    if (v is num) return v.toInt();
    return int.tryParse(v.toString());
  }

  /// Metin alanı okur.
  String? text(String key) => raw[key]?.toString();

  static Decimal? _toDecimal(dynamic v) {
    if (v == null) return null;
    if (v is Decimal) return v;
    if (v is int) return Decimal.fromInt(v);
    if (v is BigInt) return Decimal.fromBigInt(v);
    // double dahil tüm sayısal/metinsel değerleri string üzerinden, kayıpsız parse et.
    return Decimal.tryParse(v.toString());
  }
}
