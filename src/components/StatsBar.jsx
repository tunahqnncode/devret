import { formatPrice } from "../utils/helpers";

function StatsBar({ stats, isLoading }) {
  const items = [
    { label: "Aktif ilan", value: stats.active, hint: "Kampüste şu an satışta" },
    { label: "Ders notu", value: stats.notes, hint: "Öğrencilerden öğrencilere" },
    { label: "Öğrencilerin kazancı", value: formatPrice(stats.studentEarnings), hint: "Tamamlanan satışlar" },
    { label: "Senin kazancın", value: formatPrice(stats.myEarnings), hint: "Bu dönem", highlight: true },
  ];

  return (
    <section className="stats">
      {items.map((item) => (
        <div key={item.label} className={item.highlight ? "stat stat-highlight" : "stat"}>
          <span className="stat-label">{item.label}</span>
          <strong className="stat-value">{isLoading ? "–" : item.value}</strong>
          <span className="stat-hint">{item.hint}</span>
        </div>
      ))}
    </section>
  );
}

export default StatsBar;
