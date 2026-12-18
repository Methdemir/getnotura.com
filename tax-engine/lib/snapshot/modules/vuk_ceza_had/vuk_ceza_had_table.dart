import 'package:decimal/decimal.dart';

import '../../ai/turkish_amounts.dart';
import '../../core/core.dart';

const vukCezaHadYears = {2020, 2021, 2022, 2023, 2024, 2025, 2026};
const vukCezaHadCode = 'vuk_ceza_had';

enum VukHadCondition { enAz, uzeri, veAlti }

class VukHadEntry {
  const VukHadEntry._({
    required this.id,
    required this.article,
    required this.label,
    required this.amount,
    required this.upperAmount,
    required this.condition,
  });

  final String id;
  final String article;
  final String label;
  final Decimal amount;
  final Decimal? upperAmount;
  final VukHadCondition? condition;

  // 353. maddenin bentleri tek filtre altında toplanır.
  String get articleGroup => article.startsWith('353/') ? '353' : article;

  String get amountLabel {
    final value = MoneyPolicy.format(amount);
    if (upperAmount case final upper?) {
      return '$value – ${MoneyPolicy.format(upper)}';
    }
    return switch (condition) {
      VukHadCondition.enAz => '$value ve üzeri',
      VukHadCondition.uzeri => '$value üzeri',
      VukHadCondition.veAlti => '$value ve altı',
      null => value,
    };
  }

  factory VukHadEntry.fromJson(Map<String, dynamic> json) {
    final id = json['id'];
    final article = json['madde'];
    final label = json['etiket'];
    final amount = Decimal.tryParse(json['tutar'].toString());
    final upper = Decimal.tryParse(json['ust_tutar'].toString());
    final condition = switch (json['kosul']) {
      'enAz' => VukHadCondition.enAz,
      'uzeri' => VukHadCondition.uzeri,
      'veAlti' => VukHadCondition.veAlti,
      _ => null,
    };
    if (id is! String ||
        id.isEmpty ||
        article is! String ||
        article.isEmpty ||
        label is! String ||
        label.isEmpty ||
        amount == null ||
        amount <= Decimal.zero ||
        (json['ust_tutar'] != null && (upper == null || upper <= amount)) ||
        (json['kosul'] != null && condition == null) ||
        (upper != null && condition != null)) {
      throw const RuleFormatException('VUK cetvelinde geçersiz satır.');
    }
    return VukHadEntry._(
      id: id,
      article: article,
      label: label,
      amount: amount,
      upperAmount: upper,
      condition: condition,
    );
  }
}

class VukHadTable {
  VukHadTable._({
    required this.year,
    required this.issue,
    required this.gazette,
    required this.publishedDate,
    required this.periods,
  });

  final int year;
  final int issue;
  final String gazette;
  final DateTime publishedDate;
  final List<VukHadPeriod> periods;

  DateTime get effectiveDate => periods.first.from;

  factory VukHadTable.fromRules(RuleSet rules) {
    final gazette = rules['resmi_gazete'];
    final publishedDate = DateTime.tryParse(rules['yayim'].toString());
    final effectiveDate = DateTime.tryParse(rules['yururluk'].toString());
    final issue = rules.getInt('teblig');
    if (rules.type != vukCezaHadCode ||
        !vukCezaHadYears.contains(rules.year) ||
        issue <= 0 ||
        gazette is! String ||
        gazette.isEmpty ||
        publishedDate == null ||
        effectiveDate == null ||
        effectiveDate != DateTime(rules.year, 1, 1) ||
        !publishedDate.isBefore(effectiveDate)) {
      throw const RuleFormatException('VUK cetvelinde dönem bilgisi geçersiz.');
    }
    final changes = rules['degisiklikler'] ?? const <Object>[];
    if (changes is! List) {
      throw const RuleFormatException(
        'VUK cetvelinde değişiklik listesi geçersiz.',
      );
    }
    var from = effectiveDate;
    var source = '$issue sıra no.lu VUK Genel Tebliği';
    final rows = _parseRows(rules['tablo']);
    final periods = <VukHadPeriod>[];
    for (final change in changes) {
      if (change is! Map<String, dynamic>) {
        throw const RuleFormatException('VUK cetvelinde geçersiz değişiklik.');
      }
      final date = DateTime.tryParse(change['baslangic'].toString());
      final nextSource = change['dayanak'];
      final removals = change['kaldirilanlar'] ?? const <String>[];
      if (date == null ||
          date.year != rules.year ||
          !date.isAfter(from) ||
          nextSource is! String ||
          nextSource.isEmpty ||
          removals is! List ||
          !removals.every(rows.containsKey)) {
        throw const RuleFormatException('VUK cetvelinde geçersiz değişiklik.');
      }
      periods.add(
        VukHadPeriod._(
          from: from,
          through: DateTime(date.year, date.month, date.day - 1),
          source: source,
          entries: rows.values,
        ),
      );
      for (final id in removals) {
        rows.remove(id);
      }
      rows.addAll(_parseRows(change['satirlar']));
      from = date;
      source = nextSource;
    }
    periods.add(
      VukHadPeriod._(
        from: from,
        through: DateTime(rules.year, 12, 31),
        source: source,
        entries: rows.values,
      ),
    );
    return VukHadTable._(
      year: rules.year,
      issue: issue,
      gazette: gazette,
      publishedDate: publishedDate,
      periods: List.unmodifiable(periods),
    );
  }

