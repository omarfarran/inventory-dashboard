export function Icon({ name, size = 18 }) {
  return (
    <svg width={size} height={size} aria-hidden="true" focusable="false">
      <use href={`/icons.svg#${name}`} />
    </svg>
  )
}

export default function Header({ dark, onToggleTheme, onAdd }) {
  return (
    <>
      <a className="skip-link" href="#overview">Skip to inventory</a>
      <header className="topbar">
        <div className="container nav-inner">
          <a className="brand" href="#overview" aria-label="Stockroom overview">
            <img src="/favicon.svg" alt="" width="35" height="35" />
            Stockroom
          </a>
          <span className="nav-divider" aria-hidden="true" />
          <span className="workspace-label"><Icon name="dashboard" size={16} /> Workspace</span>
          <button className="theme-toggle" type="button" onClick={onToggleTheme} aria-label="Dark mode" aria-pressed={dark}>
            <Icon name="moon" size={17} />
            <span>Dark mode</span>
          </button>
        </div>
      </header>
      <section className="container hero" id="overview" aria-labelledby="page-title" tabIndex="-1">
        <div className="hero-art" aria-hidden="true" />
        <div className="hero-content">
          <h1 id="page-title">Inventory overview</h1>
          <p>Manage your products and keep track of stock levels.</p>
          <button className="hero-button" id="new-product" type="button" onClick={onAdd}>
            <Icon name="plus" size={17} /> Add product
          </button>
        </div>
      </section>
    </>
  )
}
