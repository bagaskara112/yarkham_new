import { useState, useEffect } from "react";
import { productsService, categoriesService } from "../../../services";
import type { PaginationMeta, Category } from "../../../types";
import "./DashboardPage.css";

interface DashboardStats {
  totalProducts: number;
  totalCategories: number;
  featuredProducts: number;
  outOfStock: number;
}

export function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalProducts: 0,
    totalCategories: 0,
    featuredProducts: 0,
    outOfStock: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          productsService.getAll({ limit: 100 }),
          categoriesService.getAll(),
        ]);

        const products = productsRes.data;

        setStats({
          totalProducts:
            (productsRes.meta as PaginationMeta)?.total || products.length,
          totalCategories: (categoriesRes as Category[]).length,
          featuredProducts: products.filter((p) => p.isFeatured).length,
          outOfStock: products.filter((p) => p.stock === 0).length,
        });
      } catch (error) {
        console.error("Failed to fetch stats:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchStats();
  }, []);

  const statCards = [
    {
      label: "Total Products",
      value: stats.totalProducts,
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        </svg>
      ),
      color: "primary",
    },
    {
      label: "Categories",
      value: stats.totalCategories,
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
        </svg>
      ),
      color: "secondary",
    },
    {
      label: "Featured",
      value: stats.featuredProducts,
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ),
      color: "accent",
    },
    {
      label: "Out of Stock",
      value: stats.outOfStock,
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      ),
      color: "warning",
    },
  ];

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-subtitle">
          Welcome to Yarkham Decor Admin Panel
        </p>
      </header>

      <div className="stats-grid">
        {statCards.map((stat) => (
          <div key={stat.label} className={`stat-card stat-card-${stat.color}`}>
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-content">
              <span className="stat-value">
                {isLoading ? "..." : stat.value}
              </span>
              <span className="stat-label">{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-quick-actions">
        <h2 className="section-title">Quick Actions</h2>
        <div className="quick-actions-grid">
          <a href="/admin/products" className="quick-action-card">
            <span className="quick-action-icon">+</span>
            <span className="quick-action-text">Add New Product</span>
          </a>
          <a href="/admin/categories" className="quick-action-card">
            <span className="quick-action-icon">+</span>
            <span className="quick-action-text">Add New Category</span>
          </a>
          <a
            href="/products"
            target="_blank"
            rel="noopener noreferrer"
            className="quick-action-card"
          >
            <span className="quick-action-icon">↗</span>
            <span className="quick-action-text">View Live Site</span>
          </a>
        </div>
      </div>
    </div>
  );
}
