import { useState } from "react";
import { Link } from "react-router-dom";
import { Modal } from "../../ui/Modal";
import type { Product } from "../../../types";
import { generateWhatsAppLink, copyProductLink } from "../../../utils/whatsapp";
import "./ProductQuickView.css";

interface ProductQuickViewProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductQuickView({
  product,
  isOpen,
  onClose,
}: ProductQuickViewProps) {
  const [copied, setCopied] = useState(false);

  if (!product) return null;

  const handleWhatsApp = () => {
    window.open(generateWhatsAppLink(product), "_blank");
  };

  const handleCopyLink = async () => {
    const success = await copyProductLink(product.slug);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <div className="quick-view-content">
        {/* Image */}
        <div className="quick-view-image">
          {product.images ? (
            <img src={product.images} alt={product.name} />
          ) : (
            <div className="quick-view-placeholder">
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="M21 15l-5-5L5 21" />
              </svg>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="quick-view-info">
          {product.category && (
            <span className="quick-view-category">{product.category.name}</span>
          )}
          <h2 className="quick-view-title">{product.name}</h2>

          {product.description && (
            <p className="quick-view-description">{product.description}</p>
          )}

          <div className="quick-view-specs">
            {product.material && (
              <div className="quick-view-spec">
                <span className="quick-view-spec-label">Material</span>
                <span className="quick-view-spec-value">
                  {product.material}
                </span>
              </div>
            )}
            {product.dimensions && (
              <div className="quick-view-spec">
                <span className="quick-view-spec-label">Ukuran</span>
                <span className="quick-view-spec-value">
                  {product.dimensions}
                </span>
              </div>
            )}
            <div className="quick-view-spec">
              <span className="quick-view-spec-label">Ketersediaan</span>
              <span
                className={`quick-view-spec-value ${product.stock > 0 ? "in-stock" : "out-of-stock"}`}
              >
                {product.stock > 0 ? `${product.stock} tersedia` : "Habis"}
              </span>
            </div>
          </div>

          <div className="quick-view-actions">
            <button
              className="quick-view-btn quick-view-btn-wa"
              onClick={handleWhatsApp}
              disabled={product.stock === 0}
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Pesan via WhatsApp
            </button>

            <button
              className={`quick-view-btn quick-view-btn-copy ${copied ? "copied" : ""}`}
              onClick={handleCopyLink}
            >
              {copied ? (
                <>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  Link Tersalin!
                </>
              ) : (
                <>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="9" y="9" width="13" height="13" rx="2" />
                    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                  </svg>
                  Salin Link
                </>
              )}
            </button>
          </div>

          <div className="quick-view-link">
            <Link to={`/products/${product.slug}`} onClick={onClose}>
              Lihat Detail Lengkap →
            </Link>
          </div>
        </div>
      </div>
    </Modal>
  );
}
