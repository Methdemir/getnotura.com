import 'models/validation_result.dart';

/// Tüm TaxAI hatalarının ortak kökü.
abstract class TaxException implements Exception {
  const TaxException(this.message);

  /// Türkçe, kullanıcıya/günlüğe gösterilebilir mesaj.
  final String message;

  @override
  String toString() => '$runtimeType: $message';
}

/// Girdi doğrulaması başarısız olduğunda fırlatılır.
///
/// Yapısal [ValidationResult] taşır; UI hangi alanın neden hatalı olduğunu
/// bu sonuçtan okuyabilir. Hesaplayıcılar `calculate` öncesi geçersiz girdiyle
/// çağrıldığında bunu fırlatabilir.
class TaxInputException extends TaxException {
  TaxInputException(this.result)
    : super(
        result.errors.isEmpty
            ? 'Girdi geçersiz.'
            : result.errors.map((e) => e.message).join(' '),
      );

  /// Hatalı alanların yapısal dökümü.
  final ValidationResult result;
}

/// İstenen tür/yıl için kural dosyası bulunamadığında fırlatılır.
class RuleNotFoundException extends TaxException {
  RuleNotFoundException(this.ruleType, this.year)
    : super(
        'Kural dosyası bulunamadı: rules_${ruleType}_$year.json. '
        '$year yılı için "$ruleType" kuralları tanımlı değil.',
      );

  final String ruleType;
  final int year;
}

/// Kural dosyası bulundu ama beklenen alan eksik/biçimsiz olduğunda fırlatılır.
class RuleFormatException extends TaxException {
  const RuleFormatException(super.message);
}
