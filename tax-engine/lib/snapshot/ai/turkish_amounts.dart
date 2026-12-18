import 'package:decimal/decimal.dart';

import '../core/utils/turkish_number.dart';

/// Kullanıcı cümlesindeki bir para adayı.
class AmountToken {
  const AmountToken({
    required this.value,
    required this.start,
    required this.end,
    required this.negated,
    required this.plainSmall,
  });

  /// Kanonik tutar (`1250000`, `1250000.5`).
  final String value;
  final int start;
  final int end;

  /// "3.000.000 değil" gibi reddedilen değer.
  final bool negated;

  /// Birim/çarpan olmadan yazılmış 100'den küçük sayı ("45", "3"). Ay, pay,
  /// adet olabileceği için para sayılıp sayılmaması çağırana bırakılır.
  final bool plainSmall;
}

/// Türkçe serbest metinden para tutarlarını deterministik çıkarır.
///
/// Para olmayan sayılar tutar sayılmaz: tarih (`01.02.2025`), yüzde (`%20`,
/// `yüzde 20`), yıl (`2024`, `2024 model`), birimli ölçüler (`75 kW`,
/// `1.6 motor`, `1600 cc`, `10 ay`, `3 gün`, `2 yaşında`, `1. derece`).
/// Düzeltmelerde ("3.000.000 değil 2.800.000") reddedilen değer işaretlenir.
class TurkishAmounts {
  const TurkishAmounts._();

  /// Küçük harfe çevirip Türkçe karakterleri ASCII'ye indirir. `İ`'nin
  /// küçültülmesinde oluşan birleşik nokta (U+0307) da atılır.
  static String ascii(String v) => v
      .toLowerCase()
      .replaceAll('̇', '')
      .replaceAll('ç', 'c')
      .replaceAll('ğ', 'g')
      .replaceAll('ı', 'i')
      .replaceAll('ö', 'o')
      .replaceAll('ş', 's')
      .replaceAll('ü', 'u')
      .replaceAll('â', 'a')
      .replaceAll('î', 'i');

  static final RegExp _date = RegExp(
    r'\b\d{1,2}[./-]\d{1,2}[./-]\d{4}\b|\b\d{4}-\d{1,2}-\d{1,2}\b|\b\d{1,2}\s+(?:ocak|subat|mart|nisan|mayis|haziran|temmuz|agustos|eylul|ekim|kasim|aralik)\s+\d{4}\b',
  );
  static final RegExp _percent = RegExp(
    r'(?:%|yuzde)\s*\d+(?:[.,]\d+)?|\d+(?:[.,]\d+)?\s*%',
  );
  static final RegExp _measure = RegExp(
    r'\b\d+(?:[.,]\d+)?\s*(?:kw\b|kilovat|cc\b|cm3|cm³|motor\w*|ay\b|aydir\b|'
    r'gun\w*|yas\w*|hafta\w*|derece\w*|kisi\w*|adet\w*|model\w*|tane\w*|'
    r'yil\b|yili\b|yilin\w*|sene\b|senesi\w*)',
  );
  static final RegExp _halfScaled = RegExp(
    r'\b(\d+)\s*bucuk\s*(milyon\w*|bin\w*)',
  );
  static final RegExp _scaled = RegExp(
    r'\b(\d+(?:[.,]\d+)?)\s*(milyon\w*|bin\w*|k|m)\b'
    r'(?:\s+(\d{1,3})(?:e|ye|a|ya)?\b(?!\s*(?:[.,]\d|ay\b|gun|yas|kw|%)))?',
  );
  static final RegExp _plain = RegExp(r'\b\d[\d.,]*');
  static final RegExp _currencyAfter = RegExp(r'^\s*(tl|lira|₺)');

