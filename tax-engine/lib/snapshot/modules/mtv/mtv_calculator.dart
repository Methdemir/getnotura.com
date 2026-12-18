import 'package:decimal/decimal.dart';

import '../../core/core.dart';

/// Araç tipi ve uygulama genelinde kullanılan form değeri.
enum AracTipi {
  otomobil('otomobil', 'Otomobil / Arazi taşıtı'),
  motosiklet('motosiklet', 'Motosiklet'),
  elektrikliOtomobil('elektrikli_otomobil', 'Elektrikli otomobil'),
  minibus('minibus', 'Minibüs', 'II'),
  panelvanKaravan('panelvan_karavan', 'Panelvan / Motorlu karavan', 'II'),
  otobus('otobus', 'Otobüs ve benzerleri', 'II'),
  yukTasiti('yuk_tasiti', 'Kamyonet / Kamyon / Çekici', 'II'),
  havaTasiti('hava_tasiti', 'Uçak / Helikopter', 'IV');

  const AracTipi(this.code, this.label, [this.extraTariff]);

  final String code;
  final String label;
  final String? extraTariff;

  static AracTipi? parse(String? code) {
    for (final type in values) {
      if (type.code == code) return type;
    }
    return null;
  }

  String? measureField({required bool electric}) => switch (this) {
    otomobil ||
    motosiklet ||
    elektrikliOtomobil => MtvCalculator.fieldMotorHacmi,
    minibus => null,
    panelvanKaravan =>
      electric ? MtvCalculator.fieldMotorGucuKw : MtvCalculator.fieldMotorHacmi,
    otobus => MtvCalculator.fieldOturmaYeri,
    yukTasiti => MtvCalculator.fieldAzamiToplamAgirlik,
    havaTasiti => MtvCalculator.fieldAzamiKalkisAgirligi,
  };
}

class MtvEkTarifeBand {
  const MtvEkTarifeBand({
    required this.lower,
    required this.upper,
    required this.amounts,
  });

  final int lower;
  final int? upper;
  final List<int> amounts;
}

/// MTV hesaplayıcısı.
///
/// - (I) sayılı tarife: 1/1/2018 ve sonrası ilk tescil edilen otomobiller
///   (motor hacmi × taşıt değeri × yaş) ve tüm motosikletler.
/// - (I/A) sayılı tarife: 31/12/2017 ve öncesi ilk tescil edilen otomobiller
///   (motor hacmi × yaş; taşıt değeri kullanılmaz). Vergi, kasko değerinin
///   %5'ini aşarsa aynı yaş grubunda bir önceki satır uygulanır (vergi
///   dairesine başvuru ile).
/// - (II) sayılı tarife: minibüs, panelvan, karavan, otobüs ve yük taşıtları.
/// - (IV) sayılı tarife: uçak ve helikopterler.
/// - Yalnız elektrik motorlu otomobiller ve (II) sayılı tarife taşıtları
///   ilgili yıllık tarife tutarının %25'i.
///
/// MTV bir **lookup** vergisidir: matrah yoktur, tutar tarife tablosundan
/// (motor hacmi × taşıt değeri × yaş) okunur. Tablo koda gömülü değil, kural
/// dosyasında (`rules_mtv_<yıl>.json`) tutulur. Otomobilde taşıt değeri dilimi,
/// motosiklette yalnızca cc + yaş belirleyicidir.
class MtvCalculator implements TaxCalculator {
  const MtvCalculator();

  static const Set<int> supportedYears = {2026};

