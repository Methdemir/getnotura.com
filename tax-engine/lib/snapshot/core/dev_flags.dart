/// Geliştirme (development) bayrakları.
///
/// ⚠️ MAĞAZAYA ÇIKMADAN ÖNCE hepsini `false` yapın. Bu bayraklar release
/// derlemede de etkilidir (telefona `--release` kurulduğu için `kDebugMode`
/// bunları ayırt edemez); bu yüzden ayrı ve görünür tutulurlar.
library;

/// AI kotasını devre dışı bırakır: günlük ücretsiz hak tükenmesi ve ödüllü
/// reklam istemi atlanır, sorular sınırsızdır. Yalnızca geliştirme/test için.
///
/// Üretimde `false` olmalı — aksi halde OpenAI maliyeti sınırsız akar.
const bool kDevUnlimitedAi = bool.fromEnvironment(
  'DEV_UNLIMITED_AI',
  defaultValue: false,
);
