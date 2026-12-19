import 'package:decimal/decimal.dart';
import 'package:rational/rational.dart';

import '../../core/core.dart';

/// Ay-çapalama yöntemi. GİB ile birebir tutturmak için kritik ayardır.
enum MonthAnchorMode {
  /// GİB standardı: tüm tam aylar her zaman vade gününde döner (ayın aynı günü);
  /// oran dönemi sınırı ay sınırını kaydırmaz, yalnızca o güne/aya hangi oranın
  /// uygulanacağını belirler.
  globalVade,

  /// Eski/alternatif yöntem: her oran dönemi kendi başlangıcından yeniden ay
  /// sayar (dönem sınırında kısmi ay birikir). GİB ile sistematik fark verir;
  /// yalnızca karşılaştırma/kalibrasyon için bırakılmıştır.
  perSegment,
}

/// Tek bir oran döneminin (kural dosyasındaki bir `donem`) modeli.
class RatePeriod {
  RatePeriod({required this.start, required this.end, required this.aylikOran});

  /// Dönem başlangıcı (dahil).
  final DateTime start;

  /// Dönem bitişi (dahil). `null` ise dönem açık (bugüne/ödemeye kadar sürer).
  final DateTime? end;

  /// Aylık oran, **yüzde** olarak (örn. 4.5 → aylık %4,5).
  final Decimal aylikOran;
}

/// Bir oran döneminin nihai hesaba katkısı (gösterim + döküm).
class PeriodContribution {
  PeriodContribution({
    required this.period,
    required this.from,
    required this.to,
    required this.fullMonths,
    required this.residualDays,
  });

  final RatePeriod period;

  /// Bu dönemin hesaba kattığı ilk gün (gösterim için, vade hariç mantığıyla).
  final DateTime from;

  /// Bu dönemin hesaba kattığı son gün (ödeme dahil).
  final DateTime to;

  /// Bu döneme atanan tam ay sayısı.
  final int fullMonths;

  /// Bu döneme atanan artık (ay doldurmayan) gün sayısı.
  final int residualDays;
}

/// Gecikme zammı hesaplayıcısı (6183 sayılı Kanun md.51).
///
/// Gecikme zammı tek bir oranla çarpım DEĞİLDİR: vade–ödeme aralığındaki süre,
/// kural dosyasındaki farklı oran dönemlerine göre **birikimli** hesaplanır.
///
/// Varsayılan yöntem [MonthAnchorMode.globalVade]: tüm tam aylar vade gününe
/// sabit çapalanır (GİB standardı); her ay/gün, içine düştüğü oran döneminin
/// oranıyla işlenir. Ay sınırları dönem sınırında kaymaz.
///
/// Tüm çarpım/bölme `Rational` üzerinde yürür; **tek nihai yuvarlama**
/// [MoneyPolicy] ile yapılır. Yuvarlama, çapalama ve gün-sayma davranışı
/// GİB kalibrasyonu için tek noktadan ayarlanabilir ([anchorMode],
/// [roundEachSegment], [includeDueDate]).
class GecikmeZammiCalculator implements TaxCalculator {
  GecikmeZammiCalculator({
    DateTime? coverageStart,
    this.anchorMode = MonthAnchorMode.globalVade,
    this.roundEachSegment = false,
    this.includeDueDate = false,
    this.dailyRateDecimals = 4,
  }) : coverageStart = coverageStart ?? _defaultCoverageStart;

  /// Kural tablosunun kapsadığı en eski tarih. Varsayılan, mevcut kural
  /// dosyasının ilk döneminin başlangıcı (2022-07-21). Doğrulamada kapsam
  /// kontrolü için kullanılır; UI bunu yüklenen RuleSet'ten besler.
  final DateTime coverageStart;

  /// Ay-çapalama yöntemi (tek noktadan ayarlanabilir). Varsayılan GİB standardı.
  final MonthAnchorMode anchorMode;

  /// `true` ise her dönem katkısı ayrı ayrı yuvarlanır. Varsayılan `false`:
  /// ara yuvarlama yok, kümülatif hata önlenir, yalnızca toplam yuvarlanır.
  final bool roundEachSegment;

  /// `true` ise vade günü de hesaba dahil edilir. Varsayılan `false`:
  /// vade günü hariç, ödeme günü dahil (GİB uygulaması).
  final bool includeDueDate;