  // Şema alan adları — manuel form ve ileride AI aynı anahtarları kullanır.
  static const String fieldAracTipi = 'arac_tipi';
  static const String fieldMotorHacmi = 'motor_hacmi';
  static const String fieldModelYili = 'model_yili';
  static const String fieldTasitDegeri = 'tasit_degeri';
  static const String fieldIlkTescilYili = 'ilk_tescil_yili';
  static const String fieldKaskoDegeri = 'kasko_degeri';
  static const String fieldMotorGucuKw = 'motor_gucu_kw';
  static const String fieldOturmaYeri = 'oturma_yeri';
  static const String fieldAzamiToplamAgirlik = 'azami_toplam_agirlik';
  static const String fieldAzamiKalkisAgirligi = 'azami_kalkis_agirligi';
  static const String fieldSadeceElektrikli = 'sadece_elektrikli';
  static const String fieldThkIstisna = 'thk_istisna';
  static const String fieldZiraiIlaclama = 'zirai_ilaclama';

  /// Bu yıldan önce ilk tescil edilen otomobiller (I/A) tarifesine tabidir.
  static const int ilkTarifeYili = 2018;
  static const String fieldYil = 'yil';

  @override
  String get taxType => 'MTV';

  @override
  String get ruleType => 'mtv';

  @override
  ValidationResult validate(Map<String, dynamic> input) {
    final ti = TaxInput(input);
    final b = ValidationBuilder();

    final tip = AracTipi.parse(ti.text(fieldAracTipi));
    if (tip == null) {
      b.add(fieldAracTipi, 'Geçerli bir taşıt türü seçin.');
    }
    final electric =
        tip?.extraTariff == 'II' && input[fieldSadeceElektrikli] == true;
    final exempt = tip == AracTipi.havaTasiti && input[fieldThkIstisna] == true;
    final measure = tip?.measureField(electric: electric);
    if (tip?.extraTariff == 'II' &&
        ti.has(fieldSadeceElektrikli) &&
        input[fieldSadeceElektrikli] is! bool) {
      b.add(fieldSadeceElektrikli, 'Motor tipini seçin.');
    }
    if (tip == AracTipi.havaTasiti &&
        ti.has(fieldThkIstisna) &&
        input[fieldThkIstisna] is! bool) {
      b.add(fieldThkIstisna, 'İstisnanın uygulanıp uygulanmadığını belirtin.');
    }
    if (tip == AracTipi.havaTasiti &&
        ti.has(fieldZiraiIlaclama) &&
        input[fieldZiraiIlaclama] is! bool) {
      b.add(fieldZiraiIlaclama, 'Zirai ilaçlama tescilini belirtin.');
    }
    if (measure != null && !exempt) {
      if (tip?.extraTariff == null) {
        final cc = ti.integer(measure);
        if (cc == null || cc <= 0) {
          b.add(
            measure,
            tip == AracTipi.elektrikliOtomobil
                ? 'Geçerli bir motor gücü (kW) seçin.'
                : 'Geçerli bir motor hacmi (cm³) seçin.',
          );
        }
      } else {
        final quantity = ti.decimal(measure);
        if (quantity == null || quantity <= Decimal.zero) {
          b.add(
            measure,
            'Geçerli bir ${measureLabel(measure).toLowerCase()} seçin.',
          );
        } else if (measure == fieldOturmaYeri &&
            (quantity < Decimal.fromInt(18) || quantity != quantity.round())) {
          b.add(
            measure,
            'Otobüs için sürücü dahil en az 18 oturma yeri girin.',
          );
        }
      }
    }

    final yil = ti.integer(fieldYil);
    if (yil == null) {
      b.add(fieldYil, 'Yıl bilgisi zorunludur.');
    } else if (!supportedYears.contains(yil)) {
      b.add(fieldYil, '$yil yılı için MTV tarifesi tanımlı değil.');
    }

    final model = ti.integer(fieldModelYili);
    if (model == null) {
      b.add(fieldModelYili, 'Model yılı zorunludur.');
    } else if (tip?.extraTariff != null && model < 1) {
      b.add(fieldModelYili, 'Geçerli bir model yılı girin.');
    } else if (yil != null && model > yil) {
      b.add(fieldModelYili, 'Model yılı hesap yılından büyük olamaz.');
    }

    if (tip == AracTipi.otomobil || tip == AracTipi.elektrikliOtomobil) {
      // Hangi tarifenin (I veya I/A) uygulanacağını ilk tescil belirler.
      final tescil = ti.integer(fieldIlkTescilYili);
      if (tescil == null) {
        b.add(fieldIlkTescilYili, 'Aracın ilk tescil tarihini seçin.');
      } else if (yil != null && tescil > yil) {
        b.add(
          fieldIlkTescilYili,
          'İlk tescil yılı hesap yılından büyük olamaz.',
        );
      } else if (tescil >= ilkTarifeYili) {
        // (I) tarifesinde taşıt değeri dilimi belirleyicidir.
        final deger = ti.text(fieldTasitDegeri);
        if (deger == null || deger.trim().isEmpty) {
          b.add(fieldTasitDegeri, 'Taşıt değerini seçin.');
        } else if (ti.decimal(fieldTasitDegeri) == null) {
          b.add(fieldTasitDegeri, 'Geçerli bir tutar girin.');
        } else if (ti.decimal(fieldTasitDegeri)! <= Decimal.zero) {
          b.add(fieldTasitDegeri, '0’dan büyük bir tutar girin.');
        }
      }
      final kasko = ti.text(fieldKaskoDegeri);
      if (kasko != null && kasko.trim().isNotEmpty) {
        final value = ti.decimal(fieldKaskoDegeri);
        if (value == null || value <= Decimal.zero) {
          b.add(fieldKaskoDegeri, 'Geçerli bir kasko değeri girin.');
        }
      }
    }

    return b.build();
  }

