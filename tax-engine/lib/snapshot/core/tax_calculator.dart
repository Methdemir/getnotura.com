import 'models/tax_result.dart';
import 'models/validation_result.dart';
import 'rules/rule_set.dart';

/// Tüm vergi türlerinin uyduğu **tek ortak kontrat**.
///
/// Paralel geliştirme (Claude Code + diğer agent) bu arayüze dayanır. Yeni bir
/// modül bu arayüzü uygular, kendi kural JSON'unu ve golden testini ekler;
/// mevcut `core` ve diğer modüllere dokunmaz.
///
/// Tipik akış (UI tarafında):
/// ```dart
/// final rules = await loader.load(calc.ruleType, year);
/// final validation = calc.validate(input);
/// if (validation.isValid) {
///   final result = calc.calculate(input, rules);
/// }
/// ```
abstract interface class TaxCalculator {
  /// Bu hesaplayıcının vergi türü (örn. "TAPU"). [TaxResult.taxType]'a yazılır.
  String get taxType;

  /// İhtiyaç duyulan kural dosyası türü (`rules_<ruleType>_<yıl>.json`'daki
  /// `<ruleType>`, örn. "tapu").
  String get ruleType;

  /// Girdiyi doğrular ve **yapısal** sonuç döndürür (bool değil).
  ///
  /// Hangi alanın neden hatalı olduğu (negatif bedel, eksik zorunlu alan vb.)
  /// [ValidationResult.errors] içinde Türkçe mesajlarla döner. UI ve ileride AI
  /// katmanı [calculate]'ten ÖNCE bunu çağırır.
  ValidationResult validate(Map<String, dynamic> input);

  /// Saf, deterministik hesap. Kural setini parametre olarak alır (içeride
  /// yüklemez), böylece golden testlerde sahte kural seti verilebilir.
  ///
  /// Tüm matematik burada ve `Decimal` ile yapılır; tüm yuvarlama `MoneyPolicy`
  /// üzerinden geçer. Geçersiz girdiyle çağrılırsa `TaxInputException` fırlatabilir.
  TaxResult calculate(Map<String, dynamic> input, RuleSet rules);
}
