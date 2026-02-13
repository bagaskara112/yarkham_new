import { Link } from "react-router-dom";
import "./Footer.css";
export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappNumber = "6282138562373";

  return (
    <footer className="footer" id="footer">
      {/* Gold accent line */}
      <div className="footer-accent" aria-hidden="true" />

      <div className="container">
        {/* ===== Top Row: Brand | Social Icons ===== */}
        <div className="footer-top">
          <div className="footer-brand-block">
            <Link to="/" className="footer-brand">
              <span className="footer-brand-name">Yarkham Decor</span>
            </Link>
            <p className="footer-tagline">
              Handcrafted elegance for every corner of your home.
            </p>
          </div>

          <div className="footer-socials">
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="WhatsApp"
            >
              <svg
                className="footer-social-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
              </svg>
            </a>

            <a
              href="https://instagram.com/yarkham.decor"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="Instagram"
            >
              <svg
                className="footer-social-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>

            <a
              href="mailto:hello@yarkham.com"
              className="footer-social-link"
              aria-label="Email"
            >
              <svg
                className="footer-social-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </a>
          </div>
        </div>

        {/* ===== Separator ===== */}
        <hr className="footer-separator" />

        {/* ===== Bottom Row: Copyright | Made in Indonesia ===== */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {currentYear} Yarkham Decor. All rights reserved.
          </p>
          <p className="footer-made">Made with ♥ in Indonesia</p>
        </div>
      </div>
    </footer>
  );
}