  @override
  TaxResult calculate(Map<String, dynamic> input, RuleSet rules) {
    final validation = validate(input);
    if (!validation.isValid) throw TaxInputException(validation);

    final ti = TaxInput(input);
    final tip = AracTipi.parse(ti.text(fieldAracTipi))!;
    final yil = ti.integer(fieldYil)!;
    final modelYili = ti.integer(fieldModelYili)!;

    // MTV'de yaş, tescil yılı dahil edilerek hesaplanır: (yıl − model) + 1.
    // Örn. 2026'da 2020 model araç 7 yaşında ("7-11" dilimi).
    final yas = yil - modelYili < 0 ? 0 : (yil - modelYili) + 1;
    if (tip.extraTariff != null) {
      return _calculateExtra(input, ti, rules, tip, yil, yas);
    }

    final cc = ti.integer(fieldMotorHacmi)!;
    final yasIndex = _yasIndex(yas);
    final yasDilimleri = (rules['yas_dilimleri'] as List).cast<String>();

    final int vergiInt;
    final String dilimAciklama;
    int? satirNo;

    final eskiTarife =
        tip != AracTipi.motosiklet &&
        ti.integer(fieldIlkTescilYili)! < ilkTarifeYili;
    String? kaskoNotu;
    int? kaskoOncesi;

    if (eskiTarife) {
      final elektrikli = tip == AracTipi.elektrikliOtomobil;
      final rows = (rules['otomobil_ia'] as List).cast<Map<String, dynamic>>();
      var index = elektrikli
          ? _iaElektrikliIndex(rules, cc)
          : _iaIndex(rows, cc);
      final oran = elektrikli
          ? (rules['elektrikli_oran_yuzde'] as num).toInt()
          : 100;
      int tutar(int i) =>
          ((rows[i]['vergi'] as List)[yasIndex] as int) * oran ~/ 100;
      var amount = tutar(index);
      final kasko = ti.decimal(fieldKaskoDegeri);
      if (kasko != null && index > 0) {
        final sinir =
            kasko *
            Decimal.fromInt((rules['ia_kasko_siniri_yuzde'] as num).toInt()) /
            Decimal.fromInt(100);
        if (Decimal.fromInt(amount) > sinir.toDecimal()) {
          kaskoOncesi = amount;
          index -= 1;
          amount = tutar(index);
          kaskoNotu =
              'MTV, kasko değerinin %5’ini aştığı için bir alt dilim '
              'uygulandı. Bu indirim için vergi dairesine (Dijital Vergi '
              'Dairesi) başvurmanız gerekir.';
        }
      }
      vergiInt = amount;
      satirNo = rows[index]['satir'] as int?;
      final row = rows[index];
      dilimAciklama = elektrikli
          ? '$cc kW · 2018 öncesi tescil'
          : '${_ccLabel(cc, row)} · 2018 öncesi tescil';
    } else if (tip == AracTipi.otomobil) {
      final deger = ti.decimal(fieldTasitDegeri)!;
      final row = _otomobilRow(
        rules,
        cc,
        deger,
        ti.integer(fieldIlkTescilYili)!,
      );
      vergiInt = (row['vergi'] as List)[yasIndex] as int;
      satirNo = row['satir'] as int?;
      dilimAciklama = '${_ccLabel(cc, row)} · ${_degerLabel(row)}';
    } else if (tip == AracTipi.elektrikliOtomobil) {
      final deger = ti.decimal(fieldTasitDegeri)!;
      final row = _elektrikliRow(
        rules,
        cc,
        deger,
        ti.integer(fieldIlkTescilYili)!,
      );
      vergiInt = (row['vergi'] as List)[yasIndex] as int;
      satirNo = row['satir'] as int?;
      dilimAciklama = '${_kwLabel(cc, row)} · ${_degerLabel(row)}';
    } else {
      final row = _motosikletRow(rules, cc);
      vergiInt = (row['vergi'] as List)[yasIndex] as int;
      dilimAciklama = _ccLabel(cc, row);
    }

    return _result(
      rules: rules,
      year: yil,
      amount: vergiInt,
      detail: '$dilimAciklama · ${yasDilimleri[yasIndex]} yaş',
      kaskoNotu: kaskoNotu,
      kaskoOncesi: kaskoOncesi,
      metadata: {
        'arac_tipi': tip.name,
        'motor_hacmi': cc,
        if (tip == AracTipi.elektrikliOtomobil) 'motor_gucu_kw': cc,
        'yas': yas,
        'yas_dilimi': yasDilimleri[yasIndex],
        if (satirNo != null) 'tarife_satiri': satirNo,
        'tarife': eskiTarife ? 'I/A' : 'I',
        if (kaskoNotu != null) 'kasko_siniri_uygulandi': true,
      },
    );
  }

