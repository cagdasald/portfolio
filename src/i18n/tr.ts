/**
 * Turkish strings, keyed by the `data-i18n` attribute in the markup.
 *
 * English lives in the HTML itself, so the page ships readable and
 * indexable without JavaScript. This file is only loaded to swap it.
 * A key missing here silently falls back to the English original.
 */
export const TR: Record<string, string> = {
  // header
  navrole: 'Yazılım Mühendisi',
  navwork: 'İşler',
  navdemo: 'Demo',
  navpath: 'Yol',
  navcontact: 'İletişim',

  // hero
  status: 'İstanbul, TR — UK ve US saatleriyle çalışıyorum',
  h1a: 'Gerçek yük altında',
  h1b: 'ayakta kalan arayüzler.',
  heroBody:
    'Beş yıl production frontend. Gerçek zamanlı hareket eden 500 kuryelik bir filo, 150+ entegrasyonlu bir kargo portalı, iki SaaS ürününü tek monorepo içinde bir arada tutan bir design system. Kullanıcının hissettiği kısmı önemsiyorum: ne kadar hızlı cevap veriyor ve günün bininci siparişinde hâlâ çalışıyor mu.',
  k1: 'Şu an',
  k2: 'Çekirdek',
  k3: 'Odak',
  k3v: 'Design system, performans, uçtan uca teslim',

  // stats
  s1: 'Kurye uygulamamı kullanıyor',
  s2: 'Kargo entegrasyonu teslim edildi',
  s3: 'SaaS portalı yenilendi',
  s4: 'Yıl production frontend',
};
