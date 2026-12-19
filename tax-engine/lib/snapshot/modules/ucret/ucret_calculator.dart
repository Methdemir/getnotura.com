import 'package:decimal/decimal.dart';
import 'package:rational/rational.dart';

import '../../core/core.dart';

/// Hesap yönü.
enum UcretYon { bruttenNete, nettenBrute }

/// Gelir vergisi tarifesinin bir dilimi.
class _Bracket {
  _Bracket({
    required this.alt,
    required this.ust,
    required this.oran,
    required this.sabit,
  });
  final Rational alt;
  final Rational? ust; // null = en üst dilim
  final Rational oran;
  final Rational sabit; // alt sınıra kadar birikmiş vergi
}

/// Brüt↔net bordro hesabının tüm kalemleri (tek ay).
class UcretBreakdown {
  UcretBreakdown({
    required this.brut,
    required this.sgkMatrah,
    required this.sgkPrimi,
    required this.issizlikPrimi,
    required this.engellilikIndirimi,
    required this.gvMatrah,
    required this.hesaplananGv,
    required this.istisnaGv,
    required this.odenecekGv,
    required this.damgaBrut,
    required this.istisnaDamga,
    required this.odenecekDamga,
    required this.net,
    required this.yeniKumulatifMatrah,
    required this.sgkTavaniAsildi,
  });

  final Decimal brut;
  final Decimal sgkMatrah;
  final Decimal sgkPrimi;
  final Decimal issizlikPrimi;
  final Decimal engellilikIndirimi;
  final Decimal gvMatrah;
  final Decimal hesaplananGv; // istisna öncesi bu ayın vergisi
  final Decimal istisnaGv; // uygulanan asgari ücret GV istisnası
  final Decimal odenecekGv;
  final Decimal damgaBrut;
  final Decimal istisnaDamga;
  final Decimal odenecekDamga;
  final Decimal net;
  final Decimal yeniKumulatifMatrah;
  final bool sgkTavaniAsildi;
}

/// Aylık ücret çevirici: brüt→net ve net→brüt bordro hesabı.
///
/// Kümülatif gelir vergisi matrahı, asgari ücret gelir/damga vergisi istisnası,
/// SGK tavanı ve engellilik indirimini ortak [TaxCalculator] kontratıyla işler.
/// Tüm matematik `Decimal`/`Rational`, yuvarlama [MoneyPolicy] üzerinden.
///
/// `net→brüt` kapalı formülle (istisnalar nedeniyle) zor olduğundan **ikili
/// arama** ile çözülür. Ara yuvarlama davranışı GİB bordrosuyla birebir
/// tutturmak için tek noktadan ayarlanabilir ([roundIntermediate]).
class UcretCalculator implements TaxCalculator {
  const UcretCalculator({this.roundIntermediate = true});

  /// `true` (varsayılan, GİB bordro uygulaması): her kalem ayrı ayrı kuruşa
  /// yuvarlanır; kalemler toplamı net'i tam verir. `false`: tek nihai yuvarlama.
  final bool roundIntermediate;

  static const Set<int> supportedYears = {2025, 2026};

  // Şema alan adları — manuel form ve ileride AI aynı anahtarları kullanır.
  static const fieldStatus = 'calisma_durumu';
  static const scope =
      'Tam ay çalışan standart 4/a bordrosu içindir. SGDP, kısmi süreli çalışma ve eksik gün hesaplanmaz.';
  static const String fieldBrut = 'brut';
  static const String fieldNet = 'net';
  static const String fieldYon = 'yon';
  static const String fieldYil = 'yil';
  static const String fieldOncekiKumulatif = 'onceki_kumulatif_matrah';
  static const String fieldEngellilik = 'engellilik_derecesi';
  static const String fieldIsverenSirasi = 'isveren_sirasi';

