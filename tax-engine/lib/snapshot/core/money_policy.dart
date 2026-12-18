import 'package:decimal/decimal.dart';
import 'package:intl/intl.dart';
import 'package:rational/rational.dart';

/// Tüm parasal yuvarlama ve para birimi politikasının **tek kaynağı**.
///
/// İlke: modüller kendi başına yuvarlama YAPMAZ. Her matrah, kalem ve toplam
/// tutarı bu sınıftan geçer. Golden testlerin modüller arası tutarlılığı bu
/// merkezî politikaya bağlıdır — yuvarlama davranışını değiştirmek tek yerde olur.
abstract final class MoneyPolicy {
  /// Para birimi kodu (ISO 4217).
  static const String currencyCode = 'TRY';

  /// Para birimi sembolü.
  static const String currencySymbol = 'TL';

  /// Kuruş hassasiyeti: ondalık basamak sayısı.
  static const int decimalPlaces = 2;

  /// Sıfır tutar (kolaylık).
  static Decimal get zero => Decimal.zero;

  /// Bir parasal tutarı kuruş hassasiyetine yuvarlar.
  ///
  /// Yuvarlama kuralı: yarıyı sıfırdan uzağa (round-half-away-from-zero),
  /// `decimal` paketinin `round` davranışı. Tüm modüllerin kullandığı tek nokta.
  static Decimal round(Decimal value) => value.round(scale: decimalPlaces);

  /// TKGM gibi tam lira uygulayan tarife hesapları; mevcut kuruş politikası değişmez.
  static Decimal roundWholeLira(Decimal value) => value.round(scale: 0);

  /// Bölme sonucu (Rational) bir değeri kuruş hassasiyetine indirger.
  ///
  /// `Decimal / Decimal` işlemi `Rational` döndürür; oransal hesaplardan sonra
  /// parasal tutara dönmek için bunu kullanın (örn. matrah * binde oranı).
  static Decimal fromRational(Rational value) => value
      .toDecimal(scaleOnInfinitePrecision: decimalPlaces + 8)
      .round(scale: decimalPlaces);

  /// TR yerel ayarlı sayı biçimlendirici (binlik ayraç `.` , ondalık `,`).
  static final NumberFormat _decimalFormatter =
      NumberFormat.decimalPatternDigits(
        locale: 'tr_TR',
        decimalDigits: decimalPlaces,
      );

  /// Tutarı kuruş hassasiyetiyle, para birimi sembollü, TR biçiminde metne çevirir.
  ///
  /// Örnek: `1234567.5` → `"1.234.567,50 TL"`. Yalnızca gösterim içindir;
  /// hesaplarda asla string kullanılmaz.
  static String format(Decimal value, {bool withSymbol = true}) {
    final rounded = round(value);
    final formatted = _decimalFormatter.format(rounded.toDouble());
    return withSymbol ? '$formatted $currencySymbol' : formatted;
  }
}
