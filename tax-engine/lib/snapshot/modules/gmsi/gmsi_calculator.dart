import 'package:decimal/decimal.dart';
import 'package:rational/rational.dart';

import '../../core/core.dart';

/// Kira türü.
enum KiraTuru { konut, isyeri }

/// Gider yöntemi.
enum GiderYontemi { goturu, gercek }

/// GMSİ (Gayrimenkul Sermaye İradı / kira geliri) hesaplayıcısı.
///
/// Konut kira gelirinde istisna (2026: 58.000) uygulanır; işyerinde uygulanmaz.
/// İki gider yöntemi:
///  - **götürü** (%15, istisna düşüldükten sonraki tutar üzerinden),
///  - **gerçek** (GVK md.74'teki 11 gider kalemi toplanır; istisna uygulanmışsa
///    gider vergiye tabi hasılata oranlanarak indirilir).
///
/// Özel kurallar: konutta faiz indirilemez (işyerinde indirilir); konutta
/// iktisap bedelinin %5'i iktisap yılından başlayan 5 yılda indirilir; emsal kira bedeli
/// beyan edilenden yüksekse esas alınır. Genel gelir vergisi tarifesi uygulanır.
/// Tüm matematik `Rational`, yuvarlama [MoneyPolicy] üzerinden.
class GmsiCalculator implements TaxCalculator {
  const GmsiCalculator();

  static const Set<int> supportedYears = {2025, 2026};

  // Şema alan adları — manuel form ve ileride AI aynı anahtarları kullanır.
  static const String fieldKiraGeliri = 'kira_geliri';
  static const String fieldKiraTuru = 'kira_turu';
  static const String fieldGiderYontemi = 'gider_yontemi';
  static const String fieldGercekGider =
      'gercek_gider'; // tek toplam (geriye uyum)
  static const String fieldGiderler = 'giderler'; // kalemli map
  static const String fieldIndirimler =
      'indirimler'; // GVK 89 indirim kalemleri (map)
  static const String fieldIktisapBedeli = 'iktisap_bedeli';
  static const String fieldIktisapYili = 'iktisap_yili';
  static const String fieldIktisapKira = 'iktisap_kira_geliri';
  static const String fieldEmsalKira = 'emsal_kira_bedeli';
  static const String fieldIstisnaUygula = 'istisna_uygula';

  /// İstisna uygunluğu için kira dahil tüm ilgili yıllık brüt gelirlerin toplamı.
  /// Diğer gelirlerin vergisini hesaplamaz; beyana tabi gelirler birleştirilmelidir.
  static const String fieldToplamBrutGelir = 'toplam_brut_gelir';
  static const String fieldBaskaBeyanaTabiGelir = 'baska_beyana_tabi_gelir';
  static const String fieldTevkifataTabi = 'tevkifata_tabi';
  static const String fieldKesilenTevkifat = 'kesilen_tevkifat';
  static const String fieldYil = 'yil';

  /// GVK md.94/5-a iş yeri kira stopajı; kesilen tutar brüt kiranın bu
  /// oranını aşamaz.
  static final Decimal azamiIsyeriStopajOrani = Decimal.parse('0.20');

  /// Stopaj her ödemede kuruşa yuvarlanır; aylık 33.333,33 TL için 6.666,67 TL
  /// kesilir ve yıllık toplam %20'yi birkaç kuruş aşabilir. Bu yuvarlama
  /// farkı (en fazla 1 TL) hata sayılmaz.
  static final Decimal stopajYuvarlamaPayi = Decimal.one;

  /// Brüt kiraya göre kabul edilen en yüksek stopaj (yuvarlama payı hariç).
  static Decimal azamiStopaj(Decimal brutKira) =>
      MoneyPolicy.round(brutKira * azamiIsyeriStopajOrani);

  static bool stopajSiniriAsildi(Decimal kesilen, Decimal brutKira) =>
      kesilen > azamiStopaj(brutKira) + stopajYuvarlamaPayi;

  /// Gerçek gider kalemleri (GVK md.74) — anahtar → ekranda görünen ad.
  /// `faiz` yalnızca işyerinde indirilir (konutta indirilemez).
  static const Map<String, String> giderKalemleri = {
    'aydinlatma_isitma_su': 'Aydınlatma/Isıtma/Su',
    'idare_giderleri': 'İdare Giderleri',
    'sigorta': 'Sigorta',
    'onarim_bakim': 'Onarım/Bakım/İdame',
    'vergi_resim_harc': 'Vergi/Resim/Harç/Şerefiye',
    'amortisman': 'Amortisman/Isı Yalıtımı',
    'odenen_kira': 'Oturduğunuz konut için ödediğiniz yıllık kira',
    'zarar_ziyan_tazminat': 'Zarar/Ziyan/Tazminat',
    'faiz': 'Faiz (işyeri)',
    'diger': 'Diğer Giderler',
  };

