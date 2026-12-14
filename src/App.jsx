import { useState, useEffect } from "react";
import Header from "./components/Header";
import StatsBar from "./components/StatsBar";
import Toolbar from "./components/Toolbar";
import ListingGrid from "./components/ListingGrid";
import ListingDetail from "./components/ListingDetail";
import ListingForm from "./components/ListingForm";
import Toast from "./components/Toast";
import { createMockListings } from "./data/mockData";
import { STORAGE_KEY, FAVORITES_KEY, CURRENT_USER, normalize } from "./utils/helpers";
import "./App.css";

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  // ---- STATE ----
  const [listings, setListings] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("browse"); // browse | favorites | mine
  const [category, setCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [selectedId, setSelectedId] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [toast, setToast] = useState("");

  // ---- EFFECT: ilk açılışta veriyi "sunucudan" yükle (simülasyon) ----
  useEffect(() => {
    const timer = setTimeout(() => {
      setListings(readStorage(STORAGE_KEY, null) ?? createMockListings());
      setFavorites(readStorage(FAVORITES_KEY, []));
      setIsLoading(false);
    }, 700);
    return () => clearTimeout(timer);
  }, []);

  // ---- EFFECT: değişiklikleri localStorage'a kaydet ----
  useEffect(() => {
    if (isLoading) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(listings));
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // Gizli sekme gibi depolamanın kapalı olduğu durumlarda uygulama çalışmaya devam etsin
    }
  }, [listings, favorites, isLoading]);

  // ---- EFFECT: bildirim (toast) 2.5 sn sonra kaybolsun ----
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  // ---- HANDLER'LAR ----
  const addListing = (newListing) => {
    setListings((prev) => [newListing, ...prev]);
    setIsFormOpen(false);
    setActiveTab("mine");
    setCategory("all");
    setSearchTerm("");
    setToast("İlanın yayında! 🎉");
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
  };

  const updateStatus = (id, status, message) => {
    setListings((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    if (message) setToast(message);
  };

  const deleteListing = (id) => {
    setListings((prev) => prev.filter((l) => l.id !== id));
    setFavorites((prev) => prev.filter((f) => f !== id));
    setSelectedId(null);
    setToast("İlan kaldırıldı");
  };

  const openListing = (id) => {
    setSelectedId(id);
    // Görüntülenme sayısını artır (gerçek üründe sunucu sayardı)
    setListings((prev) => prev.map((l) => (l.id === id ? { ...l, views: l.views + 1 } : l)));
  };

  const resetDemo = () => {
    setListings(createMockListings());
    setFavorites([]);
    setActiveTab("browse");
    setCategory("all");
    setSearchTerm("");
    setToast("Demo verisi sıfırlandı");
  };

  const clearFilters = () => {
    setCategory("all");
    setSearchTerm("");
  };

  // ---- TÜRETİLMİŞ VERİ (ayrı state yok) ----
  const myListings = listings.filter((l) => l.sellerId === CURRENT_USER.id);
  const soldListings = listings.filter((l) => l.status === "sold");

  const stats = {
    active: listings.filter((l) => l.status !== "sold").length,
    notes: listings.filter((l) => l.category === "notes" && l.status !== "sold").length,
    studentEarnings: soldListings.reduce((sum, l) => sum + l.price, 0),
    myEarnings: myListings.filter((l) => l.status === "sold").reduce((sum, l) => sum + l.price, 0),
  };

  const tabCounts = {
    browse: listings.filter((l) => l.status !== "sold").length,
    favorites: favorites.length,
    mine: myListings.length,
  };

  const query = normalize(searchTerm);
  const visibleListings = listings
    .filter((l) => {
      if (activeTab === "favorites") return favorites.includes(l.id);
      if (activeTab === "mine") return l.sellerId === CURRENT_USER.id;
      return l.status !== "sold"; // keşfet: satılanları gösterme
    })
    .filter((l) => category === "all" || l.category === category)
    .filter((l) =>
      normalize(`${l.title} ${l.course?.code ?? ""} ${l.course?.instructor ?? ""}`).includes(query)
    )
    .sort((a, b) => {
      if (sortBy === "priceAsc") return a.price - b.price;
      if (sortBy === "priceDesc") return b.price - a.price;
      if (sortBy === "popular") return b.views - a.views;
      return b.createdAt - a.createdAt;
    });

  const selectedListing = listings.find((l) => l.id === selectedId) ?? null;

  return (
    <div className="app">
      <Header
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onNewListing={() => setIsFormOpen(true)}
      />

      <main className="container">
        <StatsBar stats={stats} isLoading={isLoading} />

        <Toolbar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          tabCounts={tabCounts}
          category={category}
          onCategoryChange={setCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        <ListingGrid
          listings={visibleListings}
          isLoading={isLoading}
          activeTab={activeTab}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onOpen={openListing}
          onClearFilters={clearFilters}
          onNewListing={() => setIsFormOpen(true)}
        />
      </main>

      <footer className="footer">
        <span>Devret · Dönem sonu eşyaların çöpe değil, bir sonraki öğrenciye.</span>
        <button type="button" className="link-button" onClick={resetDemo}>
          Demo verisini sıfırla
        </button>
      </footer>

      {selectedListing && (
        <ListingDetail
          listing={selectedListing}
          isFavorite={favorites.includes(selectedListing.id)}
          onToggleFavorite={toggleFavorite}
          onClose={() => setSelectedId(null)}
          onUpdateStatus={updateStatus}
          onDelete={deleteListing}
        />
      )}

      {isFormOpen && <ListingForm onSubmit={addListing} onClose={() => setIsFormOpen(false)} />}

      <Toast message={toast} />
    </div>
  );
}

export default App;
