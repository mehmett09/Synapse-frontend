# Synapse Frontend

**Bilgileri birleştir. Bağlantıları keşfet. Bilgiyi eyleme dönüştür.**

Synapse, geliştirme aşamasındaki yapay zekâ destekli bir bilgi platformudur. Belgeler, notlar ve fikirler arasında bağlantılar kurmayı, bu kaynaklar arasındaki bağlamı anlamayı ve elde edilen bilgiyi çalışmalarda kullanmayı kolaylaştırmayı hedefler.

Bu repo, **React, TypeScript ve Vite** ile geliştirilen frontend uygulamasını içerir.

## Projenin Durumu

İlk tanıtım sayfası (landing page) tamamlandı. Geliştirme süreci, uygulama arayüzü ve ayrı bir projede geliştirilecek NestJS backend ile entegrasyon çalışmalarıyla devam edecek.

Mevcut çalışma, ürünü ve görsel kimliğini tanıtıyor. Yol haritasında açıklanan bilgi yönetimi ve yapay zekâ özellikleri, ürünün ilerleyen aşamaları için planlanıyor.

## Ürün Vizyonu

Faydalı bilgiler çoğu zaman farklı belgeler, notlar, araştırmalar ve proje dosyaları arasında dağınık hâlde kalıyor. Synapse, bu kaynakları bir araya getirmeyi ve kullanıcıların aralarındaki ilişkileri anlamasına yardımcı olmayı amaçlıyor.

Ürün üç temel hedef etrafında geliştiriliyor:

- **Bilgiyi düzenlemek:** Kullanıcının mümkün olduğunca az elle kategorilendirme yaparak bilgilerini bir araya getirmesini sağlamak.
- **Bağlantıları keşfetmek:** Mevcut içerikler arasında ilgili kaynakları, ilişkili fikirleri ve işe yarayan bağlamı bulmak.
- **Eyleme geçmeyi desteklemek:** Bu bağlamdan yararlanarak kullanıcının inceleyip geliştirebileceği proje planları ve görev önerileri oluşturmak.

Olası kullanım alanları arasında ders çalışma, araştırma, kişisel bilgi yönetimi ve ekip hâlinde proje geliştirme yer alıyor.

## Kullanılan Teknolojiler

| Teknoloji | Kullanım Amacı |
| --- | --- |
| React | Kullanıcı arayüzü |
| TypeScript | Tip tanımlarıyla uygulama geliştirme |
| Vite | Geliştirme sunucusu ve derleme araçları |

Backend tarafında **NestJS ve PostgreSQL** kullanılması planlanıyor. Backend, bu frontend reposundan ayrı bir projede geliştirilecek.

## Kurulum ve Çalıştırma

### Gereksinimler

- Git
- Projede kullanılan Vite sürümüyle uyumlu bir Node.js sürümü
- npm

Çalışma ortamı gereksinimleri için [Vite başlangıç rehberine](https://vite.dev/guide/) bakabilirsin.

### Yerel Ortamda Çalıştırma

```bash
git clone https://github.com/mehmett09/Synapse-frontend.git
cd Synapse-frontend
npm install
npm run dev
```

Terminalde gösterilen yerel adresi tarayıcıda aç.

### Derleme ve Önizleme

Canlı ortamda kullanılacak uygulama çıktısını oluştur:

```bash
npm run build
```

Derlenen uygulamayı yerel ortamda önizle:

```bash
npm run preview
```

Önizleme komutu, derlenen uygulamayı yerel ortamda kontrol etmek içindir. Barındırma ve yayına alma yapılandırması, geliştirme süreci ilerledikçe tamamlanacak.

## Ürün Yol Haritası

Aşağıdaki aşamalar, gelecekteki frontend ve backend çalışmalarını kapsayan genel Synapse yol haritasını gösterir. Teknik araştırmalar ve kullanıcı geri bildirimleri doğrultusunda ayrıntılar değişebilir.

| Aşama | Planlanan Çalışmalar |
| --- | --- |
| Temel Altyapı | Kimlik doğrulama, kullanıcı hesapları, dosya yönetimi ve temel uygulama arayüzü |
| Bilgi Çekirdeği V1 | Belge işleme, özetler, meta veriler ve otomatik kategorilendirme |
| Bilgi Çekirdeği V2 | Vektör temsilleri (embeddings), anlamsal arama, kaynaklardan getirilen bilgiye dayalı yanıt üretimi (RAG) ve kaynaklar arasındaki ilişkiler |
| Akıllı Bilgi Yönetimi | İlgili bilgileri yeniden hatırlatma, olası çelişkileri belirleme ve zaman içindeki değişimleri takip etme |
| Bilgiden Eyleme | Kullanıcının sağladığı bilgilerden yararlanarak proje planlama ve görev önerileri oluşturma |
| Kişisel Yapay Zekâ ve Ajanlar | Kişisel bağlam, kontrollü otomasyon ve kullanıcı onayına dayalı ajan işlemleri |
| Canlı Ortama Hazırlık | Yayına alma, gözlemlenebilirlik, performans, maliyet yönetimi, abonelik desteği ve sürümün güvenilirliğini artıran iyileştirmeler |

Güvenlik ve test çalışmaları, tüm aşamalarda geliştirme sürecinin bir parçası olacak.

## Geliştirme Amacı

Synapse, faydalı bir ürün geliştirirken frontend, NestJS ile backend geliştirme ve yapay zekâ entegrasyonu alanlarında pratik deneyim kazanmayı amaçlayan bir projedir. Aynı zamanda portföy çalışmalarını ve gelecekteki akademik projeleri desteklemesi hedefleniyor.

İlk aşamada mevcut yapay zekâ modelleri ve servisleri entegre edilecek. Ürün geliştirme çalışmalarının odağında bilgiyi düzenlemek, ilgili bağlamı bulmak ve kullanıcıların bu bilgilerle kolayca çalışmasını sağlayan arayüzler oluşturmak yer alıyor.

## Geliştirici

[Mehmet Yılmaz](https://github.com/mehmett09)