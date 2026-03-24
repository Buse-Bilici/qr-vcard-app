# QR-VCard Oluşturucu — Görev Listesi (PRD’den türetilmiş)

Bu dosya `prd.md` içeriğine göre oluşturulmuştur. İlerlemeyi `[ ]` / `[x]` ile güncelleyebilirsiniz.

---

## Altyapı ve teknik temel

- [x] React + Tailwind CSS ile proje iskeleti (frontend)
- [x] `qrcode.react` entegrasyonu (QR üretimi)
- [x] VCF üretimi: Blob API / vanilla JS ile indirilebilir `.vcf` dosyası
- [x] Tüm işlemler client-side; form/QR/VCF verisi sunucuya gönderilmemeli
- [x] Vercel veya Netlify için deploy yapılandırması

---

## Faz 1 (PRD) — Temel iletişim bilgileriyle VCF + temel QR

- [x] Form alanları: Ad, Soyad, Telefon, E-posta, Şirket, Unvan (hiçbiri zorunlu olmamalı)
- [x] vCard **3.0** formatında string üretimi
- [x] Boş alanların VCF çıktısına dahil edilmemesi (otomatik temizleme)
- [x] İndirme dosya adı: `isim_soyisim.vcf` (Türkçe karakter / boşluk güvenliği düşünülmeli)
- [x] Minimal arayüz: karmaşık menü yok, doğrudan form odaklı
- [x] Anlık veya “Oluştur” ile QR güncellemesi (`qrcode.react`)
- [x] QR içeriği: okutulunca indirme veya rehber tetikleme (URL / data stratejisi)
- [x] QR’yi PNG veya JPG olarak indirme
- [x] Performans hedefi: sayfa yükü ve QR üretimi ~1 sn altı

---

## Faz 2 (PRD) — Sosyal medya ikonları ve link desteği

- [x] Özel alanlar: Instagram, LinkedIn, X (Twitter), GitHub, Portfolio URL (+ Web sitesi)
- [x] Kullanıcı sosyal ikona tıklayınca ilgili link alanının forma eklenmesi (dinamik ekleme)
- [x] Sosyal linklerin VCF içinde uygun şekilde temsil edilmesi (vCard 3.0 kurallarına uygun)

---

## Faz 3 (PRD) — QR tasarım özelleştirme

- [ ] QR renk özelleştirme (ön plan / arka plan)
- [ ] İsteğe bağlı logo / görsel ekleme

---

## Faz 4 (PRD) — PWA / çevrimdışı

- [ ] Service worker ve temel offline manifest
- [ ] Çevrimdışı çalışma (statik shell veya önbellek stratejisi)

---

## Tasarım ve kalite

- [x] Erişilebilirlik: form kontrolleri, butonlar, ikonlar (etiket, klavye, odak)
- [x] Mobil uyumlu düzen
- [x] Gizlilik doğrulaması: network tab’da hassas veri çıkışı olmamalı

---

## Özet bağımlılıklar (PRD tablosu)

| Bileşen    | Görev |
| :--------- | :---- |
| Frontend   | React + Tailwind, form state |
| QR Engine  | `qrcode.react` |
| VCF Logic  | JS + Blob, indirme tetikleme |
| Deployment | Vercel / Netlify |
