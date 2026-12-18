import 'package:decimal/decimal.dart';
import 'package:rational/rational.dart';

import '../../core/core.dart';

/// Hesap yönü.
enum KdvYon {
  /// Girilen tutar KDV **hariç**; KDV eklenip dahil tutar bulunur.
  haricttenDahile,

  /// Girilen tutar KDV **dahil**; içinden KDV ayrılıp matrah bulunur.
  dahildenHarice,

  /// Girilen tutar yalnız KDV; oranla geriye doğru matrah bulunur.
  kdvdenMatraha,
}

/// KDV hesaplayıcısı (3065 sayılı KDV Kanunu).
///
/// İki yön: KDV hariç tutardan dahile, KDV dahil tutardan matraha. Uygulanacak
/// oran (genel %20, indirimli %10/%1) kural dosyasındaki geçerli oranlardan
/// seçilir; koda gömülü değildir. Tüm matematik `Rational`, yuvarlama
/// [MoneyPolicy] üzerinden.
class KdvCalculator implements TaxCalculator {
  const KdvCalculator();

  static const Set<int> supportedYears = {2026};

  // Şema alan adları — manuel form ve ileride AI aynı anahtarları kullanır.
  static const String fieldTutar = 'tutar';
  static const String fieldYon = 'yon';
  static const String fieldOran = 'oran';
  static const String fieldOzelOran = 'ozel_oran';
  static const String fieldYil = 'yil';

  @override
  String get taxType => 'KDV';

  @override
  String get ruleType => 'kdv';

  @override
  ValidationResult validate(Map<String, dynamic> input) {
    final ti = TaxInput(input);
    final b = ValidationBuilder();

    final tutarText = ti.text(fieldTutar);
    if (tutarText == null || tutarText.trim().isEmpty) {
      b.add(fieldTutar, 'Tutarı girin.');
    } else {
      final tutar = ti.decimal(fieldTutar);
      if (tutar == null) {
        b.add(fieldTutar, 'Geçerli bir tutar girin.');
      } else if (tutar <= Decimal.zero) {
        b.add(fieldTutar, '0’dan büyük bir tutar girin.');
      }
    }

    if (_parseYon(ti.text(fieldYon)) == null) {
      b.add(fieldYon, 'Hesaplama yönünü seçin.');
    }

    if (ti.has(fieldOzelOran)) {
      final customRate = ti.decimal(fieldOzelOran);
      if (customRate == null ||
          customRate <= Decimal.zero ||
          customRate > Decimal.fromInt(100)) {
        b.add(fieldOzelOran, '0’dan büyük ve en çok %100 olan bir oran girin.');
      }
      if (ti.has(fieldOran)) {
        b.add(fieldOran, 'Tek bir oran seçin.');
      }
    } else if (ti.integer(fieldOran) == null) {
      b.add(fieldOran, 'KDV oranı zorunludur.');
    }

    final yil = ti.integer(fieldYil);
    if (yil == null) {
      b.add(fieldYil, 'Yıl bilgisi zorunludur.');
    } else if (!supportedYears.contains(yil)) {
      b.add(fieldYil, '$yil yılı için KDV oranları tanımlı değil.');
    }

    return b.build();
  }

  @override
  TaxResult calculate(Map<String, dynamic> input, RuleSet rules) {
    final validation = validate(input);
    if (!validation.isValid) throw TaxInputException(validation);

    final ti = TaxInput(input);
    final tutar = ti.decimal(fieldTutar)!;
    final yon = _parseYon(ti.text(fieldYon))!;
    final oran = ti.integer(fieldOran);
    final custom = ti.decimal(fieldOzelOran);
    final yil = ti.integer(fieldYil)!;

    // Oran kural dosyasındaki geçerli oranlardan olmalı (koda gömülü değil).
    final gecerliOranlar = _gecerliOranlar(rules);
    if (custom == null && !gecerliOranlar.contains(oran)) {
      throw TaxInputException(
        ValidationResult.single(
          fieldOran,
          '%$oran geçerli bir KDV oranı değil. Geçerli: '
          '${gecerliOranlar.map((o) => '%$o').join(', ')}.',
        ),
      );
    }

    final oranR =
        (custom ?? Decimal.fromInt(oran!)).toRational() / Rational.fromInt(100);
    final oranMetni = custom?.toString().replaceAll('.', ',') ?? '$oran';

    final Decimal matrah;
    final Decimal kdv;
    final Decimal dahil;
    switch (yon) {
      case KdvYon.haricttenDahile:
        matrah = MoneyPolicy.round(tutar);
        kdv = MoneyPolicy.fromRational(matrah.toRational() * oranR);
        dahil = MoneyPolicy.round(matrah + kdv);
      case KdvYon.dahildenHarice:
        dahil = MoneyPolicy.round(tutar);
        // matrah = dahil / (1 + oran)
        matrah = MoneyPolicy.fromRational(
          dahil.toRational() / (Rational.one + oranR),
        );
        kdv = MoneyPolicy.round(dahil - matrah);
      case KdvYon.kdvdenMatraha:
        kdv = MoneyPolicy.round(tutar);
        matrah = MoneyPolicy.fromRational(kdv.toRational() / oranR);
        dahil = matrah + kdv;
    }

    return TaxResult(
      taxType: taxType,
      year: yil,
      taxBase: matrah,
      lineItems: [
        LineItem(
          label: 'KDV Hariç Tutar',
          amount: matrah,
          kind: LineItemKind.base,
        ),
        LineItem(
          label: 'KDV (%$oranMetni)',
          amount: kdv,
          kind: LineItemKind.subtotal,
        ),
        LineItem(
          label: 'KDV Dahil Tutar',
          amount: dahil,
          kind: LineItemKind.finalAmount,
        ),
      ],
      total: dahil,
      ruleVersion: rules.version,
      meta: {
        'yon': yon.name,
        'oran': custom?.toString() ?? oran,
        if (custom != null)
          'assumptions': [
            'Özel KDV oranı (%$oranMetni) kullanıcının girdiği orandır.',
          ],
        'kdv_tutari': kdv.toString(),
        'matrah': matrah.toString(),
        'dahil_tutar': dahil.toString(),
      },
    );
  }

  List<int> _gecerliOranlar(RuleSet rules) {
    final raw = rules['gecerli_oranlar'];
    if (raw is! List || raw.isEmpty) {
      throw const RuleFormatException(
        'KDV kuralında "gecerli_oranlar" listesi bulunamadı.',
      );
    }
    return [for (final e in raw) (e as num).toInt()];
  }

  static KdvYon? _parseYon(String? s) => switch (s) {
    'haricten_dahile' => KdvYon.haricttenDahile,
    'dahilden_harice' => KdvYon.dahildenHarice,
    'kdvden_matraha' => KdvYon.kdvdenMatraha,
    _ => null,
  };
}
