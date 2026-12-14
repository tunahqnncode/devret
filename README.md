# Devret — Kampüs İkinci El Pazarı

> Dönem sonu eşyaların çöpe değil, bir sonraki öğrenciye.

Devret, aynı üniversitedeki öğrencilerin ders notlarını, kitaplarını, elektroniklerini ve yurt eşyalarını birbirine sattığı bir pazar yeri prototipidir. Uygulama mock (örnek) veriyle çalışır.

**Canlı demo:** _buraya linki ekle_

## Kurulum

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173/devret/` adresini aç.

## Özellikler

- Kategoriye göre filtreleme (Ders Notları, Kitaplar, Elektronik, Yurt Eşyası, Diğer)
- Başlık, ders kodu ve hoca adıyla anlık arama (Türkçe karakter uyumlu)
- Sıralama: en yeni, en çok görüntülenen, fiyat
- İlan verme formu, validasyon ve "Ders Notu" seçilince açılan koşullu alanlar (ders kodu, hoca, format, sayfa)
- İlan detayı, satıcı profili, "Öğrenci doğrulandı" rozeti
- Satıcıyla mock sohbet (otomatik cevap)
- Ürünü ayırtma, satıldı olarak işaretleme, ilanı kaldırma
- Favoriler ve İlanlarım sekmeleri
- Canlı istatistikler: aktif ilan, ders notu sayısı, öğrencilerin toplam kazancı, senin kazancın
- localStorage ile kalıcılık ve "Demo verisini sıfırla" butonu
- Yükleme iskeleti (skeleton), boş durumlar, bildirimler, mobil uyumlu tasarım

## Teknolojiler

React (Vite), `useState`, `useEffect`, localStorage, düz CSS.

## Klasör yapısı

```
src/
├── App.jsx                 # State, effect'ler, türetilmiş veriler
├── App.css / index.css     # Stiller
├── data/mockData.js        # Örnek ilanlar ve satıcılar
├── utils/helpers.js        # Sabitler, fiyat/tarih biçimi, arama
└── components/
    ├── Header.jsx          # Logo, arama, İlan Ver
    ├── StatsBar.jsx        # İstatistik kartları
    ├── Toolbar.jsx         # Sekmeler, kategoriler, sıralama
    ├── ListingGrid.jsx     # Kart ızgarası, yükleme, boş durum
    ├── ListingCard.jsx     # Tek ilan kartı
    ├── ListingDetail.jsx   # Detay penceresi + mock sohbet
    ├── ListingForm.jsx     # İlan verme formu
    └── Toast.jsx           # Bildirim
```