  /// Günlük oranın (yüzde olarak, aylık_oran/30) **yukarı yuvarlanacağı** (ceil)
  /// ondalık hane sayısı.
  ///
  /// Varsayılan **4** — GİB doğrulama örnekleriyle geri-mühendislikle bulundu:
  /// GİB günlük oranı yüzde olarak 4 haneye **ceil** eder
  /// (%3,7 → 0,123333… → 0,1234 ; %3,5 → 0,116666… → 0,1167 ; %4,5 → 0,15).
  /// Bu değer 6 bağımsız GİB örneğini **0,00 ₺** farkla tutturur.
  ///
  /// `null` → yuvarlamasız ham `Rational` (kalibrasyon/karşılaştırma için).
  /// Yuvarlama yönü GİB davranışı gereği ceil'dir; hane sayısı buradan tek
  /// noktadan ayarlanır.
  final int? dailyRateDecimals;

  static final DateTime _defaultCoverageStart = DateTime.utc(2022, 7, 21);

  // Şema alan adları — manuel form ve ileride AI aynı anahtarları kullanır.
  static const String fieldAnapara = 'anapara';
  static const String fieldVade = 'vade_tarihi';
  static const String fieldOdeme = 'odeme_tarihi';

  @override
  String get taxType => 'GECIKME_ZAMMI';

  @override
  String get ruleType => 'gecikme_zammi';

  @override
  ValidationResult validate(Map<String, dynamic> input) {
    final ti = TaxInput(input);
    final b = ValidationBuilder();

    final anaparaText = ti.text(fieldAnapara);
    if (anaparaText == null || anaparaText.trim().isEmpty) {
      b.add(fieldAnapara, 'Borç tutarını girin.');
    } else {
      final anapara = ti.decimal(fieldAnapara);
      if (anapara == null) {
        b.add(fieldAnapara, 'Geçerli bir tutar girin.');
      } else if (anapara <= Decimal.zero) {
        b.add(fieldAnapara, '0’dan büyük bir tutar girin.');
      }
    }

    final vade = _tryParseDate(ti.text(fieldVade));
    final odeme = _tryParseDate(ti.text(fieldOdeme));
    if (vade == null) {
      b.add(fieldVade, 'Vade tarihini seçin.');
    }
    if (odeme == null) {
      b.add(fieldOdeme, 'Ödeme tarihini seçin.');
    }

    if (vade != null && odeme != null) {
      if (!odeme.isAfter(vade)) {
        b.add(fieldOdeme, 'Ödeme tarihi vade tarihinden sonra olmalı.');
      }
      if (vade.isBefore(coverageStart)) {
        b.add(
          fieldVade,
          'Bu tarih için oran tablosu mevcut değil. Daha yeni bir vade tarihi seçin.',
        );
      }
    }

    return b.build();
  }

