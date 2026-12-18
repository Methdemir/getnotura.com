/// Tek bir alan doğrulama hatası.
class ValidationError {
  const ValidationError({required this.field, required this.message});

  /// Hatalı alanın şemadaki adı (örn. "satis_bedeli"). UI ilgili form alanını
  /// bununla işaretler.
  final String field;

  /// Kullanıcıya gösterilecek Türkçe açıklama (örn. "Satış bedeli negatif olamaz.").
  final String message;

  @override
  String toString() => '[$field] $message';
}

/// Girdi doğrulamasının yapısal sonucu.
///
/// `TaxCalculator.validate` bunu döndürür (bool değil). Böylece UI hangi alanın
/// neden hatalı olduğunu tek tek gösterebilir.
class ValidationResult {
  const ValidationResult(this.errors);

  /// Tüm doğrulama hataları. Boşsa girdi geçerlidir.
  final List<ValidationError> errors;

  /// Hatasız (geçerli) bir sonuç.
  static const ValidationResult valid = ValidationResult(<ValidationError>[]);

  /// Tek hatalı bir sonuç oluşturmak için kısayol.
  factory ValidationResult.single(String field, String message) =>
      ValidationResult([ValidationError(field: field, message: message)]);

  /// Girdi geçerli mi?
  bool get isValid => errors.isEmpty;

  /// Belirli bir alana ait ilk hata mesajı (yoksa null).
  String? messageFor(String field) {
    for (final e in errors) {
      if (e.field == field) return e.message;
    }
    return null;
  }

  @override
  String toString() => isValid
      ? 'ValidationResult(valid)'
      : 'ValidationResult(${errors.join('; ')})';
}

/// [ValidationError] listesini kolayca biriktirmek için yardımcı.
///
/// Modüller `validate` içinde bunu kullanıp en sonda [build] ile sonuç üretir.
class ValidationBuilder {
  final List<ValidationError> _errors = [];

  /// [condition] doğruysa bir hata ekler.
  void check(bool condition, String field, String message) {
    if (condition) _errors.add(ValidationError(field: field, message: message));
  }

  /// Koşulsuz bir hata ekler.
  void add(String field, String message) =>
      _errors.add(ValidationError(field: field, message: message));

  /// Toplanan hatalardan [ValidationResult] üretir.
  ValidationResult build() => ValidationResult(List.unmodifiable(_errors));
}