  /// Yılın kaçıncı ayı (1–12). Asgari ücret GV istisnası kümülatif olduğundan
  /// (asgari ücretin kümülatif matrahı da dilim atlar) istisna bu aya göre
  /// hesaplanır. Varsayılan 1 (= yılın ilk ayı / tek-ay hesabı).
  static const String fieldAy = 'ay';

  /// İşveren SGK payına uygulanacak puan indirimi (5510 m.81). Verilmezse
  /// yılın genel indirimi uygulanır (2025 Ocak 5, sonrasında 4, 2026 genel 2 puan).
  /// İşveren maliyeti hesabında SGK işveren oranından düşülür (örn. %21,75 − 5 = %16,75).
  static const String fieldIsverenIndirimPuani = 'isveren_indirim_puani';

  @override
  String get taxType => 'UCRET';

  @override
  String get ruleType => 'ucret';

  @override
  ValidationResult validate(Map<String, dynamic> input) {
    final ti = TaxInput(input);
    final b = ValidationBuilder();

    final status = ti.text(fieldStatus);
    if ((status != null && status != 'standart') ||
        input['sgdp'] == true ||
        input['kismi_sureli'] == true ||
        (ti.has('prim_gunu') && ti.integer('prim_gunu') != 30)) {
      b.add(fieldStatus, scope);
    }
    final previous = ti.decimal(fieldOncekiKumulatif);
    if (ti.has(fieldOncekiKumulatif) &&
        (previous == null || previous < Decimal.zero)) {
      b.add(
        fieldOncekiKumulatif,
        'Önceki matrahı sıfır veya pozitif bir tutar olarak girin.',
      );
    }
    final yon = _parseYon(ti.text(fieldYon));
    if (yon == null) {
      b.add(fieldYon, 'Yön "brutten_nete" veya "netten_brute" olmalıdır.');
    } else if (yon == UcretYon.bruttenNete) {
      final brut = ti.decimal(fieldBrut);
      if ((ti.text(fieldBrut)?.trim().isEmpty ?? true)) {
        b.add(fieldBrut, 'Brüt maaşı girin.');
      } else if (brut == null) {
        b.add(fieldBrut, 'Geçerli bir tutar girin.');
      } else if (brut <= Decimal.zero) {
        b.add(fieldBrut, '0’dan büyük bir tutar girin.');
      }
    } else {
      final net = ti.decimal(fieldNet);
      if ((ti.text(fieldNet)?.trim().isEmpty ?? true)) {
        b.add(fieldNet, 'Net maaşı girin.');
      } else if (net == null) {
        b.add(fieldNet, 'Geçerli bir tutar girin.');
      } else if (net <= Decimal.zero) {
        b.add(fieldNet, '0’dan büyük bir tutar girin.');
      }
    }

    final yil = ti.integer(fieldYil);
    if (yil == null) {
      b.add(fieldYil, 'Yıl bilgisi zorunludur.');
    } else if (!supportedYears.contains(yil)) {
      b.add(fieldYil, '$yil yılı için ücret parametreleri tanımlı değil.');
    }

    final derece = ti.integer(fieldEngellilik);
    if (derece != null && (derece < 0 || derece > 3)) {
      b.add(fieldEngellilik, 'Engellilik derecesi 0–3 arasında olmalıdır.');
    }

    final ay = ti.integer(fieldAy);
    if (ay != null && (ay < 1 || ay > 12)) {
      b.add(fieldAy, 'Ay 1–12 arasında olmalıdır.');
    }

    final indirim = ti.integer(fieldIsverenIndirimPuani);
    if (indirim != null && (indirim < 0 || indirim > 5)) {
      b.add(
        fieldIsverenIndirimPuani,
        'İşveren indirim puanı 0–5 arasında olmalıdır.',
      );
    }

    final isverenSirasi = ti.integer(fieldIsverenSirasi);
    if (isverenSirasi != null && isverenSirasi < 1) {
      b.add(fieldIsverenSirasi, 'İşveren sırası 1 veya daha büyük olmalıdır.');
    }

    return b.build();
  }