  @override
  TaxResult calculate(Map<String, dynamic> input, RuleSet rules) {
    final validation = validate(input);
    if (!validation.isValid) throw TaxInputException(validation);

    final ti = TaxInput(input);
    final anapara = ti.decimal(fieldAnapara)!;
    final vade = _tryParseDate(ti.text(fieldVade))!;
    final odeme = _tryParseDate(ti.text(fieldOdeme))!;
    final periods = parsePeriods(rules);

    // Aralığın hariç-tutulan alt sınırı: varsayılan vade (vade günü hariç).
    final startExcl = includeDueDate
        ? vade.subtract(const Duration(days: 1))
        : vade;

    // Bir tam ayın oranı başladığı gün bellidir. Yeni yıla taşan
    // ayı koru, doğrulanmamış bir günde oran seçilmesini engelle.
    final cutoff = DateTime.utc(rules.year, 12, 31);
    if (odeme.isAfter(cutoff) &&
        (anchorMode != MonthAnchorMode.globalVade ||
            odeme.isAfter(_addMonths(cutoff, 1)))) {
      _unsupportedPayment(rules.year);
    }
    final contributions = switch (anchorMode) {
      MonthAnchorMode.globalVade => _buildGlobal(
        periods,
        startExcl,
        odeme,
        cutoff,
      ),
      MonthAnchorMode.perSegment => _buildPerSegment(periods, startExcl, odeme),
    };

    // Zam hesabı: Rational, tek nihai yuvarlama.
    final anaparaR = anapara.toRational();
    final hundred = Rational.fromInt(100);
    final thirty = Rational.fromInt(30);

    var totalZam = Rational.zero;
    var positiveAccrual = false;
    final perPeriodZam = <Rational>[];
    for (final c in contributions) {
      final monthlyFrac = c.period.aylikOran.toRational() / hundred;
      final dailyFrac = _dailyFrac(monthlyFrac, thirty);
      var zam =
          anaparaR * monthlyFrac * Rational.fromInt(c.fullMonths) +
          anaparaR * dailyFrac * Rational.fromInt(c.residualDays);
      // Asgari tutar için kuruş altındaki pozitif tahakkuku da koru.
      positiveAccrual = positiveAccrual || zam > Rational.zero;
      if (roundEachSegment) {
        zam = MoneyPolicy.fromRational(zam).toRational();
      }
      perPeriodZam.add(zam);
      totalZam += zam;
    }

    final hesaplananZam = MoneyPolicy.fromRational(totalZam);
    // Ekrandaki dönem satırları toplamla birebir tutsun: kuruşa aşağı
    // yuvarlanır, artan kuruşlar en büyük kesirli kalana dağıtılır.
    final satirTutarlari = _distributeCents(perPeriodZam, hesaplananZam);
    // 6183 s.K. md.51: gecikme zammı 1 TL'den az olamaz.
    final asgari = Decimal.one;
    final asgariFark = positiveAccrual && hesaplananZam < asgari
        ? asgari - hesaplananZam
        : Decimal.zero;
    final toplamZam = MoneyPolicy.round(hesaplananZam + asgariFark);
    final odenecekToplam = MoneyPolicy.round(anapara + toplamZam);
    final totalDays = odeme.difference(startExcl).inDays;

    final lineItems = <LineItem>[
      for (var i = 0; i < contributions.length; i++)
        LineItem(
          label:
              '${_fmt(contributions[i].from)}–${_fmt(contributions[i].to)} '
              '(%${_oranLabel(contributions[i].period.aylikOran)})',
          amount: satirTutarlari[i],
          kind: LineItemKind.subtotal,
          note:
              '${contributions[i].fullMonths} ay '
              '${contributions[i].residualDays} gün · aylık '
              '%${_oranLabel(contributions[i].period.aylikOran)}',
        ),
      if (asgariFark > Decimal.zero)
        LineItem(
          label: 'Kanuni asgari tutara tamamlama',
          amount: asgariFark,
          kind: LineItemKind.subtotal,
          note: 'Gecikme zammı 1 TL’den az olamaz (6183 s.K. md.51).',
        ),
      LineItem(
        label: 'Toplam Gecikme Zammı',
        amount: toplamZam,
        kind: LineItemKind.finalAmount,
      ),
    ];

    return TaxResult(
      taxType: taxType,
      year: odeme.year,
      taxBase: anapara,
      lineItems: lineItems,
      total: odenecekToplam,
      ruleVersion: rules.version,
      meta: {
        'cap_yontemi': anchorMode.name,
        'toplam_zam': toplamZam.toString(),
        if (asgariFark > Decimal.zero) 'asgari_tutar_uygulandi': true,
        'gun_sayisi': totalDays,
        'kullanilan_donemler': [
          for (var i = 0; i < contributions.length; i++)
            {
              'aylik_oran': contributions[i].period.aylikOran.toString(),
              'baslangic': _iso(contributions[i].from),
              'bitis': _iso(contributions[i].to),
              'tam_ay': contributions[i].fullMonths,
              'artik_gun': contributions[i].residualDays,
              'zam': satirTutarlari[i].toString(),
            },
        ],
      },
    );
  }

  /// Kuruş dağıtımı (en büyük kalan yöntemi): her satır kuruşa aşağı
  /// yuvarlanır; [total] ile aradaki fark, kesirli kalanı en büyük olan
  /// satırlara birer kuruş olarak eklenir. Satırların toplamı daima [total].
  static List<Decimal> _distributeCents(List<Rational> parts, Decimal total) {
    final hundred = Rational.fromInt(100);
    final floors = <BigInt>[];
    final remainders = <Rational>[];
    for (final part in parts) {
      final cents = part * hundred;
      final floor = cents.floor();
      floors.add(floor);
      remainders.add(cents - Rational(floor));
    }
    final totalCents = (total.toRational() * hundred).round();
    var missing = (totalCents - floors.fold(BigInt.zero, (a, b) => a + b))
        .toInt();
    final order = List<int>.generate(parts.length, (i) => i)
      ..sort((a, b) => remainders[b].compareTo(remainders[a]));
    for (final i in order) {
      if (missing <= 0) break;
      floors[i] += BigInt.one;
      missing--;
    }
    return [
      for (final cents in floors)
        (Rational(cents) / hundred).toDecimal(scaleOnInfinitePrecision: 2),
    ];
  }