  static String measureLabel(String field) => switch (field) {
    fieldMotorHacmi => 'Motor hacmi (cm³)',
    fieldMotorGucuKw => 'Motor gücü (kW)',
    fieldOturmaYeri => 'Oturma yeri (sürücü dahil)',
    fieldAzamiToplamAgirlik => 'Azami toplam ağırlık (kg)',
    fieldAzamiKalkisAgirligi => 'Azami kalkış ağırlığı (kg)',
    _ => throw ArgumentError.value(field, 'field'),
  };

  static String measureUnit(String field) => switch (field) {
    fieldMotorHacmi => 'cm³',
    fieldMotorGucuKw => 'kW',
    fieldOturmaYeri => 'koltuk',
    fieldAzamiToplamAgirlik || fieldAzamiKalkisAgirligi => 'kg',
    _ => throw ArgumentError.value(field, 'field'),
  };

  static Map<dynamic, dynamic> _extraRules(RuleSet rules, AracTipi tip) {
    final key = 'tarife_${tip.extraTariff!.toLowerCase()}';
    final raw = rules[key];
    if (raw is! Map) {
      throw RuleFormatException(
        'MTV: (${tip.extraTariff}) sayılı tarife bulunamadı.',
      );
    }
    return raw;
  }

  static List<MtvEkTarifeBand> extraBands(RuleSet rules, AracTipi tip) {
    final raw = _extraRules(rules, tip)[tip.code];
    if (raw is! List || raw.isEmpty) {
      throw RuleFormatException('MTV: ${tip.label} tablosu bulunamadı.');
    }
    return [
      for (final item in raw.cast<Map<String, dynamic>>())
        MtvEkTarifeBand(
          lower: item['alt'] as int,
          upper: item['ust'] as int?,
          amounts: (item['vergi'] as List).cast<int>(),
        ),
    ];
  }

