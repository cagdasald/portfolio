/**
 * Turkish strings, keyed by the `data-i18n` attribute in the markup.
 *
 * English lives in the HTML itself, so the page ships readable and
 * indexable without JavaScript. This file is only loaded to swap it.
 * A key missing here silently falls back to the English original.
 *
 * Rules for the Turkish, in order of importance:
 *   1. Kurallı cümle. Verb at the end. No inversions for effect.
 *   2. Whole sentences, not fragments.
 *   3. No wordplay, no slogans, no "not X, but Y" constructions.
 *   4. No em dashes.
 * If a line sounds clever, rewrite it until it sounds ordinary.
 */
export const TR: Record<string, string> = {
  // header
  navrole: 'Yazılım Mühendisi',
  navwork: 'İşler',
  navdemo: 'Demo',
  navsystem: 'Sistem',
  navpath: 'Deneyim',
  navcontact: 'İletişim',

  // hero
  status: "İstanbul · İngiltere'ye uzaktan çalışıyorum",
  h1a: 'Gerçek zamanlı sistemler için',
  h1b: 'arayüz geliştiriyorum.',
  heroBody:
    "İstanbul'da frontend mühendisiyim. Beş yıldır web ve mobil ürünler geliştiriyorum. Yaptığım işler genelde insanların bütün gün kullandığı ekranlar oluyor: canlı takip panelleri, sürekli güncellenen listeler, internet olmadan da çalışması gereken mobil uygulamalar. Şu anda İngiltere merkezli The Despatch Company'de uzaktan çalışıyorum ve iki SaaS ürünü geliştiriyorum.",
  k1: 'Şu an',
  k3: 'Odak',
  k3v: 'Design system, performans, uçtan uca geliştirme',

  // stats
  s1: 'Yazdığım uygulamayı kullanan kurye',
  s2: "React'e taşıdığım ekran",
  s3: 'Geliştirdiğim yapay zekâ özelliği',
  s4: 'Yıllık production deneyimi',

  // selected work
  workTitle: 'Seçili işler',
  workLabel: 'Problem → Yaklaşım → Sonuç',

  c1p: "Satıcılar için bir kargo yönetim paneli. Kullanıcı tek ekrandan 150'den fazla kargo firmasıyla çalışabiliyor.",
  c1a: "Ürünün tamamını baştan tasarladım, toplam 100'den fazla ekran. Bu süreçte 50'den fazla yapay zekâ özelliği geliştirdim ve bunları filtrelerin, raporların ve sohbet ekranının içine yerleştirdim.",
  c1r: 'Ürünün bütün ekranları artık aynı tasarımı kullanıyor. Kullanıcı yapay zekâ özelliklerine ayrı bir menüden değil, çalıştığı ekranın üzerinden ulaşıyor.',

  c2tag: 'Taşıma sürüyor',
  c2p: 'Çok kanallı bir e-ticaret paneli. Siparişler farklı pazaryerlerinden geliyor ama hepsi aynı ekranda işleniyor.',
  c2a: "Vue 2 ve Nuxt'ın desteği sona erdi, bu yüzden ürünü taşımamız gerekti. Yeni bir repoda React ve Next.js ile sıfırdan kuruyorum. Ekranları önce olduğu gibi taşıyıp sonra tasarlamak yerine taşıma sırasında tasarlıyorum, böylece aynı işi iki kez yapmıyoruz.",
  c2r: "Şu ana kadar 100'den fazla ekranı taşıdım. Taşınan her ekran hem yeni teknolojiyle hem yeni tasarımla yayına çıktı. Kalan ekranlar üzerinde çalışmaya devam ediyorum.",

  c3tag: 'Son kilometre teslimat',
  c3p: 'Üç market zinciri ve yaklaşık 500 kuryeyle çalışan bir teslimat platformu. Frontend ve mobil tarafın tek sorumlusu bendim.',
  c3a: 'Kurye uygulamasını React Native ile yazdım. Uygulamada GPS takibi, anlık sipariş güncellemesi, push bildirim ve rota optimizasyonu vardı. Operasyon panelini de ben kurdum; canlı Google Maps rotalaması ve Firebase senkronizasyonu kullandım. Bu süreçte bir geliştirici ve bir junior PM yönettim.',
  c3r: 'Yaklaşık 500 kurye her gün bu uygulamayla çalıştı. Sevkiyat ekibi bütün siparişleri tek ekrandan takip etti.',

  // live demo
  demoLabel: 'Canlı çalışıyor',
  demoTitleA: 'Rota optimizasyonunu',
  demoTitleB: 'tarayıcıda deneyebilirsin.',
  demoBody:
    "Bringo'da yazdığım kurye uygulamasında rota optimizasyonu da vardı. Buradaki, aynı problemin küçültülmüş hâli. Haritaya tıklayarak durak ekleyebilir, sonra çözebilirsin. Gri çizgi siparişlerin geliş sırasını, turuncu çizgi kuryenin izlediği rotayı gösteriyor. İkinci kez çözdüğünde 2-opt algoritması ilk çözümdeki kesişmeleri temizliyor.",
  mStops: 'Durak',
  mDist: 'Rota uzunluğu',
  mSaved: 'Tasarruf',
  cmpArrival: 'Geliş sırası',
  cmpGreedy: 'En yakın komşu',
  cmpTwoOpt: '2-opt iyileştirmesi',

  // system diagram
  sysTitle: 'Sistemin yapısı',
  sysLabel: 'Bringo · 2023 · 2025',
  sysSub:
    'Platform üç market zinciri ve yaklaşık 500 kuryeyle çalışıyordu. Frontend ve mobil tarafın tek sorumlusu bendim. Aşağıdaki kutuların her biri benim yazdığım ya da baktığım bir parçayı gösteriyor.',
  sysLegendMine: 'Benim geliştirdiğim',
  sysLegendThird: 'Dış servis',

  // path
  pathTitle: 'Deneyim',
  t1: "Ortak bir monorepoda React ve Vue ürünleri geliştiriyorum. İki SaaS panelinin arayüz yenilemesini yürüttüm.",
  t2: 'Frontend ve mobil katmanı uçtan uca sahiplendim. Bir geliştirici ve bir junior PM yönettim.',
  t3: 'Bir görüntü analizi uygulaması geliştirdik. Uygulama YTÜ Teknopark ön kuluçka programına kabul edildi.',
  t4: 'React, Redux ve TypeScript ile mimari kurdum. Angular ve Next.js projelerinde çalıştım, interaktif web oyunu özellikleri geliştirdim.',
  t5: 'Canlıya çıkan ilk kodumu burada yazdım. Gerçek projelerde PHP backend işi yaptım.',
  orgSelf: 'Kendi işim · İstanbul',

  // how I work
  howA: 'Nasıl çalıştığımı',
  howB: 'dört maddede anlattım.',
  p1t: 'Ortak bileşenler',
  p1b: 'Bir bileşeni iki farklı yerde yazmak zorunda kalıyorsam, tasarımda bir sorun var demektir. Design system, küçük bir ekibin büyük bir ekip gibi iş çıkarmasını sağlıyor.',
  p2t: 'Performans',
  p2b: 'Kullanıcı bir yazılımı, listeyi kaydırdığında takılıp takılmadığına bakarak değerlendiriyor. Ben de yeniden tasarlamadan önce ölçüm yapıyorum.',
  p3t: 'Ekipler arasındaki boşluk',
  p3b: 'Hataların çoğu tasarım, backend ve QA ekipleri arasındaki boşlukta ortaya çıkıyor. Bu boşluğu bilerek sahipleniyorum ve erken kapatıyorum.',
  p4t: 'Erken yayına alma',
  p4b: 'Canlıya çıkmış bir akış, kusursuz bir prototipten daha çok şey öğretiyor. Tasarımdan yayına kadar olan süreci handoff toplantısı olmadan yürütüyorum.',

  // contact
  ctaA: 'Birlikte çalışmak',
  ctaB: 'ister misiniz?',
  ctaBody:
    'Ürün ve platform ekiplerinde çalışmaya açığım. Uzaktan çalışabilirim, doğru iş için taşınmayı da düşünürüm. Bana en hızlı e-postayla ulaşabilirsiniz.',
  cv: 'CV indir ↓',
  phone: 'Telefon',
  credLabel: 'Sertifikalar',
  eduLabel: 'Eğitim',
  edu: 'Endüstri Mühendisliği lisans, Alanya Alaaddin Keykubat Üniversitesi · Bilgisayar Programcılığı ön lisans, İstanbul Gelişim Üniversitesi',
  foot: 'Bu siteyi kendim tasarlayıp kodladım.',
};