  @override
  TaxResult calculate(Map<String, dynamic> input, RuleSet rules) {
    final validation = validate(input);
    if (!validation.isValid) throw TaxInputException(validation);
    final ti = TaxInput(input);
    final yon = _parseYon(ti.text(fieldYon))!;
    final yil = ti.integer(fieldYil)!;
    if (rules.type != ruleType || rules.year != yil) {
      throw const RuleFormatException(
        'Bordro yılı ile ücret kuralları eşleşmiyor.',
      );
    }
    final month = ti.integer(fieldAy) ?? 1;
    final floor = rules.getDecimal('asgari_ucret_brut');
    if (yon == UcretYon.bruttenNete && ti.decimal(fieldBrut)! < floor) {
      throw TaxInputException(
        ValidationResult.single(
          fieldBrut,
          'Tam ay için $yil brüt asgari ücretinin (${MoneyPolicy.format(floor)}) altında tutar girdiniz. Kısmi süreli veya eksik günlü bordro bu kapsamda değildir.',
        ),
      );
    }
    if (input['ayni_is_maas'] == true &&
        month > 1 &&
        input[fieldOncekiKumulatif] == null) {
      Decimal cumulative(Decimal gross) {
        var value = Decimal.zero;
        for (var m = 1; m < month; m++) {
          final prior = calculate({
            ...input,
            fieldYon: 'brutten_nete',
            fieldBrut: gross.toString(),
            fieldAy: m,
            fieldOncekiKumulatif: value.toString(),
          }, rules);
          value = Decimal.parse(prior.meta['kumulatif_matrah'] as String);
        }
        return value;
      }

      var gross = yon == UcretYon.bruttenNete ? ti.decimal(fieldBrut) : null;
      if (gross == null && input[fieldYon] == 'netten_brute') {
        final target = Decimal.tryParse('${input[fieldNet]}');
        if (target != null && target > Decimal.zero) {
          var low = floor;
          var high = target * Decimal.fromInt(4);
          Decimal netAt(Decimal b) => calculate({
            ...input,
            fieldYon: 'brutten_nete',
            fieldBrut: b.toString(),
            fieldOncekiKumulatif: cumulative(b).toString(),
          }, rules).total;
          final minNet = netAt(floor);
          _checkNetFloor(target, minNet);
          if (target == minNet) high = floor;
          if (high < floor) high = floor;
          while (netAt(high) < target) {
            high *= Decimal.fromInt(2);
          }
          for (var i = 0; i < 100 && high - low > Decimal.parse('0.01'); i++) {
            final mid = MoneyPolicy.fromRational(
              (high + low) / Decimal.fromInt(2),
            );
            if (mid == high || mid == low) break;
            if (netAt(mid) < target) {
              low = mid;
            } else {
              high = mid;
            }
          }
          gross = high;
        }
      }
      if (gross != null) {
        return calculate({
          ...input,
          fieldOncekiKumulatif: cumulative(gross).toString(),
        }, rules);
      }
    }
    final oncekiKumulatif =
        ti.optionalDecimal(fieldOncekiKumulatif) ?? Decimal.zero;
    final derece = ti.integer(fieldEngellilik) ?? 0;
    final ay = ti.integer(fieldAy) ?? 1;
    // Asgari ücret GV/DV istisnası yalnızca 1. (asıl) işverende uygulanır.
    final isverenSirasi = ti.integer(fieldIsverenSirasi) ?? 1;

    final p = _Params.fromRules(rules);

    final Decimal brut;
    if (yon == UcretYon.bruttenNete) {
      brut = ti.decimal(fieldBrut)!;
    } else {
      brut = _solveBrutForNet(
        ti.decimal(fieldNet)!,
        p,
        oncekiKumulatif,
        derece,
        ay,
        isverenSirasi,
      );
    }

    final r = _compute(brut, p, oncekiKumulatif, derece, ay, isverenSirasi);

    // İşveren maliyeti (eklenti): SGK matrahı üzerinden, puan indirimi düşülerek.
    // Belirtilmezse yılın genel özel sektör indirimi (kural dosyasından).
    var defaultDiscount =
        (rules['isveren_genel_indirim_puani'] as num?)?.toInt() ?? 0;
    if (rules['isveren_indirim_donemleri'] case final List<dynamic> periods) {
      for (final period in periods.cast<Map<String, dynamic>>()) {
        if (ay >= (period['ay_min'] as int) &&
            ay <= (period['ay_max'] as int)) {
          defaultDiscount = period['puan'] as int;
          break;
        }
      }
    }
    final indirimPuani =
        ti.integer(fieldIsverenIndirimPuani) ?? defaultDiscount;
    final indirimR =
        Decimal.fromInt(indirimPuani).toRational() / Rational.fromInt(100);
    final sgkMatrahR = r.sgkMatrah.toRational();
    final sgkIsveren = MoneyPolicy.fromRational(
      sgkMatrahR * (p.sgkIsverenOran - indirimR),
    );
    final issizlikIsveren = MoneyPolicy.fromRational(
      sgkMatrahR * p.issizlikIsverenOran,
    );
    final toplamMaliyet = MoneyPolicy.round(
      brut + sgkIsveren + issizlikIsveren,
    );

    final lineItems = <LineItem>[
      LineItem(label: 'Brüt Ücret', amount: r.brut, kind: LineItemKind.base),
      LineItem(
        label: 'SGK Primi (%14)',
        amount: r.sgkPrimi,
        kind: LineItemKind.deduction,
        note: r.sgkTavaniAsildi ? 'SGK tavanı uygulandı' : null,
      ),
      LineItem(
        label: 'İşsizlik Primi (%1)',
        amount: r.issizlikPrimi,
        kind: LineItemKind.deduction,
      ),
      LineItem(
        label: 'Gelir Vergisi',
        amount: r.odenecekGv,
        kind: LineItemKind.deduction,
      ),
      LineItem(
        label: 'Damga Vergisi',
        amount: r.odenecekDamga,
        kind: LineItemKind.deduction,
      ),
      if (r.istisnaGv > Decimal.zero || r.istisnaDamga > Decimal.zero)
        LineItem(
          label: 'Asgari Ücret İstisnası',
          amount: MoneyPolicy.round(r.istisnaGv + r.istisnaDamga),
          kind: LineItemKind.info,
          note:
              'GV ${MoneyPolicy.format(r.istisnaGv)} + Damga '
              '${MoneyPolicy.format(r.istisnaDamga)}',
        ),
      LineItem(
        label: 'Net Ücret',
        amount: r.net,
        kind: LineItemKind.finalAmount,
      ),
    ];

    if (derece > 0) {
      lineItems.insert(
        5,
        LineItem(
          label: 'Engellilik İndirimi ($derece. derece)',
          amount: r.engellilikIndirimi,
          kind: LineItemKind.info,
          note: 'GV matrahından düşüldü',
        ),
      );
    }

    return TaxResult(
      taxType: taxType,
      year: yil,
      taxBase: r.brut,
      lineItems: lineItems,
      total: r.net,
      ruleVersion: rules.version,
      meta: {
        if (input['isveren_maliyeti'] == true) 'include_employer': true,
        if (input['tahmini'] == true ||
            (month > 1 &&
                input[fieldOncekiKumulatif] == null &&
                input['ayni_is_maas'] != true)) ...{
          'estimated': true,
          'assumptions': [
            'Önceki kümülatif matrah bilinmediği için sıfır alındı; bordronuzdaki tutarla kesinleştirin.',
          ],
        },
        if (input['ayni_is_maas'] == true)
          'cumulative_assumption':
              'Ocaktan beri aynı işte ve aynı brüt maaşla çalışıldığı onaylandı.',
        'yon': yon.name,
        'kumulatif_matrah': r.yeniKumulatifMatrah.toString(),
        'gv_matrah': r.gvMatrah.toString(),
        'sgk_matrah': r.sgkMatrah.toString(),
        'uygulanan_gv_istisnasi': r.istisnaGv.toString(),
        'uygulanan_damga_istisnasi': r.istisnaDamga.toString(),
        'sgk_tavani_asildi': r.sgkTavaniAsildi,
        'ay': ay,
        'sgk_isveren': sgkIsveren.toString(),
        'issizlik_isveren': issizlikIsveren.toString(),
        'toplam_maliyet': toplamMaliyet.toString(),
        'isveren_indirim_puani': indirimPuani,
        'isveren_sirasi': ti.integer(fieldIsverenSirasi) ?? 1,
        // Not: asgari ücret istisnası yalnızca 1. (en yüksek) işverende uygulanır.
      },
    );
  }

