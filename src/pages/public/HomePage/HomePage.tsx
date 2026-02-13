import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { productsService, categoriesService } from "../../../services";
import { ProductCard } from "../../../components/product/ProductCard";
import { ProductQuickView } from "../../../components/product/ProductQuickView";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { useDebounce } from "../../../hooks";
import type { Product, Category, PaginatedResponse } from "../../../types";
import "./HomePage.css";

/* ================================================================
   STATIC DATA
   ================================================================ */

/** Value Proposition items for the Feature Ribbon */
const VALUE_PROPS = [
  {
    icon: "quality",
    title: "Bahan Premium",
    description: "Material berkualitas tinggi yang tahan lama dan estetik",
  },
  {
    icon: "delivery",
    title: "Pengiriman Cepat",
    description: "Proses pengiriman aman dengan packaging yang rapi",
  },
  {
    icon: "design",
    title: "Desain Original",
    description: "Koleksi unik yang tidak akan Anda temukan di tempat lain",
  },
  {
    icon: "support",
    title: "Konsultasi Gratis",
    description: "Tim kami siap membantu memilih dekorasi yang tepat",
  },
];

/** Testimonial data (static — no API yet) */
const TESTIMONIALS = [
  {
    id: 1,
    name: "Ratna Dewi",
    location: "Jakarta",
    text: "Kualitas produk Yarkham benar-benar luar biasa. Setiap detail craftsmanship-nya terasa, dan dekorasi rumah saya terlihat jauh lebih elegan sejak menggunakan produk mereka.",
    featured: true,
  },
  {
    id: 2,
    name: "Budi Santoso",
    location: "Surabaya",
    text: "Pengiriman cepat dan packaging sangat rapi. Produknya persis seperti di foto.",
    featured: false,
  },
  {
    id: 3,
    name: "Anisa Maharani",
    location: "Bandung",
    text: "Konsultasi gratisnya sangat membantu saya memilih dekorasi yang tepat untuk ruangan.",
    featured: false,
  },
];

/* ================================================================
   SVG ICON COMPONENTS
   ================================================================ */

/** Renders inline SVG icons for the value proposition ribbon */
function ValueIcon({ type }: { type: string }) {
  const shared = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
  };

  switch (type) {
    case "quality":
      return (
        <svg {...shared}>
          <path d="M9 12l2 2 4-4" />
          <path d="M21 12c0 1.2-.4 2.3-1 3.3a9 9 0 11-8-14.3A9 9 0 0121 12z" />
        </svg>
      );
    case "delivery":
      return (
        <svg {...shared}>
          <path d="M16 16h5v-5l-4-4h-4V4H3v12h3" />
          <circle cx="6.5" cy="16.5" r="2.5" />
          <circle cx="16.5" cy="16.5" r="2.5" />
        </svg>
      );
    case "design":
      return (
        <svg {...shared}>
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      );
    case "support":
      return (
        <svg {...shared}>
          <path d="M21 11.5a8.4 8.4 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.4 8.4 0 01-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.4 8.4 0 013.8-.9h.5a8.5 8.5 0 018 8v.5z" />
        </svg>
      );
    default:
      return null;
  }
}

/* ================================================================
   HOME PAGE — UNIFIED SINGLE PAGE
   ================================================================ */

