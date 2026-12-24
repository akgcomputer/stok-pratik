// src/data/priceGuides.ts - Sektör & Modül Bazlı Programatik Fiyat Rehberi Verileri

export interface PriceBreakdownRow {
  item: string;
  scope: string;
  monthlyPrice: string;
  note: string;
}

export interface PriceGuideFaq {
  question: string;
  answer: string;
}

export interface PriceGuide {
  slug: string;
  name: string;
  shortName: string;
  icon: string;
  badge: string;
  heroSubtitle: string;
  metaDescription: string;
  lowPrice: number;
  avgPrice: number;
  highPrice: number;
  traditionalSetupCost: number;
  traditionalMonthlyMaintenance: number;
  relatedProductUrl: string;
  relatedProductLabel: string;
  breakdownRows: PriceBreakdownRow[];
  faqs: PriceGuideFaq[];
}

export const priceGuides: PriceGuide[] = [
  {
    slug: 'on-muhasebe',
    name: 'Ön Muhasebe Programı',
    shortName: 'Ön Muhasebe',
    icon: '📊',
    badge: 'EN ÇOK ARANAN',
    heroSubtitle: 'Cari hesap, stok takibi, kasa-banka, çek/senet ve GİB uyumlu fatura süreçleri için şeffaf bulut ön muhasebe fiyatları.',
    metaDescription: 'Bulut ön muhasebe programı fiyatları: 490 ₺/ay başlangıç paketi, KOBİ Pro ve Kurumsal ERP karşılaştırması. Sunucu ve kurulum ücreti olmadan 45 gün ücretsiz deneyin.',
    lowPrice: 490,
    avgPrice: 990,
    highPrice: 1990,
    traditionalSetupCost: 18000,
    traditionalMonthlyMaintenance: 1450,
    relatedProductUrl: '/bulut-on-muhasebe-e-fatura',
    relatedProductLabel: 'Bulut Ön Muhasebe & e-Fatura Özellikleri',
    breakdownRows: [
      { item: 'Başlangıç & Ön Muhasebe Paketi', scope: '1 Kullanıcı • 1 Depo • Stok, Cari, Kasa/Banka', monthlyPrice: '490 ₺ / ay', note: 'Yıllık peşin 5.880 ₺ + KDV' },
      { item: 'KOBİ Pro & e-Dönüşüm Paketi', scope: '3 Kullanıcı • 2 Depo • e-Fatura + Hızlı POS + Banka', monthlyPrice: '990 ₺ / ay', note: 'Yıllık peşin 11.880 ₺ + KDV' },
      { item: 'Çek & Senet Modülü (Opsiyonel)', scope: 'Vade takibi, ciro, tahsilat ve portföy raporları', monthlyPrice: '+250 ₺ / ay', note: 'İhtiyaca göre eklenir' },
      { item: 'AI OCR Masraf & Fiş Okuma (Opsiyonel)', scope: 'Fotoğraftan otomatik fiş/fatura gider işleme', monthlyPrice: '+250 ₺ / ay', note: 'Kurumsal pakette dahil' },
      { item: 'Yeni Kurulan İşletme Desteği (Son 2 Yıl)', scope: 'Giriş Paketi + e-Fatura Modülü (Vergi levhası ile)', monthlyPrice: '0 ₺ (24 Ay)', note: '2 Yıl Ücretsiz Kullan programı' },
    ],
    faqs: [
      { question: 'Ön muhasebe programı fiyatları neye göre değişir?', answer: 'Fiyatlar kullanıcı sayısı, depo/şube adedi ve e-Fatura, pazaryeri veya üretim gibi ek modül ihtiyaçlarına göre belirlenir. StokPratik paketleri aylık 490 ₺ karşılığından başlar.' },
      { question: 'Bulut ön muhasebe için ek sunucu veya kurulum ücreti var mı?', answer: 'Hayır. StokPratik %100 bulut tabanlıdır; kurulum, sunucu, yedekleme ve mevzuat güncellemeleri için hiçbir ek ücret alınmaz.' },
      { question: 'Yeni kurulan şirketler ücretsiz yararlanabilir mi?', answer: 'Evet. Son 2 yıl içinde kurulan şahıs, limited ve anonim şirketler güncel vergi levhası ibraz ederek StokPratik Giriş Paketini 24 ay boyunca lisans bedelsiz kullanabilir.' },
      { question: 'Deneme süresinde kredi kartı bilgisi isteniyor mu?', answer: 'Hayır. StokPratik45Gun kampanya koduyla kredi kartı girmeden 45 gün boyunca tam sürümü ücretsiz deneyebilirsiniz.' },
      { question: 'Mali müşavirim ön muhasebe verilerime nasıl erişir?', answer: 'MüşavirPratik köprüsü sayesinde mali müşavirinize özel şifre tanımlayabilir, resmi evrak ve KDV pusulasını anlık paylaşabilirsiniz.' },
    ],
  },
  {
    slug: 'e-fatura',
    name: 'e-Fatura & e-Arşiv Programı',
    shortName: 'e-Fatura & e-Arşiv',
    icon: '🧾',
    badge: 'GİB TAM UYUMLU',
    heroSubtitle: 'GİB onaylı e-Fatura, e-Arşiv, e-İrsaliye ve otomatik mükellef sorgulama için gizli masrafsız fiyat rehberi.',
    metaDescription: 'e-Fatura ve e-Arşiv programı fiyatları: Yazılım modülü +250 ₺/ay veya KOBİ Pro pakette dahil. Ücretsiz GİB aktivasyonu ve 45 gün deneme ile hemen başlayın.',
    lowPrice: 490,
    avgPrice: 990,
    highPrice: 1990,
    traditionalSetupCost: 15000,
    traditionalMonthlyMaintenance: 1300,
    relatedProductUrl: '/e-donusum',
    relatedProductLabel: 'GİB e-Dönüşüm Merkezi Detayları',
    breakdownRows: [
      { item: 'Başlangıç + GİB e-Dönüşüm Modülü', scope: 'e-Fatura, e-Arşiv, e-İrsaliye + Stok & Cari', monthlyPrice: '740 ₺ / ay', note: '490 ₺ paket + 250 ₺ modül' },
      { item: 'KOBİ Pro Paketi (e-Dönüşüm Dahil)', scope: '3 Kullanıcı • e-Fatura, Hızlı POS, Banka & B2B', monthlyPrice: '990 ₺ / ay', note: 'En avantajlı KOBİ paketi' },
      { item: 'GİB Aktivasyon & Entegrasyon Desteği', scope: 'Mali mühür / e-İmza kurulum ve ilk fatura testi', monthlyPrice: 'Ücretsiz', note: 'Tüm paketlerde 0 ₺' },
      { item: 'Otomatik VKN Mükellef Sorgulama', scope: 'Fatura keserken e-Fatura / e-Arşiv ayrımı', monthlyPrice: 'Dahil', note: 'Hatalı belge kesimini önler' },
      { item: 'e-Fatura / e-Arşiv Kontör Paketleri', scope: 'Yasal GİB gönderim trafiğine göre kontör', monthlyPrice: 'Tüketime göre', note: 'Sadece kullandığınız kadar ödersiniz' },
    ],
    faqs: [
      { question: 'e-Fatura yazılım ücreti ile kontör ücreti arasındaki fark nedir?', answer: 'Yazılım ücreti stok, cari ve fatura kesme panelini kapsar. Kontör ise GİB ve özel entegratör üzerinden gönderilen her yasal e-Fatura/e-Arşiv belgesi için kullanılan işlem birimidir.' },
      { question: 'GİB e-Fatura aktivasyonu için ek kurulum ücreti öder miyim?', answer: 'Hayır. Mevcut e-Fatura mükellefleri ve yeni geçiş yapacak işletmeler için GİB aktivasyon desteği StokPratik tarafından ücretsiz sağlanır.' },
      { question: 'Alıcının e-Fatura mükellefi olup olmadığını sistem otomatik anlar mı?', answer: 'Evet. Fatura keserken VKN/TCKN üzerinden GİB mükellef listesi otomatik sorgulanır ve doğru belge türü (e-Fatura veya e-Arşiv) seçilir.' },
      { question: 'e-İrsaliye ve e-SMM de bu pakete dahil mi?', answer: 'Evet. GİB e-Dönüşüm modülü kapsamında e-Fatura, e-Arşiv ve e-İrsaliye süreçlerinin tamamı tek ekrandan yönetilir.' },
      { question: 'Mali mühür veya e-İmza olmadan test yapabilir miyim?', answer: 'Evet. Kayıt olduktan sonra 45 günlük deneme süresinde test ortamında e-Fatura ve e-Arşiv akışlarını deneyimleyebilirsiniz.' },
    ],
  },
  {
    slug: 'barkodlu-pos',
    name: 'Barkodlu Hızlı Satış (POS) Programı',
    shortName: 'Barkodlu POS',
    icon: '🛒',
    badge: 'MAĞAZA & PERAKENDE',
    heroSubtitle: 'Market, butik, nalburiye ve zincir mağazalar için dokunmatik kasa, terazi/barkod okuyucu ve anlık stok düşümü fiyatları.',
    metaDescription: 'Barkodlu hızlı satış ve mağaza POS programı fiyatları: 740 ₺/ay başlayan bulut POS, çoklu şube ve e-Fatura dahil KOBİ Pro paketini inceleyin.',
    lowPrice: 740,
    avgPrice: 990,
    highPrice: 1990,
    traditionalSetupCost: 22000,
    traditionalMonthlyMaintenance: 1600,
    relatedProductUrl: '/barkodlu-magaza-pos-programi',
    relatedProductLabel: 'Barkodlu Mağaza POS Özellikleri',
    breakdownRows: [
      { item: 'Başlangıç + Hızlı POS Modülü', scope: '1 Kasa • USB/Bluetooth Barkod & Mobil Kamera', monthlyPrice: '740 ₺ / ay', note: '490 ₺ paket + 250 ₺ POS modülü' },
      { item: 'KOBİ Pro (POS + e-Fatura Dahil)', scope: '3 Kullanıcı • 2 Depo/Şube • Parçalı Tahsilat', monthlyPrice: '990 ₺ / ay', note: 'En çok tercih edilen mağaza paketi' },
      { item: 'Kurumsal Çok Şubeli Perakende', scope: '10 Kullanıcı • Sınırsız Şube • QR-PDKS Dahil', monthlyPrice: '1.990 ₺ / ay', note: 'Zincir mağaza ve AVM şubeleri' },
      { item: 'Ek Kullanıcı / Kasiyer Lisansı', scope: 'Vardiya bazlı kasa devri ve yetki kısıtlama', monthlyPrice: 'İhtiyaca göre', note: 'Fiyat hesaplayıcıdan anında görün' },
    ],
    faqs: [
      { question: 'Barkodlu satış programı için özel kasa bilgisayarı almam gerekir mi?', answer: 'Hayır. StokPratik bulut POS mevcut bilgisayarınız, dokunmatik tabletiniz veya akıllı telefon kameranızla ek donanım yatırımı olmadan çalışır.' },
      { question: 'İnternet kesildiğinde veya yoğun saatlerde kasa yavaşlar mı?', answer: 'Hafif bulut mimarisi sayesinde barkod okutma ve sepet işlemleri milisaniyeler içinde tamamlanır; kasada kuyruk oluşmaz.' },
      { question: 'Nakit + kredi kartı parçalı ödeme ve veresiye takibi var mı?', answer: 'Evet. Tek fişte hem nakit hem kart tahsilatı alabilir, kayıtlı müşterilere tek tıkla veresiye/cari satış yapabilirsiniz.' },
      { question: 'Mağazada satılan ürün pazaryeri stoğundan anında düşer mi?', answer: 'Evet. Pazaryeri modülü aktifse kasada son ürün satıldığı anda Trendyol, Hepsiburada ve web sitenizdeki stok eş zamanlı güncellenir.' },
      { question: 'Barkod etiketi ve raf etiketi yazdırabilir miyim?', answer: 'Evet. Termal barkod yazıcınızdan ürün, fiyat ve raf etiketlerini özel şablonlarla tek tıkla basabilirsiniz.' },
    ],
  },
  {
    slug: 'pazaryeri-entegrasyonu',
    name: 'E-Ticaret & Pazaryeri Entegrasyonu',
    shortName: 'Pazaryeri Entegrasyonu',
    icon: '🌐',
    badge: '37+ PAZARYERİ',
    heroSubtitle: 'Trendyol, Hepsiburada, Amazon, N11, Pazarama ve kendi e-ticaret siteniz için otomatik stok, sipariş ve fatura entegrasyon fiyatları.',
    metaDescription: 'Trendyol, Hepsiburada ve Amazon pazaryeri entegrasyonu fiyatları: Pazaryeri başı +250 ₺/ay, stok senkronizasyonu, kargo barkodu ve otomatik e-Fatura.',
    lowPrice: 990,
    avgPrice: 1240,
    highPrice: 2490,
    traditionalSetupCost: 24000,
    traditionalMonthlyMaintenance: 1850,
    relatedProductUrl: '/e-ticaret-pazaryeri-entegrasyonu',
    relatedProductLabel: 'Pazaryeri Entegrasyonu Detayları',
    breakdownRows: [
      { item: 'KOBİ Pro + 1 Pazaryeri Entegrasyonu', scope: 'Ön Muhasebe + e-Fatura + 1 Pazaryeri (örn. Trendyol)', monthlyPrice: '1.240 ₺ / ay', note: '990 ₺ KOBİ Pro + 250 ₺ pazaryeri' },
      { item: 'KOBİ Pro + 3 Pazaryeri Paketi', scope: 'Trendyol + Hepsiburada + Amazon/N11 senkronizasyonu', monthlyPrice: '1.740 ₺ / ay', note: 'Pazaryeri başı +250 ₺ / ay' },
      { item: 'Kurumsal Omnichannel & Üretim', scope: '10 Kullanıcı • Çoklu Depo • Otomatik Toplu Faturalama', monthlyPrice: '1.990 ₺+ / ay', note: 'Yüksek sipariş hacimli mağazalar' },
      { item: 'DepodanDirekt Global B2B Ağı', scope: 'Toptan vitrin ve uluslararası alıcı erişimi', monthlyPrice: 'Dahil', note: 'Tüm paketlerde ücretsiz' },
    ],
    faqs: [
      { question: 'Pazaryeri entegrasyonu sipariş adedine göre ek komisyon alır mı?', answer: 'Hayır. StokPratik sabit aylık modül fiyatıyla çalışır; cironuzdan veya sipariş adedinizden ekstra komisyon kesmez.' },
      { question: 'Hangi pazaryerleri destekleniyor?', answer: 'Trendyol, Hepsiburada, N11, Amazon Türkiye, Pazarama, Çiçeksepeti, PTTAVM, İdefix ve Shopify/WooCommerce dahil 37+ kanal desteklenir.' },
      { question: 'Sipariş geldiğinde e-Fatura otomatik kesilir mi?', answer: 'Evet. Gelen siparişler tek ekranda toplanır, kargo barkodu ve e-Arşiv/e-Fatura belgesi toplu veya tek tıkla otomatik oluşturulur.' },
      { question: 'Komisyon ve kargo kesintisi sonrası net kârımı görebilir miyim?', answer: 'Evet. e-TicaretPratik modülü pazaryeri komisyonu, kargo bedeli ve ürün maliyetini düşerek sipariş bazlı net cep kârınızı raporlar.' },
      { question: 'XML tedarikçi entegrasyonu yapılabilir mi?', answer: 'Evet. Tedarikçilerinizin XML ürün akışlarını sisteme bağlayarak stok ve fiyat güncellemelerini otomatikleştirebilirsiniz.' },
    ],
  },
  {
    slug: 'uretim-erp',
    name: 'Üretim ERP & Reçete (BOM) Programı',
    shortName: 'Üretim ERP (BOM)',
    icon: '⚙️',
    badge: 'FABRİKA & İMALAT',
    heroSubtitle: 'Ürün ağacı (BOM), hammadde sarfiyatı, fire takibi, iş emri ve gerçek birim maliyet hesabı için bulut üretim ERP fiyatları.',
    metaDescription: 'Üretim ERP ve reçete (BOM) programı fiyatları: Üretim modülü +490 ₺/ay veya 10 kullanıcılı Kurumsal ERP 1.990 ₺/ay. Gerçek maliyet motorunu 45 gün ücretsiz deneyin.',
    lowPrice: 980,
    avgPrice: 1480,
    highPrice: 1990,
    traditionalSetupCost: 45000,
    traditionalMonthlyMaintenance: 3200,
    relatedProductUrl: '/uretim-erp-urun-agaci-bom-ve-gercek-maliyet-motoru',
    relatedProductLabel: 'Üretim ERP & BOM Maliyet Motoru',
    breakdownRows: [
      { item: 'Başlangıç + Üretim MRP Modülü', scope: 'Atölyeler için Reçete (BOM), İş Emri & Stok', monthlyPrice: '980 ₺ / ay', note: '490 ₺ paket + 490 ₺ üretim modülü' },
      { item: 'KOBİ Pro + Üretim MRP Modülü', scope: '3 Kullanıcı • e-Fatura + Hızlı POS + BOM Reçete', monthlyPrice: '1.480 ₺ / ay', note: 'Büyüyen imalatçılar için' },
      { item: 'Kurumsal ERP & Üretim Paketi', scope: '10 Kullanıcı • 5 Depo • Üretim + QR-PDKS + AI OCR', monthlyPrice: '1.990 ₺ / ay', note: 'Tüm üretim & finans modülleri dahil' },
      { item: 'Fiyatsız Ustabaşı & Atölye Ekranı', scope: 'Maliyet gizli üretim emri ve fire girişi', monthlyPrice: 'Dahil', note: 'ÜretimPratik içinde ücretsiz' },
    ],
    faqs: [
      { question: 'Üretim ERP yazılımı kurulumu ne kadar sürer?', answer: 'Geleneksel ERP projeleri aylar sürerken StokPratik bulut altyapısı ve hazır sektörel reçete şablonlarıyla aynı gün canlıya geçebilirsiniz.' },
      { question: 'Hammadde fiyatı değiştiğinde mamul maliyeti otomatik güncellenir mi?', answer: 'Evet. Alış faturası girildiği anda güncel hammadde fiyatı reçetelere (BOM) yansır ve gerçek birim üretim maliyetiniz anlık yeniden hesaplanır.' },
      { question: 'Fason üretim ve yarı mamul (alt reçete) desteği var mı?', answer: 'Evet. Çok seviyeli ürün ağacı (hammadde → yarı mamul → mamul) ve fason iş emri süreçlerini takip edebilirsiniz.' },
      { question: 'Atölye personeli alış fiyatlarını ve kâr marjını görür mü?', answer: 'Hayır. ÜretimPratik fiyatsız ustabaşı modu sayesinde atölye ekibi yalnızca iş emri, miktar ve fire bilgilerini görür.' },
      { question: 'AB SKDM (CBAM) karbon raporu için üretim reçeteleri kullanılabiliyor mu?', answer: 'Evet. YeşilPratik entegrasyonu ile StokPratik üretim reçeteleriniz ve faturalarınızdan saniyeler içinde karbon envanteri çıkarabilirsiniz.' },
    ],
  },
  {
    slug: 'oto-servis',
    name: 'Oto Servis & Tamir Programı',
    shortName: 'Oto Servis',
    icon: '🚗',
    badge: 'PLAKA & ŞASİ TAKİBİ',
    heroSubtitle: 'Plaka/şasi bazlı araç kabul, iş emri, yedek parça stoğu, sigorta 7/10 KDV tevkifatlı e-Fatura ve bakım hatırlatma fiyatları.',
    metaDescription: 'Oto servis ve tamir programı fiyatları: 490 ₺/ay başlangıç, e-Fatura ve barkod dahil 990 ₺/ay KOBİ Pro. Plaka sicil, iş emri ve periyodik bakım takibini ücretsiz deneyin.',
    lowPrice: 490,
    avgPrice: 990,
    highPrice: 1990,
    traditionalSetupCost: 20000,
    traditionalMonthlyMaintenance: 1500,
    relatedProductUrl: '/oto-tamir-yazilimi',
    relatedProductLabel: 'Oto Servis Yazılımı Özellikleri',
    breakdownRows: [
      { item: 'Başlangıç Oto Servis Paketi', scope: '1 Kullanıcı • Plaka/Şasi Kabul, İş Emri & Parça Stok', monthlyPrice: '490 ₺ / ay', note: 'Tek ustalı özel servisler için' },
      { item: 'KOBİ Pro Oto Servis + e-Fatura', scope: '3 Kullanıcı • 7/10 Tevkifatlı e-Fatura & Barkod', monthlyPrice: '990 ₺ / ay', note: 'Özel servis ve lastik/bakım merkezleri' },
      { item: 'Kurumsal Çok Şubeli Servis & Filo', scope: '10 Kullanıcı • QR-PDKS Teknisyen Takibi + BI Rapor', monthlyPrice: '1.990 ₺ / ay', note: 'Yetkili servis ve filo bakım merkezleri' },
      { item: 'WhatsApp Periyodik Bakım Hatırlatıcı', scope: 'KM ve tarih bazlı otomatik müşteri bilgilendirme', monthlyPrice: 'Dahil', note: 'Müşteri geri dönüş oranını artırır' },
    ],
    faqs: [
      { question: 'Plaka ve şasi numarasından aracın tüm geçmişini görebilir miyim?', answer: 'Evet. Plaka veya şasi numarasını girdiğinizde araca daha önce yapılan tüm işçilikler, değişen parçalar ve kilometre kayıtları tek ekranda listelenir.' },
      { question: 'Sigorta ve kasko firmalarına 7/10 KDV tevkifatlı fatura kesilebilir mi?', answer: 'Evet. StokPratik e-Fatura modülü sigorta/onarım faturalarındaki tevkifat kurallarını GİB standartlarına uygun şekilde otomatik hesaplar.' },
      { question: 'İş emrinden tek tıkla e-Fatura oluşturabilir miyim?', answer: 'Evet. Araç teslim aşamasında onaylanan iş emri ve kullanılan yedek parçalar tek tıkla faturaya dönüşür ve yedek parça stoğundan otomatik düşer.' },
      { question: 'Teknisyenlerin hangi araçta çalıştığını ve primini takip edebilir miyim?', answer: 'Evet. İş emirlerini teknisyenlere atayabilir, personel bazlı işçilik ve performans raporları alabilirsiniz.' },
      { question: 'Servise yeni gelen araçları cep telefonundan kabul edebilir miyim?', answer: 'Evet. Mobil tarayıcı üzerinden araç fotoğrafı, hasar notu ve KM kaydıyla saniyeler içinde iş emri açabilirsiniz.' },
    ],
  },
  {
    slug: 'kuyumcu',
    name: 'Kuyumcu & Sarraf Programı',
    shortName: 'Kuyumcu & Sarraf',
    icon: '💎',
    badge: 'HAS ALTIN & MİLYEM',
    heroSubtitle: 'Gram, ayar, milyem, has altın cari hesabı, canlı kur senkronizasyonu ve barkodlu vitrin sayımı için şeffaf fiyat rehberi.',
    metaDescription: 'Kuyumcu ve sarraf programı fiyatları: Has altın cari takibi, milyem hesaplama, barkodlu vitrin stok ve e-Fatura dahil 990 ₺/ay KOBİ Pro paketi.',
    lowPrice: 490,
    avgPrice: 990,
    highPrice: 1990,
    traditionalSetupCost: 35000,
    traditionalMonthlyMaintenance: 2400,
    relatedProductUrl: '/kuyumculuk-yazilimi',
    relatedProductLabel: 'Kuyumculuk Yazılımı Detayları',
    breakdownRows: [
      { item: 'Başlangıç Kuyumcu Paketi', scope: '1 Kullanıcı • Gram/Milyem Stok & Has Altın Cari', monthlyPrice: '490 ₺ / ay', note: 'Butik kuyumcu ve sarraflar' },
      { item: 'KOBİ Pro Kuyumcu + e-Fatura + Barkod', scope: '3 Kullanıcı • Etiket Barkod, POS & Çoklu Döviz/Altın', monthlyPrice: '990 ₺ / ay', note: 'En çok tercih edilen kuyumcu paketi' },
      { item: 'Kurumsal Çok Şubeli & Atölye ERP', scope: '10 Kullanıcı • Atölye Ramat/Fire Takibi + Şubeler', monthlyPrice: '1.990 ₺ / ay', note: 'Toptancı ve zincir kuyumcular' },
      { item: 'Canlı Has Altın & Döviz Kuru', scope: 'Anlık kur güncelleme ve çoklu para birimi cari', monthlyPrice: 'Dahil', note: 'Ek kur servisi ücreti yok' },
    ],
    faqs: [
      { question: 'Has altın (995/1000) bazlı cari hesap ve emanet takibi yapılabilir mi?', answer: 'Evet. Toptancı ve müşteri carilerinizi hem TL/USD/EUR hem de Has Altın gramı cinsinden eş zamanlı takip edebilirsiniz.' },
      { question: '14, 18 ve 22 ayar ürünlerin milyem ve işçilik hesabı otomatik mi?', answer: 'Evet. Ayar, milyem ve işçilik tanımları ürün kartına işlenir; satış anında güncel has kuruna göre fiyat anlık hesaplanır.' },
      { question: 'Barkod okuyucu veya el terminali ile vitrin sayımı yapılabilir mi?', answer: 'Evet. Kuyumcu etiket barkodlarıyla dakikalar içinde vitrin ve kasa sayımı yapabilir, eksik/fazla raporunu anında görebilirsiniz.' },
      { question: 'Verilerim bulutta ne kadar güvende?', answer: 'Tüm veriler 256-bit SSL şifreleme ve günlük otomatik yedekleme ile korunur; bilgisayar arızasında veya çalınmada hiçbir kaydınız kaybolmaz.' },
      { question: 'Kuyumculuk programını 45 gün ücretsiz deneyebilir miyim?', answer: 'Evet. Kredi kartı gerekmeden hemen kayıt olarak kendi vitrin ve cari senaryonuzu 45 gün boyunca test edebilirsiniz.' },
    ],
  },
  {
    slug: 'uts-medikal',
    name: 'Sağlık Bakanlığı ÜTS Entegre Programı',
    shortName: 'Sağlık Bakanlığı ÜTS',
    icon: '🩺',
    badge: 'ARACISIZ TİTCK API',
    heroSubtitle: 'Medikal, optik, dental ve kozmetik firmaları için aracı entegratör ve ek kontör ücreti olmadan doğrudan Sağlık Bakanlığı ÜTS fiyatları.',
    metaDescription: 'Sağlık Bakanlığı ÜTS entegre ön muhasebe programı fiyatları: Aracısız doğrudan TİTCK REST API, sıfır ÜTS kontör ücreti, verme/alma bildirimi ve e-Fatura tek panelde.',
    lowPrice: 490,
    avgPrice: 990,
    highPrice: 1990,
    traditionalSetupCost: 26000,
    traditionalMonthlyMaintenance: 1900,
    relatedProductUrl: '/uts-entegrasyonu',
    relatedProductLabel: 'Sağlık Bakanlığı ÜTS Entegrasyonu Detayları',
    breakdownRows: [
      { item: 'Başlangıç + Doğrudan ÜTS Entegrasyonu', scope: '1 Kullanıcı • Karekod/Lot Takibi & Verme-Alma Bildirimi', monthlyPrice: '490 ₺ / ay', note: 'ÜTS için ek kontör ücreti 0 ₺' },
      { item: 'KOBİ Pro (ÜTS + e-Fatura + Hızlı POS)', scope: '3 Kullanıcı • Fatura Anında Tek Tıkla ÜTS Bildirimi', monthlyPrice: '990 ₺ / ay', note: 'Medikal bayiler ve optikçiler için' },
      { item: 'Kurumsal Medikal Üretici / İthalatçı ERP', scope: '10 Kullanıcı • Üretim/Lot + BİD Denetim Günlüğü', monthlyPrice: '1.990 ₺ / ay', note: 'Tıbbi cihaz üretici ve depoları' },
      { item: 'TİTCK Doğrudan REST API Bağlantısı', scope: 'Sistem Tokenı & KNO ile 1 dakikada canlı bağlantı', monthlyPrice: 'Dahil', note: 'Aracı entegratör masrafı yok' },
    ],
    faqs: [
      { question: 'ÜTS bildirimleri için ekstra kontör veya aracı entegratör ücreti öder miyim?', answer: 'Hayır. StokPratik doğrudan T.C. Sağlık Bakanlığı TİTCK REST API sunucularıyla haberleşir; ÜTS verme/alma bildirimleri için ekstra kontör veya aracı ücreti alınmaz.' },
      { question: 'Kurulum için hangi bilgiler gerekiyor?', answer: 'ÜTS portalından e-imzanızla oluşturacağınız Sistem Tokenı ve Kurum Numaranızı (KNO) StokPratik ayarlarına girmeniz yeterlidir; 1 dakikada aktif olur.' },
      { question: 'Optik ve kozmetik firmaları da kullanabilir mi?', answer: 'Evet. Tıbbi cihaz üreticileri, ithalatçılar, medikal bayiler, optik müesseseleri, dental depolar ve kozmetik firmalarının tamamı için uygundur.' },
      { question: 'Bakanlık denetimlerinde geçmiş BİD (Bildirim ID) kayıtlarını alabilir miyim?', answer: 'Evet. Yapılan her verme/alma bildirimi BİD numarası ve zaman damgasıyla loglanır; denetimlerde tek tıkla resmi döküm alınır.' },
      { question: 'Önce test (sandbox) ortamında deneme yapabilir miyim?', answer: 'Evet. Canlı ÜTS ortamına geçmeden önce TİTCK test ortamında tüm senaryoları güvenle deneyebilirsiniz.' },
    ],
  },
];

export function getPriceGuideBySlug(slug: string): PriceGuide | undefined {
  return priceGuides.find((g) => g.slug === slug);
}