  static int electricPanelThreshold(RuleSet rules) =>
      _extraRules(
            rules,
            AracTipi.panelvanKaravan,
          )['elektrikli_panelvan_esigi_kw']
          as int;

  TaxResult _calculateExtra(
    Map<String, dynamic> input,
    TaxInput ti,
    RuleSet rules,
    AracTipi tip,
    int year,
    int age,
  ) {
    final isAircraft = tip == AracTipi.havaTasiti;
    final electric = !isAircraft && input[fieldSadeceElektrikli] == true;
    final exempt = isAircraft && input[fieldThkIstisna] == true;
    final zirai = isAircraft && !exempt && input[fieldZiraiIlaclama] == true;
    final measure = tip.measureField(electric: electric);
    final value = measure == null ? null : ti.decimal(measure);
    final ageIndex = isAircraft
        ? (age <= 3
              ? 0
              : age <= 5
              ? 1
              : age <= 10
              ? 2
              : 3)
        : (age <= 6
              ? 0
              : age <= 15
              ? 1
              : 2);
    final ageLabel =
        (_extraRules(rules, tip)['yas_dilimleri'] as List)[ageIndex] as String;
    var amount = 0;
    String? bandLabel;
    if (!exempt) {
      final bands = extraBands(rules, tip);
      final MtvEkTarifeBand band;
      if (tip == AracTipi.panelvanKaravan && electric) {
        final limit = Decimal.fromInt(electricPanelThreshold(rules));
        band = value! <= limit ? bands.first : bands.last;
      } else {
        band = bands.firstWhere(
          (band) =>
              value == null ||
              band.upper == null ||
              value <= Decimal.fromInt(band.upper!),
        );
      }
      amount = band.amounts[ageIndex];
      if (electric || zirai) {
        final rate = electric
            ? rules.getInt('elektrikli_oran_yuzde')
            : _extraRules(rules, tip)['zirai_ilaclama_oran_yuzde'] as int;
        amount = amount * rate ~/ 100;
      }
      if (measure != null) {
        final unit = measureUnit(measure);
        final upper = band.upper;
        final lower = band.lower;
        if (measure == fieldMotorGucuKw) {
          final limit = electricPanelThreshold(rules);
          bandLabel = band == bands.first
              ? '$limit kW ve altı'
              : '$limit kW üzeri';
        } else if (upper == null) {
          bandLabel = '$lower $unit ve üzeri';
        } else if (band == bands.first) {
          bandLabel = '$upper $unit ve altı';
        } else {
          bandLabel = '$lower–$upper $unit';
        }
      }
    }
    final detail = [
      '(${tip.extraTariff}) sayılı tarife',
      tip.label,
      '$ageLabel yaş',
      if (bandLabel != null) bandLabel,
      if (zirai) 'Zirai ilaçlama uçağı · %25',
      if (electric) 'Sadece elektrik motorlu · %25',
      if (exempt) 'Türkkuşu / Türk Hava Kurumu istisnası',
    ].join(' · ');
    return _result(
      rules: rules,
      year: year,
      amount: amount,
      detail: detail,
      metadata: {
        'arac_tipi': tip.name,
        'arac_tipi_etiketi': tip.label,
        if (measure != null && value != null) measure: value.toString(),
        if (electric) fieldSadeceElektrikli: true,
        if (exempt) fieldThkIstisna: true,
        if (zirai) fieldZiraiIlaclama: true,
        'yas': age,
        'yas_dilimi': ageLabel,
        'tarife': tip.extraTariff,
      },
    );
  }