  /// Tek ay brüt→net dökümü. [ay] (1–12) asgari ücret istisnasının kümülatif
  /// hesabı için kullanılır.
  UcretBreakdown _compute(
    Decimal brut,
    _Params p,
    Decimal oncekiKumulatif,
    int derece,
    int ay,
    int isverenSirasi,
  ) {
    // İstisnalar yalnızca 1. işverende geçerli (mevzuat: birden fazla işverenden
    // ücret alanlarda asgari ücret GV/DV istisnası yalnız asıl işverende).
    final gvIstisnasiEtkin = p.gvIstisnasi && isverenSirasi == 1;
    final dvIstisnasiEtkin = p.dvIstisnasi && isverenSirasi == 1;
    final brutR = brut.toRational();
    final tavanAsildi = brut > p.sgkTavani;
    final sgkMatrah = tavanAsildi ? p.sgkTavani : brut;
    final sgkMatrahR = sgkMatrah.toRational();

    final sgkPrimiR = sgkMatrahR * p.sgkOran;
    final issizlikR = sgkMatrahR * p.issizlikOran;
    final engellilik = derece > 0 ? p.engellilik[derece]! : Decimal.zero;
    final engellilikR = engellilik.toRational();

    // GV matrahı negatife düşemez (örn. büyük engellilik indirimi düşük brütü
    // aşarsa). Aksi halde kümülatif matrah geriye azalır ve sonraki aylar yanlış
    // (düşük) dilime düşer.
    final gvMatrahR = _maxR(
      brutR - sgkPrimiR - issizlikR - engellilikR,
      Rational.zero,
    );
    final oncekiR = oncekiKumulatif.toRational();

    // Kümülatif vergi: bu ayın vergisi = T(önceki+buAy) − T(önceki).
    final hesaplananGvR =
        _gv(oncekiR + gvMatrahR, p.tarife) - _gv(oncekiR, p.tarife);

    // Asgari ücret GV istisnası — KÜMÜLATİF. Asgari ücretin kümülatif matrahı da
    // dilim atladıkça istisna artar (örn. 2026: Oca–Haz 4.211,33; Tem 4.537,75;
    // Ağu–Ara 5.615,10). İstisna = T(ay×AGM) − T((ay−1)×AGM); bu ayın asgari
    // ücret vergisini aşamaz ve hesaplanan vergiyi geçemez.
    final agmR =
        p.asgariUcret.toRational() *
        (Rational.one - p.sgkOran - p.issizlikOran);
    final asgariVergisiR = gvIstisnasiEtkin
        ? _gv(agmR * Rational.fromInt(ay), p.tarife) -
              _gv(agmR * Rational.fromInt(ay - 1), p.tarife)
        : Rational.zero;
    final istisnaGvR = _minR(
      _maxR(hesaplananGvR, Rational.zero),
      _maxR(asgariVergisiR, Rational.zero),
    );

    // Damga vergisi + asgari ücret damga istisnası.
    final damgaBrutR = brutR * p.damgaOran;
    final asgariDamgaR = p.asgariUcret.toRational() * p.damgaOran;
    final istisnaDamgaR = dvIstisnasiEtkin
        ? _minR(damgaBrutR, asgariDamgaR)
        : Rational.zero;

    final sgkPrimi = MoneyPolicy.fromRational(sgkPrimiR);
    final issizlik = MoneyPolicy.fromRational(issizlikR);
    final hesaplananGv = MoneyPolicy.fromRational(hesaplananGvR);
    final istisnaGv = MoneyPolicy.fromRational(istisnaGvR);
    final damgaBrut = MoneyPolicy.fromRational(damgaBrutR);
    final istisnaDamga = MoneyPolicy.fromRational(istisnaDamgaR);

    final Decimal odenecekGv;
    final Decimal odenecekDamga;
    final Decimal net;
    if (roundIntermediate) {
      // GİB/bordro: brüt vergi ve istisna ayrı ayrı kuruşa yuvarlanıp sonra
      // düşülür (verginet ile birebir).
      odenecekGv = _maxD(hesaplananGv - istisnaGv, Decimal.zero);
      odenecekDamga = _maxD(damgaBrut - istisnaDamga, Decimal.zero);
      net = MoneyPolicy.round(
        brut - sgkPrimi - issizlik - odenecekGv - odenecekDamga,
      );
    } else {
      final odenecekGvR = _maxR(hesaplananGvR - istisnaGvR, Rational.zero);
      final odenecekDamgaR = _maxR(damgaBrutR - istisnaDamgaR, Rational.zero);
      odenecekGv = MoneyPolicy.fromRational(odenecekGvR);
      odenecekDamga = MoneyPolicy.fromRational(odenecekDamgaR);
      net = MoneyPolicy.fromRational(
        brutR - sgkPrimiR - issizlikR - odenecekGvR - odenecekDamgaR,
      );
    }

    return UcretBreakdown(
      brut: brut,
      sgkMatrah: MoneyPolicy.round(sgkMatrah),
      sgkPrimi: sgkPrimi,
      issizlikPrimi: issizlik,
      engellilikIndirimi: engellilik,
      gvMatrah: MoneyPolicy.fromRational(gvMatrahR),
      hesaplananGv: hesaplananGv,
      istisnaGv: istisnaGv,
      odenecekGv: odenecekGv,
      damgaBrut: damgaBrut,
      istisnaDamga: istisnaDamga,
      odenecekDamga: odenecekDamga,
      net: net,
      yeniKumulatifMatrah: MoneyPolicy.fromRational(oncekiR + gvMatrahR),
      sgkTavaniAsildi: tavanAsildi,
    );
  }

