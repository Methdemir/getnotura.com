import 'package:decimal/decimal.dart';

/// Bir hesap kaleminin türü. UI'da renklendirme/gruplama için kullanılır
/// (kesinti mi, nihai mi, matrah mı vb.).
enum LineItemKind {
  /// Matrah / üzerinden hesaplanan tutar (örn. satış bedeli, brüt ücret).
  base,

  /// Düşülen/kesinti kalemi (örn. SGK primi, gelir vergisi, gider).
  deduction,

  /// Ara toplam (gruplar arası).
  subtotal,

  /// Nihai sonuç kalemi (örn. ödenecek harç, net ücret).
  finalAmount,

  /// Bilgilendirme amaçlı, hesaba doğrudan girmeyen satır (örn. uygulanan oran).
  info,
}

/// [TaxResult] içindeki tek bir hesap kalemi.
///
/// Tapunun iki satırını (alıcı/satıcı harcı), ücretin çok kalemli kırılımını
/// (brüt → SGK → gelir vergisi → damga → net) ve MTV'nin tek satırını aynı
/// yapıyla taşıyabilecek kadar geneldir.
class LineItem {
  const LineItem({
    required this.label,
    required this.amount,
    this.kind = LineItemKind.info,
    this.note,
  });

  /// Kullanıcıya gösterilen etiket (örn. "Alıcı Harcı", "SGK Primi").
  final String label;

  /// Kalem tutarı. Daima [MoneyPolicy] ile yuvarlanmış olmalıdır.
  final Decimal amount;

  /// Kalemin türü; UI gruplama ve renklendirmesini belirler.
  final LineItemKind kind;

  /// İsteğe bağlı açıklama (örn. "binde 20", "%15 gelir vergisi dilimi").
  final String? note;

  @override
  String toString() => 'LineItem($label: $amount, kind: ${kind.name})';
}
