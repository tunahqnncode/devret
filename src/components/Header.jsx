function Header({ searchTerm, onSearchChange, onNewListing }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="brand">
          <span className="brand-logo">D</span>
          <div>
            <strong className="brand-name">Devret</strong>
            <span className="brand-campus">📍 Merkez Kampüs</span>
          </div>
        </div>

        <input
          type="search"
          className="header-search"
          placeholder="Ders kodu, hoca adı veya ürün ara... (örn. MAT101)"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />

        <button type="button" className="btn btn-primary" onClick={onNewListing}>
          + İlan Ver
        </button>
      </div>
    </header>
  );
}

export default Header;
