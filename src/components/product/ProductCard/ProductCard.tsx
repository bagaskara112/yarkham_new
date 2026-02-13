import { useState } from "react";
import { Link } from "react-router-dom";
import type { Product } from "../../../types";
import { generateWhatsAppLink } from "../../../utils/whatsapp";
import { ImageWithSkeleton } from "../../ui/ImageWithSkeleton";
import "./ProductCard.css";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) {
      onQuickView(product);
    }
  };

  const handleWhatsApp = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    window.open(generateWhatsAppLink(product), "_blank");
  };

  return (
    <Link
      to={`/products/${product.slug}`}
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="product-card-image">
        {product.images ? (
          <ImageWithSkeleton
            src={product.images}
            alt={product.name}
            className="product-image"
          />
        ) : (
          <div className="product-card-placeholder">
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
          </div>
        )}
        {product.isFeatured && (
          <span className="product-card-badge">Featured</span>
        )}

        {/* Hover overlay with action buttons */}
        <div className={`product-card-overlay ${isHovered ? "visible" : ""}`}>
          <div className="product-card-actions">
            {onQuickView && (
              <button
                className="product-action-btn"
                onClick={handleQuickView}
                aria-label="Quick view"
                title="Quick View"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            )}
            <button
              className="product-action-btn product-action-wa"
              onClick={handleWhatsApp}
              aria-label="Order via WhatsApp"
              title="Pesan via WhatsApp"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <div className="product-card-body">
        <span className="product-card-category">
          {product.category?.name || "Uncategorized"}
        </span>
        <h3 className="product-card-title">{product.name}</h3>
        {product.material && (
          <p className="product-card-material">{product.material}</p>
        )}
        <div className="product-card-footer">
          {product.dimensions && (
            <span className="product-card-dimensions">
              {product.dimensions}
            </span>
          )}
          <span
            className={`product-card-stock ${product.stock > 0 ? "in-stock" : "out-of-stock"}`}
          >
            {product.stock > 0 ? `${product.stock} in stock` : "Habis"}
          </span>
        </div>
      </div>
    </Link>
  );
}
