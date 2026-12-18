import 'package:decimal/decimal.dart';

import '../errors.dart';

/// Yürürlük tarihi aralığına bağlı tek bir parametre dönemi.
///
/// [start] dahil, [end] dahildir; `end == null` dönemin hâlâ yürürlükte
/// olduğunu belirtir. Tarihler takvim günüdür (saat bileşeni yok sayılır).
class RatePeriod {
  RatePeriod({
    required DateTime start,
    DateTime? end,
    required this.values,
    this.source,
  }) : start = _day(start),
       end = end == null ? null : _day(end);

  final DateTime start;
  final DateTime? end;

  /// Döneme ait değerler (oranlar string olarak, kayıpsız).
  final Map<String, dynamic> values;

  /// Dayanak (ör. "BKK 2025/10555, RG 12.11.2025").
  final String? source;

  bool contains(DateTime date) {
    final d = _day(date);
    return !d.isBefore(start) && (end == null || !d.isAfter(end!));
  }

  Decimal decimal(String key) {
    final v = values[key];
    final d = switch (v) {
      Decimal() => v,
      int() => Decimal.fromInt(v),
      String() => Decimal.tryParse(v),
      _ => null,
    };
    if (d == null) {
      throw RuleFormatException(
        'Dönem ${_iso(start)}: "$key" sayısal değeri yok veya biçimsiz.',
      );
    }
    return d;
  }

  factory RatePeriod.fromJson(Map<String, dynamic> json) {
    final start = DateTime.tryParse('${json['baslangic']}');
    final rawEnd = json['bitis'];
    final end = rawEnd == null ? null : DateTime.tryParse('$rawEnd');
    if (start == null || (rawEnd != null && end == null)) {
      throw RuleFormatException('Dönem tarihi biçimsiz: $json');
    }
    return RatePeriod(
      start: start,
      end: end,
      source: json['kaynak'] as String?,
      values: {
        for (final e in json.entries)
          if (e.key != 'baslangic' && e.key != 'bitis' && e.key != 'kaynak')
            e.key: e.value,
      },
    );
  }
}

/// Bir faiz/ceza/oran döneminin [from]–[to] aralığıyla kesişen parçası.
class RateSegment {
  const RateSegment(this.period, this.from, this.to);

  final RatePeriod period;

  /// Parçanın ilk günü (dahil).
  final DateTime from;

  /// Parçanın son günü (dahil).
  final DateTime to;

  /// Parçadaki gün sayısı (her iki uç dahil).
  int get days => to.difference(from).inDays + 1;
}

/// Tarihsel geçerliliği olan parametreler için sıralı, boşluksuz ve
/// çakışmasız dönem listesi.
///
/// Tasarım kararı: kapsanmayan bir tarih için en yakın döneme **sessizce
/// düşülmez**; [RuleNotCoveredException] fırlatılır. Uyarısız yanlış sonuç,
/// açık hatadan daha tehlikelidir.
class RateTimeline {
  RateTimeline(List<RatePeriod> periods, {this.name = 'oran'})
    : periods = List<RatePeriod>.unmodifiable(
        <RatePeriod>[...periods]
          ..sort((RatePeriod a, RatePeriod b) => a.start.compareTo(b.start)),
      ) {
    _validate();
  }

  factory RateTimeline.fromJson(List<dynamic> json, {String name = 'oran'}) =>
      RateTimeline([
        for (final item in json)
          if (item is Map<String, dynamic>)
            RatePeriod.fromJson(item)
          else
            throw RuleFormatException('$name: dönem kaydı nesne değil.'),
      ], name: name);

  final String name;
  final List<RatePeriod> periods;

  DateTime get firstDay => periods.first.start;
  DateTime? get lastDay => periods.last.end;

  void _validate() {
    if (periods.isEmpty) {
      throw RuleFormatException('$name: dönem listesi boş.');
    }
    for (var i = 0; i < periods.length; i++) {
      final p = periods[i];
      if (p.end != null && p.end!.isBefore(p.start)) {
        throw RuleFormatException('$name: ${_iso(p.start)} dönemi ters.');
      }
      if (i == periods.length - 1) break;
      final next = periods[i + 1];
      if (p.end == null) {
        throw RuleFormatException(
          '$name: açık uçlu dönem (${_iso(p.start)}) son dönem olmalı.',
        );
      }
      final expected = p.end!.add(const Duration(days: 1));
      if (next.start != _day(expected)) {
        throw RuleFormatException(
          '$name: ${_iso(p.end!)} ile ${_iso(next.start)} arasında '
          '${next.start.isAfter(expected) ? 'boşluk' : 'çakışma'} var.',
        );
      }
    }
  }

  /// [date] gününde yürürlükteki dönem.
  RatePeriod at(DateTime date) {
    for (final p in periods) {
      if (p.contains(date)) return p;
    }
    throw RuleNotCoveredException(name, _day(date));
  }

  /// [from]–[to] (ikisi de dahil) aralığını dönem sınırlarında böler.
  /// Aralığın herhangi bir günü kapsanmıyorsa [RuleNotCoveredException].
  List<RateSegment> segments(DateTime from, DateTime to) {
    final start = _day(from);
    final end = _day(to);
    if (end.isBefore(start)) return const [];
    // Kapsam kontrolü: uçlar kapsanıyorsa boşluksuzluk garantisiyle ara
    // günler de kapsanır.
    at(start);
    at(end);
    final result = <RateSegment>[];
    for (final p in periods) {
      final segFrom = p.start.isAfter(start) ? p.start : start;
      final pEnd = p.end;
      final segTo = pEnd != null && pEnd.isBefore(end) ? pEnd : end;
      if (!segTo.isBefore(segFrom)) result.add(RateSegment(p, segFrom, segTo));
    }
    return result;
  }
}

/// Bir tarih, kural zaman çizelgesinin kapsamı dışında.
class RuleNotCoveredException extends TaxException {
  RuleNotCoveredException(this.name, this.date)
    : super(
        '${_iso(date)} tarihi için $name bilgisi uygulamada yok. '
        'Bu tarih için hesap yapılamıyor.',
      );
  final String name;
  final DateTime date;
}

DateTime _day(DateTime d) => DateTime.utc(d.year, d.month, d.day);

String _iso(DateTime d) =>
    '${d.year.toString().padLeft(4, '0')}-'
    '${d.month.toString().padLeft(2, '0')}-'
    '${d.day.toString().padLeft(2, '0')}';
