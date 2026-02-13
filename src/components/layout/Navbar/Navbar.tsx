import { Link } from "react-router-dom";
import "./Navbar.css";

/**
 * Main navigation bar.
 * Since the catalog is now embedded on the home page (#catalog),
 * the "Produk" link scrolls to the catalog section.
 */
export function Navbar() {
  const scrollToCatalog = (e: React.MouseEvent) => {
    e.preventDefault();

    // If already on home page, smooth scroll
    const catalogSection = document.getElementById("catalog");
    if (catalogSection) {
      catalogSection.scrollIntoView({ behavior: "smooth" });
      return;
    }

    // If on another page, navigate home first then scroll
    window.location.href = "/#catalog";
  };

  return (
    <header className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="navbar-logo">Y</span>
          <span className="navbar-title">Yarkham Decor</span>
        </Link>

        <nav className="navbar-nav">
          <Link to="/" className="navbar-link">
            Home
          </Link>
          <a href="#catalog" className="navbar-link" onClick={scrollToCatalog}>
            Produk
          </a>
        </nav>
      </div>
    </header>
  );
}
