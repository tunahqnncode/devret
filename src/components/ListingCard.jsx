import { getCategory, formatPrice, timeAgo } from "../utils/helpers";

const STATUS_LABELS = { reserved: "Ayrıldı", sold: "Satıldı" };

function ListingCard({ listing, isFavorite, onToggleFavorite, onOpen }) {
  const category = getCategory(listing.category);
  const isNote = listing.category === "notes";

  const handleFavorite = (e) => {
    e.stopPropagation(); // karta tıklanmış sayılmasın
    onToggleFavorite(listing.id);
  };

  return (
    <article className="card" onClick={() => onOpen(listing.id)}>
      <div className="card-image" style={{ background: category.color }}>
        <span className="card-emoji">{category.emoji}</span>
        {isNote && <span className="card-course">{listing.course.code}</span>}
        {STATUS_LABELS[listing.status] && (
          <span className={`card-status status-${listing.status}`}>{STATUS_LABELS[listing.status]}</span>
        )}
        <button
          type="button"
          className={isFavorite ? "fav-button fav-active" : "fav-button"}
          onClick={handleFavorite}
          aria-label={isFavorite ? "Favorilerden çıkar" : "Favorilere ekle"}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>

      <div className="card-body">
        <div className="card-price-row">
          <strong className="card-price">{formatPrice(listing.price)}</strong>
          <span className="card-condition">{isNote ? listing.course.format : listing.condition}</span>
        </div>
        <h3 className="card-title">{listing.title}</h3>
        <p className="card-seller">
          {listing.seller.name} · {listing.seller.department} · ⭐ {listing.seller.rating.toFixed(1)}
        </p>
        <p className="card-meta">
          📍 {listing.meetingPoint} · {timeAgo(listing.createdAt)}
        </p>
      </div>
    </article>
  );
}

export default ListingCard;