export function HomePage() {
  /* ---------- Catalog state (merged from ProductsPage) ---------- */
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "",
  );
  const [page, setPage] = useState(Number(searchParams.get("page")) || 1);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null,
  );

  const debouncedSearch = useDebounce(search, 300);

  /* ---------- Data fetching ---------- */

  /** Categories — cached 1 hour */
  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: () => categoriesService.getAll(),
    staleTime: 1000 * 60 * 60,
  });

  /** Products — paginated, filtered, searched */
  const { data: productsData, isLoading: isLoadingProducts } = useQuery<
    PaginatedResponse<Product>
  >({
    queryKey: ["products", page, debouncedSearch, selectedCategory],
    queryFn: () =>
      productsService.getAll({
        page,
        limit: 12,
        search: debouncedSearch || undefined,
        category: selectedCategory || undefined,
      }),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60 * 5,
  });

  const products = productsData?.data || [];
  const meta = productsData?.meta || null;

  /* ---------- URL sync ---------- */
  useEffect(() => {
    const params = new URLSearchParams();
    if (debouncedSearch) params.set("search", debouncedSearch);
    if (selectedCategory) params.set("category", selectedCategory);
    if (page > 1) params.set("page", String(page));

    if (params.toString() !== searchParams.toString()) {
      setSearchParams(params, { replace: true });
    }
  }, [debouncedSearch, selectedCategory, page, setSearchParams, searchParams]);

  /* ---------- Handlers ---------- */
  const handleCategoryClick = (slug: string) => {
    setSelectedCategory(slug === selectedCategory ? "" : slug);
    setPage(1);
  };

  const handleClearFilters = () => {
    setSearch("");
    setSelectedCategory("");
    setPage(1);
  };

  const handleQuickView = (product: Product) => {
    setQuickViewProduct(product);
  };

  const scrollToCatalog = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  };

  /* ---------- Render ---------- */
  return (
    <div className="home-page">
      {/* ========== 1. HERO SECTION ========== */}
      <section className="hero">
        <div className="hero-background">
          <div className="hero-overlay" />
        </div>
        <div className="hero-content animate-fade-in">
          <span className="hero-badge">Premium Home Decor</span>
          <h1 className="hero-title">
            Koleksi Eksklusif untuk
            <br />
            <span className="hero-highlight">Gaya Hidup Modern</span>
          </h1>
          <p className="hero-description">
            Temukan dekorasi rumah handcrafted yang membawa kehangatan,
            keeleganan, dan karakter untuk setiap sudut rumah Anda.
          </p>
          <div className="hero-actions">
            <a
              href="#catalog"
              className="hero-cta-primary"
              onClick={scrollToCatalog}
            >
              Lihat Katalog
            </a>
          </div>
        </div>
      </section>

      {/* ========== 2. PHILOSOPHY / ABOUT ========== */}
      <section className="philosophy-section">
        <div className="container">
          <div className="philosophy-layout">
            <div className="philosophy-image">
              <img
                src="https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=800&q=80"
                alt="Yarkham Decor Craftsmanship"
                loading="lazy"
              />
            </div>
            <div className="philosophy-content">
              <span className="philosophy-badge">Our Philosophy</span>
              <h2 className="philosophy-title">
                Dibuat dengan <em>Passion</em>
              </h2>
              <p className="philosophy-text">
                Setiap produk Yarkham Decor dibuat oleh tangan-tangan terampil
                yang menuangkan passion dan perhatian pada setiap detail. Kami
                percaya bahwa dekorasi rumah bukan sekadar aksesoris — melainkan
                cerminan dari karakter dan cerita Anda.
              </p>
              <p className="philosophy-text">
                Dari pemilihan material hingga sentuhan akhir, kami berkomitmen
                menghadirkan produk yang bukan hanya indah dipandang, tetapi
                juga bermakna untuk dimiliki.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 3. FEATURE RIBBON (Trust Bar) ========== */}
      <section className="feature-ribbon">
        <div className="container">
          <div className="ribbon-grid">
            {VALUE_PROPS.map((prop) => (
              <div key={prop.icon} className="ribbon-item">
                <div className="ribbon-icon">
                  <ValueIcon type={prop.icon} />
                </div>
                <div className="ribbon-text">
                  <span className="ribbon-title">{prop.title}</span>
                  <span className="ribbon-description">{prop.description}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 4. THE CATALOG (Search & Grid) ========== */}
      <section id="catalog" className="catalog-section">
        <div className="container">
          {/* Section header */}
          <div className="catalog-header">
            <h2 className="catalog-title">Koleksi Kami</h2>
            <p className="catalog-subtitle">
              Jelajahi pilihan produk dekorasi rumah terbaik
            </p>
          </div>

          {/* Search & Filter Controls */}
          <div className="catalog-controls">
            <div className="catalog-search">
              <Input
                type="search"
                placeholder="Cari produk..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                leftIcon={
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                  </svg>
                }
              />
            </div>
            <div className="catalog-chips">
              <button
                className={`category-chip ${selectedCategory === "" ? "active" : ""}`}
                onClick={() => {
                  setSelectedCategory("");
                  setPage(1);
                }}
              >
                Semua
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  className={`category-chip ${selectedCategory === category.slug ? "active" : ""}`}
                  onClick={() => handleCategoryClick(category.slug)}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Results info */}
          <div className="catalog-info">
            {meta && (
              <span className="catalog-count">
                Menampilkan {products.length} dari {meta.total} produk
              </span>
            )}
            {selectedCategory && (
              <span className="catalog-filter-tag">
                {categories.find((c) => c.slug === selectedCategory)?.name}
                <button onClick={() => setSelectedCategory("")}>×</button>
              </span>
            )}
            {(search || selectedCategory) && (
              <Button variant="ghost" size="sm" onClick={handleClearFilters}>
                Hapus Filter
              </Button>
            )}
          </div>

          {/* Product Grid */}
          {isLoadingProducts ? (
            <div className="catalog-grid">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="product-skeleton">
                  <div className="skeleton skeleton-image" />
                  <div className="skeleton skeleton-text" />
                  <div className="skeleton skeleton-text-sm" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="catalog-empty">
              <div className="empty-icon">
                <svg
                  width="64"
                  height="64"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </div>
              <h3>Produk tidak ditemukan</h3>
              <p>Coba sesuaikan pencarian atau filter Anda</p>
              <Button variant="outline" onClick={handleClearFilters}>
                Hapus Filter
              </Button>
            </div>
          ) : (
            <>
              <div className="catalog-grid">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={handleQuickView}
                  />
                ))}
              </div>

              {/* Pagination */}
              {meta && meta.totalPages > 1 && (
                <div className="catalog-pagination">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page === 1}
                    onClick={() => setPage((p) => p - 1)}
                  >
                    Sebelumnya
                  </Button>
                  <span className="pagination-info">
                    Halaman {page} dari {meta.totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page === meta.totalPages}
                    onClick={() => setPage((p) => p + 1)}
                  >
                    Berikutnya
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* ========== 5. EDITORIAL TESTIMONIALS ========== */}
      <section className="testimonials-section">
        <div className="container">
          <div className="testimonials-header">
            <span className="testimonials-badge">Kata Mereka</span>
            <h2 className="testimonials-title">
              Dipercaya oleh Pecinta Desain
            </h2>
          </div>

          <div className="testimonials-layout">
            {/* Featured testimonial — large center */}
            {TESTIMONIALS.filter((t) => t.featured).map((t) => (
              <blockquote key={t.id} className="testimonial-featured">
                <span className="testimonial-quote-mark">"</span>
                <p className="testimonial-featured-text">{t.text}</p>
                <footer className="testimonial-author">
                  <span className="testimonial-name">{t.name}</span>
                  <span className="testimonial-location">{t.location}</span>
                </footer>
              </blockquote>
            ))}

            {/* Supporting testimonials */}
            <div className="testimonials-supporting">
              {TESTIMONIALS.filter((t) => !t.featured).map((t) => (
                <blockquote key={t.id} className="testimonial-card">
                  <p className="testimonial-card-text">"{t.text}"</p>
                  <footer className="testimonial-author">
                    <span className="testimonial-name">{t.name}</span>
                    <span className="testimonial-location">{t.location}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick View Modal */}
      <ProductQuickView
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