  /// GİB standardı: tam aylar global olarak vade gününe çapalanır; her ay,
  /// *başladığı günün* düştüğü dönemin oranıyla işlenir (ay sınırı dönem
  /// sınırında kaymaz). Artık günler ise gün-gün, ait oldukları döneme dağıtılır.
  List<PeriodContribution> _buildGlobal(
    List<RatePeriod> periods,
    DateTime startExcl,
    DateTime odeme,
    DateTime cutoff,
  ) {
    final months = List<int>.filled(periods.length, 0);
    final days = List<int>.filled(periods.length, 0);

    // Tam aylar: her ay sonu, kısa aydan kaymadan özgün vade gününe göre
    // bulunur (31.01 → 28.02 → 31.03 → 30.04). 31 çeken ayda kalan 30 gün de
    // tam ay sayılır (15.01 → 14.02). İkisi de GİB Dijital Vergi Dairesi
    // hesaplayıcısıyla 01.12.2026'da eşleştirildi.
    var cursor = startExcl;
    for (var n = 1; ; n++) {
      final anchor = _addMonths(startExcl, n);
      final reached = !anchor.isAfter(odeme);
      if (!reached && odeme.difference(cursor).inDays < 30) break;
      final firstDay = cursor.add(const Duration(days: 1));
      if (firstDay.isAfter(cutoff)) _unsupportedPayment(cutoff.year);
      months[_periodIndexFor(periods, firstDay)] += 1;
      cursor = reached ? anchor : cursor.add(const Duration(days: 30));
    }

    // Artık günler: son ay çapasından ödemeye kadar, dönem dönem böl.
    if (odeme.isAfter(cutoff) && odeme.isAfter(cursor)) {
      _unsupportedPayment(cutoff.year);
    }
    for (var i = 0; i < periods.length; i++) {
      final p = periods[i];
      final segLo = _maxDate(cursor, p.start.subtract(const Duration(days: 1)));
      final segHi = _minDate(odeme, p.end ?? odeme);
      if (segHi.isAfter(segLo)) {
        days[i] += segHi.difference(segLo).inDays;
      }
    }

    final accrualFirstDay = startExcl.add(const Duration(days: 1));
    final result = <PeriodContribution>[];
    for (var i = 0; i < periods.length; i++) {
      if (months[i] == 0 && days[i] == 0) continue;
      final p = periods[i];
      result.add(
        PeriodContribution(
          period: p,
          from: _maxDate(accrualFirstDay, p.start),
          to: _minDate(odeme, p.end ?? odeme),
          fullMonths: months[i],
          residualDays: days[i],
        ),
      );
    }
    return result;
  }

  /// Alternatif (kalibrasyon) yöntemi: her dönem kendi başlangıcından yeniden
  /// ay sayar. Dilimler bitişik ve boşluksuzdur; her dilim tam ay + artık gün.
  List<PeriodContribution> _buildPerSegment(
    List<RatePeriod> periods,
    DateTime startExcl,
    DateTime odeme,
  ) {
    final result = <PeriodContribution>[];
    for (final p in periods) {
      final segStartExcl = _maxDate(
        startExcl,
        p.start.subtract(const Duration(days: 1)),
      );
      final segEndIncl = p.end == null ? odeme : _minDate(odeme, p.end!);
      if (!segEndIncl.isAfter(segStartExcl)) continue;

      final (fullMonths, residualDays) = _monthsAndDays(
        segStartExcl,
        segEndIncl,
      );
      result.add(
        PeriodContribution(
          period: p,
          from: segStartExcl.add(const Duration(days: 1)),
          to: segEndIncl,
          fullMonths: fullMonths,
          residualDays: residualDays,
        ),
      );
    }
    return result;
  }

  /// Kural setindeki `donemler`'i [RatePeriod] listesine çevirir, başlangıca
  /// göre sıralar.
  List<RatePeriod> parsePeriods(RuleSet rules) {
    final raw = rules['donemler'];
    if (raw is! List || raw.isEmpty) {
      throw const RuleFormatException(
        'Gecikme zammı kural dosyasında "donemler" listesi bulunamadı.',
      );
    }
    final periods = <RatePeriod>[];
    for (final e in raw) {
      final m = (e as Map).cast<String, dynamic>();
      final baslangic = _tryParseDate(m['baslangic']?.toString());
      final bitisRaw = m['bitis'];
      final oran = Decimal.tryParse(m['aylik_oran']?.toString() ?? '');
      if (baslangic == null || oran == null) {
        throw const RuleFormatException(
          'Gecikme zammı döneminde geçersiz "baslangic" veya "aylik_oran".',
        );
      }
      periods.add(
        RatePeriod(
          start: baslangic,
          end: bitisRaw == null ? null : _tryParseDate(bitisRaw.toString()),
          aylikOran: oran,
        ),
      );
    }
    periods.sort((a, b) => a.start.compareTo(b.start));
    return periods;
  }

