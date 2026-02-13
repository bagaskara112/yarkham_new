import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { productsService } from "../../../services";
import { Button } from "../../../components/ui/Button";
import type { Product } from "../../../types";
import { generateWhatsAppLink, copyProductLink } from "../../../utils/whatsapp";
import "./ProductDetailPage.css";

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function fetchProduct() {
      if (!slug) return;

      setIsLoading(true);
      setError(null);

      try {
        const data = await productsService.getBySlug(slug);
        setProduct(data);
      } catch (err) {
        console.error("Failed to fetch product:", err);
        setError("Product not found");
      } finally {
        setIsLoading(false);
      }
    }

    fetchProduct();
  }, [slug]);

  const handleWhatsApp = () => {
    if (product) {
      window.open(generateWhatsAppLink(product), "_blank");
    }
  };

  const handleCopyLink = async () => {
    if (product) {
      const success = await copyProductLink(product.slug);
      if (success) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="product-detail-page">
        <div className="container">
          <div className="product-detail-skeleton">
            <div className="skeleton skeleton-image-lg" />
            <div className="product-detail-skeleton-info">
              <div className="skeleton skeleton-text-lg" />
              <div className="skeleton skeleton-text" />
              <div className="skeleton skeleton-text" />
              <div className="skeleton skeleton-text-sm" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-detail-page">
        <div className="container">
          <div className="product-not-found">
            <h2>Produk Tidak Ditemukan</h2>
            <p>Maaf, kami tidak dapat menemukan produk yang Anda cari.</p>
            <Link to="/">
              <Button variant="primary">Lihat Semua Produk</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/#catalog">Produk</Link>
          <span>/</span>
          {product.category && (
            <>
              <Link to={`/?category=${product.category.slug}`}>
                {product.category.name}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="current">{product.name}</span>
        </nav>

        <div className="product-detail-layout">
          {/* Image Section */}
          <div className="product-detail-image">
            {product.images ? (
              <img src={product.images} alt={product.name} />
            ) : (
              <div className="product-detail-placeholder">
                <svg
                  width="96"
                  height="96"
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
            {product.isFeatured && (
              <span className="product-detail-badge">Featured</span>
            )}
          </div>

          {/* Info Section */}
          <div className="product-detail-info">
            {product.category && (
              <Link
                to={`/?category=${product.category.slug}`}
                className="product-detail-category"
              >
                {product.category.name}
              </Link>
            )}

            <h1 className="product-detail-title">{product.name}</h1>

            {product.description && (
              <p className="product-detail-description">
                {product.description}
              </p>
            )}

            <div className="product-detail-specs">
              {product.material && (
                <div className="spec-item">
                  <span className="spec-label">Material</span>
                  <span className="spec-value">{product.material}</span>
                </div>
              )}
              {product.dimensions && (
                <div className="spec-item">
                  <span className="spec-label">Ukuran</span>
                  <span className="spec-value">{product.dimensions}</span>
                </div>
              )}
              <div className="spec-item">
                <span className="spec-label">Ketersediaan</span>
                <span
                  className={`spec-value ${product.stock > 0 ? "in-stock" : "out-of-stock"}`}
                >
                  {product.stock > 0 ? `${product.stock} tersedia` : "Habis"}
                </span>
              </div>
            </div>

            <div className="product-detail-actions">
              <button
                className="btn-whatsapp"
                onClick={handleWhatsApp}
                disabled={product.stock === 0}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  width="20"
                  height="20"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Pesan via WhatsApp
              </button>
              <button
                className={`btn-copy ${copied ? "copied" : ""}`}
                onClick={handleCopyLink}
              >
                {copied ? (
                  <>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      width="18"
                      height="18"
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
                      width="18"
                      height="18"
                    >
                      <rect x="9" y="9" width="13" height="13" rx="2" />
                      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                    </svg>
                    Salin Link
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Back link */}
        <div className="product-detail-back">
          <Link to="/" className="back-link">
            ← Kembali ke Produk
          </Link>
        </div>
      </div>

      {/* Sticky CTA for Mobile */}
      <div className="sticky-cta">
        <button
          className="sticky-cta-btn"
          onClick={handleWhatsApp}
          disabled={product.stock === 0}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          {product.stock > 0 ? "Pesan Sekarang" : "Stok Habis"}
        </button>
      </div>
    </div>
  );
}
