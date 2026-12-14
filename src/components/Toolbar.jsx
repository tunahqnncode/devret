import { CATEGORIES } from "../utils/helpers";

const TABS = [
  { id: "browse", label: "Keşfet" },
  { id: "favorites", label: "Favorilerim" },
  { id: "mine", label: "İlanlarım" },
];

function Toolbar({ activeTab, onTabChange, tabCounts, category, onCategoryChange, sortBy, onSortChange }) {
  return (
    <section className="toolbar">
      <div className="toolbar-top">
        <div className="tabs" role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={activeTab === tab.id ? "tab tab-active" : "tab"}
              onClick={() => onTabChange(tab.id)}
            >
              {tab.label} <span className="tab-count">{tabCounts[tab.id]}</span>
            </button>
          ))}
        </div>

        <select className="sort-select" value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
          <option value="newest">En yeni</option>
          <option value="popular">En çok görüntülenen</option>
          <option value="priceAsc">Fiyat: düşükten yükseğe</option>
          <option value="priceDesc">Fiyat: yüksekten düşüğe</option>
        </select>
      </div>

      <div className="chips">
        <button
          type="button"
          className={category === "all" ? "chip chip-active" : "chip"}
          onClick={() => onCategoryChange("all")}
        >
          Tümü
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            className={category === c.id ? "chip chip-active" : "chip"}
            onClick={() => onCategoryChange(c.id)}
          >
            {c.emoji} {c.label}
          </button>
        ))}
      </div>
    </section>
  );
}

export default Toolbar;