  /// Günlük oran kesri = aylık kesir / 30. [dailyRateDecimals] verilmişse GİB
  /// gibi günlük oran **yüzde** olarak o hane sayısına **yukarı (ceil)** yuvarlanır;
  /// aksi halde ham `Rational` döner.
  Rational _dailyFrac(Rational monthlyFrac, Rational thirty) {
    final raw = monthlyFrac / thirty;
    final decimals = dailyRateDecimals;
    if (decimals == null) return raw;
    final percent = (raw * Rational.fromInt(100))
        .toDecimal(scaleOnInfinitePrecision: decimals + 8)
        .ceil(scale: decimals);
    return percent.toRational() / Rational.fromInt(100);
  }

  // --- Tarih yardımcıları (date-only, UTC; saat/DST etkisi yok) ---

  /// [day]'in düştüğü dönemin indeksini döndürür. Dönemler bitişik ve kapsayıcı
  /// olduğundan (validate kapsamı garanti eder) normalde -1 dönmez.
  int _periodIndexFor(List<RatePeriod> periods, DateTime day) {
    for (var i = 0; i < periods.length; i++) {
      final p = periods[i];
      final afterStart = !day.isBefore(p.start);
      final beforeEnd = p.end == null || !day.isAfter(p.end!);
      if (afterStart && beforeEnd) return i;
    }
    throw RuleFormatException(
      'Tarih hiçbir oran dönemine düşmüyor: ${_iso(day)} '
      '(oran tablosunda boşluk olabilir).',
    );
  }

  /// İki tarih arasındaki tam ay ve artık gün sayısını döndürür (perSegment
  /// yöntemi için). "Ay", takvim ayı üzerinden: bir sonraki ayın aynı gününe
  /// kadar bir tam ay; o gün yoksa ayın son günü esas alınır.
  (int, int) _monthsAndDays(DateTime startExcl, DateTime endIncl) {
    var months = 0;
    var cursor = startExcl;
    while (!_addMonths(cursor, 1).isAfter(endIncl)) {
      cursor = _addMonths(cursor, 1);
      months++;
    }
    final days = endIncl.difference(cursor).inDays;
    return (months, days);
  }

  /// [d]'ye [n] takvim ayı ekler; hedef ayda gün yoksa ayın son gününe çeker
  /// (örn. 31 Ocak + 1 ay → 28/29 Şubat).
  DateTime _addMonths(DateTime d, int n) {
    final totalMonth = d.month - 1 + n;
    final year = d.year + (totalMonth ~/ 12);
    final month = (totalMonth % 12) + 1;
    final lastDay = DateTime.utc(year, month + 1, 0).day;
    final day = d.day <= lastDay ? d.day : lastDay;
    return DateTime.utc(year, month, day);
  }

  static DateTime _maxDate(DateTime a, DateTime b) => a.isAfter(b) ? a : b;
  static DateTime _minDate(DateTime a, DateTime b) => a.isBefore(b) ? a : b;

  static Never _unsupportedPayment(int year) => throw TaxInputException(
    ValidationResult.single(
      fieldOdeme,
      '$year sonrasına ait gecikme oranı doğrulanmadı.',
    ),
  );

  static DateTime? _tryParseDate(String? s) {
    if (s == null || s.trim().isEmpty) return null;
    final p = DateTime.tryParse(s.trim());
    if (p == null || _iso(p) != s.trim()) return null;
    return DateTime.utc(p.year, p.month, p.day);
  }

  static String _fmt(DateTime d) =>
      '${d.day.toString().padLeft(2, '0')}.${d.month.toString().padLeft(2, '0')}.${d.year}';

  static String _iso(DateTime d) =>
      '${d.year.toString().padLeft(4, '0')}-${d.month.toString().padLeft(2, '0')}-${d.day.toString().padLeft(2, '0')}';

  /// Oranı TR ondalık ayraçla gösterir (4.5 → "4,5").
  static String _oranLabel(Decimal oran) =>
      oran.toString().replaceAll('.', ',');
}