  /// Beyanname indirimleri (GVK md.89) — anahtar → ekranda görünen ad.
  ///
  /// Bunlar **gider değildir**: giderler kira hasılatından düşülüp *safi iradı*
  /// verir; indirimler ise safi irattan düşülüp *matrahı* verir. Her kalemin
  /// yasal üst sınırı vardır (kural JSON'undan), beyan edilen gelirin (safi
  /// irat) yüzdesi olarak uygulanır:
  ///  - eğitim + sağlık birlikte **%10**,
  ///  - uygun bağış ve yardım **%5**,
  ///  - şahıs sigorta primi + hayat priminin %50'si; toplamda **%15** ve
  ///    yıllık brüt asgari ücret sınırı.
  static const Map<String, String> indirimKalemleri = {
    'egitim': 'Eğitim Harcaması',
    'saglik': 'Sağlık Harcaması',
    'bagis': 'Uygun Kurumlara Bağış ve Yardım',
    'bagis_tam': 'Tamamı İndirilebilir Uygun Bağış',
    'sahis_sigorta': 'Şahıs Sigortası Primi',
    'hayat_sigorta': 'Hayat Sigortası Primi (%50’si)',
  };

  @override
  String get taxType => 'GMSI';

  @override
  String get ruleType => 'gmsi';