  TaxResult _result({
    required RuleSet rules,
    required int year,
    required int amount,
    required String detail,
    required Map<String, dynamic> metadata,
    String? kaskoNotu,
    int? kaskoOncesi,
  }) {
    final vergi = Decimal.fromInt(amount);
    final taksit = MoneyPolicy.fromRational(
      vergi.toRational() / Decimal.fromInt(2).toRational(),
    );

    return TaxResult(
      taxType: taxType,
      year: year,
      taxBase: vergi,
      lineItems: [
        LineItem(
          label: 'Yıllık MTV',
          amount: vergi,
          kind: LineItemKind.finalAmount,
          note: detail,
        ),
        if (kaskoNotu != null)
          LineItem(
            label: 'Kasko sınırı uygulanmadan',
            amount: Decimal.fromInt(kaskoOncesi!),
            kind: LineItemKind.info,
            note: kaskoNotu,
          ),
        LineItem(
          label: '1. Taksit (Ocak)',
          amount: taksit,
          kind: LineItemKind.info,
        ),
        LineItem(
          label: '2. Taksit (Temmuz)',
          amount: MoneyPolicy.round(vergi - taksit),
          kind: LineItemKind.info,
        ),
      ],
      total: vergi,
      ruleVersion: rules.version,
      meta: {...metadata, 'taksit': taksit.toString()},
    );
  }

  Map<String, dynamic> _otomobilRow(
    RuleSet rules,
    int cc,
    Decimal deger,
    int tescilYili,
  ) {
    final rows = (rules['otomobil'] as List).cast<Map<String, dynamic>>();
    final matches = rows
        .map((row) => row.cast<String, dynamic>())
        .where((row) => _ccMatch(row, cc))
        .toList();
    final limits = registrationLimits(rules, tescilYili, 'otomobil', cc);
    for (var i = 0; i < limits.length; i++) {
      if (deger <= Decimal.fromInt(limits[i])) {
        // Açıklama da vergi satırını seçen tescil yılı eşiğini kullanır.
        return {...matches[i], 'deger_max': limits[i]};
      }
    }
    return matches.last;
  }

  Map<String, dynamic> _motosikletRow(RuleSet rules, int cc) {
    final rows = (rules['motosiklet'] as List).cast<Map<String, dynamic>>();
    for (final raw in rows) {
      final r = raw.cast<String, dynamic>();
      if (_ccMatch(r, cc)) return r;
    }
    throw TaxInputException(
      ValidationResult.single(
        fieldMotorHacmi,
        '$cc cm³ motosiklet tarifesinde tanımlı değil (en az 100 cm³).',
      ),
    );
  }

  Map<String, dynamic> _elektrikliRow(
    RuleSet rules,
    int kw,
    Decimal deger,
    int tescilYili,
  ) {
    final rows = (rules['elektrikli_otomobil'] as List)
        .cast<Map<String, dynamic>>();
    final matches = rows
        .map((row) => row.cast<String, dynamic>())
        .where((row) => _kwMatch(row, kw))
        .toList();
    final limits = registrationLimits(
      rules,
      tescilYili,
      'elektrikli_otomobil',
      kw,
    );
    for (var i = 0; i < limits.length; i++) {
      if (deger <= Decimal.fromInt(limits[i])) {
        // Açıklama da vergi satırını seçen tescil yılı eşiğini kullanır.
        return {...matches[i], 'deger_max': limits[i]};
      }
    }
    return matches.last;
  }

  /// İlk tescil yılının (I) sayılı tarife taşıt değeri eşikleri. Form ve
  /// sohbet seçenekleri de buradan üretilir; hesapla aynı eşikler kullanılır.
  /// Eşik verisi yoksa [RuleFormatException].
  static List<int> registrationLimits(
    RuleSet rules,
    int year,
    String vehicleKind,
    int engineValue,
  ) {
    final all = rules['deger_esikleri_tescil_yili'] as Map?;
    final yearRules = all?[year.toString()] as Map?;
    final kindRules = yearRules?[vehicleKind] as Map?;
    final key = vehicleKind == 'otomobil'
        ? _ccBracketKey(engineValue)
        : _kwBracketKey(engineValue);
    final values = kindRules?[key];
    if (values is! List || values.any((value) => value is! int)) {
      throw RuleFormatException(
        'MTV: $year ilk tescil yılı için taşıt değeri eşikleri tanımlı değil.',
      );
    }
    return values.cast<int>();
  }

