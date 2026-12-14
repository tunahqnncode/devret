import { useState, useEffect } from "react";
import { getCategory, formatPrice, timeAgo, CURRENT_USER } from "../utils/helpers";

function ListingDetail({ listing, isFavorite, onToggleFavorite, onClose, onUpdateStatus, onDelete }) {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [draft, setDraft] = useState(`Merhaba, "${listing.title}" hâlâ satılık mı?`);
  const [messages, setMessages] = useState([]);

  const category = getCategory(listing.category);
  const isMine = listing.sellerId === CURRENT_USER.id;
  const isNote = listing.category === "notes";

  // ESC tuşuyla kapat
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  // Mock sohbet: son mesaj bizden ise satıcı 1.2 sn sonra cevap verir
  useEffect(() => {
    const last = messages[messages.length - 1];
    if (!last || last.from !== "me") return;
    const reply =
      messages.length === 1
        ? `Merhaba! Evet duruyor 🙂 Yarın 12:30'da ${listing.meetingPoint} uygun mu?`
        : "Tamamdır, orada görüşürüz! 👍";
    const timer = setTimeout(() => {
      setMessages((prev) => [...prev, { from: "seller", text: reply }]);
    }, 1200);
    return () => clearTimeout(timer);
  }, [messages, listing.meetingPoint]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setMessages((prev) => [...prev, { from: "me", text: draft.trim() }]);
    setDraft("");
  };

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Kapat">
          ✕
        </button>

        <div className="detail-image" style={{ background: category.color }}>
          <span>{category.emoji}</span>
        </div>

        <div className="detail-body">
          <span className="detail-category">{category.label}</span>
          <h2>{listing.title}</h2>
          <div className="detail-price">{formatPrice(listing.price)}</div>

          <div className="detail-tags">
            <span className="tag">{listing.condition}</span>
            <span className="tag">📍 {listing.meetingPoint}</span>
            <span className="tag">👁 {listing.views} görüntülenme</span>
            <span className="tag">{timeAgo(listing.createdAt)}</span>
          </div>

          {isNote && (
            <dl className="course-box">
              <div><dt>Ders</dt><dd>{listing.course.code}</dd></div>
              <div><dt>Hoca</dt><dd>{listing.course.instructor || "—"}</dd></div>
              <div><dt>Dönem</dt><dd>{listing.course.term || "—"}</dd></div>
              <div><dt>Sayfa</dt><dd>{listing.course.pages || "—"}</dd></div>
              <div><dt>Format</dt><dd>{listing.course.format}</dd></div>
            </dl>
          )}

          <p className="detail-description">{listing.description}</p>

          <div className="seller-box">
            <div className="avatar">{listing.seller.name[0]}</div>
            <div>
              <strong>{listing.seller.name}</strong>
              <span>
                {listing.seller.department} · {listing.seller.year}. sınıf
              </span>
              <span>
                ⭐ {listing.seller.rating.toFixed(1)} · {listing.seller.sales} satış · ✔ Öğrenci doğrulandı
              </span>
            </div>
          </div>

          {/* ---- Aksiyonlar ---- */}
          {isMine ? (
            <div className="detail-actions">
              {listing.status !== "sold" ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onUpdateStatus(listing.id, "sold", `Tebrikler! ${formatPrice(listing.price)} kazandın 💸`)}
                >
                  Satıldı olarak işaretle
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => onUpdateStatus(listing.id, "active", "İlan tekrar yayında")}
                >
                  Tekrar yayına al
                </button>
              )}
              <button type="button" className="btn btn-danger" onClick={() => onDelete(listing.id)}>
                İlanı kaldır
              </button>
            </div>
          ) : (
            <div className="detail-actions">
              <button type="button" className="btn btn-primary" onClick={() => setIsChatOpen(true)}>
                💬 Satıcıya mesaj at
              </button>
              {listing.status === "active" && (
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => onUpdateStatus(listing.id, "reserved", "Ürün senin için ayrıldı ✅")}
                >
                  Benim için ayır
                </button>
              )}
              <button type="button" className="btn btn-ghost" onClick={() => onToggleFavorite(listing.id)}>
                {isFavorite ? "♥ Favoride" : "♡ Favorile"}
              </button>
            </div>
          )}

          {isChatOpen && !isMine && (
            <div className="chat">
              <div className="chat-messages">
                {messages.length === 0 && <p className="chat-hint">Satıcıya ilk mesajını gönder.</p>}
                {messages.map((m, i) => (
                  <div key={i} className={m.from === "me" ? "bubble bubble-me" : "bubble"}>
                    {m.text}
                  </div>
                ))}
              </div>
              <form className="chat-form" onSubmit={sendMessage}>
                <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Mesaj yaz..." />
                <button type="submit" className="btn btn-primary">Gönder</button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ListingDetail;
