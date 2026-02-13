import { useState, useEffect, useCallback } from "react";
import { productsService, categoriesService } from "../../../services";
import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import type { Product, Category, CreateProductDto } from "../../../types";
import "./ProductManagementPage.css";

export function ProductManagementPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<CreateProductDto>({
    name: "",
    slug: "",
    description: "",
    material: "",
    dimensions: "",
    stock: 0,
    isFeatured: false,
    categoryId: "",
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchProducts = useCallback(async () => {
    try {
      const res = await productsService.getAll({ limit: 100 });
      setProducts(res.data);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
    categoriesService.getAll().then(setCategories).catch(console.error);
  }, [fetchProducts]);

  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        slug: product.slug,
        description: product.description || "",
        material: product.material || "",
        dimensions: product.dimensions || "",
        stock: product.stock,
        isFeatured: product.isFeatured,
        categoryId: product.categoryId,
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: "",
        slug: "",
        description: "",
        material: "",
        dimensions: "",
        stock: 0,
        isFeatured: false,
        categoryId: categories[0]?.id || "",
      });
    }
    setImageFile(null);
    setFormError("");
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingProduct(null);
    setFormError("");
  };

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setIsSubmitting(true);

    try {
      if (editingProduct) {
        await productsService.update(
          editingProduct.id,
          formData,
          imageFile || undefined,
        );
      } else {
        await productsService.create(formData, imageFile || undefined);
      }
      handleCloseModal();
      fetchProducts();
    } catch (error) {
      console.error("Failed to save product:", error);
      setFormError("Failed to save product. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      await productsService.delete(id);
      fetchProducts();
    } catch (error) {
      console.error("Failed to delete product:", error);
    }
  };

  return (
    <div className="management-page">
      <header className="management-header">
        <div>
          <h1 className="management-title">Products</h1>
          <p className="management-subtitle">Manage your product catalog</p>
        </div>
        <Button variant="primary" onClick={() => handleOpenModal()}>
          + Add Product
        </Button>
      </header>

      {isLoading ? (
        <div className="management-loading">
          <div className="spinner" />
        </div>
      ) : products.length === 0 ? (
        <div className="management-empty">
          <p>No products yet. Create your first product!</p>
          <Button variant="primary" onClick={() => handleOpenModal()}>
            + Add Product
          </Button>
        </div>
      ) : (
        <div className="management-table-wrapper">
          <table className="management-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Stock</th>
                <th>Featured</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="table-image">
                      {product.images ? (
                        <img src={product.images} alt={product.name} />
                      ) : (
                        <div className="table-image-placeholder">No img</div>
                      )}
                    </div>
                  </td>
                  <td>
                    <strong>{product.name}</strong>
                    <br />
                    <small className="text-muted">{product.slug}</small>
                  </td>
                  <td>{product.category?.name || "-"}</td>
                  <td>
                    <span
                      className={
                        product.stock > 0 ? "text-success" : "text-error"
                      }
                    >
                      {product.stock}
                    </span>
                  </td>
                  <td>{product.isFeatured ? "⭐" : "-"}</td>
                  <td>
                    <div className="table-actions">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleOpenModal(product)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(product.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingProduct ? "Edit Product" : "Add Product"}</h2>
              <button className="modal-close" onClick={handleCloseModal}>
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="modal-form">
              {formError && (
                <div className="form-error-banner">{formError}</div>
              )}

              <Input
                label="Name"
                value={formData.name}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    name: e.target.value,
                    slug: editingProduct
                      ? formData.slug
                      : generateSlug(e.target.value),
                  });
                }}
                required
              />

              <Input
                label="Slug"
                value={formData.slug}
                onChange={(e) =>
                  setFormData({ ...formData, slug: e.target.value })
                }
                required
              />

              <div className="form-group">
                <label className="form-label">Category</label>
                <select
                  className="form-input"
                  value={formData.categoryId}
                  onChange={(e) =>
                    setFormData({ ...formData, categoryId: e.target.value })
                  }
                  required
                >
                  <option value="">Select category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="form-input"
                  rows={3}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
              </div>

              <div className="form-row">
                <Input
                  label="Material"
                  value={formData.material}
                  onChange={(e) =>
                    setFormData({ ...formData, material: e.target.value })
                  }
                />
                <Input
                  label="Dimensions"
                  value={formData.dimensions}
                  onChange={(e) =>
                    setFormData({ ...formData, dimensions: e.target.value })
                  }
                />
              </div>

              <div className="form-row">
                <Input
                  type="number"
                  label="Stock"
                  value={formData.stock}
                  onChange={(e) =>
                    setFormData({ ...formData, stock: Number(e.target.value) })
                  }
                  min={0}
                />
                <div className="form-group">
                  <label className="form-label">&nbsp;</label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={formData.isFeatured}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          isFeatured: e.target.checked,
                        })
                      }
                    />
                    Featured Product
                  </label>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Product Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                  className="form-input"
                />
                {editingProduct?.images && !imageFile && (
                  <small className="text-muted">
                    Current: {editingProduct.images.split("/").pop()}
                  </small>
                )}
              </div>

              <div className="modal-actions">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleCloseModal}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  isLoading={isSubmitting}
                >
                  {editingProduct ? "Update" : "Create"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
