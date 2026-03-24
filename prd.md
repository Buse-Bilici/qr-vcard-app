# 📱 QR-VCard Oluşturucu: Ürün Gereksinim Dokümanı (PRD)

Bu doküman, kullanıcıların sosyal medya hesaplarını ve iletişim bilgilerini içeren dijital bir kartvizit (VCF) oluşturup QR kod ile paylaşmalarını sağlayan web uygulamasının teknik ve fonksiyonel detaylarını içerir.

---

## 1. Proje Vizyonu
Fiziksel kartvizitlerin yerini alacak, çevre dostu, hızlı ve hiçbir veri girişini zorunlu kılmayan minimalist bir dijital çözüm sunmak.

## 2. Kullanıcı Hikayesi (User Story)
> "Bir üniversite öğrencisi veya profesyonel olarak, yeni tanıştığım birine tüm sosyal medya hesaplarımı ve telefonumu tek bir QR kod okutarak, onun rehberine zahmetsizce ekletmek istiyorum."

---

## 3. Fonksiyonel Gereksinimler

### 🛠 Veri Girişi ve Form Özellikleri
* **Esnek Alanlar:** Ad, Soyad, Telefon, E-posta, Şirket, Unvan.
* **Sosyal Medya Entegrasyonu:** Instagram, LinkedIn, X (Twitter), GitHub, Portfolio linkleri için özel alanlar.
* **Zorunluluk Yok:** Kullanıcı sadece adını girip diğer her şeyi boş bırakabilir; sistem hata vermeden çalışmalıdır.
* **Dinamik Ekleme:** Kullanıcı ihtiyaç duyduğu sosyal medya ikonuna tıklayarak ilgili link alanını forma ekleyebilmelidir.

### 🗂 VCF (vCard) Üretimi
* **Format Standartı:** Veriler `vCard 3.0` formatında paketlenmelidir.
* **Otomatik Temizleme:** Boş bırakılan alanlar VCF dosyası içeriğine dahil edilmemelidir.
* **Dosya Adı:** Oluşturulan dosya varsayılan olarak `isim_soyisim.vcf` şeklinde isimlendirilmelidir.

### 🏁 QR Kod ve Paylaşım
* **Anlık Üretim:** Form doldurulduğu anda veya "Oluştur" butonuna basıldığında QR kod ekranda belirmelidir.
* **İndirme Seçeneği:** Kullanıcı QR kodunu resim (PNG/JPG) olarak indirebilmelidir.
* **Doğrudan Kaydet:** QR kod okutulduğunda tarayıcı dosyayı otomatik indirmeli veya rehber uygulamasını tetiklemelidir.

---

## 4. Teknik Mimari (Öneri)

| Katman | Teknoloji | Görev |
| :--- | :--- | :--- |
| **Frontend** | React / Tailwind CSS | Kullanıcı arayüzü ve form yönetimi. |
| **QR Engine** | `qrcode.react` | Veriyi QR görseline dönüştürme. |
| **VCF Logic** | Blob API / JavaScript | Form verisinden indirilebilir dosya yaratma. |
| **Deployment** | Vercel / Netlify | Uygulamanın internete açılması. |

---

## 5. Tasarım İlkeleri
1. **Minimalizm:** Karmaşık menülerden kaçın, doğrudan form ile başla.
2. **Hız:** Sayfa yüklenmesi ve QR üretimi 1 saniyenin altında olmalı.
3. **Gizlilik:** Veriler sunucuya gönderilmemeli, her şey kullanıcının tarayıcısında (Client-side) bitmeli.

---

## 6. Yol Haritası (Roadmap)
- [ ] **Faz 1:** Temel iletişim bilgileriyle VCF üretimi.
- [ ] **Faz 2:** Sosyal medya ikonları ve link desteği.
- [ ] **Faz 3:** QR kodun tasarımını özelleştirme (renk, logo ekleme).
- [ ] **Faz 4:** Çevrimdışı çalışma desteği (PWA).