  void _checkNetFloor(Decimal target, Decimal minimum) {
    if (target < minimum) {
      throw TaxInputException(
        ValidationResult.single(
          fieldNet,
          'Bu ay ve bordro bilgileriyle tam aylık asgari brütün net karşılığı ${MoneyPolicy.format(minimum)}. Daha düşük net tutar için eksik gün, özel prim veya ek kesintileri kontrol edin.',
        ),
      );
    }
  }

  /// net→brüt: net hedefini veren brüt'ü ikili aramayla bulur (kuruş hassasiyeti).
  /// Net, brüt'te monoton arttığından arama güvenlidir.
  Decimal _solveBrutForNet(
    Decimal hedefNet,
    _Params p,
    Decimal oncekiKumulatif,
    int derece,
    int ay,
    int isverenSirasi,
  ) {
    final minimum = _compute(
      p.asgariUcret,
      p,
      oncekiKumulatif,
      derece,
      ay,
      isverenSirasi,
    ).net;
    _checkNetFloor(hedefNet, minimum);
    if (hedefNet == minimum) return p.asgariUcret;
    var lo = p.asgariUcret.toRational();
    var hi = hedefNet.toRational() * Rational.fromInt(2);
    final hedefR = hedefNet.toRational();

    // Üst sınırı, net hedefi aşana kadar büyüt (güvenlik sayacı ile).
    var guard = 0;
    while (_compute(
              MoneyPolicy.fromRational(hi),
              p,
              oncekiKumulatif,
              derece,
              ay,
              isverenSirasi,
            ).net.toRational() <
            hedefR &&
        guard < 100) {
      hi = hi * Rational.fromInt(2);
      guard++;
    }

    // İkili arama: 40 yineleme (2^-40) kuruşun çok altına iner.
    for (var i = 0; i < 40; i++) {
      final mid = (lo + hi) / Rational.fromInt(2);
      final net = _compute(
        MoneyPolicy.fromRational(mid),
        p,
        oncekiKumulatif,
        derece,
        ay,
        isverenSirasi,
      ).net;
      if (net.toRational() < hedefR) {
        lo = mid;
      } else {
        hi = mid;
      }
    }
    return MoneyPolicy.fromRational(hi);
  }

