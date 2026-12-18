import 'package:decimal/decimal.dart';

/// Türkçe biçimli sayı girişlerini (`1.234.567,89`) `Decimal` ile parse
/// edilebilir gösterime çeviren merkezi yardımcı.
///
/// Her modül ekranında tekrarlanan `_normalize` fonksiyonunun yerine geçer.
/// TR biçimini varsayar (nokta = binlik, virgül = ondalık) ama US biçimini de
/// (`1,234.56`) doğru çözer: hem `.` hem `,` varsa **sonuncu** ondalık kabul
/// edilir. Bu, AI çıkarım katmanı ile ekran girişinin tek kaynaktır.
class TurkishNumber {
  const TurkishNumber._();

  /// Metni `Decimal.parse` ile çözülebilecek biçime getirir.
  ///
  /// Örnekler: `"1.234.567,89"` → `"1234567.89"` (TR), `"1,234.56"` → `"1234.56"`
  /// (US), `" 50.000 "` → `"50000"`, `"12,5"` → `"12.5"`, `"abc"` → `""`.
  static String normalize(String s) {
    var t = s
        .trim()
        .replaceAll(
          RegExp(r'(₺|\bTL\b|\bTRY\b|\blira\b)', caseSensitive: false),
          '',
        )
        .replaceAll(RegExp(r'\s'), '');
    if (t.isEmpty || !RegExp(r'^-?[\d.,]+$').hasMatch(t)) return '';
    final negative = t.startsWith('-');
    if (negative) t = t.substring(1);
    if (t.startsWith('.') || t.startsWith(',')) t = '0$t';
    if (t.endsWith('.') || t.endsWith(',')) return '';
    if (t.contains(',') && t.contains('.')) {
      final decimal = t.lastIndexOf(',') > t.lastIndexOf('.') ? ',' : '.';
      final grouping = decimal == ',' ? '.' : ',';
      final pieces = t.split(decimal);
      if (pieces.length != 2 || pieces.last.length > 2) return '';
      final integer = pieces.first;
      if (integer.contains(grouping) &&
          !RegExp('^\\d{1,3}(\\$grouping\\d{3})+\$').hasMatch(integer)) {
        return '';
      }
      t = '${integer.replaceAll(grouping, '')}.${pieces.last}';
    } else if (t.contains(',')) {
      final parts = t.split(',');
      if (parts.length != 2 || parts.last.length > 2) return '';
      t = t.replaceAll(',', '.');
    } else if (t.contains('.')) {
      if (RegExp(r'^\d{1,3}(\.\d{3})+$').hasMatch(t)) {
        t = t.replaceAll('.', '');
      } else {
        final parts = t.split('.');
        if (parts.length != 2 || parts.last.length > 2) return '';
      }
    }
    return negative ? '-$t' : t;
  }

  /// Metni normalize edip `Decimal` olarak döndürür; boş/geçersizse `null`.
  static Decimal? tryParse(String s) {
    final n = normalize(s);
    if (n.isEmpty) return null;
    return Decimal.tryParse(n);
  }
}
