import 'package:decimal/decimal.dart';

import '../constants.dart';
import 'line_item.dart';

/// Tüm vergi modüllerinin ürettiği **ortak** sonuç modeli.
///
/// `ResultCard` widget'ı bu modeli birebir tüketir. Tüm parasal alanlar
/// [Decimal]'dir ve `MoneyPolicy` ile yuvarlanmış olmalıdır.
class TaxResult {
  TaxResult({
    required this.taxType,
    required this.year,
    required this.taxBase,
    required this.lineItems,
    required this.total,
    required this.ruleVersion,
    this.disclaimer = kDisclaimer,
    Map<String, dynamic>? meta,
  }) : meta = Map.unmodifiable(meta ?? const {});

  /// Vergi türü (örn. "TAPU"). Genellikle `TaxCalculator.taxType` ile aynı.
  final String taxType;

  /// Hesabın yapıldığı yıl (kural sürümüyle uyumlu).
  final int year;

  /// Matrah — üzerinden hesap yapılan tutar.
  final Decimal taxBase;

  /// Kalem kırılımı (alıcı harcı, satıcı harcı, SGK, gelir vergisi, net vb.).
  final List<LineItem> lineItems;

  /// Toplam — ödenecek/sonuç tutar.
  final Decimal total;

  /// Kullanılan kural dosyasının sürümü (örn. "rules_tapu_2026").
  final String ruleVersion;

  /// Sabit yasal uyarı; varsayılan olarak [kDisclaimer].
  final String disclaimer;

  /// Modüle özel, serbest biçimli ek bağlam (tipli değil, esnek).
  ///
  /// Her modül kendi bağlamını buraya yazar:
  /// MTV → tarife/dilim/yaş grubu; GMSİ → kullanılan istisna, gider yöntemi vb.
  /// Salt-okunur olarak saklanır.
  final Map<String, dynamic> meta;

  @override
  String toString() =>
      'TaxResult($taxType/$year, taxBase: $taxBase, total: $total, '
      'rules: $ruleVersion, lineItems: ${lineItems.length})';
}