  VukHadPeriod? forDate(DateTime date) {
    final day = DateTime(date.year, date.month, date.day);
    for (final period in periods) {
      if (!day.isBefore(period.from) && !day.isAfter(period.through)) {
        return period;
      }
    }
    return null;
  }

  static Map<String, VukHadEntry> _parseRows(Object? raw) {
    if (raw is! List || raw.isEmpty) {
      throw const RuleFormatException(
        'VUK cetvelinde satır listesi bulunamadı.',
      );
    }
    final parsed = <String, VukHadEntry>{};
    for (final row in raw) {
      if (row is! Map<String, dynamic>) {
        throw const RuleFormatException('VUK cetvelinde geçersiz kayıt.');
      }
      final entry = VukHadEntry.fromJson(row);
      if (parsed.containsKey(entry.id)) {
        throw const RuleFormatException('VUK cetvelinde yinelenen kayıt.');
      }
      parsed[entry.id] = entry;
    }
    return parsed;
  }
}

class VukHadPeriod {
  VukHadPeriod._({
    required this.from,
    required this.through,
    required this.source,
    required Iterable<VukHadEntry> entries,
  }) : rows = List.unmodifiable(_inArticleOrder(entries)),
       byId = Map.unmodifiable({for (final row in entries) row.id: row});

  final DateTime from;
  final DateTime through;
  final String source;
  final List<VukHadEntry> rows;
  late final Set<String> articleGroups = Set.unmodifiable(
    rows.map((row) => row.articleGroup),
  );
  final Map<String, VukHadEntry> byId;

  static final _separator = RegExp(r'[^a-z0-9]+');
  static final _articleWithSection = RegExp(r'^[0-9]+/[a-z0-9]+$');
  static const _articleOrder = [
    '104',
    'Mükerrer 115',
    '153/A',
    '177',
    '232',
    '252',
    'Mükerrer 257',
    '313',
    '323',
    '343',
    '352',
    '353/1',
    '353/2',
    '353/3',
    '353/4',
    '353/6',
    '353/7',
    '353/8',
    '353/9',
    '353/10',
    '353/11',
    '355',
    'Mükerrer 355',
    '370',
    'Ek 1',
    'Ek 11',
    'Mükerrer 413',
  ];

  static Iterable<VukHadEntry> _inArticleOrder(
    Iterable<VukHadEntry> entries,
  ) sync* {
    final entriesByArticle = <String, List<VukHadEntry>>{};
    for (final entry in entries) {
      (entriesByArticle[entry.article] ??= []).add(entry);
    }
    for (final article in _articleOrder) {
      if (entriesByArticle.remove(article) case final group?) {
        yield* group;
      }
    }
    yield* entriesByArticle.values.expand((group) => group);
  }

  String? articleFilter(String value) {
    final query = TurkishAmounts.ascii(value.trim()).replaceFirst('madde ', '');
    for (final group in articleGroups) {
      final normalized = TurkishAmounts.ascii(group);
      if (query == normalized) return group;
      if (group == '353' && query.startsWith('353/')) return group;
    }
    return null;
  }

  Iterable<VukHadEntry> search(String text, {String? article}) {
    final query = TurkishAmounts.ascii(text.trim());
    final words = query
        .split(_separator)
        .where((word) => word.isNotEmpty)
        .toList();
    return rows.where((row) {
      if (article != null && row.articleGroup != article) return false;
      if (words.isEmpty) return true;
      if (_articleWithSection.hasMatch(query)) {
        return TurkishAmounts.ascii(row.article) == query;
      }
      final target = TurkishAmounts.ascii('${row.article} ${row.label}');
      return words.every(target.contains);
    });
  }
}
