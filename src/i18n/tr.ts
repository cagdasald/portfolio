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

  // selected work
  workTitle: 'Seçili işler',
  workLabel: 'Problem → Yaklaşım → Sonuç',

  c1p: 'Satıcılar için çoklu kargo yönetimi: tek panelden 150+ taşıyıcı entegrasyonu ve insanları ilk etiketi basmadan kaybedecek kadar karmaşık bir onboarding.',
  c1a: "Kurye onboarding'ini paylaşılan bir component kütüphanesi üzerinde, kaldığı yerden devam eden adımlı bir akışa dönüştürdüm; ardından iki portalı monorepo içinde tek design system'e taşıdım — birinde yapılan düzeltme diğerine de indi.",
  c1r: 'Onboarding, sipariş akışları ve gerçek zamanlı takip panelleriyle uçtan uca bir UI modernizasyonu; ekibin bensiz de büyütebileceği bir görsel dil.',

  c2p: 'Çok kanallı eCommerce operasyonu: bir sipariş herhangi bir pazaryerinden gelebilir ve işlendiği her yerde aynı görünmek zorunda.',
  c2a: "Portalı Voila ile aynı design system üzerine Vue/Nuxt ile yeniden kurdum: ekran başına component yerine paylaşılan tablo, filtre ve state primitive'leri — uzun listeler ve sık güncellemeler için ayarlandı.",
  c2r: "İki ürün, iki framework, tek arayüz dili — ve tasarımcı, backend ile QA'in markup yerine özelliğin kendisini tartıştığı bir review döngüsü.",

  c3tag: 'Son kilometre teslimat',
  c3p: 'Üç market zinciri ve ~500 kuryelik filoyla çalışan bir market teslimat platformu. Frontend ve mobil katmanın sahibi yoktu, ben oldum: portal, kurye uygulaması, canlı rotalama.',
  c3a: "GPS takip, push bildirim ve rota optimizasyonu olan cross-platform bir React Native kurye uygulaması; yanına canlı Google Maps rotalama ve Firebase realtime senkronizasyonlu bir operasyon portalı. Bir geliştirici ve bir junior PM'i yönettim.",
  c3r: 'Uçtan uca sahibi olduğum yazılımla çalışan ~500 kurye ve her siparişi telefonla sormak yerine tek ekranda izleyen bir dispatch ekibi.',

  // live demo
  demoLabel: 'Canlı — ekran görüntüsü değil',
  demoTitleA: 'Rota optimizasyonu,',
  demoTitleB: 'sahada çözdüğüm problemin kendisi.',
  demoBody:
    'Haritaya durak ekle ve çöz. Gri, siparişlerin geliş sırası; turuncu, kuryenin gerçekten sürdüğü rota. 500 kuryelik filoda çalışan rotalamayla aynı nearest-neighbour mantığı — burada, senin tarayıcında çalışıyor.',
  mStops: 'Durak',
  mDist: 'Rota uzunluğu',
  mSaved: 'Kazanç',

  // path
  pathTitle: 'Yol',
  t1: "Paylaşılan monorepo'da React ve Vue ürünleri; iki SaaS portalının UI modernizasyonunu yürüttüm.",
  t2: "Frontend ve mobil katmanı uçtan uca sahiplendim; bir geliştirici ve bir junior PM'i yönettim.",
  t3: "YTÜ Teknopark'ta ön kuluçka statüsüne ulaşan bir AI görüntü analizi uygulamasını birlikte geliştirdim.",
  t4: 'React, Redux ve TypeScript mimarisi; Angular ve Next.js projeleri, interaktif web oyun özellikleri.',
  t5: 'İlk production kodu: canlı projelerde PHP backend işi.',

  // how I work
  howA: 'Nasıl çalışırım,',
  howB: 'dört cümlede.',
  p1t: 'Ekran değil, sistem',
  p1b: 'Bir component iki kez varsa, bir kez var demektir. Design system, küçük bir ekibin büyük gibi teslim etme biçimidir.',
  p2t: 'Performans bir özelliktir',
  p2b: 'Dispatcher yazılımı, listeyi kaydırdığında akıyor mu diye yargılar. Yeniden tasarlamadan önce profil çıkarırım.',
  p3t: 'Dikişi sahiplen',
  p3b: 'Hataların çoğu tasarım, backend ve QA arasında yaşar. O boşlukta bilerek çalışır, erken kapatırım.',
  p4t: 'Yayına al, sonra bile',
  p4b: "Production'daki bir akış, kusursuz bir prototipten fazlasını öğretir. Figma'dan CI/CD'ye handoff toplantısı olmadan giderim.",

  // notes
  notesTitle: 'Notlar',
  notesSub: 'Render, rotalama ve yayına alma üzerine kısa yazılar. İlki yolda.',
  n1: "150+ kargo entegrasyonu için onboarding'i yeniden kurmak",
  n2: "Orta seviye bir Android'de kurye haritasını 60fps tutmak",
  n3: 'Tek design system, iki framework, sıfır fork',
  soon: 'Yazılıyor',
  soon2: 'Yakında',
  soon3: 'Yakında',

  // contact
  ctaA: 'Hızlı hissetmesi gereken',
  ctaB: 'bir şey mi kuruyorsun?',
  ctaBody:
    'Ürün ve platform ekiplerine açığım — uzaktan ya da doğru iş için taşınarak. Bana en hızlı ulaşma yolu e-posta.',
  cv: 'CV indir ↓',
  phone: 'Telefon',
  credLabel: 'Sertifikalar',
  eduLabel: 'Eğitim',
  edu: 'Endüstri Mühendisliği Lisans, Alanya Alaaddin Keykubat Üniversitesi · Bilgisayar Programcılığı Ön Lisans, İstanbul Gelişim Üniversitesi',
  foot: 'Elle tasarlandı ve kodlandı',
};