  /// Artan oranlı gelir vergisi: matrahın düştüğü dilimde
  /// `sabit + (matrah − alt) × oran`.
  Rational _gv(Rational matrah, List<_Bracket> tarife) {
    if (matrah <= Rational.zero) return Rational.zero;
    for (final b in tarife) {
      if (b.ust == null || matrah <= b.ust!) {
        return b.sabit + (matrah - b.alt) * b.oran;
      }
    }
    return Rational.zero;
  }

  static UcretYon? _parseYon(String? s) => switch (s) {
    'brutten_nete' => UcretYon.bruttenNete,
    'netten_brute' => UcretYon.nettenBrute,
    _ => null,
  };

  static Rational _minR(Rational a, Rational b) => a < b ? a : b;
  static Rational _maxR(Rational a, Rational b) => a > b ? a : b;
  static Decimal _maxD(Decimal a, Decimal b) => a > b ? a : b;
}

/// Kural dosyasından çözülmüş ücret parametreleri.
class _Params {
  _Params({
    required this.asgariUcret,
    required this.sgkOran,
    required this.issizlikOran,
    required this.sgkIsverenOran,
    required this.issizlikIsverenOran,
    required this.sgkTavani,
    required this.damgaOran,
    required this.gvIstisnasi,
    required this.dvIstisnasi,
    required this.engellilik,
    required this.tarife,
  });

