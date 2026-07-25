/**
 * Turkish strings, keyed by the `data-i18n` attribute in the markup.
 *
 * English lives in the HTML itself, so the page ships readable and
 * indexable without JavaScript. This file is only loaded to swap it.
 * A key missing here silently falls back to the English original.
 *
 * These are not translations. Each line is written to sound like it was
 * written in Turkish first — a literal translation of the English reads
 * like a machine wrote it.
 */
export const TR: Record<string, string> = {
  // header
  navrole: 'Yazılım Mühendisi',
  navwork: 'İşler',
  navdemo: 'Demo',
  navpath: 'Yol',
  navcontact: 'İletişim',

  // hero
  status: 'İstanbul — UK ve US saatlerine göre çalışıyorum',
  h1a: 'Gerçek yükün altında',
  h1b: 'dağılmayan arayüzler.',
  heroBody:
    "Beş yıldır production frontend yazıyorum, çoğu lojistik tarafında. Canlı haritada hareket eden beş yüz kurye. 150'den fazla kargo firmasına bağlı bir sevkiyat paneli. İki SaaS ürününü bir arada tutan tek bir design system. Önemsediğim kısım kullanıcının hissettiği kısım: ne kadar hızlı cevap veriyor, ve günün bininci siparişinde hâlâ ayakta mı.",
  k1: 'Şu an',
  k3: 'Odak',
  k3v: 'Design system, performans, işi uçtan uca bitirmek',

  // stats
  s1: 'Kurye, yazdığım uygulamada',
  s2: 'Kargo entegrasyonu, canlıda',
  s3: 'SaaS paneli, baştan yazıldı',
  s4: "Yıl, production'da",

  // selected work
  workTitle: 'Seçili işler',
  workLabel: 'Problem → Yaklaşım → Sonuç',

  c1p: "Satıcılar için çoklu kargo yönetimi: tek panelin arkasında 150'den fazla entegrasyon — ve insanları tek bir etiket bile basamadan kaybedecek kadar karmaşık bir onboarding akışı.",
  c1a: "Onboarding'i, bırakıp sonra kaldığın yerden devam edebileceğin adımlı bir akış olarak yeniden yazdım; altında ortak bir bileşen kütüphanesi var. Sonra iki paneli de monorepo içindeki tek design system'e taşıdım — artık birinde yaptığın düzeltme diğerine bedavaya iniyor.",
  c1r: 'Arayüzün tamamı uçtan uca yenilendi: onboarding, sipariş akışları, canlı takip. Geriye ekibin ben olmadan da büyütebileceği bir görsel dil kaldı.',

  c2p: 'Çok kanallı e-ticaret operasyonu: sipariş hangi pazaryerinden gelirse gelsin, işlendiği her ekranda aynı görünmek zorunda.',
  c2a: "Paneli Vue ve Nuxt ile, Voila'yla aynı design system üzerine yeniden yazdım. Her ekrana ayrı bileşen yerine ortak tablo, filtre ve state parçaları — sürekli güncellenen uzun listelere göre ayarlanmış.",
  c2r: "İki ürün, iki framework, tek arayüz dili. Ve tasarımcının, backend'in, QA'in artık markup yerine özelliğin kendisini tartıştığı bir review süreci.",

  c3tag: 'Son kilometre teslimat',
  c3p: 'Üç market zinciri ve ~500 kuryelik bir filoyla çalışan bir teslimat platformu. Frontend ve mobil tarafın sahibi yoktu, ben sahiplendim: panel, kurye uygulaması, canlı rotalama.',
  c3a: "Kurye uygulamasını React Native ile yazdım — GPS takibi, push bildirim, rota optimizasyonu. Yanına canlı Google Maps rotalaması ve Firebase realtime senkronizasyonu olan bir operasyon paneli. Bu süreçte bir geliştirici ve bir junior PM'e liderlik ettim.",
  c3r: 'Uçtan uca benim sahiplendiğim yazılımla çalışan ~500 kurye — ve her siparişi telefonla sormak yerine tek ekrandan izleyen bir sevkiyat ekibi.',

  // live demo
  demoLabel: 'Canlı — ekran görüntüsü değil',
  demoTitleA: 'Rota optimizasyonu,',
  demoTitleB: 'sahada çözdüğüm problemin ta kendisi.',
  demoBody:
    'Haritaya tıklayıp durak ekle, sonra çöz. Gri çizgi siparişlerin geliş sırası; turuncu olan kuryenin gerçekten sürdüğü rota. 500 kuryelik filoda çalışan yaklaşımın aynısı — bu sefer senin tarayıcında.',
  mStops: 'Durak',
  mDist: 'Rota uzunluğu',
  mSaved: 'Tasarruf',

  // path
  pathTitle: 'Yol',
  t1: "Ortak monorepo'da React ve Vue ürünleri; iki SaaS panelinin arayüz yenilemesini yürüttüm.",
  t2: "Frontend ve mobil katmanı uçtan uca sahiplendim; bir geliştirici ve bir junior PM'e liderlik ettim.",
  t3: "YTÜ Teknopark'ta ön kuluçkaya kabul edilen bir görüntü analizi uygulamasını birlikte geliştirdim.",
  t4: 'React, Redux ve TypeScript mimarisi; Angular ve Next.js projeleri, bir de interaktif web oyunu özellikleri.',
  t5: 'İlk production kodum: canlı projelerde PHP backend işi.',

  // how I work
  howA: 'Nasıl çalışırım,',
  howB: 'dört cümlede.',
  p1t: 'Ekran değil, sistem',
  p1b: 'Bir bileşen iki yerde varsa, aslında bir yerde vardır. Design system, küçük bir ekibin büyük bir ekip gibi iş çıkarma yöntemidir.',
  p2t: 'Performans bir özelliktir',
  p2b: 'Sevkiyatçı yazılımı, listeyi kaydırdığında akıyor mu diye yargılar. Yeniden tasarlamadan önce ölçerim.',
  p3t: 'Aradaki boşluğu sahiplen',
  p3b: "Hataların çoğu tasarımla backend'in, backend'le QA'in arasında yaşar. O boşlukta bilerek çalışır, erken kapatırım.",
  p4t: 'Önce çıkar, sonra keskinleştir',
  p4b: "Production'daki bir akış, kusursuz bir prototipten çok daha fazlasını öğretir. Figma'dan CI/CD'ye handoff toplantısı olmadan giderim.",

  // notes
  notesTitle: 'Notlar',
  notesSub: 'Render, rotalama ve yayına alma üzerine kısa yazılar. İlki yazılıyor.',
  n1: "150+ kargo entegrasyonu için onboarding'i baştan yazmak",
  n2: "Orta seviye bir Android'de kurye haritasını 60fps'te tutmak",
  n3: 'Tek design system, iki framework, sıfır fork',
  soon: 'Yazılıyor',
  soon2: 'Yakında',
  soon3: 'Yakında',

  // contact
  ctaA: 'Hızlı hissettirmesi gereken',
  ctaB: 'bir şey mi yapıyorsun?',
  ctaBody:
    'Ürün ve platform ekiplerine açığım — uzaktan, ya da doğru iş için taşınarak. Bana en hızlı e-postayla ulaşırsın.',
  cv: 'CV indir ↓',
  phone: 'Telefon',
  credLabel: 'Sertifikalar',
  eduLabel: 'Eğitim',
  edu: 'Endüstri Mühendisliği lisans, Alanya Alaaddin Keykubat Üniversitesi · Bilgisayar Programcılığı ön lisans, İstanbul Gelişim Üniversitesi',
  foot: 'Elle tasarlandı, elle yazıldı',
};
