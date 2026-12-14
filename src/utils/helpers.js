// Sabitler ve küçük yardımcı fonksiyonlar.

export const STORAGE_KEY = "devret-ilanlar";
export const FAVORITES_KEY = "devret-favoriler";

// Giriş yapmış kullanıcı (mock). Gerçek uygulamada üniversite e-postasıyla giriş olurdu.
export const CURRENT_USER = {
  id: "me",
  name: "Sen",
  department: "Bilgisayar Müh.",
  year: 3,
  rating: 5.0,
  sales: 2,
};

export const CATEGORIES = [
  { id: "notes", label: "Ders Notları", emoji: "📝", color: "#fef3c7" },
  { id: "books", label: "Kitaplar", emoji: "📚", color: "#dbeafe" },
  { id: "electronics", label: "Elektronik", emoji: "💻", color: "#e0e7ff" },
  { id: "dorm", label: "Yurt Eşyası", emoji: "🛏️", color: "#dcfce7" },
  { id: "other", label: "Diğer", emoji: "🎒", color: "#fce7f3" },
];

export const CONDITIONS = ["Sıfır gibi", "İyi", "Kullanılmış"];
export const NOTE_FORMATS = ["PDF", "Basılı", "PDF + Basılı"];
export const MEETING_POINTS = [
  "Merkez Kütüphane önü",
  "Yemekhane girişi",
  "Mühendislik kantini",
  "Yurt A Blok lobisi",
  "Kampüs ana kapısı",
];

export function getCategory(id) {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1];
}

export function formatPrice(value) {
  return "₺" + Number(value).toLocaleString("tr-TR");
}

export function timeAgo(timestamp) {
  const minutes = Math.floor((Date.now() - timestamp) / 60000);
  if (minutes < 1) return "az önce";
  if (minutes < 60) return `${minutes} dk önce`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} saat önce`;
  return `${Math.floor(hours / 24)} gün önce`;
}

// Türkçe İ/I harfleriyle doğru çalışan arama için.
export function normalize(text) {
  return String(text).toLocaleLowerCase("tr-TR").trim();
}