  final Decimal asgariUcret;
  final Rational sgkOran;
  final Rational issizlikOran;
  final Rational sgkIsverenOran;
  final Rational issizlikIsverenOran;
  final Decimal sgkTavani;
  final Rational damgaOran;
  final bool gvIstisnasi;
  final bool dvIstisnasi;
  final Map<int, Decimal> engellilik;
  final List<_Bracket> tarife;

  factory _Params.fromRules(RuleSet rules) {
    final engRaw = (rules['engellilik_indirimi'] as Map)
        .cast<String, dynamic>();
    final engellilik = <int, Decimal>{
      for (final e in engRaw.entries)
        int.parse(e.key): Decimal.parse(e.value.toString()),
    };

    final tarifeRaw = rules['gv_tarifesi'];
    if (tarifeRaw is! List || tarifeRaw.isEmpty) {
      throw const RuleFormatException(
        'Ücret kuralında "gv_tarifesi" bulunamadı.',
      );
    }
    final tarife = <_Bracket>[
      for (final e in tarifeRaw)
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

    return _Params(
      asgariUcret: rules.getDecimal('asgari_ucret_brut'),
      sgkOran: rules.getDecimal('sgk_orani_isci').toRational(),
      issizlikOran: rules.getDecimal('issizlik_orani_isci').toRational(),
      sgkIsverenOran: rules.getDecimal('sgk_isveren_orani').toRational(),
      issizlikIsverenOran: rules
          .getDecimal('issizlik_isveren_orani')
          .toRational(),
      sgkTavani: rules.getDecimal('sgk_tavani'),
      damgaOran: rules.getDecimal('damga_orani').toRational(),
      gvIstisnasi: rules.getBool('asgari_ucret_gv_istisnasi', orElse: true),
      dvIstisnasi: rules.getBool('asgari_ucret_dv_istisnasi', orElse: true),
      engellilik: engellilik,
      tarife: tarife,
    );
  }
}
