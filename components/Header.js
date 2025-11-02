export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="logo">LOGO</div>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#">Shop</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>
        <div className="search-area">
          <input aria-label="Search products" placeholder="Search products..." />
        </div>
      </div>
    </header>
  )
}
