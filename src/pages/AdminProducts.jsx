import { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import "./AdminManagement.css";

const API = "http://localhost:5000/api";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const emptyForm = {
    name: "",
    category_id: "",
    description: "",
    price: "",
    stock: "",
    image_url: ""
  };

  const [form, setForm] = useState(emptyForm);

  const headers = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`
  });

  const loadData = async () => {
    try {
      const [productRes, categoryRes] = await Promise.all([
        fetch(`${API}/products`),
        fetch(`${API}/admin/categories`, { headers: headers() })
      ]);

      const productData = await productRes.json();
      const categoryData = await categoryRes.json();

      if (!productRes.ok || !categoryRes.ok) {
        throw new Error("Unable to load admin data.");
      }

      setProducts(productData.products || []);
      setCategories(categoryData.categories || []);
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const saveProduct = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const url = editingId
        ? `${API}/admin/products/${editingId}`
        : `${API}/admin/products`;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: headers(),
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || "Operation failed.");

      setMessage(data.message);
      setForm(emptyForm);
      setEditingId(null);
      await loadData();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const editProduct = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name || "",
      category_id: product.category_id || "",
      description: product.description || "",
      price: product.price ?? "",
      stock: product.stock ?? "",
      image_url: product.image_url || ""
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      const response = await fetch(`${API}/admin/products/${id}`, {
        method: "DELETE",
        headers: headers()
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      setMessage(data.message);
      await loadData();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <AdminLayout title="Manage Products">
      <section className="admin-panel">
        <h2>{editingId ? "Edit Product" : "Add New Product"}</h2>

        <form className="admin-form" onSubmit={saveProduct}>
          <input
            name="name"
            placeholder="Product Name"
            value={form.name}
            onChange={change}
            required
          />

          <select
            name="category_id"
            value={form.category_id}
            onChange={change}
          >
            <option value="">Select Category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          <textarea
            name="description"
            placeholder="Product Description"
            value={form.description}
            onChange={change}
          />

          <input
            name="price"
            type="number"
            min="0"
            step="0.01"
            placeholder="Price"
            value={form.price}
            onChange={change}
            required
          />

          <input
            name="stock"
            type="number"
            min="0"
            placeholder="Stock"
            value={form.stock}
            onChange={change}
          />

          <input
            name="image_url"
            placeholder="Image URL (optional)"
            value={form.image_url}
            onChange={change}
          />

          <div className="admin-form-actions">
            <button type="submit" className="admin-primary-btn">
              {editingId ? "Update Product" : "Add Product"}
            </button>

            {editingId && (
              <button
                type="button"
                className="admin-secondary-btn"
                onClick={() => {
                  setEditingId(null);
                  setForm(emptyForm);
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {message && <p className="admin-message">{message}</p>}
      </section>

      <section className="admin-panel">
        <h2>Product List ({products.length})</h2>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>{product.name}</td>
                  <td>{product.category_name || "Uncategorized"}</td>
                  <td>₹{product.price}</td>
                  <td>{product.stock}</td>
                  <td>
                    <button
                      className="admin-edit-btn"
                      onClick={() => editProduct(product)}
                    >
                      Edit
                    </button>
                    <button
                      className="admin-delete-btn"
                      onClick={() => deleteProduct(product.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {products.length === 0 && (
                <tr>
                  <td colSpan="6">No products found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </AdminLayout>
  );
}

export default AdminProducts;