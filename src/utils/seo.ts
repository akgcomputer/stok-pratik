// src/utils/seo.ts - Programatik SEO yardımcı fonksiyonları

/**
 * Yıl sonu (Ekim-Aralık) dönemlerinde bir sonraki yılı, diğer aylarda
 * mevcut yılı döndürerek başlıkların ve fiyat rehberlerinin her zaman
 * güncel kalmasını sağlar.
 */
export function getSeoTargetYear(now: Date = new Date()): number {
  const year = now.getFullYear();
  const month = now.getMonth() + 1; // 1-12
  return month >= 10 ? year + 1 : year;
}

export function formatTRY(amount: number): string {
  return new Intl.NumberFormat('tr-TR', {
    maximumFractionDigits: 0,
  }).format(amount) + ' ₺';
}