  static String _ccBracketKey(int cc) {
    if (cc <= 1300) return '0-1300';
    if (cc <= 1600) return '1301-1600';
    if (cc <= 1800) return '1601-1800';
    if (cc <= 2000) return '1801-2000';
    if (cc <= 2500) return '2001-2500';
    if (cc <= 3000) return '2501-3000';
    if (cc <= 3500) return '3001-3500';
    if (cc <= 4000) return '3501-4000';
    return '4001+';
  }

  static String _kwBracketKey(int kw) {
    if (kw <= 70) return '0-70';
    if (kw <= 85) return '71-85';
    if (kw <= 105) return '86-105';
    if (kw <= 120) return '106-120';
    if (kw <= 150) return '121-150';
    if (kw <= 180) return '151-180';
    if (kw <= 210) return '181-210';
    if (kw <= 240) return '211-240';
    return '241+';
  }

  int _iaIndex(List<Map<String, dynamic>> rows, int cc) {
    for (var i = 0; i < rows.length; i++) {
      if (_ccMatch(rows[i], cc)) return i;
    }
    throw RuleFormatException('MTV: $cc cm³ için (I/A) tarifesi bulunamadı.');
  }

  /// (I/A) elektrikli: kW bandı, (I/A) otomobil tablosunun satırını seçer.
  int _iaElektrikliIndex(RuleSet rules, int kw) {
    for (final raw in (rules['elektrikli_ia_satir'] as List)) {
      final r = (raw as Map).cast<String, dynamic>();
      if (_kwMatch(r, kw)) return (r['satir'] as num).toInt() - 1;
    }
    throw RuleFormatException('MTV: $kw kW için (I/A) tarifesi bulunamadı.');
  }

  bool _ccMatch(Map<String, dynamic> r, int cc) {
    final min = (r['cc_min'] as num).toInt();
    final maxRaw = r['cc_max'];
    final max = maxRaw == null ? null : (maxRaw as num).toInt();
    return cc >= min && (max == null || cc <= max);
  }

  /// Yaş → dilim indeksi: 1-3→0, 4-6→1, 7-11→2, 12-15→3, 16+→4.
  int _yasIndex(int yas) {
    if (yas <= 3) return 0;
    if (yas <= 6) return 1;
    if (yas <= 11) return 2;
    if (yas <= 15) return 3;
    return 4;
  }

  String _ccLabel(int cc, Map<String, dynamic> r) {
    final max = r['cc_max'];
    final min = (r['cc_min'] as num).toInt();
    if (max == null) return '$min cm³ ve üzeri';
    if (min == 0) return '$max cm³ ve altı';
    return '$min–$max cm³';
  }

  bool _kwMatch(Map<String, dynamic> r, int kw) {
    final min = (r['kw_min'] as num).toInt();
    final maxRaw = r['kw_max'];
    final max = maxRaw == null ? null : (maxRaw as num).toInt();
    return kw >= min && (max == null || kw <= max);
  }

  String _kwLabel(int kw, Map<String, dynamic> r) {
    final max = r['kw_max'];
    final min = (r['kw_min'] as num).toInt();
    if (max == null) return '$min kW ve üzeri';
    if (min == 0) return '$max kW ve altı';
    return '$min–$max kW';
  }

  String _degerLabel(Map<String, dynamic> r) {
    final max = r['deger_max'];
    if (max == null) return 'üst değer dilimi';
    return '${MoneyPolicy.format(Decimal.fromInt((max as num).toInt()), withSymbol: false)} TL ve altı';
  }
}
