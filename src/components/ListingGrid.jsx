import ListingCard from "./ListingCard";

const EMPTY_TEXTS = {
  browse: {
    title: "Aradığın ilanı bulamadık",
    text: "Farklı bir kelime dene ya da filtreleri temizle.",
  },
  favorites: {
    title: "Henüz favorin yok",
    text: "Beğendiğin ilanlardaki ♡ işaretine dokun, burada toplansın.",
  },
  mine: {
    title: "Henüz ilanın yok",
    text: "Kullanmadığın kitapları, notlarını veya yurt eşyalarını sat, para kazan.",
  },
};

function ListingGrid({ listings, isLoading, activeTab, favorites, onToggleFavorite, onOpen, onClearFilters, onNewListing }) {
  if (isLoading) {
    return (
      <div className="grid">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="card skeleton">
            <div className="skeleton-image" />
            <div className="skeleton-line" />
            <div className="skeleton-line short" />
          </div>
        ))}
      </div>
    );
  }

  if (listings.length === 0) {
    const empty = EMPTY_TEXTS[activeTab];
    return (
      <div className="empty">
        <div className="empty-icon">🔍</div>
        <h3>{empty.title}</h3>
        <p>{empty.text}</p>
        {activeTab === "mine" ? (
          <button type="button" className="btn btn-primary" onClick={onNewListing}>
            + İlk ilanını ver
          </button>
        ) : (
          <button type="button" className="btn btn-outline" onClick={onClearFilters}>
            Filtreleri temizle
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid">
      {listings.map((listing) => (
        <ListingCard
          key={listing.id}
          listing={listing}
          isFavorite={favorites.includes(listing.id)}
          onToggleFavorite={onToggleFavorite}
          onOpen={onOpen}
        />
      ))}
    </div>
  );
}

export default ListingGrid;