  @override
  ValidationResult validate(Map<String, dynamic> input) {
    final ti = TaxInput(input);
    final b = ValidationBuilder();

    final kiraText = ti.text(fieldKiraGeliri);
    if (kiraText == null || kiraText.trim().isEmpty) {
      b.add(fieldKiraGeliri, 'Yıllık kira gelirini girin.');
    } else {
      final kira = ti.decimal(fieldKiraGeliri);
      if (kira == null) {
        b.add(fieldKiraGeliri, 'Geçerli bir tutar girin.');
      } else if (kira <= Decimal.zero) {
        b.add(fieldKiraGeliri, '0’dan büyük bir tutar girin.');
      }
    }

    final tur = _parseTur(ti.text(fieldKiraTuru));
    if (tur == null) {
      b.add(fieldKiraTuru, 'Kira türü "konut" veya "isyeri" olmalıdır.');
    }
    if (tur == KiraTuru.konut &&
        _optionalBool(input[fieldIstisnaUygula]) == null) {
      b.add(
        fieldIstisnaUygula,
        'Konut kira gelirindeki vergiden muaf tutardan '
        'yararlanıp yararlanamayacağınızı belirtin.',
      );
    }
    if (_readBool(input[fieldBaskaBeyanaTabiGelir], orElse: false)) {
      b.add(
        fieldBaskaBeyanaTabiGelir,
        'Başka beyan edilecek geliriniz varsa '
        'vergiyi birlikte hesaplamak gerekir. Bu hesap yalnız kira geliri içindir.',
      );
    }
    if (_readBool(input['dar_mukellef'], orElse: false)) {
      b.add(
        'dar_mukellef',
        'Türkiye dışında yerleşik kişilerin kira geliri '
            'kuralları farklıdır. Bu hesap Türkiye’de yerleşik kişiler içindir.',
      );
    }

    for (final field in [
      fieldGercekGider,
      fieldIktisapBedeli,
      fieldIktisapKira,
      'gecmis_kira_zarari',
      fieldEmsalKira,
      fieldKesilenTevkifat,
      fieldToplamBrutGelir,
    ]) {
      if (!ti.has(field) || ti.text(field)!.trim().isEmpty) continue;
      final amount = ti.decimal(field);
      if (amount == null || amount < Decimal.zero) {
        b.add(field, 'Sıfır veya daha büyük, geçerli bir tutar girin.');
      }
    }
    final toplamBrut = ti.decimal(fieldToplamBrutGelir);
    final kira = ti.decimal(fieldKiraGeliri);
    if (toplamBrut != null && kira != null && toplamBrut < kira) {
      b.add(
        fieldToplamBrutGelir,
        'Toplam brüt gelir kira gelirini de içerir; '
        'kira gelirinden düşük olamaz.',
      );
    }
    // GVK md.94/5-a: iş yeri kirasında stopaj brüt kiranın %20’sidir.
    final kesilen = ti.optionalDecimal(fieldKesilenTevkifat);
    if (tur == KiraTuru.isyeri &&
        kesilen != null &&
        kira != null &&
        stopajSiniriAsildi(kesilen, kira)) {
      b.add(
        fieldKesilenTevkifat,
        'Kesilen vergi, brüt kiranın %20’sinden fazla olamaz.',
      );
    }
    for (final field in [fieldGiderler, fieldIndirimler]) {
      final items = input[field];
      if (items == null) continue;
      if (items is! Map) {
        b.add(field, 'Gider ve indirimleri ayrı tutarlar olarak girin.');
        continue;
      }
      final supportedKeys = field == fieldGiderler
          ? giderKalemleri.keys
          : indirimKalemleri.keys;
      if (items.keys.any((key) => !supportedKeys.contains(key))) {
        b.add(
          field,
          'Tanımlı olmayan gider veya indirim kalemi var. '
          'Tutarları listedeki uygun alana girin.',
        );
      }
      for (final value in items.values) {
        if (value == null || value.toString().trim().isEmpty) continue;
        final amount = Decimal.tryParse(value.toString().replaceAll(',', '.'));
        if (amount == null || amount < Decimal.zero) {
          b.add(
            field,
            'Her gider ve indirim için sıfır veya daha büyük, '
            'geçerli bir tutar girin.',
          );
          break;
        }
      }
    }

    final yontem = _parseYontem(ti.text(fieldGiderYontemi));
    if (yontem == null) {
      b.add(
        fieldGiderYontemi,
        'Gider yöntemi "goturu" veya "gercek" olmalıdır.',
      );
    } else if (yontem == GiderYontemi.gercek) {
      final hasItemized =
          input[fieldGiderler] is Map &&
          (input[fieldGiderler] as Map).isNotEmpty;
      final hasTotal = (ti.text(fieldGercekGider)?.trim().isNotEmpty ?? false);
      final hasIktisap = ti.optionalDecimal(fieldIktisapBedeli) != null;
      if (!hasItemized && !hasTotal && !hasIktisap) {
        b.add(
          fieldGercekGider,
          'Gerçek gider yönteminde en az bir gider kalemi girilmelidir.',
        );
      }
    }
    if (yontem == GiderYontemi.gercek &&
        input['son_iki_yil_goturu'] == true &&
        ti.integer('goturu_baslangic_yili') == null) {
      b.add(
        fieldGiderYontemi,
        'Götürü giderden gerçek gidere geçişte iki yıllık süreyi doğrulayın.',
      );
    }
    final goturuStart = ti.integer('goturu_baslangic_yili');
    final incomeYear = ti.integer(fieldYil);
    if (yontem == GiderYontemi.gercek &&
        goturuStart != null &&
        goturuStart > 0 &&
        incomeYear != null &&
        incomeYear - goturuStart < 2) {
      b.add(
        fieldGiderYontemi,
        'Götürü gideri seçtikten sonra iki gelir yılı dolmadan gerçek gidere geçilemez.',
      );
    }

    final yil = int.tryParse(ti.text(fieldYil) ?? '');
    if (yil == null) {
      b.add(fieldYil, 'Yıl bilgisi zorunludur.');
    } else if (!supportedYears.contains(yil)) {
      b.add(fieldYil, '$yil yılı için GMSİ parametreleri tanımlı değil.');
    }

    final iktisapYili = ti.integer(fieldIktisapYili);
    if ((ti.optionalDecimal(fieldIktisapBedeli) ?? Decimal.zero) >
            Decimal.zero &&
        int.tryParse(ti.text(fieldIktisapYili) ?? '') == null) {
      b.add(
        fieldIktisapYili,
        'Satın alma bedeli için satın aldığınız yılı da girin.',
      );
    }
    if (iktisapYili != null && yil != null && iktisapYili > yil) {
      b.add(fieldIktisapYili, 'Satın alma yılı hesap yılından büyük olamaz.');
    }
    final acquiredRent = ti.optionalDecimal(fieldIktisapKira);
    if (acquiredRent != null && kira != null && acquiredRent > kira) {
      b.add(
        fieldIktisapKira,
        'Bu evden aldığınız kira toplam kira gelirinizden fazla olamaz.',
      );
    }
    final properties = input['rental_details'] ?? input['tasinmazlar'];
    if (tur == KiraTuru.konut &&
        (ti.optionalDecimal(fieldIktisapBedeli) ?? Decimal.zero) >
            Decimal.zero &&
        properties is List &&
        properties.length > 1 &&
        acquiredRent == null) {
      b.add(
        fieldIktisapKira,
        'Birden fazla konutta %5 indirim için yalnız satın aldığınız evin yıllık kira gelirini belirtin.',
      );
    }
    final pastLoss = ti.optionalDecimal('gecmis_kira_zarari');
    if (pastLoss != null && pastLoss > Decimal.zero) {
      final lossYear = ti.integer('zarar_yili');
      if (lossYear == null ||
          yil == null ||
          lossYear >= yil ||
          yil - lossYear > 5) {
        b.add(
          'zarar_yili',
          'Kira zararı önceki beş gelir yılından kalmış olmalıdır.',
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
    final tur = _parseTur(ti.text(fieldKiraTuru))!;
    final yontem = _parseYontem(ti.text(fieldGiderYontemi))!;
    final yil = ti.integer(fieldYil)!;
    if (rules.type != ruleType || rules.year != yil) {
      throw RuleFormatException(
        '$yil gelir yılına ait kira kuralları gereklidir.',
      );
    }
    // Tevkifat (stopaj) konut kiracısına değil, GVK md.94 kapsamındaki işyeri
    // kiracısına özgüdür. Eski kayıtlarla uyum için manuel/otomatik stopaj
    // girilmiş işyeri girdileri ayrıca bayrak olmasa da tevkifata tabi sayılır.
    final tevkifatInput = ti.optionalDecimal(fieldKesilenTevkifat);
    final tevkifatOtoFlag = _readBool(
      input['tevkifat_otomatik'],
      orElse: false,
    );
    final tevkifataTabi =
        tur == KiraTuru.isyeri &&
        _readBool(
          input[fieldTevkifataTabi],
          orElse:
              tevkifatOtoFlag ||
              (tevkifatInput != null && tevkifatInput > Decimal.zero),
        );
    final konutIstisnasi = rules.getDecimal('konut_istisnasi');
    final goturuOran = rules.getDecimal('goturu_gider_orani').toRational();
    final tevkifatOrani = tur == KiraTuru.isyeri
        ? rules.getDecimal('tevkifat_orani_isyeri')
        : Decimal.zero;
    final tarife = _tarife(rules);

    // Emsal kira bedeli: beyan edilenden yüksekse esas alınır.
    final beyanEdilen = ti.decimal(fieldKiraGeliri)!;
    final emsal = ti.optionalDecimal(fieldEmsalKira);
    final emsalUygulandi = emsal != null && emsal > beyanEdilen;
    final hasilat = emsalUygulandi ? emsal : beyanEdilen;
    final hasilatR = hasilat.toRational();
    final toplamBrut = ti.optionalDecimal(fieldToplamBrutGelir);
    final gelirSiniri = rules.getDecimal('konut_istisnasi_gelir_siniri');
    final toplamGelirSiniriAsildi =
        hasilat > konutIstisnasi &&
        (hasilat > gelirSiniri ||
            (toplamBrut != null && toplamBrut > gelirSiniri));
    final istisnaUygula =
        tur == KiraTuru.konut &&
        _readBool(input[fieldIstisnaUygula], orElse: false) &&
        !toplamGelirSiniriAsildi;

    // İstisna (konutta, hasılatı aşmamak üzere).
    final istisna = istisnaUygula
        ? (hasilat < konutIstisnasi ? hasilat : konutIstisnasi)
        : Decimal.zero;
    final kalanHasilatR = hasilatR - istisna.toRational();

    // Tevkifat: bayrak açık VE manuel değer yoksa yıllık hasılattan otomatik.
    final tevkifatOto =
        tevkifataTabi && tevkifatOtoFlag && tevkifatInput == null;
    final kesilenTevkifat = tevkifatOto
        ? MoneyPolicy.fromRational(hasilatR * tevkifatOrani.toRational())
        : (tevkifataTabi ? (tevkifatInput ?? Decimal.zero) : Decimal.zero);

    // Beyan sınırları hasılat üzerinden değerlendirilir. Tek tür kira alan bu
    // hesap, başka beyana tabi gelir bulunmadığı varsayımıyla sonuç üretir.
    final beyanSiniri = tur == KiraTuru.konut
        ? konutIstisnasi
        : rules.getDecimal(
            tevkifataTabi
                ? 'tevkifatli_isyeri_beyan_siniri'
                : 'tevkifatsiz_beyan_siniri',
          );
    final beyanGerekli = tur == KiraTuru.konut
        ? !(istisnaUygula && hasilat <= konutIstisnasi)
        : hasilat > beyanSiniri;
    if (!beyanGerekli) {
      return _beyanGerekmeyenSonuc(
        rules: rules,
        yil: yil,
        tur: tur,
        yontem: yontem,
        hasilat: hasilat,
        istisna: istisna,
        kesilenTevkifat: kesilenTevkifat,
        tevkifataTabi: tevkifataTabi,
        tevkifatOto: tevkifatOto,
        tevkifatOrani: tevkifatOrani,
        beyanSiniri: beyanSiniri,
        emsalUygulandi: emsalUygulandi,
      );
    }

    // Gider hesabı.
    final List<Map<String, dynamic>> giderDokumu = [];
    final Rational giderR;
    _RealExpenses? realExpenses;
    if (yontem == GiderYontemi.goturu) {
      giderR = kalanHasilatR * goturuOran;
    } else {
      realExpenses = _gercekGiderToplami(
        input,
        ti,
        tur,
        yil,
        giderDokumu,
        rules,
        hasilat,
      );
      // İstisna uygulanmışsa gider, vergiye tabi hasılata oranlanarak indirilir.
      giderR = istisna > Decimal.zero
          ? realExpenses.total * (kalanHasilatR / hasilatR)
          : realExpenses.total;
    }

    final safiIratR = _maxR(kalanHasilatR - giderR, Rational.zero);

    // Beyanname indirimleri (GVK md.89): safi irattan düşülür → matrah.
    // Giderden ayrı aşama: gider hasılatı, indirim safi iradı azaltır.
    final List<Map<String, dynamic>> indirimDokumu = [];
    final indirimR = _indirimToplami(input, safiIratR, rules, indirimDokumu);
    final pastLossR = (ti.optionalDecimal('gecmis_kira_zarari') ?? Decimal.zero)
        .toRational();
    final matrahR = _maxR(safiIratR - pastLossR - indirimR, Rational.zero);
    final indirimSinirAsildi = indirimDokumu.any(
      (e) => e['sinir_asildi'] == true,
    );

    final hesaplananGvR = _gv(matrahR, tarife);
    final odenecekGvR = _maxR(
      hesaplananGvR - kesilenTevkifat.toRational(),
      Rational.zero,
    );
    final iadeR = _maxR(
      kesilenTevkifat.toRational() - hesaplananGvR,
      Rational.zero,
    );

    final gider = MoneyPolicy.fromRational(giderR);
    final safiIrat = MoneyPolicy.fromRational(safiIratR);
    final indirim = MoneyPolicy.fromRational(indirimR);
    final matrah = MoneyPolicy.fromRational(matrahR);
    final hesaplananGv = MoneyPolicy.fromRational(hesaplananGvR);
    final odenecekGv = MoneyPolicy.fromRational(odenecekGvR);
    final iade = MoneyPolicy.fromRational(iadeR);

    // Götürü ↔ gerçek karşılaştırma ipucu: kullanıcı gerçek gider seçtiyse,
    // aynı hasılat/istisna/indirim altında götürü yöntemin vergisi ne olurdu?
    Map<String, dynamic>? karsilastirma;
    if (yontem == GiderYontemi.gercek) {
      final goturuGiderR = kalanHasilatR * goturuOran;
      final goturuSafiR = _maxR(kalanHasilatR - goturuGiderR, Rational.zero);
      final goturuIndirimR = _indirimToplami(
        input,
        goturuSafiR,
        rules,
        <Map<String, dynamic>>[],
      );
      final goturuMatrahR = _maxR(
        goturuSafiR - pastLossR - goturuIndirimR,
        Rational.zero,
      );
      final goturuGvR = _maxR(
        _gv(goturuMatrahR, tarife) - kesilenTevkifat.toRational(),
        Rational.zero,
      );
      karsilastirma = {
        'yontem': 'goturu',
        'gider': MoneyPolicy.fromRational(goturuGiderR).toString(),
        'vergi': MoneyPolicy.fromRational(goturuGvR).toString(),
      };
    }

    // Götürü oranı kuraldan türe (sabit %15 değil); gelecekte değişirse etiket
    // de güncellenir.
    final goturuYuzde = (goturuOran * Rational.fromInt(100)).toDecimal(
      scaleOnInfinitePrecision: 2,
    );
    final giderLabel = yontem == GiderYontemi.goturu
        ? 'Götürü Gider (%$goturuYuzde)'
        : (istisna > Decimal.zero
              ? 'Gerçek Gider (istisnaya isabet eden hariç)'
              : 'Gerçek Gider');

    final lineItems = <LineItem>[
      LineItem(
        label: 'Brüt Kira Geliri',
        amount: hasilat,
        kind: LineItemKind.base,
        note: emsalUygulandi ? 'Emsal kira bedeli esas alındı' : null,
      ),
      if (istisna > Decimal.zero)
        LineItem(
          label: 'Konut İstisnası',
          amount: istisna,
          kind: LineItemKind.deduction,
          note: 'Hasılattan düşülür',
        ),
      LineItem(label: giderLabel, amount: gider, kind: LineItemKind.deduction),
      LineItem(
        label: 'Giderlerden Sonra Vergilendirilecek Gelir',
        amount: safiIrat,
        kind: LineItemKind.subtotal,
      ),
      if (indirim > Decimal.zero) ...[
        LineItem(
          label: 'Beyanname İndirimleri (GVK 89)',
          amount: indirim,
          kind: LineItemKind.deduction,
          note: indirimSinirAsildi
              ? 'Safi irattan düşülür · bazı kalemler yasal sınıra göre kısıtlandı'
              : 'Safi irattan düşülür (gider değildir)',
        ),
        LineItem(
          label: 'Vergi Matrahı',
          amount: matrah,
          kind: LineItemKind.subtotal,
        ),
      ],
      if (kesilenTevkifat > Decimal.zero) ...[
        LineItem(
          label: 'Hesaplanan Gelir Vergisi',
          amount: hesaplananGv,
          kind: LineItemKind.subtotal,
        ),
        LineItem(
          label: 'Kiracının Kestiği Stopaj',
          amount: kesilenTevkifat,
          kind: LineItemKind.info,
          note: tevkifatOto
              ? 'Otomatik: yıllık hasılat × %${(tevkifatOrani * Decimal.fromInt(100))} · mahsup edilir'
              : 'Mahsup edilir',
        ),
      ],
      if (iade > Decimal.zero)
        LineItem(
          label: 'İade Talep Edilebilecek Stopaj',
          amount: iade,
          kind: LineItemKind.info,
          note: 'Mahsup sonrası kalan tutar için ayrıca iade talebi gerekir',
        ),
      LineItem(
        label: kesilenTevkifat > Decimal.zero
            ? 'Ödenecek Gelir Vergisi'
            : 'Gelir Vergisi',
        amount: odenecekGv,
        kind: LineItemKind.finalAmount,
        note: 'Beyanname damga vergisi dahil değildir',
      ),
    ];

    return TaxResult(
      taxType: taxType,
      year: yil,
      taxBase: matrah,
      lineItems: lineItems,
      total: odenecekGv,
      ruleVersion: rules.version,
      meta: {
        ..._kuralBaglami(rules, yil),
        'kira_turu': tur.name,
        'gider_yontemi': yontem.name,
        'beyan_gerekli': true,
        if (odenecekGv > Decimal.zero)
          'taksitler': _installments(odenecekGv, rules, yil),
        'beyan_siniri': beyanSiniri.toString(),
        'emsal_uygulandi': emsalUygulandi,
        'uygulanan_istisna': istisna.toString(),
        'istisna_gelir_siniri_asildi': toplamGelirSiniriAsildi,
        if (tur == KiraTuru.konut && !istisnaUygula)
          'istisna_uygulanmama_nedeni': toplamGelirSiniriAsildi
              ? 'Yıllık brüt gelir toplamı konut istisnası sınırını aşıyor.'
              : 'Vergiden muaf tutar kullanılmadan hesaplandı.',
        'indirilen_gider': gider.toString(),
        'safi_irat': safiIrat.toString(),
        'indirilen_indirimler': indirim.toString(),
        'indirilen_gecmis_zarar': MoneyPolicy.fromRational(
          pastLossR < safiIratR ? pastLossR : safiIratR,
        ).toString(),
        if (realExpenses != null) ...{
          'iktisap_indirimi': MoneyPolicy.fromRational(
            realExpenses.acquisition,
          ).toString(),
          'konut_faizi_haric': realExpenses.excludedInterest > Rational.zero,
          'gelecek_yila_devreden_gider': MoneyPolicy.fromRational(
            _maxR(
              realExpenses.ordinary * (kalanHasilatR / hasilatR) -
                  kalanHasilatR,
              Rational.zero,
            ),
          ).toString(),
        },
        'matrah': matrah.toString(),
        'indirim_sinir_asildi': indirimSinirAsildi,
        'hesaplanan_gv': hesaplananGv.toString(),
        'kesilen_tevkifat': kesilenTevkifat.toString(),
        'iade_edilebilir_tevkifat': iade.toString(),
        'tevkifata_tabi': tevkifataTabi,
        'tevkifat_otomatik': tevkifatOto,
        'tevkifat_orani': tevkifatOrani.toString(),
        if (giderDokumu.isNotEmpty) 'gider_kalemleri': giderDokumu,
        if (indirimDokumu.isNotEmpty) 'indirim_kalemleri': indirimDokumu,
        if (karsilastirma != null) 'karsilastirma': karsilastirma,
        // Mahsup/iade ödeme zamanlamasından bağımsız toplam vergi yükü.
        'net_kalan': MoneyPolicy.round(hasilat - hesaplananGv).toString(),
      },
    );
  }

  TaxResult _beyanGerekmeyenSonuc({
    required RuleSet rules,
    required int yil,
    required KiraTuru tur,
    required GiderYontemi yontem,
    required Decimal hasilat,
    required Decimal istisna,
    required Decimal kesilenTevkifat,
    required bool tevkifataTabi,
    required bool tevkifatOto,
    required Decimal tevkifatOrani,
    required Decimal beyanSiniri,
    required bool emsalUygulandi,
  }) {
    final aciklama = tur == KiraTuru.konut
        ? 'Yıllık konut hasılatı istisna sınırını aşmıyor'
        : tevkifataTabi
        ? 'Stopaj kesilen iş yeri kira geliri beyan sınırını aşmıyor'
        : 'Stopaj kesilmeyen iş yeri kira geliri beyan sınırını aşmıyor';
    return TaxResult(
      taxType: taxType,
      year: yil,
      taxBase: Decimal.zero,
      lineItems: [
        LineItem(
          label: 'Brüt Kira Geliri',
          amount: hasilat,
          kind: LineItemKind.base,
          note: emsalUygulandi ? 'Emsal kira bedeli esas alındı' : null,
        ),
        if (istisna > Decimal.zero)
          LineItem(
            label: 'Konut İstisnası',
            amount: istisna,
            kind: LineItemKind.deduction,
          ),
        if (kesilenTevkifat > Decimal.zero)
          LineItem(
            label: 'Kiracının Kestiği Stopaj',
            amount: kesilenTevkifat,
            kind: LineItemKind.info,
            note: 'Beyanname verilmediğinde nihai kesinti olarak kalır',
          ),
        LineItem(
          label: 'Beyanname ile Ödenecek Gelir Vergisi',
          amount: Decimal.zero,
          kind: LineItemKind.finalAmount,
          note: '$aciklama. Başka beyana tabi gelir olmadığı varsayılmıştır.',
        ),
      ],
      total: Decimal.zero,
      ruleVersion: rules.version,
      meta: {
        ..._kuralBaglami(rules, yil),
        'kira_turu': tur.name,
        'gider_yontemi': yontem.name,
        'beyan_gerekli': false,
        'beyan_siniri': beyanSiniri.toString(),
        'beyan_aciklamasi': aciklama,
        'emsal_uygulandi': emsalUygulandi,
        'uygulanan_istisna': istisna.toString(),
        'indirilen_gider': '0',
        'safi_irat': '0',
        'indirilen_indirimler': '0',
        'matrah': '0',
        'hesaplanan_gv': '0',
        'kesilen_tevkifat': kesilenTevkifat.toString(),
        'iade_edilebilir_tevkifat': '0',
        'tevkifata_tabi': tevkifataTabi,
        'tevkifat_otomatik': tevkifatOto,
        'tevkifat_orani': tevkifatOrani.toString(),
        'net_kalan': MoneyPolicy.round(hasilat - kesilenTevkifat).toString(),
      },
    );
  }

  /// Beyanname indirimlerini (GVK md.89) hesaplar ve yasal üst sınırlarla
  /// kısıtlar. [beyanGeliriR] = safi irat (beyan edilen gelir) — yüzde
  /// sınırlarının tabanı. Kalem dökümünü [dokum]'a yazar; her kalemde
  /// `beyan`/`uygulanan`/`sinir_asildi` bilgisi bulunur.
  ///
  /// İndirim yalnızca pozitif beyan geliri varsa uygulanır (sıfır gelirden
  /// indirim düşülmez). Eğitim ve sağlık tek tavanı (%10) paylaşır.
  Rational _indirimToplami(
    Map<String, dynamic> input,
    Rational beyanGeliriR,
    RuleSet rules,
    List<Map<String, dynamic>> dokum,
  ) {
    final raw = input[fieldIndirimler];
    if (raw is! Map || raw.isEmpty || beyanGeliriR <= Rational.zero) {
      return Rational.zero;
    }

    Decimal kalem(String key) {
      final v = raw[key];
      final d = v == null
          ? null
          : Decimal.tryParse(v.toString().replaceAll(',', '.'));
      return (d != null && d > Decimal.zero) ? d : Decimal.zero;
    }

    var toplam = Rational.zero;
    final available = _maxR(
      beyanGeliriR -
          (TaxInput(input).optionalDecimal('gecmis_kira_zarari') ??
                  Decimal.zero)
              .toRational(),
      Rational.zero,
    );
    void uygula(
      String ad,
      Rational hamR,
      Rational oran, {
      Rational? mutlakTavan,
    }) {
      if (hamR <= Rational.zero) return;
      final oranTavani = beyanGeliriR * oran;
      final rateCap = mutlakTavan != null && mutlakTavan < oranTavani
          ? mutlakTavan
          : oranTavani;
      final remaining = _maxR(available - toplam, Rational.zero);
      final tavan = rateCap < remaining ? rateCap : remaining;
      final asildi = hamR > tavan;
      final uygulananR = asildi ? tavan : hamR;
      toplam += uygulananR;
      dokum.add({
        'ad': ad,
        'beyan': MoneyPolicy.fromRational(hamR).toString(),
        'uygulanan': MoneyPolicy.fromRational(uygulananR).toString(),
        'sinir_asildi': asildi,
      });
    }

    // Eğitim + sağlık birlikte beyan edilen gelirin %10'u ile sınırlı.
    final egitimSaglikR = (kalem('egitim') + kalem('saglik')).toRational();
    uygula(
      'Eğitim/Sağlık Harcaması',
      egitimSaglikR,
      rules.getDecimal('indirim_egitim_saglik_orani').toRational(),
    );

    // Yalnızca GVK 89 kapsamındaki uygun bağış/yardımlar: genel sınır %5.
    uygula(
      'Uygun Kurumlara Bağış ve Yardım',
      kalem('bagis').toRational(),
      rules.getDecimal('indirim_bagis_orani').toRational(),
    );
    uygula(
      'Tamamı İndirilebilir Uygun Bağış',
      kalem('bagis_tam').toRational(),
      rules.getDecimal('indirim_bagis_tam_orani').toRational(),
    );

    // Şahıs sigortasının tamamı + hayat sigortası priminin %50'si; birlikte
    // beyan edilen gelirin %15'i ve yıllık brüt asgari ücretle sınırlı.
    final sigortaR =
        kalem('sahis_sigorta').toRational() +
        kalem('hayat_sigorta').toRational() / Rational.fromInt(2);
    uygula(
      'Şahıs Sigortası + Hayat Sigortasının %50’si',
      sigortaR,
      rules.getDecimal('indirim_sahis_sigorta_orani').toRational(),
      mutlakTavan: rules.getDecimal('sigorta_yillik_tavan').toRational(),
    );

    return toplam;
  }

  /// Gerçek gider toplamını (Rational) hesaplar; kalem dökümünü [dokum]'a yazar.
  /// `faiz` konutta sayılmaz; konutta iktisap bedelinin %5'i (ilk 5 yıl) eklenir.
  _RealExpenses _gercekGiderToplami(
    Map<String, dynamic> input,
    TaxInput ti,
    KiraTuru tur,
    int yil,
    List<Map<String, dynamic>> dokum,
    RuleSet rules,
    Decimal income,
  ) {
    var toplam = Rational.zero;
    var ordinary = Rational.zero;
    var excludedInterest = Rational.zero;
    var acquisition = Rational.zero;

    final giderlerRaw = input[fieldGiderler];
    if (giderlerRaw is Map && giderlerRaw.isNotEmpty) {
      for (final entry in giderKalemleri.entries) {
        if (tur == KiraTuru.konut &&
            entry.key == 'faiz' &&
            yil >= rules.getInt('konut_faiz_yasak_baslangic_yili')) {
          excludedInterest =
              (ti.optionalDecimal('faiz') ??
                      Decimal.tryParse('${giderlerRaw['faiz']}') ??
                      Decimal.zero)
                  .toRational();
          continue;
        }
        if (tur == KiraTuru.isyeri && entry.key == 'odenen_kira') continue;
        final v = giderlerRaw[entry.key];
        final d = v == null
            ? null
            : Decimal.tryParse(v.toString().replaceAll(',', '.'));
        if (d != null && d > Decimal.zero) {
          toplam += d.toRational();
          if (entry.key != 'odenen_kira') ordinary += d.toRational();
          dokum.add({'ad': entry.value, 'tutar': d.toString()});
        }
      }
    } else {
      // Geriye uyum: tek toplam.
      final t = ti.optionalDecimal(fieldGercekGider);
      if (t != null && t > Decimal.zero) {
        toplam += t.toRational();
        ordinary += t.toRational();
        dokum.add({'ad': 'Toplam Gider', 'tutar': t.toString()});
      }
    }

    // İktisap bedelinin %5'i — yalnızca konut, iktisap yılı dahil ilk 5 yıl.
    final iktisapBedeli = ti.optionalDecimal(fieldIktisapBedeli);
    final iktisapYili = ti.integer(fieldIktisapYili);
    if (tur == KiraTuru.konut &&
        iktisapBedeli != null &&
        iktisapBedeli > Decimal.zero &&
        iktisapYili != null &&
        yil >= iktisapYili &&
        yil < iktisapYili + rules.getInt('iktisap_indirim_yil_sayisi')) {
      final besYuzde =
          iktisapBedeli.toRational() *
          rules.getDecimal('iktisap_indirim_orani').toRational();
      final relatedRent = (ti.optionalDecimal(fieldIktisapKira) ?? income)
          .toRational();
      acquisition = besYuzde < relatedRent ? besYuzde : relatedRent;
      toplam += acquisition;
      dokum.add({
        'ad': 'Satın alma bedelinin %5\'i',
        'tutar': MoneyPolicy.fromRational(acquisition).toString(),
        'sinir': MoneyPolicy.fromRational(relatedRent).toString(),
      });
    }

    return _RealExpenses(toplam, ordinary, acquisition, excludedInterest);
  }

  Rational _gv(Rational matrah, List<_Bracket> tarife) {
    if (matrah <= Rational.zero) return Rational.zero;
    for (final b in tarife) {
      if (b.ust == null || matrah <= b.ust!) {
        return b.sabit + (matrah - b.alt) * b.oran;
      }
    }
    return Rational.zero;
  }

  List<_Bracket> _tarife(RuleSet rules) {
    final raw = rules['gv_tarifesi'];
    if (raw is! List || raw.isEmpty) {
      throw const RuleFormatException(
        'GMSİ kuralında "gv_tarifesi" bulunamadı.',
      );
    }
    return [
      for (final e in raw)
        () {
          final m = (e as Map).cast<String, dynamic>();
          final ust = m['ust'];
          return _Bracket(
            alt: Decimal.parse(m['alt'].toString()).toRational(),
            ust: ust == null
                ? null
                : Decimal.parse(ust.toString()).toRational(),
            oran: Decimal.parse(m['oran'].toString()).toRational(),
            sabit: Decimal.parse(m['sabit'].toString()).toRational(),
          );
        }(),
    ];
  }

  static bool _readBool(dynamic v, {required bool orElse}) {
    return _optionalBool(v) ?? orElse;
  }

  static bool? _optionalBool(dynamic v) {
    if (v is bool) return v;
    return switch (v?.toString().toLowerCase()) {
      'true' => true,
      'false' => false,
      _ => null,
    };
  }

  static Map<String, dynamic> _kuralBaglami(RuleSet rules, int yil) => {
    'gelir_yili': yil,
    'beyan_yili': yil + 1,
    'hesap_kapsami':
        'Türkiye’de yerleşik, başka beyana tabi geliri olmayan '
        'kişinin aynı türdeki kiraları. Tutar yalnız sizin payınıza ait yıllık gelirdir.',
    'beyanname_damga_vergisi_dahil': false,
    if (rules['beyanname_damga_vergisi'] != null &&
        rules['beyanname_damga_yili'] == yil + 1)
      'beyanname_damga_vergisi': rules['beyanname_damga_vergisi'],
    'beyanname_damga_yili': yil + 1,
    'kaynaklar': rules['kaynaklar'] ?? const <String>[],
    'kural_dogrulama_tarihi': rules['dogrulama_tarihi'],
  };

  static List<Map<String, dynamic>> _installments(
    Decimal total,
    RuleSet rules,
    int year,
  ) {
    final months = (rules['odeme_aylari'] as List).cast<int>();
    if (months.length != 2) {
      throw const RuleFormatException(
        'Kira ödeme takvimi iki taksit içermeli.',
      );
    }
    final first = MoneyPolicy.fromRational(
      total.toRational() / Rational.fromInt(2),
    );
    const names = [
      '',
      'Ocak',
      'Şubat',
      'Mart',
      'Nisan',
      'Mayıs',
      'Haziran',
      'Temmuz',
      'Ağustos',
      'Eylül',
      'Ekim',
      'Kasım',
      'Aralık',
    ];
    return [
      for (var i = 0; i < 2; i++)
        {
          'label': '${i + 1}. Taksit (${names[months[i]]} ${year + 1})',
          'year': year + 1,
          'month': months[i],
          'amount': (i == 0 ? first : MoneyPolicy.round(total - first))
              .toString(),
        },
    ];
  }

  static Rational _maxR(Rational a, Rational b) => a > b ? a : b;

  static KiraTuru? _parseTur(String? s) => switch (s) {
    'konut' => KiraTuru.konut,
    'isyeri' => KiraTuru.isyeri,
    _ => null,
  };

  static GiderYontemi? _parseYontem(String? s) => switch (s) {
    'goturu' => GiderYontemi.goturu,
    'gercek' => GiderYontemi.gercek,
    _ => null,
  };
}

/// Gelir vergisi tarifesinin bir dilimi.
class _RealExpenses {
  const _RealExpenses(
    this.total,
    this.ordinary,
    this.acquisition,
    this.excludedInterest,
  );
  final Rational total, ordinary, acquisition, excludedInterest;
}

/// Gelir vergisi tarifesinin bir dilimi.
class _Bracket {
  _Bracket({
    required this.alt,
    required this.ust,
    required this.oran,
    required this.sabit,
  });
  final Rational alt;
  final Rational? ust;
  final Rational oran;
  final Rational sabit;
}
