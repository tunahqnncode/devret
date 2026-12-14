import { useState } from "react";
import { CATEGORIES, CONDITIONS, NOTE_FORMATS, MEETING_POINTS, CURRENT_USER, getCategory } from "../utils/helpers";

const EMPTY_FORM = {
  category: "notes",
  title: "",
  price: "",
  condition: "Sıfır gibi",
  meetingPoint: MEETING_POINTS[0],
  description: "",
  courseCode: "",
  instructor: "",
  format: "PDF",
  pages: "",
};

// Kurallar tek yerde: her alan için hata mesajı ya da boş string döner.
function validate(values) {
  const errors = {};
  if (values.title.trim().length < 5) errors.title = "Başlık en az 5 karakter olmalı";
  if (values.title.trim().length > 70) errors.title = "Başlık en fazla 70 karakter olabilir";
  if (!values.price || Number(values.price) <= 0) errors.price = "Geçerli bir fiyat gir";
  if (Number(values.price) > 100000) errors.price = "Fiyat çok yüksek görünüyor";
  if (values.description.trim().length < 15) errors.description = "Açıklama en az 15 karakter olmalı";
  if (values.category === "notes") {
    if (!/^[A-Za-zÇĞİÖŞÜçğıöşü]{2,4}\s?\d{3}$/.test(values.courseCode.trim()))
      errors.courseCode = "Ders kodunu MAT101 biçiminde yaz";
  }
  return errors;
}

function ListingForm({ onSubmit, onClose }) {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const isNote = values.category === "notes";

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    // İlk gönderim denemesinden sonra hatalar yazdıkça güncellenir
    if (submitted) setErrors(validate(next));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    onSubmit({
      id: Date.now().toString(),
      title: values.title.trim(),
      category: values.category,
      price: Number(values.price),
      condition: isNote ? "Sıfır gibi" : values.condition,
      description: values.description.trim(),
      meetingPoint: values.meetingPoint,
      seller: CURRENT_USER,
      sellerId: CURRENT_USER.id,
      status: "active",
      createdAt: Date.now(),
      views: 0,
      ...(isNote && {
        course: {
          code: values.courseCode.trim().toLocaleUpperCase("tr-TR"),
          instructor: values.instructor.trim(),
          term: "2025 Güz",
          pages: Number(values.pages) || "",
          format: values.format,
        },
      }),
    });
  };

  const fieldClass = (name) => (errors[name] ? "input input-error" : "input");

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal modal-form" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Kapat">
          ✕
        </button>
        <h2>Yeni ilan ver</h2>
        <p className="form-subtitle">Ne satıyorsun? Kampüsteki öğrenciler ilanını hemen görsün.</p>

        <form onSubmit={handleSubmit} noValidate>
          {/* Kategori seçimi: büyük butonlar */}
          <div className="category-picker">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={values.category === c.id ? "pick pick-active" : "pick"}
                style={values.category === c.id ? { background: getCategory(c.id).color } : undefined}
                onClick={() => setValues({ ...values, category: c.id })}
              >
                <span>{c.emoji}</span>
                {c.label}
              </button>
            ))}
          </div>

          <label className="field">
            <span>Başlık *</span>
            <input
              name="title"
              className={fieldClass("title")}
              placeholder={isNote ? "Örn. MAT101 Kalkülüs I Final Notları" : "Örn. Mini buzdolabı (50 L)"}
              value={values.title}
              onChange={handleChange}
            />
            {errors.title && <small className="error">{errors.title}</small>}
          </label>

          {/* Koşullu alanlar: sadece Ders Notları seçiliyse */}
          {isNote && (
            <div className="note-fields">
              <label className="field">
                <span>Ders kodu *</span>
                <input
                  name="courseCode"
                  className={fieldClass("courseCode")}
                  placeholder="MAT101"
                  value={values.courseCode}
                  onChange={handleChange}
                />
                {errors.courseCode && <small className="error">{errors.courseCode}</small>}
              </label>
              <label className="field">
                <span>Hoca</span>
                <input name="instructor" className="input" placeholder="Dr. ..." value={values.instructor} onChange={handleChange} />
              </label>
              <label className="field">
                <span>Format</span>
                <select name="format" className="input" value={values.format} onChange={handleChange}>
                  {NOTE_FORMATS.map((f) => (
                    <option key={f}>{f}</option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Sayfa sayısı</span>
                <input name="pages" type="number" min="1" className="input" value={values.pages} onChange={handleChange} />
              </label>
            </div>
          )}

          <div className="form-row">
            <label className="field">
              <span>Fiyat (₺) *</span>
              <input
                name="price"
                type="number"
                min="1"
                className={fieldClass("price")}
                placeholder="150"
                value={values.price}
                onChange={handleChange}
              />
              {errors.price && <small className="error">{errors.price}</small>}
            </label>

            {!isNote && (
              <label className="field">
                <span>Durum</span>
                <select name="condition" className="input" value={values.condition} onChange={handleChange}>
                  {CONDITIONS.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
            )}

            <label className="field">
              <span>Teslim noktası</span>
              <select name="meetingPoint" className="input" value={values.meetingPoint} onChange={handleChange}>
                {MEETING_POINTS.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
          </div>

          <label className="field">
            <span>Açıklama *</span>
            <textarea
              name="description"
              rows={3}
              className={fieldClass("description")}
              placeholder="Ürünün durumu, neden sattığın, notların hangi konuları kapsadığı..."
              value={values.description}
              onChange={handleChange}
            />
            {errors.description && <small className="error">{errors.description}</small>}
          </label>

          <button type="submit" className="btn btn-primary btn-block">
            İlanı yayınla
          </button>
        </form>
      </div>
    </div>
  );
}

export default ListingForm;