  /// Tutar adaylarını metindeki sırayla döndürür. [text] ASCII olmayabilir.
  static List<AmountToken> find(String text) {
    final t = ascii(text);
    // Para olmayan sayıları aynı uzunlukta boşlukla maskele; konumlar korunur.
    var masked = t;
    for (final pattern in [_date, _percent, _measure]) {
      masked = _mask(masked, pattern);
    }
    final out = <AmountToken>[];

    // 1) "3 buçuk milyon"
    for (final m in _halfScaled.allMatches(masked)) {
      final mult = m[2]!.startsWith('milyon') ? 1000000 : 1000;
      final value =
          Decimal.parse(m[1]!) * Decimal.fromInt(mult) +
          Decimal.fromInt(mult ~/ 2);
      out.add(_token(masked, value, m.start, m.end, plainSmall: false));
    }
    masked = _mask(masked, _halfScaled);

    // 2) "3,5 milyon", "20 bin", "150k", "4 milyon 200", "20 bin 500"
    for (final m in _scaled.allMatches(masked)) {
      final base = Decimal.tryParse(m[1]!.replaceAll(',', '.'));
      if (base == null) continue;
      final unit = m[2]!;
      final mult = unit.startsWith('milyon') || unit == 'm' ? 1000000 : 1000;
      var value = base * Decimal.fromInt(mult);
      final tail = m[3];
      if (tail != null) {
        value += mult == 1000000
            ? Decimal.fromInt(int.parse(tail.padRight(3, '0')) * 1000)
            : Decimal.fromInt(int.parse(tail));
      }
      out.add(_token(masked, value, m.start, m.end, plainSmall: false));
    }
    masked = _mask(masked, _scaled);

    // 3) Yalın sayılar ("2.800.000", "500", "1.200,50")
    for (final m in _plain.allMatches(masked)) {
      final clean = m[0]!.replaceAll(RegExp(r'[.,]+$'), '');
      if (clean.isEmpty) continue;
      final end = m.start + clean.length;
      final hasCurrency = _currencyAfter.hasMatch(masked.substring(end));
      if (RegExp(r'^(19|20)\d{2}$').hasMatch(clean) && !hasCurrency) {
        continue; // yıl
      }
      final value = Decimal.tryParse(TurkishNumber.normalize(clean));
      if (value == null) continue;
      out.add(
        _token(
          masked,
          value,
          m.start,
          end,
          plainSmall: !hasCurrency && value < Decimal.fromInt(100),
        ),
      );
    }

    // 4) Yazıyla sayılar ("yirmi bin", "iki yüz elli bin", "bir buçuk milyon")
    _words(masked, out);

    out.sort((a, b) => a.start.compareTo(b.start));
    return out;
  }

  /// Reddedilmemiş son tutar. [allowSmall] yalın küçük sayıları da kabul eder.
  static String? last(String text, {bool allowSmall = false}) {
    final usable = find(
      text,
    ).where((a) => !a.negated && (allowSmall || !a.plainSmall)).toList();
    return usable.isEmpty ? null : usable.last.value;
  }

  static String _mask(String s, RegExp pattern) =>
      s.replaceAllMapped(pattern, (m) => ' ' * m[0]!.length);

  static AmountToken _token(
    String t,
    Decimal value,
    int start,
    int end, {
    required bool plainSmall,
  }) => AmountToken(
    value: _canonical(
      RegExp(r'(^|[\s:(])(?:-|eksi)\s*$').hasMatch(t.substring(0, start))
          ? -value
          : value,
    ),
    start: start,
    end: end,
    negated: RegExp(
      r'^\s*(?:tl|lira|₺)?\s*,?\s*degil\b',
    ).hasMatch(t.substring(end)),
    plainSmall: plainSmall,
  );

  static const Map<String, int> _ones = {
    'bir': 1,
    'iki': 2,
    'uc': 3,
    'dort': 4,
    'bes': 5,
    'alti': 6,
    'yedi': 7,
    'sekiz': 8,
    'dokuz': 9,
    'on': 10,
    'yirmi': 20,
    'otuz': 30,
    'kirk': 40,
    'elli': 50,
    'altmis': 60,
    'yetmis': 70,
    'seksen': 80,
    'doksan': 90,
  };

  /// Yalnız bin/milyon içeren yazıyla ifadeler para sayılır; "on iki ay" gibi
  /// sayılar ay/adet olabilir.
  static void _words(String t, List<AmountToken> out) {
    final words = RegExp(r'[a-z]+').allMatches(t).toList();
    var i = 0;
    while (i < words.length) {
      final first = words[i][0]!;
      if (!_ones.containsKey(first) && first != 'yuz') {
        i++;
        continue;
      }
      var total = 0;
      var current = 0;
      var lastMult = 0;
      var half = false; // "bir buçuk milyon": buçuk çarpandan önce
      var j = i;
      while (j < words.length) {
        if (j > i &&
            t.substring(words[j - 1].end, words[j].start).trim().isNotEmpty) {
          break;
        }
        final w = words[j][0]!;
        if (_ones.containsKey(w)) {
          current += _ones[w]!;
        } else if (w == 'yuz') {
          current = (current == 0 ? 1 : current) * 100;
        } else if (w == 'bin' || w.startsWith('bin') && w.length <= 5) {
          total += (current == 0 ? 1 : current) * 1000 + (half ? 500 : 0);
          current = 0;
          half = false;
          lastMult = 1000;
        } else if (w.startsWith('milyon')) {
          total += (current == 0 ? 1 : current) * 1000000 + (half ? 500000 : 0);
          current = 0;
          half = false;
          lastMult = 1000000;
        } else if (w == 'bucuk' && current > 0) {
          half = true;
        } else if (w == 'bucuk' && lastMult > 0) {
          total += lastMult ~/ 2;
        } else {
          break;
        }
        j++;
      }
      total += current;
      if (lastMult > 0 && total > 0) {
        out.add(
          _token(
            t,
            Decimal.fromInt(total),
            words[i].start,
            words[j - 1].end,
            plainSmall: false,
          ),
        );
      }
      i = j > i ? j : i + 1;
    }
  }

  static String _canonical(Decimal value) {
    final s = value.toString();
    return s.contains('.') ? s.replaceFirst(RegExp(r'\.?0+$'), '') : s;
  }
}
